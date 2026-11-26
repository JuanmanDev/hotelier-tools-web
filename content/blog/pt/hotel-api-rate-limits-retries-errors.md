---
title: "Limites e novas tentativas da API de hotel: tratar 429, 502 e create_uncertain sem duplicar reservas"
seoTitle: "Limites e novas tentativas da API de hotel: 429 e 502 (2026)"
description: "A API da Hotelier Tools permite 100 pedidos por minuto por IP. Leia os cabeçalhos de limite, recue em 429 e repita em segurança após create_uncertain."
date: 2026-11-26
category: api
tags: [api, limite de pedidos, novas tentativas, erros, fiabilidade, little hotelier, código]
keywords: [limite api hotel, limite pedidos api little hotelier, api 429 retry after, lógica de novas tentativas api hotel, create_uncertain api reservas, tratamento de erros api hotel, api reservas idempotente, limite hotelier tools]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Página de referência da REST API na Hotelier Tools com a tabela de grupos de endpoints e exemplos de código para tratamento de erros"
faq:
  - q: "Qual é o limite de pedidos da API da Hotelier Tools?"
    a: "100 pedidos por minuto por endereço IP. Cada resposta traz os cabeçalhos X-RateLimit-Limit, X-RateLimit-Remaining e X-RateLimit-Reset. Um 429 traz também Retry-After."
  - q: "O que devo fazer quando recebo um 429?"
    a: "Espere o número de segundos indicado em Retry-After e volte a tentar. Não repita de imediato num ciclo. Reduza o número de chamadas agrupando por janela de datas."
  - q: "O que significa create_uncertain em POST /reservations?"
    a: "Um 502 com create_uncertain significa que o Little Hotelier pode ter criado a reserva mesmo que a chamada tenha falhado. Procure a reserva antes de enviar o mesmo pedido outra vez, ou pode criar um duplicado."
  - q: "É seguro repetir um POST que falhou?"
    a: "Não automaticamente. Os pedidos GET podem repetir-se em segurança. Um POST que cria ou envia algo precisa de uma verificação prévia, como ler o resumo, a lista ou a reserva."
  - q: "O que significa uma resposta 423?"
    a: "O início de sessão no Little Hotelier está em pausa para a propriedade após falhas repetidas de login (lh_frozen). Não foi tentado nada, por isso repetir não ajuda até o login ser corrigido."
---

A maioria dos erros de integração não está no caminho feliz. Aparecem quando a API diz "abrande" ou "não consegui chegar ao outro sistema" a meio de uma tarefa. Este guia explica o limite de pedidos da Hotelier Tools, como recuar em 429 e como repetir após um 502 sem criar uma segunda reserva.

Os exemplos usam Node.js 22+. Para a tabela completa de erros, veja a [referência da REST API](/blog/hotelier-tools-openapi-rest-api-reference).

## O limite

O limite é de **100 pedidos por minuto por endereço IP**. Os cabeçalhos dizem-lhe onde está:

- `X-RateLimit-Limit`: o teto da janela
- `X-RateLimit-Remaining`: chamadas que restam
- `X-RateLimit-Reset`: quando a janela é reposta

Se o exceder, recebe `429`, com `Retry-After` em segundos. O limite é por IP, por isso um servidor que corre dez scripts através de um só endereço partilha um único orçamento.

## Ler os cabeçalhos em cada chamada

