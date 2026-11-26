---
title: "API REST di Hotelier Tools: la specifica OpenAPI, ogni gruppo di endpoint e come chiamarla"
seoTitle: "API REST e specifica OpenAPI di Hotelier Tools (2026)"
description: "Specifica API di Hotelier Tools: 205 percorsi, 244 operazioni in 27 gruppi, autenticazione Bearer con chiavi htk_, codici di errore, limiti e esempi curl."
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, sviluppatori, riferimento]
keywords: [api hotelier tools, hotelier tools openapi, hotelier tools openapi json, riferimento api rest little hotelier, endpoint api little hotelier, little hotelier openapi, specifica openapi api hotel, autenticazione api little hotelier, limite di richieste api little hotelier]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Pagina di riferimento dell'API REST in Hotelier Tools con l'elenco dei gruppi di endpoint con i relativi metodi e percorsi, e una sezione di esplorazione interattiva sotto"
faq:
  - q: "Dov'è la specifica OpenAPI di Hotelier Tools?"
    a: "All'indirizzo https://dashboard.hotelier.tools/api/v1/openapi.json. È OpenAPI 3.0.3, con titolo Hotelier Tools API, versione 1.0.0, e può caricarla in Swagger UI, Postman, Insomnia o in qualsiasi generatore di codice."
  - q: "Come mi autentico all'API di Hotelier Tools?"
    a: "Invii Authorization: Bearer htk_YOUR_KEY. Crei la chiave in Developer, API & MCP, API Keys. Una chiave agisce su una sola struttura, come la persona che l'ha creata, con il ruolo attuale di quella persona. Solo /health, /openapi.json e GET /methods sono pubblici."
  - q: "Che cosa significano i codici di stato?"
    a: "401 significa che la chiave manca o non è valida. 403 significa che il Suo ruolo non consente l'operazione (data.code è permission_denied). 402 significa che il piano non include la funzionalità. 409 account_mismatch significa che la chiave appartiene a un'altra struttura. 429 è il limite di richieste. Legga data.code anziché il messaggio."
  - q: "Qual è il limite di richieste?"
    a: "100 richieste al minuto per indirizzo IP. Le risposte contengono X-RateLimit-Limit, X-RateLimit-Remaining e X-RateLimit-Reset. Un 429 include anche Retry-After."
  - q: "Posso creare prenotazioni tramite l'API?"
    a: "Sì, con POST /reservations, che richiede reservations.edit. Se la risposta è 502 con create_uncertain, la prenotazione potrebbe già esistere, quindi verifichi prima di inviare di nuovo la richiesta."
  - q: "L'API è stabile?"
    a: "È in beta. La specifica e l'elenco dei metodi possono cambiare, quindi leghi la Sua integrazione a una data e controlli la specifica prima di ogni rilascio. Non esiste ancora una chiave sandbox pubblica né un SDK ufficiale."
---

L'API REST di Hotelier Tools offre alla Sua struttura Little Hotelier un'interfaccia JSON su HTTPS. La sua descrizione OpenAPI pubblica si trova all'indirizzo **https://dashboard.hotelier.tools/api/v1/openapi.json**. Elenca **205 percorsi e 244 operazioni** in **27 gruppi**, con 84 tipi di dati con nome. Questa pagina spiega come è organizzata la specifica, come autenticarsi, cosa significano gli errori e come effettuare la prima chiamata.

Se desidera solo la versione breve, legga prima [Little Hotelier ha un'API?](/blog/little-hotelier-api). Per il lato IA, veda [che cos'è un server MCP](/blog/what-is-mcp-server-hotels) e [la guida alla configurazione di MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode).

::callout{type="note" title="API indipendente, non una API ufficiale di SiteMinder"}
Hotelier Tools non è affiliato né approvato da SiteMinder o Little Hotelier. L'API usa l'accesso a Little Hotelier della Sua struttura. Il suo stato è beta, e la specifica indica che `/api/v1` appartiene alla funzionalità API & MCP del piano Pro. Controlli i prezzi prima di costruirvi sopra.
::

## Dove trovare la specifica

- **OpenAPI JSON:** `https://dashboard.hotelier.tools/api/v1/openapi.json`. Versione 3.0.3, titolo "Hotelier Tools API", versione 1.0.0, contatto di supporto support@hotelier.tools.
- **Server:** la specifica elenca `https://dashboard.hotelier.tools/api/v1` come produzione e `/api/v1` come server relativo per l'host corrente.
- **Esploratore interattivo:** la pagina API REST in Developer, **REST API & Swagger** (`/developer/rest-api`), con modelli di codice.

Importi il JSON in Swagger UI, Postman, Insomnia o in un generatore di codice a Sua scelta. La specifica è anche l'elenco più preciso dei parametri, perché questo articolo non ripete ogni campo.

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="Pagina REST API e Swagger della demo Hotelier Tools: avviso di istanza demo, riquadro di autorizzazione rapida per un token Bearer, URL base https://demo.hotelier.tools/api/v1 e modelli di codice per cURL, JavaScript, Python e PowerShell" caption="La pagina REST API nella demo: incolla una chiave in Autorizzazione rapida per provare l'esploratore, o copia un modello di codice." path="/developer/rest-api" width="1568" height="744"}
::

