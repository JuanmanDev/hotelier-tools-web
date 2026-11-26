---
title: "Revisione AI delle email che riceve il tuo hotel: casella dell'hotel, API e cosa controllare di persona"
seoTitle: "Revisione AI delle email dell'hotel: casella e API (2026)"
description: "Come funziona la casella dell'hotel in Hotelier Tools, come l'AI smista la posta, come leggere i messaggi tramite API e cosa deve ancora decidere una persona."
date: 2026-11-26
category: ai
tags: [ai, email, casella hotel, operatività, api, automazione, gestione hotel]
keywords: [revisione email hotel ai, api casella hotel, smistamento email ai hotel, automazione posta hotel, elencare email hotel api, indirizzo email hotel fatture ai, email che riceve hotelier tools]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Elenco degli indirizzi email dell'hotel in Hotelier Tools con gli indirizzi che ricevono la posta dei fornitori e del team, ciascuno con uno stato e un menu di azioni"
faq:
  - q: "Cos'è la casella dell'hotel in Hotelier Tools?"
    a: "Un indirizzo dedicato alla tua struttura che riceve fatture dei fornitori e altra posta. Hotelier Tools elenca i messaggi tramite la sua API e la dashboard, e ogni messaggio riceve un esito come importato, duplicato o trattenuto."
  - q: "Cosa fa la revisione AI di una email?"
    a: "Legge il messaggio e fornisce un riassunto e una categoria suggerita, così il team vede prima la posta importante. Una persona decide comunque cosa farne."
  - q: "Posso leggere la posta dell'hotel da codice?"
    a: "Sì. GET /received-invoices/hotel-mail/messages elenca i messaggi ricevuti, con paginazione tramite nextCursor. La chiave richiede received_invoices.view."
  - q: "Posso cambiare l'indirizzo email dell'hotel?"
    a: "Sì, con POST /received-invoices/hotel-mail/rotate. È una scrittura, e i fornitori che usano ancora il vecchio indirizzo non raggiungeranno più la tua casella, quindi avvisa prima il team e i fornitori."
  - q: "L'AI risponde automaticamente a queste email?"
    a: "No. Revisione e suggerimenti non sono risposte. Inviare posta a fornitori o ospiti è un'azione separata che approva una persona."
---

Un hotel riceve più posta di quanta qualcuno voglia leggerne: fatture dei fornitori, avvisi di prenotazione, domande di aziende che vogliono venderti qualcosa e, ogni tanto, una vera emergenza. Hotelier Tools dà a ogni struttura un proprio indirizzo di ricezione, legge con l'AI ciò che arriva e rende la casella disponibile tramite la dashboard e l'API. Questa guida spiega come si incastrano i pezzi, come leggere la posta da codice e dove una persona deve ancora decidere.

Configurazione correlata: [la guida all'indirizzo email dell'hotel](/blog/hotel-email-address) e [fatture fornitori via email](/blog/supplier-invoices-by-email).

## Tre parti

1. **L'indirizzo.** Un indirizzo specifico della struttura che dai ai fornitori e a chi invia fatture. È un indirizzo di ricezione, quindi lo usi per la posta in entrata.
2. **La casella.** Un elenco dei messaggi arrivati, con il loro stato e il fornitore o mittente da cui provengono.
3. **La revisione AI.** Per le email del team, il sistema legge ogni messaggio e fornisce un breve riassunto e una categoria suggerita. La categoria ti aiuta a ordinare; non agisce.

## Leggere la casella da codice

Le rotte della casella dell'hotel si trovano sotto `received-invoices/hotel-mail` nella specifica e richiedono `received_invoices.view`.

| Chiamata | Cosa fa |
|---|---|
| `GET /received-invoices/hotel-mail` | Restituisce l'indirizzo della struttura, se è configurato e se uno vecchio è stato ritirato |
| `POST /received-invoices/hotel-mail/address` | Crea l'indirizzo per la struttura |
| `GET /received-invoices/hotel-mail/messages` | Elenca i messaggi ricevuti, dal più recente, con i filtri `limit` (fino a 100), `before` e `held` e un `nextCursor` per la paginazione |
| `POST /received-invoices/hotel-mail/rotate` | Sostituisce l'indirizzo (vedi sotto) |

Ogni messaggio ha i campi `receivedAt`, `source`, `purpose` (`inv`, `lh`, `bk` o `ex`), `fromAddress`, `fromName`, `subject`, `kind`, `outcome` (`imported`, `duplicate`, `held`, `failed`, `accepted`, `read` o `forwarded`) e un `reason` quando è applicabile.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=30"   -H "Authorization: Bearer $HT_API_KEY"
```

Il campo `fromAddress` è, nelle parole della specifica, "a claim, never proof of who sent it" (una dichiarazione, mai una prova di chi l'ha inviato). Un messaggio può mostrare il nome di un fornitore e provenire comunque da chiunque. Usa il mittente solo per ordinare la posta, mai per stabilire che un pagamento o un cambio di conto bancario sia autentico.

Un piccolo script di smistamento può raggruppare per mittente l'ultima pagina di messaggi, così il team vede per prime le fonti più grandi:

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

## A cosa serve bene la revisione AI

- **Ordinare.** Fatture, avvisi di prenotazione e spam finiscono in pile diverse.
- **Riassumere.** Una lunga email di un fornitore diventa due righe.
- **Individuare l'urgenza.** Un messaggio su un pagamento fallito o una strada chiusa può salire in cima.

A cosa non serve: decidere al posto tuo. Un riassunto può essere sbagliato e una categoria suggerita è un'ipotesi. Tieni il messaggio originale a un clic di distanza.

::callout{type="note" title="Revisione non significa risposta"}
La revisione AI non invia mai un messaggio. Rispondere a un fornitore o a un ospite è un'azione separata che una persona avvia e controlla.
::

## Cambiare l'indirizzo

L'endpoint rotate genera un nuovo indirizzo. Ogni fornitore che usa ancora quello vecchio non raggiungerà più la tua casella, quindi trattalo come un cambio di indirizzo postale:

1. Avvisa prima il team.
2. Comunica il nuovo indirizzo ai tuoi fornitori principali e a chi invia fatture.
3. Esegui la rotazione solo dopo che il punto 2 è in corso e, se puoi, tieni il vecchio indirizzo per un po'.

## Chi fa cosa

| Compito | AI | Persona |
|---|---|---|
| Raccogliere la posta in arrivo | Sì | Condivide l'indirizzo |
| Riassumere e categorizzare | Sì | Controlla tutto ciò che è importante |
| Decidere cosa fare | No | Sì |
| Rispondere a un fornitore o a un ospite | No | Sì |
| Cambiare l'indirizzo | No | Sì |

## Riepilogo

- Ogni struttura ha un indirizzo di ricezione; la posta arriva in un'unica casella.
- L'API elenca indirizzi e messaggi; controlla la specifica per percorsi e permessi esatti.
- L'AI fornisce riassunti e categorie solo come suggerimenti.
- Risposte e cambi di indirizzo sono decisioni delle persone.

Prossimo passo: [come l'AI legge le fatture dei fornitori](/blog/ai-read-supplier-invoices-api), oppure [l'autenticazione API](/blog/hotel-api-authentication-api-keys) per configurare la tua chiave.
