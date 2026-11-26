---
title: "Fluxo n8n: enviar por email as chegadas de amanhã do Little Hotelier todas as manhãs (com o código)"
seoTitle: "n8n + Little Hotelier: email diário de chegadas (2026)"
description: "Crie um fluxo n8n que chama a API da Hotelier Tools todas as manhãs, filtra as chegadas de amanhã e envia um email à receção. Configuração nó a nó com código."
date: 2026-11-26
category: api
tags: [n8n, automatização, fluxo, little hotelier, api, chegadas, receção, no-code]
keywords: [n8n little hotelier, automatização hotel n8n, automatização little hotelier n8n, fluxo n8n api hotel, email diário de chegadas hotel, n8n http request api hotel, automatização receção hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Lista diária de chegadas na Hotelier Tools com os hóspedes que fazem check-in hoje, os respetivos tipos de quarto e etiquetas de estado"
faq:
  - q: "Preciso de escrever código para usar o n8n com o Little Hotelier?"
    a: "Pouco. O nó HTTP Request faz a chamada à API sem código. Este fluxo usa um nó Code curto para o filtro, que também pode fazer com os nós If e Filter do n8n."
  - q: "Que endpoint da API chama o fluxo?"
    a: "GET /reservations com startDate e endDate definidos para amanhã, mais status=confirmed. Exige a permissão reservations.view na chave."
  - q: "Onde guardo a chave de API no n8n?"
    a: "Numa credencial do n8n do tipo Header Auth, com o nome Authorization e o valor Bearer seguido da sua chave htk_. Não escreva a chave no próprio nó, porque o nó é visível a todos os que podem editar o fluxo."
  - q: "O fluxo vai enviar mensagens aos hóspedes?"
    a: "Nesta versão, não. Só lê reservas e envia um email à sua equipa. Acrescentar uma mensagem a hóspedes é um passo separado que precisa da sua própria aprovação."
  - q: "E se a chamada à API falhar às 7 da manhã?"
    a: "Ative Retry On Fail no nó HTTP Request com uma espera curta e acrescente um ramo de erro que lhe envia por email o código do erro. Um fluxo que falha em silêncio é pior do que um que chega atrasado."
---

A maioria das receções começa o dia com a mesma pergunta: quem chega hoje ou amanhã e do que precisa? Este tutorial constrói um fluxo no [n8n](https://n8n.io) que pergunta à API da Hotelier Tools todas as manhãs, mantém as chegadas confirmadas de amanhã e envia a lista por email à equipa. Demora cerca de 20 minutos, usa apenas o endpoint de reservas e funciona sem que abra o painel.

Precisa de uma instância n8n (na cloud ou auto-alojada), de uma chave de API da Hotelier Tools com `reservations.view` e de um nó de email que já use. Para a chave, siga [autenticação da API](/blog/hotel-api-authentication-api-keys).

## O que faz o fluxo

1. **Schedule Trigger** dispara às 07:00 todos os dias.
2. **HTTP Request** chama `GET /reservations` para amanhã com `status=confirmed`.
3. **Code** mantém apenas as linhas cujo check-in é amanhã e formata uma lista curta.
4. **Send Email** envia a lista à receção.

## Passo 1: guardar a chave como credencial

1. No n8n, abra **Credentials, Create credential** e escolha **Header Auth**.
2. Nome: `Hotelier Tools`.
3. Nome do cabeçalho: `Authorization`.
4. Valor do cabeçalho: `Bearer htk_YOUR_KEY`.

Guardar a chave como credencial mantém-na fora do nó, fora dos fluxos exportados e fora dos registos que as pessoas veem quando editam o fluxo.

## Passo 2: o agendamento

Acrescente um **Schedule Trigger** com a regra "todos os dias às 07:00" no fuso horário do seu hotel. Defina também o fuso horário do fluxo nas suas definições, para que 07:00 signifique hora local.

## Passo 3: o nó HTTP Request

Acrescente um nó **HTTP Request** a seguir ao acionador:

| Definição | Valor |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type, depois Header Auth, depois **Hotelier Tools** |
| Send Query Parameters | On |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

Em **Settings** neste nó, ative **Retry On Fail** com três tentativas e uma espera de 60 segundos. Assim, um breve soluço do Little Hotelier não impede o email da manhã.

Execute o nó uma vez. O resultado tem os campos `success`, `count` e `data`, e as reservas estão em `data`. Cada reserva tem `guestName`, `status`, `checkIn`, `checkOut`, `roomType` e `totalAmount`. Confirme o seu próprio resultado, porque o esquema diz que a sua forma pode variar.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Lista diária de chegadas na Hotelier Tools com os nomes dos hóspedes, os tipos de quarto e as etiquetas de estado dos hóspedes que fazem check-in hoje" caption="As mesmas chegadas que vai enviar por email a partir do n8n, mostradas no painel para poder comparar as contagens de um dia." path="/daily-lists"}
::

## Passo 4: filtrar num nó Code

Acrescente um nó **Code** no modo "Run Once for All Items" e cole isto:

```js [Code node]
// Keep only reservations whose check-in is tomorrow, and build one text line per guest.
const tomorrow = $now.plus({ days: 1 }).toFormat('yyyy-MM-dd');
const rows = ($input.first().json.data ?? []).filter(r => r.checkIn === tomorrow);

const lines = rows
  .sort((a, b) => String(a.roomType ?? '').localeCompare(String(b.roomType ?? '')))
  .map(r => `- ${r.guestName ?? 'Guest'} | ${r.roomType ?? 'room type not set'} | ${r.status}`);

return [{
  json: {
    date: tomorrow,
    count: rows.length,
    subject: `Arrivals tomorrow (${tomorrow}): ${rows.length}`,
    body: rows.length
      ? `Confirmed arrivals for ${tomorrow}:\n\n${lines.join('\n')}`
      : `No confirmed arrivals for ${tomorrow}.`,
  },
}];
```

Dois detalhes importam aqui. O filtro compara `checkIn` como uma cadeia simples `YYYY-MM-DD`, por isso não há surpresas de fuso horário. E um dia sem chegadas também envia um email, o que diz à equipa que o fluxo correu.

## Passo 5: enviar o email

Acrescente um nó **Send Email** (ou Gmail, Outlook ou Slack, o que a equipa ler). Mapeie:

- **To:** o endereço da sua receção
- **Subject:** `{{ $json.subject }}`
- **Text:** `{{ $json.body }}`

Envie um teste para si e depois ative o fluxo.

## Erros e o que vigiar

- **401 Unauthorized.** A credencial está errada ou a chave foi revogada. Crie uma chave nova e atualize a credencial, não os nós.
- **403 com `permission_denied`.** A chave não tem `reservations.view`. Leia `data.permission` no corpo do erro.
- **429.** Demasiadas chamadas num minuto. Um fluxo diário nunca deveria chegar aqui, por isso verifique que nenhum outro script partilha o IP.
- **Zero linhas num dia movimentado.** Verifique se o estado da reserva é `confirmed` e não outro. Confirme também a janela de datas no resultado.

Acrescente um fluxo **Error Trigger** que lhe envia um email quando este falhar. Uma lista matinal que nunca chega passa facilmente despercebida.

## Melhorar sem aumentar o risco

- Acrescente um segundo email com as partidas da manhã seguinte, com o mesmo padrão usando `checkOut`.
- Envie a lista para o Slack em vez de email, com o mesmo resultado do nó Code.
- Mantenha o fluxo só de leitura. Uma mensagem a hóspedes ou uma alteração a uma reserva deve ser um passo separado e deliberado, com a aprovação de uma pessoa.

Para as outras formas de ligar o n8n, leia [n8n e Little Hotelier: ligar a API e o servidor MCP](/blog/n8n-little-hotelier-api-mcp-connect). Para os detalhes da chamada, veja [listar reservas com código](/blog/hotel-api-list-reservations-code).

## Resumo

- Schedule, HTTP Request, Code, Email: quatro nós.
- A chave vive numa credencial Header Auth, nunca num nó.
- Filtre por `checkIn` como cadeia de data e envie um email mesmo quando a lista está vazia.
- Ative as novas tentativas e um fluxo de erro e depois mantenha-o só de leitura.
