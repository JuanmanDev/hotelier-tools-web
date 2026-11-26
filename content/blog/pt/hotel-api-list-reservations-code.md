---
title: "Como listar reservas do Little Hotelier através da API: exemplos em curl, Node.js e Python"
seoTitle: "Listar reservas via API da Hotelier Tools (exemplos)"
description: "Exemplos para listar reservas por data e estado, obter uma reserva e percorrer períodos movimentados com a API da Hotelier Tools em curl, Node.js e Python."
date: 2026-11-26
category: api
tags: [api, reservas, código, curl, node.js, python, little hotelier, rest]
keywords: [api reservas little hotelier, listar reservas api, exemplo api reservas hotel, little hotelier api curl, little hotelier api node.js, reservas hotel python, endpoint reservas hotelier tools, obter reserva por id api hotel]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Página de referência da REST API na Hotelier Tools com os grupos de endpoints, o grupo Reservations e modelos de código para cURL, JavaScript, Python e PowerShell"
faq:
  - q: "Qual é o endpoint para listar reservas?"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations com os parâmetros de consulta startDate, endDate e, opcionalmente, status e limit. Exige a permissão reservations.view."
  - q: "Qual é o número máximo de reservas por chamada?"
    a: "100 por chamada. O valor por defeito é 50. Para mais, reduza a janela de datas e volte a chamar, em vez de pedir milhares de uma vez."
  - q: "Como obtenho uma só reserva?"
    a: "Chame GET /reservations/{id} com o ID numérico ou o UUID. Uma reserva de outra propriedade devolve o mesmo 404 que uma inexistente."
  - q: "Porque é que o meu código imprime uma estrutura diferente da dos exemplos?"
    a: "O esquema Reservation está descrito como tendo uma forma que pode variar. Imprima a resposta completa uma vez, confirme os campos de que precisa e leia-os pelo nome e não pela posição."
  - q: "Posso filtrar as reservas por estado?"
    a: "Sim. O parâmetro status aceita valores como confirmed, cancelled, checked_in, checked_out e no_show, tal como indicado no esquema Reservation."
---

Listar reservas é a primeira chamada que a maioria das integrações faz: um relatório diário, uma folha de cálculo, um painel ou uma automatização que verifica quem chega amanhã. Este guia mostra a chamada `GET /reservations` com a sua janela de datas e o filtro de estado, a consulta de uma só reserva e uma forma simples de percorrer um período movimentado. Os exemplos estão em curl, Node.js 22+ e Python 3.11+.

Antes de começar, crie uma chave como descrito em [autenticação da API](/blog/hotel-api-authentication-api-keys). A chave precisa da permissão `reservations.view`.

## O pedido

| Parâmetro | Obrigatório | Notas |
|---|---|---|
| `startDate` | Na prática, sim | Início da janela, `YYYY-MM-DD` |
| `endDate` | Na prática, sim | Fim da janela, `YYYY-MM-DD` |
| `status` | Não | `confirmed`, `cancelled`, `checked_in`, `checked_out` ou `no_show` |
| `limit` | Não | 1 a 100, por defeito 50 |

As datas são a janela de check-in que a API usa na consulta. Escolha uma janela que consiga explicar a um colega, como "chegadas da próxima semana", e mantenha-a curta.

A resposta tem um indicador `success`, um `count` e as linhas em `data`. Leia o array a partir de `body.data`, não do nível superior.

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Passe o resultado por `jq`, se o tiver, para o ler enquanto descobre a estrutura:

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

Esta versão imprime um resumo legível e falha de forma ruidosa nos erros, para que uma chave quebrada não pareça "sem reservas".

```js [list-reservations.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function listReservations({ startDate, endDate, status, limit = 100 }) {
  const params = new URLSearchParams({ startDate, endDate, limit: String(limit) });
  if (status) params.set("status", status);

  const res = await fetch(`${BASE}/reservations?${params}`, {
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
  });

  if (res.status === 429) {
    throw new Error(`Rate limited. Retry after ${res.headers.get("Retry-After")} s`);
  }
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`.trim());
  }
  return body;
}

const body = await listReservations({ startDate: "2027-01-01", endDate: "2027-01-07", status: "confirmed" });
// The first run: print the whole shape once, then pick the fields you need.
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

## Python

```python [list_reservations.py]
import os, json, urllib.parse, urllib.request, urllib.error

BASE = "https://dashboard.hotelier.tools/api/v1"

def list_reservations(start_date, end_date, status=None, limit=100):
    params = {"startDate": start_date, "endDate": end_date, "limit": limit}
    if status:
        params["status"] = status
    url = f"{BASE}/reservations?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detail = json.loads(e.read() or b"{}")
        code = detail.get("data", {}).get("code", "")
        raise SystemExit(f"{e.code} {code} {detail.get('statusMessage', '')}")

if __name__ == "__main__":
    data = list_reservations("2027-01-01", "2027-01-07", status="confirmed")
    print(json.dumps(data, indent=2)[:2000])
```

## Obter uma reserva

Quando tiver um ID de uma lista, obtenha o registo completo. O ID pode ser o ID numérico ou o UUID.

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Percorrer um período movimentado

Neste guia não há cursor para seguir, por isso o padrão seguro é dividir o período em janelas e manter cada chamada abaixo do limite de 100 linhas. Por exemplo, uma chamada por semana do ano em vez de uma chamada para doze meses:

```js [weekly-windows.mjs]
function weeklyWindows(startIso, weeks) {
  const out = [];
  let d = new Date(startIso + "T00:00:00Z");
  for (let i = 0; i < weeks; i++) {
    const end = new Date(d);
    end.setUTCDate(end.getUTCDate() + 7);
    out.push({
      startDate: d.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
    });
    d = end;
  }
  return out;
}

// Use with listReservations() from above; wait between calls to stay under 100 per minute.
for (const w of weeklyWindows("2027-01-01", 4)) {
  const body = await listReservations({ ...w, limit: 100 });
  console.log(w.startDate, "done");
}
```

Se uma janela devolver exatamente 100 linhas, divida-a a meio e volte a chamar. Isto mantém-no bem abaixo do limite descrito em [limites e novas tentativas](/blog/hotel-api-rate-limits-retries-errors).

## Verificar os dados obtidos

- Imprima uma resposta completa antes de escrever qualquer código de análise. As linhas estão em `body.data`. O esquema Reservation está documentado como tendo uma forma que pode variar.
- Compare os totais com o calendário do Little Hotelier num dia que conheça bem. As diferenças costumam vir da janela de datas, não da API.
- Trate `cancelled` e `no_show` como estados próprios nos relatórios. Não os conte como reservas.

## Para onde ir a seguir

- Leia preços e tipos de quarto para a mesma janela: [preços, tipos de quarto e disponibilidade](/blog/hotel-api-prices-room-types-availability).
- Automatize uma lista diária de chegadas sem escrever código: [o fluxo n8n de chegadas diárias](/blog/n8n-daily-arrivals-email-little-hotelier).

## Resumo

- `GET /reservations` com `startDate`, `endDate`, `status` opcional e `limit` até 100.
- Imprima a estrutura completa uma vez e depois leia os campos pelo nome.
- Divida os períodos longos em janelas; nunca faça chamadas em ciclo sem pausa.
- Os erros vêm com `data.code`. Leia isso, não a frase.
