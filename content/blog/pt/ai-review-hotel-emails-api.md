---
title: "Revisão por IA dos emails que o seu hotel recebe: caixa de correio do hotel, API e o que verificar por si"
seoTitle: "Revisão por IA de emails de hotel: caixa e API (2026)"
description: "Como funciona a caixa de correio do hotel na Hotelier Tools, como a IA organiza o correio, como ler mensagens pela API e o que uma pessoa ainda tem de decidir."
date: 2026-11-26
category: ai
tags: [ia, email, caixa de correio do hotel, operações, api, automatização, operações do hotel]
keywords: [revisão ia emails hotel, api caixa de correio hotel, triagem de email com ia hotel, automatização caixa de entrada hotel, listar emails hotel api, endereço de email hotel faturas ia, emails que recebe hotelier tools]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Lista de endereços de email do hotel na Hotelier Tools com os endereços que recebem correio de fornecedores e da equipa, cada um com um estado e um menu de ações"
faq:
  - q: "O que é a caixa de correio do hotel na Hotelier Tools?"
    a: "Um endereço dedicado à sua propriedade que recebe faturas de fornecedores e outro correio. A Hotelier Tools lista as mensagens através da sua API e do painel, e cada mensagem recebe um resultado como imported, duplicate ou held."
  - q: "O que faz a revisão por IA de um email?"
    a: "Lê a mensagem e dá um resumo e uma categoria sugerida, para que a equipa veja primeiro o correio importante. Continua a ser uma pessoa a decidir o que lhe acontece."
  - q: "Posso ler o correio do hotel a partir de código?"
    a: "Sim. GET /received-invoices/hotel-mail/messages lista as mensagens recebidas, com paginação através de nextCursor. A chave precisa de received_invoices.view."
  - q: "Posso alterar o endereço de email do hotel?"
    a: "Sim, com POST /received-invoices/hotel-mail/rotate. É uma escrita, e os fornecedores que ainda usem o endereço antigo deixarão de chegar à sua caixa de correio, por isso avise primeiro a equipa e os fornecedores."
  - q: "A IA responde automaticamente a estes emails?"
    a: "Não. Revisão e sugestões não são respostas. Enviar correio a fornecedores ou hóspedes é uma ação separada que uma pessoa aprova."
---

Um hotel recebe mais correio do que alguém quer ler: faturas de fornecedores, avisos de reservas, perguntas de empresas que querem vender-lhe algo e, de vez em quando, uma emergência genuína. A Hotelier Tools dá a cada propriedade o seu próprio endereço de receção, lê com IA o que chega e disponibiliza a caixa de correio através do painel e da API. Este guia explica como as peças se encaixam, como ler o correio a partir de código e onde uma pessoa ainda tem de decidir.

Configuração relacionada: [o guia do endereço de email do hotel](/blog/hotel-email-address) e [faturas de fornecedores por email](/blog/supplier-invoices-by-email).

## Três partes

1. **O endereço.** Um endereço específico da propriedade que dá a fornecedores e a quem envia faturas. É um endereço de receção, por isso usa-o para o correio que entra.
2. **A caixa de correio.** Uma lista das mensagens que chegaram, com o seu estado e o fornecedor ou remetente de que vieram.
3. **A revisão por IA.** Para o email da equipa, o sistema lê cada mensagem e dá um resumo curto e uma categoria sugerida. A categoria ajuda a organizar; não age.

## Ler a caixa de correio a partir de código

As rotas da caixa de correio do hotel estão em `received-invoices/hotel-mail` na especificação e exigem `received_invoices.view`.

| Chamada | O que faz |
|---|---|
| `GET /received-invoices/hotel-mail` | Devolve o endereço da propriedade, se está configurado e se um antigo foi desativado |
| `POST /received-invoices/hotel-mail/address` | Cria o endereço da propriedade |
| `GET /received-invoices/hotel-mail/messages` | Lista as mensagens recebidas, das mais recentes para as mais antigas, com os filtros `limit` (até 100), `before` e `held` e um `nextCursor` para paginar |
| `POST /received-invoices/hotel-mail/rotate` | Substitui o endereço (veja abaixo) |

Cada mensagem tem os campos `receivedAt`, `source`, `purpose` (`inv`, `lh`, `bk` ou `ex`), `fromAddress`, `fromName`, `subject`, `kind`, `outcome` (`imported`, `duplicate`, `held`, `failed`, `accepted`, `read` ou `forwarded`) e um `reason` quando se aplica.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=30"   -H "Authorization: Bearer $HT_API_KEY"
```

O campo `fromAddress` é, nas palavras da própria especificação, "a claim, never proof of who sent it" (uma alegação, nunca uma prova de quem a enviou). Uma mensagem pode mostrar o nome de um fornecedor e vir de qualquer pessoa. Use o remetente apenas para organizar o correio, nunca para decidir que um pagamento ou uma alteração bancária é genuína.

Um pequeno script de triagem pode agrupar por remetente a última página de mensagens, para que a equipa veja primeiro as maiores origens:

```js [triage.mjs]
const res = await fetch(
  "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=100",
  { headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` } }
);
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const bySender = new Map();
for (const m of body.items) {
  const key = m.fromAddress ?? "unknown";
  bySender.set(key, (bySender.get(key) ?? 0) + 1);
}
console.log([...bySender].sort((a, b) => b[1] - a[1]).slice(0, 10));
if (body.nextCursor) console.log("More pages: pass before=" + body.nextCursor);
```

## Para que serve bem a revisão por IA

- **Organizar.** Faturas, avisos de reservas e spam vão parar a pilhas diferentes.
- **Resumos.** Um email longo de um fornecedor passa a duas linhas.
- **Detetar urgência.** Uma mensagem sobre um pagamento falhado ou uma estrada cortada pode subir ao topo.

Para o que não serve: decidir por si. Um resumo pode estar errado e uma categoria sugerida é uma estimativa. Mantenha a mensagem original a um clique de distância.

::callout{type="note" title="Revisão não é resposta"}
A revisão por IA nunca envia uma mensagem. Responder a um fornecedor ou a um hóspede é uma ação separada que uma pessoa inicia e verifica.
::

## Alterar o endereço

O endpoint rotate gera um endereço novo. Qualquer fornecedor que ainda use o antigo deixará de chegar à sua caixa de correio, por isso trate-o como mudar a morada postal:

1. Avise primeiro a equipa.
2. Dê o novo endereço aos seus principais fornecedores e a quem envia faturas.
3. Faça a rotação só depois de o passo 2 estar em curso e, se puder, mantenha o endereço antigo durante algum tempo.

## Quem faz o quê

| Tarefa | IA | Pessoa |
|---|---|---|
| Recolher o correio recebido | Sim | Partilhar o endereço |
| Resumir e categorizar | Sim | Verificar o que for importante |
| Decidir o que fazer | Não | Sim |
| Responder a um fornecedor ou hóspede | Não | Sim |
| Alterar o endereço | Não | Sim |

## Resumo

- Cada propriedade tem um endereço de receção; o correio cai numa só caixa.
- A API lista endereços e mensagens; consulte a especificação para os caminhos e permissões exatos.
- A IA dá resumos e categorias apenas como sugestões.
- As respostas e as alterações de endereço são decisões das pessoas.

A seguir: [como a IA lê faturas de fornecedores](/blog/ai-read-supplier-invoices-api) ou [autenticação da API](/blog/hotel-api-authentication-api-keys) para configurar a sua chave.