```js [rate-aware-fetch.mjs]
export async function apiFetch(path, options = {}) {
  const res = await fetch(`https://dashboard.hotelier.tools/api/v1${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}`, ...options.headers },
  });
  const remaining = Number(res.headers.get("X-RateLimit-Remaining"));
  if (Number.isFinite(remaining) && remaining < 10) {
    console.warn(`Only ${remaining} calls left this minute`);
  }
  return res;
}
```

## Recuar em 429

Use `Retry-After` quando existir e recorra a um recuo exponencial quando não existir. Limite o número de tentativas para que uma tarefa avariada pare em vez de andar às voltas.

```js [backoff.mjs]
export async function withBackoff(fn, { maxAttempts = 5 } = {}) {
  for (let attempt = 1; ; attempt++) {
    const res = await fn();
    if (res.status !== 429 && res.status !== 502 && res.status !== 503) return res;
    if (attempt >= maxAttempts) throw new Error(`Gave up after ${attempt} attempts: ${res.status}`);

    const retryAfter = Number(res.headers.get("Retry-After"));
    const waitSeconds = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter
      : Math.min(60, 2 ** attempt);
    console.warn(`${res.status}, waiting ${waitSeconds}s (attempt ${attempt})`);
    await new Promise((r) => setTimeout(r, waitSeconds * 1000));
  }
}
```

Use este invólucro apenas para leituras. Repetir uma leitura é seguro. Repetir uma escrita exige as verificações abaixo.

## Repetir em segurança: GET versus POST

| Tipo de chamada | Seguro repetir? | O que fazer antes de repetir |
|---|---|---|
| `GET` (listas, leituras, downloads) | Sim | Repita com recuo |
| `POST` que cria algo (`/reservations`, faturas, links de pagamento) | Não às cegas | Procure primeiro o objeto |
| `POST` que envia (emails, mensagens a hóspedes, submissões) | Não | Verifique o registo ou a caixa de saída antes de reenviar |
| `POST /price-recommendations/apply` e outras escritas de preços | Não | Leia o valor atual e o registo de preços |

## O perigoso: create_uncertain

Quando `POST /reservations` devolve `502` com `create_uncertain`, o servidor não conseguiu confirmar se o Little Hotelier criou a reserva. A reserva pode existir. Enviar o mesmo corpo outra vez pode criar um duplicado.

A sequência segura:

1. Pare. Não reenvie o pedido.
2. Procure a reserva com `GET /guests?query=` usando o nome, o email ou o telefone do hóspede, ou liste as reservas da janela de check-in.
3. Se a encontrar, registe o ID e continue.
4. Se não a encontrar após uma pequena espera, crie-a mais uma vez e registe as duas tentativas.

```js [create-reservation-safely.mjs]
async function createReservationOnce(body, searchFn) {
  const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HT_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;

  if (res.status === 502 && data.data?.code === "create_uncertain") {
    const existing = await searchFn(body); // your lookup, using GET /guests or GET /reservations
    if (existing) return { recovered: true, existing };
    throw new Error("create_uncertain and no match found. Check Little Hotelier before retrying.");
  }
  throw new Error(`${res.status} ${data.data?.code ?? ""} ${data.statusMessage ?? ""}`);
}
```

## Outros códigos de estado que pedem uma resposta diferente

- **423 `lh_frozen`.** O início de sessão no Little Hotelier está em pausa para a propriedade após falhas de login. Não foi tentado nada. Repetir num ciclo pode prolongar o bloqueio. Corrija o login na página Credentials.
- **502 `lh_unavailable`.** O Little Hotelier não respondeu. A escrita não aconteceu. Recue e repita, como nas leituras.
- **503.** O serviço não consegue fazê-lo agora, por exemplo porque um fornecedor de email está em baixo. Tente mais tarde.
- **402 ou 403.** Plano ou permissão. Repetir não muda a resposta.

## Desenhar tarefas que se comportam bem

- **Distribua o trabalho.** Uma tarefa que faz 300 leituras num minuto vai receber 429. Execute-a por janelas, como descrito em [listar reservas com código](/blog/hotel-api-list-reservations-code).
- **Registe cada escrita.** Guarde o pedido, o estado da resposta e o código de dados. Vai precisar disto quando aparecer `create_uncertain`.
- **Uma tarefa por finalidade.** Um relatório noturno e um painel em direto não precisam de partilhar o mesmo ciclo.
- **Pare em 401 e 403.** São problemas de configuração. O recuo não os resolve e só os esconde.

## Resumo

- 100 pedidos por minuto por IP. Leia `X-RateLimit-Remaining` e respeite `Retry-After`.
- Recue e repita leituras à vontade; verifique antes de repetir qualquer coisa que crie ou envie.
- `create_uncertain` significa procurar primeiro e decidir depois. Nunca reenvie às cegas.
- 401, 402, 403 e 423 não são problemas de repetição. Corrija a causa.

Relacionados: [autenticação e erros de chave](/blog/hotel-api-authentication-api-keys) e [faturas através da API](/blog/hotel-api-invoices-pdf-download).
