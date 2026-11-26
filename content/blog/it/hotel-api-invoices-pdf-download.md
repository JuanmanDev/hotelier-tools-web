---
title: "Fatture dell'hotel tramite API: leggere il riepilogo, generare una fattura e scaricare il PDF (con codice)"
seoTitle: "Fatture hotel via API: genera e scarica il PDF (codice)"
description: "Leggi il riepilogo fatture di una prenotazione, genera una fattura in sicurezza e scarica il PDF con l'API di Hotelier Tools. Codice curl e Node.js incluso."
date: 2026-11-26
category: api
tags: [api, fatture, pdf, prenotazioni, codice, little hotelier, contabilità]
keywords: [api fatture hotel, api fatture little hotelier, scaricare pdf fattura hotel api, generare fattura api hotel, automazione fatturazione hotel, endpoint pdf fattura prenotazione, api fatture hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "Fattura al check-out in Hotelier Tools con il passaggio di emissione della fattura per una prenotazione, i dati dell'ospite e l'opzione di scaricamento della fattura"
faq:
  - q: "Quale endpoint mostra le fatture di una prenotazione?"
    a: "GET /reservations/{id}/invoices restituisce il riepilogo delle fatture di quella prenotazione. Leggilo prima di generare qualsiasi cosa."
  - q: "Come genero una fattura tramite l'API?"
    a: "POST /reservations/{id}/invoices. Richiede il permesso invoicing.issue. Ogni chiamata può creare un'altra fattura, quindi leggi prima il riepilogo."
  - q: "Come scarico il PDF?"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download restituisce il PDF di una fattura. Invia l'header Authorization e salva i byte della risposta in un file."
  - q: "Cosa fa il flag send?"
    a: "Invia la fattura all'ospite via email. Lascialo disattivato nei test e negli script, a meno che l'ospite debba ricevere subito il documento."
  - q: "A cosa serve il flag force?"
    a: "Ignora un avviso mostrato dal server, come un possibile duplicato. Usalo solo dopo che una persona ha letto l'avviso."
---

Le fatture sono il punto in cui un errore con l'API costa di più. Una chiamata ripetuta può creare un secondo documento, e un flag `send` invia un'email a un ospite. Questa guida mostra come leggere il riepilogo di una fattura, generarne una e scaricare il PDF, con i controlli che rendono il processo sicuro. Gli esempi usano curl e Node.js 22+.

Parti da una chiave con il permesso `invoicing.issue` per generare e `reservations.view` per leggere. Vedi [autenticazione API](/blog/hotel-api-authentication-api-keys).

## Passo 1: leggi prima il riepilogo

Leggi sempre prima di scrivere. Il riepilogo mostra cosa esiste già per la prenotazione.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Se la prenotazione ha già una fattura, fermati lì, a meno che tu abbia un motivo per crearne un'altra. L'endpoint di scrittura non fa il controllo al posto tuo.

## Passo 2: genera una fattura, senza inviarla

```js [generate-invoice.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = {
  Authorization: `Bearer ${process.env.HT_API_KEY}`,
  "Content-Type": "application/json",
};
const reservationId = process.argv[2];
if (!reservationId) throw new Error("Usage: node generate-invoice.mjs <reservationId>");

// 1. Read the summary.
const summaryRes = await fetch(`${BASE}/reservations/${reservationId}/invoices`, { headers: H });
const summary = await summaryRes.json();
if (!summaryRes.ok) throw new Error(`summary ${summaryRes.status} ${summary.data?.code ?? ""}`);
console.log("Existing invoices:", JSON.stringify(summary).slice(0, 500));

// 2. Generate, without sending the guest an email.
const res = await fetch(`${BASE}/reservations/${reservationId}/invoices`, {
  method: "POST",
  headers: H,
  body: JSON.stringify({ send: false }),
});
const body = await res.json();
if (res.status === 402) throw new Error(`Plan does not include invoicing: ${body.data?.code}`);
if (res.status === 403) throw new Error(`Role lacks ${body.data?.permission}`);
if (!res.ok) throw new Error(`generate ${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`);
console.log("Created:", JSON.stringify(body).slice(0, 500));
```

Il corpo accetta i flag `force` e `send`. Tienili entrambi disattivati negli script. Usa `send: true` solo quando l'ospite deve ricevere la fattura subito, e solo dopo che una persona ha approvato quel flusso di lavoro.

## Passo 3: scarica il PDF

Il download richiede `invoicing.view`. Usa l'ID della fattura preso dal riepilogo o dalla risposta di generazione. Salva i byte in un file invece di stamparli.

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

Se il file contiene JSON, la chiamata è fallita. Aprilo in un editor di testo e leggi `data.code`.

## Esportazione in blocco per il commercialista

Per un mese di fatture, cicla sulle prenotazioni che già conosci, non su ogni prenotazione della struttura. Fai una pausa tra le chiamate e tieni un registro di ciò che hai creato, così una nuova esecuzione non duplica i documenti.

```js [batch-download.mjs]
import { writeFile } from "node:fs/promises";

const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = { Authorization: `Bearer ${process.env.HT_API_KEY}` };

async function downloadInvoice(reservationId, invoiceId) {
  const res = await fetch(`${BASE}/reservations/${reservationId}/invoices/${invoiceId}/download`, { headers: H });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`${reservationId}/${invoiceId}: ${res.status} ${body.data?.code ?? ""}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  await writeFile(`invoices/${reservationId}-${invoiceId}.pdf`, bytes);
}

// Example pairs; in practice load them from the summary calls above.
const pairs = [["123", "456"]];
for (const [r, i] of pairs) {
  await downloadInvoice(r, i);
  await new Promise((resolve) => setTimeout(resolve, 700)); // stay well under 100 requests per minute
}
```

Crea prima la cartella `invoices`, altrimenti la scrittura fallisce.

## Cosa può andare storto

- **Fatture duplicate.** Due script, o uno script e una persona, hanno generato per lo stesso soggiorno. Leggi il riepilogo prima di ogni chiamata di generazione.
- **Email agli ospiti per errore.** Aver lasciato `send` attivo in un test. Prova con una prenotazione tua, con `send` a false.
- **Emittente sbagliato.** Se usi emittenti di fattura per un'altra società, controlla prima l'emittente sulla prenotazione. Gli endpoint degli emittenti di fattura sono separati da questo percorso.
- **Errori di piano e di ruolo.** 402 significa che il piano non include la funzione. 403 significa che il tuo ruolo non ha `invoicing.issue`. Nessuno dei due è un bug nel tuo codice.

## Riepilogo

- Leggi il riepilogo prima di qualsiasi scrittura.
- `POST /reservations/{id}/invoices` crea un documento a ogni chiamata; tieni `send` e `force` disattivati negli script.
- `GET .../download` restituisce il PDF; controlla il tipo di file dopo averlo salvato.
- Procedi in blocco con pause e un registro, così le riesecuzioni non duplicano.

Correlati: [limiti di frequenza e tentativi](/blog/hotel-api-rate-limits-retries-errors) e la [guida alla fattura al check-out](/blog/send-invoice-to-guest-at-checkout) per il flusso nella dashboard.
