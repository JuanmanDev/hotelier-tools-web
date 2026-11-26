---
title: "Come elencare le prenotazioni di Little Hotelier tramite API: esempi in curl, Node.js e Python"
seoTitle: "Elenco prenotazioni con l'API Hotelier Tools (esempi di codice)"
description: "Esempi per elencare le prenotazioni per data e stato, leggerne una e scorrere i periodi intensi con l'API di Hotelier Tools in curl, Node.js e Python."
date: 2026-11-26
category: api
tags: [api, prenotazioni, codice, curl, node.js, python, little hotelier, rest]
keywords: [api prenotazioni little hotelier, elencare prenotazioni api, esempio api prenotazioni hotel, little hotelier api curl, little hotelier api node.js, prenotazioni hotel python, endpoint prenotazioni hotelier tools, ottenere prenotazione per id api hotel]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Pagina di riferimento della REST API in Hotelier Tools con l'elenco dei gruppi di endpoint, il gruppo Prenotazioni e i modelli di codice per cURL, JavaScript, Python e PowerShell"
faq:
  - q: "Qual è l'endpoint per elencare le prenotazioni?"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations con i parametri di query startDate, endDate e, facoltativi, status e limit. Richiede il permesso reservations.view."
  - q: "Qual è il numero massimo di prenotazioni per chiamata?"
    a: "100 per chiamata. Il valore predefinito è 50. Per averne di più, restringi la finestra di date e richiama, invece di chiederne migliaia in una volta."
  - q: "Come ottengo una singola prenotazione?"
    a: "Chiama GET /reservations/{id} con l'ID numerico o l'UUID. Una prenotazione di un'altra struttura restituisce lo stesso 404 di una inesistente."
  - q: "Perché il mio codice stampa una struttura diversa dagli esempi?"
    a: "Lo schema Reservation è descritto come uno la cui forma può variare. Stampa una volta l'intera risposta, controlla i campi che ti servono e leggili per nome, non per posizione."
  - q: "Posso filtrare le prenotazioni per stato?"
    a: "Sì. Il parametro status accetta valori come confirmed, cancelled, checked_in, checked_out e no_show, come elencato nello schema Reservation."
---

Elencare le prenotazioni è la prima chiamata che fa la maggior parte delle integrazioni: un report giornaliero, un foglio, una dashboard o un'automazione che controlla chi arriva domani. Questa guida mostra la chiamata `GET /reservations` con la sua finestra di date e il filtro per stato, la ricerca di una singola prenotazione e un modo semplice per scorrere un periodo intenso. Gli esempi sono in curl, Node.js 22+ e Python 3.11+.

Prima di iniziare, crea una chiave come descritto in [autenticazione API](/blog/hotel-api-authentication-api-keys). La chiave richiede il permesso `reservations.view`.

## La richiesta

| Parametro | Obbligatorio | Note |
|---|---|---|
| `startDate` | Sì, in pratica | Inizio della finestra, `YYYY-MM-DD` |
| `endDate` | Sì, in pratica | Fine della finestra, `YYYY-MM-DD` |
| `status` | No | `confirmed`, `cancelled`, `checked_in`, `checked_out` o `no_show` |
| `limit` | No | Da 1 a 100, predefinito 50 |

Le date sono la finestra di check-in che l'API usa per la query. Scegli una finestra che sapresti spiegare a un collega, come "arrivi della prossima settimana", e tienila breve.

La risposta ha un flag `success`, un `count` e le righe in `data`. Leggi l'array da `body.data`, non dal livello superiore.

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Passa l'output a `jq` se lo hai, per leggerlo mentre capisci la struttura:

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

Questa versione stampa un riepilogo leggibile e fallisce in modo evidente sugli errori, così una chiave rotta non sembra "nessuna prenotazione".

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

## Ottenere una prenotazione

Quando hai un ID da un elenco, recupera il record completo. L'ID può essere quello numerico o l'UUID.

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Scorrere un periodo intenso

In questa guida non c'è un cursore da seguire, quindi il modo sicuro è dividere il periodo in finestre e tenere ogni chiamata sotto il limite di 100 righe. Per esempio, una chiamata per settimana dell'anno invece di una chiamata per dodici mesi:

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

Se una finestra restituisce esattamente 100 righe, dividila a metà e richiama. Così resti ben al di sotto del limite descritto in [limiti di frequenza e tentativi](/blog/hotel-api-rate-limits-retries-errors).

## Controllare i dati ottenuti

- Stampa una risposta completa prima di scrivere qualsiasi codice di parsing. Le righe sono in `body.data`. Lo schema Reservation è documentato come uno la cui forma può variare.
- Confronta i totali con il calendario di Little Hotelier per un giorno che conosci bene. Le differenze di solito dipendono dalla finestra di date, non dall'API.
- Tratta `cancelled` e `no_show` come stati a sé nei report. Non contarli come prenotazioni.

## Dove andare dopo

- Leggi prezzi e tipologie di camera per la stessa finestra: [prezzi, tipologie di camera e disponibilità](/blog/hotel-api-prices-room-types-availability).
- Automatizza un elenco giornaliero degli arrivi senza scrivere codice: [il workflow n8n degli arrivi giornalieri](/blog/n8n-daily-arrivals-email-little-hotelier).

## Riepilogo

- `GET /reservations` con `startDate`, `endDate`, `status` facoltativo e `limit` fino a 100.
- Stampa la struttura completa una volta, poi leggi i campi per nome.
- Dividi i periodi lunghi in finestre; non ripetere chiamate in ciclo senza una pausa.
- Gli errori arrivano con `data.code`. Leggi quello, non la frase.
