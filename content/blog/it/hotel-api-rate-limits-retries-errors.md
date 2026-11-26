---
title: "Limiti di frequenza e tentativi dell'API hotel: gestire 429, 502 e create_uncertain senza duplicare le prenotazioni"
seoTitle: "Limiti di frequenza API hotel: gestire 429 e 502 (2026)"
description: "L'API di Hotelier Tools consente 100 richieste al minuto per IP. Leggi gli header dei limiti, rallenta su 429 e riprova in sicurezza dopo create_uncertain."
date: 2026-11-26
category: api
tags: [api, limite di frequenza, tentativi, errori, affidabilità, little hotelier, codice]
keywords: [limite richieste api hotel, limite richieste api little hotelier, api 429 retry after, logica di retry api hotel, create_uncertain prenotazione api, gestione errori api hotel, api prenotazioni idempotente, limite di frequenza hotelier tools]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Pagina di riferimento della REST API in Hotelier Tools con la tabella dei gruppi di endpoint ed esempi di codice per la gestione degli errori"
faq:
  - q: "Qual è il limite di frequenza dell'API di Hotelier Tools?"
    a: "100 richieste al minuto per indirizzo IP. Ogni risposta contiene gli header X-RateLimit-Limit, X-RateLimit-Remaining e X-RateLimit-Reset. Un 429 contiene anche Retry-After."
  - q: "Cosa devo fare quando ricevo un 429?"
    a: "Attendi il numero di secondi indicato in Retry-After, poi riprova. Non riprovare subito in un ciclo. Riduci il numero di chiamate raggruppandole per finestre di date."
  - q: "Cosa significa create_uncertain su POST /reservations?"
    a: "Un 502 con create_uncertain significa che Little Hotelier potrebbe aver creato la prenotazione anche se la chiamata è fallita. Cerca la prenotazione prima di inviare di nuovo la stessa richiesta, altrimenti rischi di creare un duplicato."
  - q: "È sicuro riprovare una POST fallita?"
    a: "Non in automatico. Le richieste GET si possono ripetere senza rischi. Una POST che crea o invia qualcosa richiede prima un controllo, come leggere il riepilogo, l'elenco o la prenotazione."
  - q: "Cosa significa una risposta 423?"
    a: "L'accesso a Little Hotelier è in pausa per la struttura dopo ripetuti login falliti (lh_frozen). Non è stato tentato nulla, quindi riprovare non serve finché il login non viene corretto."
---

La maggior parte dei bug nelle integrazioni non riguarda il percorso felice. Emergono quando l'API dice "rallenta" o "non sono riuscita a raggiungere l'altro sistema" nel mezzo di un'attività. Questa guida spiega il limite di frequenza di Hotelier Tools, come rallentare su 429 e come riprovare dopo un 502 senza creare una seconda prenotazione.

Gli esempi usano Node.js 22+. Per la tabella completa degli errori vedi il [riferimento della REST API](/blog/hotelier-tools-openapi-rest-api-reference).

## Il limite

Il limite è di **100 richieste al minuto per indirizzo IP**. Gli header ti dicono a che punto sei:

- `X-RateLimit-Limit`: il tuo tetto per la finestra
- `X-RateLimit-Remaining`: chiamate rimaste
- `X-RateLimit-Reset`: quando la finestra si azzera

Se lo superi ricevi `429`, con `Retry-After` in secondi. Il limite è per IP, quindi un server che esegue dieci script attraverso un solo indirizzo condivide un unico budget.

## Leggi gli header a ogni chiamata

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

## Rallenta su 429

Usa `Retry-After` quando c'è e ripiega sul backoff esponenziale quando manca. Limita il numero di tentativi, così un'attività rotta si ferma invece di girare a vuoto.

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

Usa questo wrapper solo per le letture. Riprovare una lettura è sicuro. Riprovare una scrittura richiede i controlli qui sotto.

## Riprova in sicurezza: GET contro POST

| Tipo di chiamata | Si può ripetere? | Cosa fare prima di riprovare |
|---|---|---|
| `GET` (elenchi, letture, download) | Sì | Riprova semplicemente con il backoff |
| `POST` che crea qualcosa (`/reservations`, fatture, link di pagamento) | Non alla cieca | Cerca prima l'oggetto |
| `POST` che invia (email, messaggi agli ospiti, invii a enti) | No | Controlla il registro o la posta in uscita prima di reinviare |
| `POST /price-recommendations/apply` e altre scritture sui prezzi | No | Leggi il valore attuale e il registro dei prezzi |

## Il caso pericoloso: create_uncertain

Quando `POST /reservations` restituisce `502` con `create_uncertain`, il server non è riuscito a confermare se Little Hotelier abbia creato la prenotazione. La prenotazione potrebbe esistere. Inviare di nuovo lo stesso corpo può creare un duplicato.

La sequenza sicura:

1. Fermati. Non reinviare la richiesta.
2. Cerca la prenotazione con `GET /guests?query=` usando nome, email o telefono dell'ospite, oppure elenca le prenotazioni per la finestra di check-in.
3. Se la trovi, registra l'ID e prosegui.
4. Se non la trovi dopo una breve attesa, creala un'altra volta e registra entrambi i tentativi.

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

## Altri codici di stato che richiedono una risposta diversa

- **423 `lh_frozen`.** L'accesso a Little Hotelier è in pausa per la struttura dopo login falliti. Non è stato tentato nulla. Riprovare in un ciclo può allungare il blocco. Correggi il login nella pagina Credenziali.
- **502 `lh_unavailable`.** Little Hotelier non ha risposto. La scrittura non è avvenuta. Rallenta e riprova, come per le letture.
- **503.** Il servizio non può eseguire l'operazione ora, per esempio perché un provider di email è fuori servizio. Riprova più tardi.
- **402 o 403.** Piano o permesso. Riprovare non cambierà la risposta.

## Progettare attività che si comportano bene

- **Distribuisci il lavoro.** Un'attività che fa 300 letture in un minuto raggiungerà il 429. Eseguila per finestre, come descritto in [elencare le prenotazioni con il codice](/blog/hotel-api-list-reservations-code).
- **Registra ogni scrittura.** Conserva la richiesta, lo stato della risposta e il codice dati. Ti serve quando compare `create_uncertain`.
- **Un'attività per scopo.** Un report notturno e una dashboard in tempo reale non devono condividere lo stesso ciclo.
- **Fermati su 401 e 403.** Sono problemi di configurazione. Il backoff non li risolve e li nasconde soltanto.

## Riepilogo

- 100 richieste al minuto per IP. Leggi `X-RateLimit-Remaining` e rispetta `Retry-After`.
- Rallenta e riprova liberamente le letture; controlla prima di riprovare qualsiasi cosa che crea o invia.
- `create_uncertain` significa: cerca prima, poi decidi. Non reinviare mai alla cieca.
- 401, 402, 403 e 423 non sono problemi da riprovare. Correggi la causa.

Correlati: [autenticazione ed errori delle chiavi](/blog/hotel-api-authentication-api-keys) e [fatture tramite API](/blog/hotel-api-invoices-pdf-download).
