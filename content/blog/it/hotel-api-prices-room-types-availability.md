---
title: "API per hotel: leggere prezzi, tipologie di camera e disponibilità per data (con codice) e cosa non scrivere"
seoTitle: "API hotel: prezzi, tipologie di camera e disponibilità (2026)"
description: "Leggi prezzi, inventario e camere per un intervallo di date con l'API di Hotelier Tools (curl, JavaScript) e scopri quali scritture cambiano i prezzi."
date: 2026-11-26
category: api
tags: [api, prezzi, disponibilità, tipologie di camera, inventario, codice, little hotelier]
keywords: [api disponibilità hotel, api tipologie camera hotel, api prezzi little hotelier, api inventario hotel, controllare disponibilità hotel codice, esempio api tariffe hotel, endpoint prezzi hotelier tools, api prezzi hotel sola lettura]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Riferimento della REST API in Hotelier Tools con i gruppi di endpoint tra cui Prezzi, Pricing e Prezzi dei concorrenti, e sotto i modelli di codice"
faq:
  - q: "Quale endpoint mi dà prezzi e inventario?"
    a: "GET /prices con startDate e endDate. Entrambi i parametri sono obbligatori e la chiamata restituisce prezzi e inventario per quell'intervallo."
  - q: "Come elenco le tipologie di camera?"
    a: "GET /room-types con un parametro startDate. Restituisce le tipologie di camera e il loro inventario a partire da quella data."
  - q: "L'API può dire a un ospite se ci sono camere libere?"
    a: "Sì, tramite gli stessi dati che mostra il tuo calendario. Usala per controlli interni, una dashboard o un agente che risponde alle domande del personale. Per le prenotazioni degli ospiti usa il motore di prenotazione di Little Hotelier."
  - q: "Quali chiamate sui prezzi cambiano ciò che pagano gli ospiti?"
    a: "POST /price-recommendations/apply e altre rotte di applicazione o scrittura sotto pricing cambiano i prezzi in vendita. Leggi la raccomandazione e il registro prima di applicare qualsiasi cosa e non eseguirla mai in un ciclo."
  - q: "Servono permessi speciali per leggere i prezzi?"
    a: "GET /prices richiede pricing.view. GET /room-types richiede reservations.view. Una chiave senza il permesso riceve 403 con data.code permission_denied, quindi controlla la voce x-permission di ogni operazione."
---

Prezzi, inventario e tipologie di camera rispondono alle domande che i team degli hotel fanno più spesso: cosa è libero il prossimo fine settimana, cosa abbiamo applicato a marzo e quali tipologie sono vicine al tutto esaurito. Questa guida mostra le chiamate di lettura per quelle domande, come farle in sicurezza e quali chiamate sui prezzi possono cambiare ciò che pagano gli ospiti. Gli endpoint di lettura non cambiano nulla. Quelli di scrittura sì.

Per l'autenticazione leggi prima [la guida all'autenticazione API](/blog/hotel-api-authentication-api-keys). Gli esempi usano `$HT_API_KEY`.

## Leggere prezzi e inventario per un intervallo

`GET /prices` richiede sia `startDate` sia `endDate`. Tieni la finestra breve, al massimo qualche settimana, così le risposte restano facili da leggere.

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

Stampa una risposta prima di scrivere il codice di parsing. I nomi dei campi per prezzi e inventario sono definiti nei tipi di dati della specifica, quindi controllali nel JSON OpenAPI invece di indovinarli.

## Elencare le tipologie di camera

Le tipologie di camera ti danno i nomi e la struttura dell'inventario a cui si riferiscono i prezzi. Chiamale una volta per esecuzione e metti il risultato in cache, perché cambiano di rado.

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

## Un semplice controllo di disponibilità

"Siamo liberi in queste date?" di solito è una doppia domanda: quali tipologie di camera esistono e qual è il loro inventario per ogni notte. Uniscile nel tuo codice:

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

Due chiamate in parallelo vanno bene. Non chiamare l'endpoint dei prezzi una volta per notte, perché moltiplichi le richieste rispetto al limite di frequenza.

## Le chiamate di scrittura: cambiano i prezzi reali

Leggere è sicuro. Queste chiamate cambiano ciò che gli ospiti vedono o pagano, quindi tratta ognuna come una modifica in produzione:

- `POST /price-recommendations/apply` applica i prezzi suggeriti a Little Hotelier. Richiede `pricing.apply` e accetta o un elenco di `updates` o una `window`, mai entrambi.
- Altre chiamate sotto `pricing` e `price-recommendations` scrivono regole o prezzi.
- Anche i blocchi vendita e le modifiche ai canali, e i link di pagamento, raggiungono ospiti od OTA.

Prima di qualsiasi scrittura:

1. Leggi la raccomandazione o il valore attuale e salvalo.
2. Controlla l'endpoint del registro dei prezzi per vedere il prima e il dopo.
3. Applica un solo elemento, non un elenco, e controlla il risultato.
4. Lascia i flag `force` e le opzioni "applica tutto" a una persona, dopo aver letto l'avviso.

::callout{type="warning" title="Automazione e prezzi"}
Uno script che riapplica i prezzi consigliati ogni ora può annullare una decisione manuale durante la notte. Esegui le scritture sui prezzi solo su richiesta di una persona, o da un workflow con un chiaro passaggio di approvazione, e tieni un registro di ogni modifica.
::

## Dati su concorrenti e canali

La stessa chiave può leggere i prezzi dei concorrenti e le raccomandazioni sui prezzi, utile per un confronto settimanale. I dati dietro quegli endpoint provengono dalle funzioni di scraping e pricing della dashboard, quindi controlla la data di aggiornamento in ogni risposta prima di usarli per fissare un prezzo. Leggi la [guida al dynamic pricing](/blog/dynamic-pricing-little-hotelier) per capire come vengono costruite le raccomandazioni.

## Riepilogo

- `GET /prices` richiede `startDate` e `endDate`; `GET /room-types` richiede `startDate`.
- Combina poche chiamate in parallelo invece di una chiamata per notte.
- Stampa una risposta, poi mappa i campi per nome dalla specifica.
- Le scritture sui prezzi cambiano ciò che pagano gli ospiti. Leggi, salva, applica uno, controlla.

Correlati: [elencare le prenotazioni con il codice](/blog/hotel-api-list-reservations-code) e [limiti di frequenza e tentativi](/blog/hotel-api-rate-limits-retries-errors).
