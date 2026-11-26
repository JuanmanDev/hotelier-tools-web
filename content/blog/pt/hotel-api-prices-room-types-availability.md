---
title: "API de hotel: ler preços, tipos de quarto e disponibilidade por data (com código) e o que não escrever"
seoTitle: "API de hotel: preços, tipos de quarto e disponibilidade (2026)"
description: "Leia preços, inventário e tipos de quarto por intervalo de datas com a API da Hotelier Tools (curl, JavaScript) e saiba que escritas alteram preços."
date: 2026-11-26
category: api
tags: [api, preços, disponibilidade, tipos de quarto, inventário, código, little hotelier]
keywords: [api disponibilidade hotel, api tipos de quarto hotel, api preços little hotelier, api inventário hotel, verificar disponibilidade hotel código, exemplo api tarifas hotel, endpoint preços hotelier tools, api preços hotel só leitura]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Referência da REST API na Hotelier Tools com os grupos de endpoints, incluindo Prices, Pricing e Competitor prices, e modelos de código por baixo"
faq:
  - q: "Que endpoint me dá preços e inventário?"
    a: "GET /prices com startDate e endDate. Os dois parâmetros são obrigatórios e a chamada devolve preços e inventário desse intervalo."
  - q: "Como listo os tipos de quarto?"
    a: "GET /room-types com o parâmetro startDate. Devolve os tipos de quarto e o respetivo inventário a partir dessa data."
  - q: "A API pode dizer a um hóspede se há quartos livres?"
    a: "Sim, através dos mesmos dados que o seu calendário mostra. Use-a para verificações internas, um painel ou um agente que responde a perguntas da equipa. Use o motor de reservas do Little Hotelier para as reservas dos hóspedes."
  - q: "Que chamadas de preços alteram o que os hóspedes pagam?"
    a: "POST /price-recommendations/apply e outras rotas de aplicação ou escrita em pricing alteram os preços em direto. Leia a recomendação e o registo antes de aplicar o que quer que seja e nunca a execute num ciclo."
  - q: "Preciso de permissões especiais para ler preços?"
    a: "GET /prices exige pricing.view. GET /room-types exige reservations.view. Uma chave sem a permissão recebe 403 com data.code permission_denied, por isso consulte a entrada x-permission de cada operação."
---

Preços, inventário e tipos de quarto respondem às perguntas que as equipas de hotel mais fazem: o que está livre no próximo fim de semana, quanto cobrámos em março e que tipos de quarto estão quase esgotados. Este guia mostra as chamadas de leitura para essas perguntas, como as fazer em segurança e que chamadas de preços podem alterar o que os hóspedes pagam. Os endpoints de leitura não alteram nada. Os de escrita alteram.

Para a autenticação, leia primeiro [o guia de autenticação da API](/blog/hotel-api-authentication-api-keys). Os exemplos usam `$HT_API_KEY`.

## Ler preços e inventário de um intervalo

`GET /prices` exige `startDate` e `endDate`. Mantenha a janela curta, algumas semanas no máximo, para que as respostas continuem fáceis de ler.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/prices?startDate=2027-02-01&endDate=2027-02-14" \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const params = new URLSearchParams({ startDate: "2027-02-01", endDate: "2027-02-14" });
const res = await fetch(`https://dashboard.hotelier.tools/api/v1/prices?${params}`, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

Imprima uma resposta antes de escrever código de análise. Os nomes dos campos de preços e inventário estão definidos nos tipos de dados da especificação, por isso confirme-os no OpenAPI JSON em vez de adivinhar.

## Listar tipos de quarto

Os tipos de quarto dão-lhe os nomes e a estrutura de inventário a que os preços se referem. Chame-os uma vez por execução e guarde o resultado em cache, já que mudam raramente.

```python [room_types.py]
import os, json, urllib.parse, urllib.request

params = urllib.parse.urlencode({"startDate": "2027-02-01"})
req = urllib.request.Request(
    f"https://dashboard.hotelier.tools/api/v1/room-types?{params}",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
with urllib.request.urlopen(req, timeout=20) as r:
    print(json.dumps(json.load(r), indent=2)[:2000])
```

## Uma verificação simples de disponibilidade

"Estamos livres nestas datas?" costuma ser duas perguntas: que tipos de quarto existem e qual é o seu inventário em cada noite. Junte-os no seu código:

```js [availability-check.mjs]
const KEY = process.env.HT_API_KEY;
const H = { Authorization: `Bearer ${KEY}` };
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function get(path, query) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(query)}`, { headers: H });
  const body = await res.json();
  if (!res.ok) throw new Error(`${path} ${res.status} ${body.data?.code ?? ""}`);
  return body;
}

const [rooms, prices] = await Promise.all([
  get("/room-types", { startDate: "2027-02-01" }),
  get("/prices", { startDate: "2027-02-01", endDate: "2027-02-03" }),
]);

// Inspect both bodies once, then map room type IDs to the inventory rows you need.
console.log("room types:", JSON.stringify(rooms).slice(0, 500));
console.log("prices:", JSON.stringify(prices).slice(0, 500));
```

Duas chamadas em paralelo não há problema. Não chame o endpoint de preços uma vez por noite, o que multiplica os pedidos contra o limite.

## As chamadas de escrita: alteram preços reais

Ler é seguro. Estas chamadas alteram o que os hóspedes veem ou pagam, por isso trate cada uma como uma alteração em produção:

- `POST /price-recommendations/apply` aplica preços sugeridos ao Little Hotelier. Exige `pricing.apply` e aceita uma lista de `updates` ou uma `window`, nunca as duas.
- Outras chamadas em `pricing` e `price-recommendations` escrevem regras ou preços.
- As alterações de stop-sell e de canal, e os links de pagamento, também chegam aos hóspedes ou às OTA.

Antes de qualquer escrita:

1. Leia a recomendação ou o valor atual e guarde-o.
2. Consulte o endpoint do registo de preços para ver o antes e o depois.
3. Aplique um item, não uma lista, e verifique o resultado.
4. Deixe as opções `force` e "aplicar tudo" para uma pessoa usar depois de ler o aviso.

::callout{type="warning" title="Automatização e preços"}
Um script que volta a aplicar os preços recomendados de hora a hora pode desfazer uma decisão manual durante a noite. Execute escritas de preços só a pedido de uma pessoa, ou a partir de um fluxo com um passo de aprovação claro, e guarde um registo de cada alteração.
::

## Dados de concorrentes e de canais

A mesma chave pode ler preços de concorrentes e recomendações de preços, o que é útil para uma comparação semanal. Os dados por trás desses endpoints vêm das funcionalidades de recolha e de preços do painel, por isso verifique a data de atualização em cada resposta antes de a usar para definir um preço. Leia o [guia de preços dinâmicos](/blog/dynamic-pricing-little-hotelier) para saber como as recomendações são construídas.

## Resumo

- `GET /prices` exige `startDate` e `endDate`; `GET /room-types` exige `startDate`.
- Combine algumas chamadas em paralelo em vez de uma chamada por noite.
- Imprima uma resposta e depois mapeie os campos pelo nome a partir da especificação.
- As escritas de preços alteram o que os hóspedes pagam. Ler, guardar, aplicar um, verificar.

Relacionados: [listar reservas com código](/blog/hotel-api-list-reservations-code) e [limites e novas tentativas](/blog/hotel-api-rate-limits-retries-errors).