## Autenticazione

Ogni endpoint, tranne `GET /health`, `GET /openapi.json` e `GET /methods`, richiede un token Bearer. Sono accettati due tipi:

- **Chiave API**, che inizia con `htk_`, inviata come `Authorization: Bearer htk_xxxxxxxx`. Ne crei una in **Developer > API & MCP > API Keys**. Può avere fino a 10 chiavi.
- **JWT di Supabase** da una sessione del browser, usato dalla dashboard di Hotelier Tools stessa.

Una chiave è legata a una sola struttura e agisce come la persona che l'ha creata, con il **ruolo attuale** di quella persona. Tre conseguenze contano nella pratica:

1. Una chiave della reception può fare ciò che la reception può fare, e niente di più.
2. Se una persona viene rimossa dal team, le sue chiavi smettono di funzionare alla richiesta successiva.
3. Non si invia alcun header della struttura. Una chiave di un'altra struttura restituisce `409 account_mismatch`.

Ogni operazione indica ciò che richiede, sia nella descrizione ("Access") sia in un'estensione `x-permission`. Alcuni esempi sono `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` e `invoice_links.manage`. La specifica rimanda a un documento dei permessi nel progetto, in modo da poter vedere quale ruolo ha quale permesso.

Conservi la chiave in una variabile d'ambiente, non in un file di cui fa il commit:

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="Pagina API keys della demo Hotelier Tools: guida in quattro passaggi, modulo per generare una nuova chiave con campo nome e pulsante, ed elenco delle chiavi attive" caption="Dai a ogni chiave il nome dello strumento che la usa. La chiave viene mostrata una sola volta, alla creazione, e puoi revocarla in qualsiasi momento." path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Errori

Gli errori condividono un'unica forma:

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

Legga `data.code`, non la frase, perché la frase può cambiare. I codici di stato che hanno un significato:

| Stato | Significato |
|---|---|
| 400 | Richiesta errata o parametro mancante |
| 401 | La credenziale manca o non è valida. Solo questo stato ha questo significato. |
| 402 | Il piano non lo include (`plan_blocked`), oppure tutti i posti sono occupati (`seat_limit`). Solo dove il server applica i piani. |
| 403 | Il Suo ruolo non ha il permesso (`permission_denied`, con `data.permission`), oppure l'azione spetta solo al proprietario |
| 404 | Non trovato. Un record di un'altra struttura ottiene la stessa risposta. |
| 409 | Lo stato attuale lo rifiuta, per esempio `already_member` o `link_closed`, oppure `account_mismatch` per una chiave di un'altra struttura |
| 422 | Parametri di query non validi |
| 423 | L'accesso a Little Hotelier è sospeso per questa struttura dopo accessi falliti (`lh_frozen`). Non è stato tentato nulla. |
| 429 | Limite di richieste raggiunto. Rispetti `Retry-After`. |
| 500 | Errore inatteso lato server |
| 502 | Little Hotelier non ha risposto (`lh_unavailable`), oppure un'email non è partita (`email_failed`, nulla è cambiato). Per `POST /reservations`, `create_uncertain` significa che la prenotazione potrebbe esistere, quindi verifichi prima di inviare di nuovo. |
| 503 | Il server non può farlo ora, per esempio il servizio email è fuori uso (`invite_email_failed`) |

La specifica definisce queste come risposte condivise: BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway e ServiceUnavailable.

## Limite di richieste

Il limite è di **100 richieste al minuto per indirizzo IP**. Ogni risposta contiene:

- `X-RateLimit-Limit`: il Suo massimo
- `X-RateLimit-Remaining`: chiamate rimaste nella finestra
- `X-RateLimit-Reset`: quando la finestra si azzera

Quando lo raggiunge, riceve `429` con `Retry-After`. Raggruppi le letture, per esempio un `GET /reservations` per finestra di date, non una chiamata per prenotazione.

## I gruppi di endpoint

La tabella elenca ogni gruppo della specifica, il numero di operazioni e ciò che copre. I conteggi sono operazioni, non percorsi.

