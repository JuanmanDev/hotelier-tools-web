---
title: "Workflow n8n: ricevi ogni mattina via email gli arrivi di domani da Little Hotelier (con il codice)"
seoTitle: "n8n + Little Hotelier: email giornaliera degli arrivi (2026)"
description: "Crea un workflow n8n che ogni mattina chiama l'API di Hotelier Tools, filtra gli arrivi di domani e li invia alla reception. Passo passo, con codice."
date: 2026-11-26
category: api
tags: [n8n, automazione, workflow, little hotelier, api, arrivi, reception, no-code]
keywords: [n8n little hotelier, automazione hotel n8n, automazione little hotelier n8n, workflow api hotel n8n, email giornaliera arrivi automazione hotel, n8n http request api hotel, automazione reception hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Elenco giornaliero degli arrivi in Hotelier Tools con gli ospiti attesi al check-in di oggi, le loro tipologie di camera e i badge di stato"
faq:
  - q: "Devo scrivere codice per usare n8n con Little Hotelier?"
    a: "Non molto. Il nodo HTTP Request esegue la chiamata API senza codice. Questo workflow usa un breve nodo Code per il filtro, che puoi fare anche con i nodi If e Filter integrati di n8n."
  - q: "Quale endpoint API chiama il workflow?"
    a: "GET /reservations con startDate e endDate impostati su domani, più status=confirmed. Richiede il permesso reservations.view sulla chiave."
  - q: "Dove conservo la chiave API in n8n?"
    a: "In una credenziale n8n di tipo Header Auth, con il nome Authorization e il valore Bearer seguito dalla tua chiave htk_. Non digitare la chiave nel nodo stesso, perché il nodo è visibile a chiunque possa modificare il workflow."
  - q: "Il workflow invierà messaggi agli ospiti?"
    a: "Non in questa versione. Legge solo le prenotazioni e invia email al tuo team. Aggiungere un messaggio agli ospiti è un passaggio separato che richiede una sua approvazione."
  - q: "E se la chiamata API fallisce alle 7 del mattino?"
    a: "Attiva Retry On Fail per il nodo HTTP Request con una breve attesa e aggiungi un ramo di errore che ti invii via email il codice dell'errore. Un workflow che fallisce in silenzio è peggio di uno in ritardo."
---

La maggior parte delle reception inizia la giornata con la stessa domanda: chi arriva oggi o domani, e di cosa ha bisogno? Questo tutorial costruisce un workflow in [n8n](https://n8n.io) che ogni mattina interroga l'API di Hotelier Tools, tiene gli arrivi confermati di domani e invia l'elenco al team via email. Richiede circa 20 minuti, usa solo l'endpoint delle prenotazioni e funziona senza che tu apra la dashboard.

Ti servono un'istanza n8n (cloud o self-hosted), una chiave API di Hotelier Tools con `reservations.view` e un nodo email che già usi. Per la chiave segui [autenticazione API](/blog/hotel-api-authentication-api-keys).

## Cosa fa il workflow

1. **Schedule Trigger** si attiva alle 07:00 ogni giorno.
2. **HTTP Request** chiama `GET /reservations` per domani con `status=confirmed`.
3. **Code** tiene solo le righe il cui check-in è domani e formatta un breve elenco.
4. **Send Email** invia l'elenco alla reception.

## Passo 1: conserva la chiave come credenziale

1. In n8n apri **Credentials, Create credential** e scegli **Header Auth**.
2. Nome: `Hotelier Tools`.
3. Nome dell'header: `Authorization`.
4. Valore dell'header: `Bearer htk_YOUR_KEY`.

Salvare la chiave come credenziale la tiene fuori dal nodo, fuori dai workflow esportati e fuori dai log che le persone vedono quando modificano il flusso.

## Passo 2: la programmazione

Aggiungi uno **Schedule Trigger** con la regola "ogni giorno alle 07:00" nel fuso orario del tuo hotel. Imposta anche il fuso orario del workflow nelle sue impostazioni, così 07:00 significa ora locale.

## Passo 3: il nodo HTTP Request

Aggiungi un nodo **HTTP Request** dopo il trigger:

| Impostazione | Valore |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type, poi Header Auth, poi **Hotelier Tools** |
| Send Query Parameters | On |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

In **Settings** di questo nodo, attiva **Retry On Fail** con tre tentativi e un'attesa di 60 secondi. Così un breve intoppo di Little Hotelier non blocca l'email del mattino.

Esegui il nodo una volta. L'output ha i campi `success`, `count` e `data`, e le prenotazioni sono in `data`. Ogni prenotazione ha `guestName`, `status`, `checkIn`, `checkOut`, `roomType` e `totalAmount`. Controlla il tuo output, perché lo schema dice che la sua forma può variare.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Elenco giornaliero degli arrivi in Hotelier Tools con nomi degli ospiti, tipologie di camera e badge di stato per gli ospiti attesi al check-in di oggi" caption="Gli stessi arrivi che invierai via email da n8n, mostrati nella dashboard così puoi confrontare i conteggi per un giorno." path="/daily-lists"}
::

## Passo 4: filtra in un nodo Code

Aggiungi un nodo **Code** in modalità "Run Once for All Items" e incolla questo:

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

Due dettagli contano qui. Il filtro confronta `checkIn` come semplice stringa `YYYY-MM-DD`, quindi non ci sono sorprese di fuso orario. E un giorno senza arrivi invia comunque un'email, che dice al team che il workflow è stato eseguito.

## Passo 5: invia l'email

Aggiungi un nodo **Send Email** (oppure Gmail, Outlook o Slack, quello che il team legge). Associa:

- **To:** l'indirizzo della tua reception
- **Subject:** `{{ $json.subject }}`
- **Text:** `{{ $json.body }}`

Invia una prova a te stesso, poi attiva il workflow.

## Errori e cosa tenere d'occhio

- **401 Unauthorized.** La credenziale è sbagliata o la chiave è stata revocata. Crea una nuova chiave e aggiorna la credenziale, non i nodi.
- **403 con `permission_denied`.** La chiave non ha `reservations.view`. Leggi `data.permission` nel corpo dell'errore.
- **429.** Troppe chiamate in un minuto. Un workflow una volta al giorno non dovrebbe mai arrivarci, quindi controlla che nessun altro script condivida l'IP.
- **Zero righe in un giorno intenso.** Controlla che lo stato della prenotazione sia `confirmed` e non altro. Conferma anche la finestra di date nell'output.

Aggiungi un workflow **Error Trigger** che ti invii un'email quando questo fallisce. Un elenco del mattino che non arriva è facile da non notare.

## Migliorarlo, senza renderlo rischioso

- Aggiungi una seconda email per le partenze della mattina dopo, con lo stesso schema usando `checkOut`.
- Invia l'elenco a Slack invece che via email con lo stesso output del nodo Code.
- Mantieni il workflow di sola lettura. Un messaggio agli ospiti o una modifica a una prenotazione dovrebbe essere un passaggio separato e deliberato, con l'approvazione di una persona.

Per gli altri modi di collegare n8n, leggi [n8n e Little Hotelier: collegare l'API e il server MCP](/blog/n8n-little-hotelier-api-mcp-connect). Per i dettagli della chiamata, vedi [elencare le prenotazioni con il codice](/blog/hotel-api-list-reservations-code).

## Riepilogo

- Schedule, HTTP Request, Code, Email: quattro nodi.
- La chiave vive in una credenziale Header Auth, mai in un nodo.
- Filtra su `checkIn` come stringa di data e invia un'email anche quando l'elenco è vuoto.
- Attiva i tentativi ripetuti e un workflow di errore, poi mantienilo di sola lettura.