| Gruppo | Op. | Cosa copre |
|---|---|---|
| Reservations | 24 | Elencare, creare, leggere e modificare prenotazioni, fatture e la giornata della reception |
| Methods | 26 | Metodi di Little Hotelier rilevati automaticamente, eseguiti per nome |
| Received invoices | 19 | Fatture dei fornitori: caricamento, lettura con IA, stato, esportazione per il commercialista |
| Guest invoice links | 23 | Link che permettono agli ospiti di compilare i dati di fatturazione, e revisione di ciò che inviano |
| Team | 12 | Membri, inviti, ruoli personalizzati e registro di controllo del team |
| Property | 13 | Dati della struttura, nomi, profilo per gli ospiti e traduzioni IA, pubblicati su Little Hotelier |
| INE survey | 13 | Scheda della struttura, report di occupazione salvati, validazione e invio all'INE |
| Invoice on leave | 8 | Fatturazione automatica: adesione, attività giornaliera e relativo riepilogo |
| Payment reminders | 8 | Regole dei promemoria, anteprime, invii e un registro |
| Promo codes | 11 | Codici promozionali del sito, anteprime, scritture con registro, pausa e ripresa |
| Invoice issuers | 11 | Emittenti di fatture, loghi e fatturazione di un soggiorno a nome di un'altra società |
| Guest register | 10 | Arrivi, stato del registro di pubblica sicurezza e link di check-in |
| Emails you receive | 5 | Email del team, relativa revisione con IA e iscrizioni |
| Guest messaging | 6 | Posta in arrivo degli ospiti, conversazioni sulle prenotazioni e risposte |
| Availability queue | 6 | Attesa per le date esaurite: coda, esecuzione immediata e impostazioni |
| Automated checks | 5 | Problemi rilevati dai controlli, risoluzione, nuovo controllo ed eliminazione |
| Do-not-rebook list | 5 | Lista di sorveglianza degli ospiti e verifiche rispetto a una prenotazione |
| Hotel mailbox | 6 | L'indirizzo di fatturazione che riceve la posta dei fornitori |
| Payments | 7 | Link di pagamento, impostazioni del prepagamento OTA |
| Expedia payments | 5 | Soggiorni Expedia Collect e richieste di pagamento |
| Price recommendations | 4 | Prezzi consigliati, ricalcolo, applicazione e registro dei prezzi |
| Competitor prices | 4 | Prezzi dei concorrenti, parità dei canali e richieste di scraping |
| Pricing | 3 | Regole di prezzo e prezzi con inventario |
| Extra beds | 4 | Impostazioni dei letti aggiuntivi e arrivi che richiedono un letto o una culla |
| Scheduled tasks | 3 | Attività in background: controllo, pianificazione, pausa ed esecuzione immediata |
| Guests | 1 | Cercare ospiti per nome, telefono, email o riferimento di prenotazione |
| Account | 1 | Chi è la persona per cui agisce la chiave e dove |
| System | 1 | Verifica dello stato (pubblica) |

### Alcune chiamate da cui iniziare

- `GET /reservations?startDate=&endDate=&status=&limit=`: finestra di check-in, fino a 100 per chiamata (predefinito 50). Richiede `reservations.view`.
- `GET /reservations/{id}`: una prenotazione tramite ID numerico o UUID.
- `GET /reservations/{id}/invoices` e `POST /reservations/{id}/invoices`: leggere il riepilogo delle fatture, oppure generarne una. La generazione richiede `invoicing.issue`, e il suo corpo accetta i flag `force` e `send`. `send` invia un'email all'ospite, quindi lo usi con cautela.
- `GET /reservations/{id}/invoices/{invoiceId}/download`: il PDF di una fattura.
- `GET /prices?startDate=&endDate=`: prezzi e inventario per un intervallo di date (entrambe obbligatorie).
- `GET /guests?query=`: ricerca tra nome, telefono, email e riferimento di prenotazione, con paginazione.
- `GET /room-types?startDate=`: tipologie di camera e relativo inventario a partire da una data di inizio.
- `GET /methods` e `POST /methods/{methodName}`: scoprire ed eseguire i metodi di Little Hotelier. `GET /methods` è pubblico, quindi un client IA può elencarli senza una chiave.

Lo schema `Reservation` è descritto come "shape may vary" e contiene `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` o `no_show`), `checkIn`, `checkOut`, `roomType` e `totalAmount`. Controlli la risposta reale per ogni campo che Le serve.

## Scritture e a cosa fare attenzione

Le chiamate di lettura non modificano nulla. Le chiamate di scrittura modificano dati reali in Little Hotelier:

- Creare una fattura è ripetibile: ogni `POST /reservations/{id}/invoices` può crearne un'altra. Legga prima il riepilogo.
- Le email agli ospiti e al team sono reali. Le operazioni `send`, `email` e `submit-ine` recapitano messaggi o pratiche.
- Le scritture sui prezzi, come `POST /price-recommendations/apply`, cambiano ciò che pagano gli ospiti.
- I link di pagamento e i promemoria possono raggiungere gli ospiti.

Usi gli endpoint `preview` dove esistono (promemoria di pagamento, codici promozionali, offerte con link di fatturazione), e riservi il flag `force` ai casi in cui una persona ha letto l'avviso.

## Verifiche rapide nel codice

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## Riepilogo

- La specifica si trova all'indirizzo `https://dashboard.hotelier.tools/api/v1/openapi.json`: OpenAPI 3.0.3, 205 percorsi, 244 operazioni, 27 gruppi.
- Si autentichi con `Authorization: Bearer htk_...`. La chiave agisce come il suo creatore, con il suo ruolo attuale.
- Negli errori legga `data.code`. 401 è autenticazione, 403 è permesso, 402 è piano.
- Il limite è di 100 richieste al minuto per IP, con `Retry-After` su 429.
- Le scritture modificano dati reali, quindi usi i passaggi di anteprima e conferma.
- L'API è in beta. Leghi il Suo codice a una data e ricontrolli la specifica prima di ogni rilascio.
