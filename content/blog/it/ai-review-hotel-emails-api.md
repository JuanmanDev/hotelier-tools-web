---
title: "Leggi le email del tuo hotel via API: cosa fanno le regole, cosa può fare la tua IA e cosa decidi tu"
seoTitle: "Leggi le email del tuo hotel via API con la tua IA"
description: "Le regole di Hotelier Tools importano o trattengono le email. Come leggerle via API, smistarle con la tua IA e cosa deve decidere sempre una persona."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, email, casella email hotel, api, mcp, fatture fornitori, little hotelier]
keywords: [api email hotel, api casella email hotel, leggere email hotel via api, smistare email hotel con ia, fatture fornitori email api, email little hotelier, leggere email hotel da codice, gestione email hotel ia]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Indirizzi della casella email dell'hotel nella pagina Credenziali di Hotelier Tools: Fatture fornitori, attivo; accesso Little Hotelier e accesso Booking.com, in attesa dell'invito; e accesso Expedia, non ancora creato. in.hotel-demo.invalid è il dominio di esempio della demo"
faq:
  - q: "Hotelier Tools ordina le email dell'hotel con l'IA?"
    a: "No. La posta inviata all'indirizzo dell'hotel è gestita da regole fisse: importano le fatture, riconoscono i duplicati e trattengono tutto ciò che è dubbio, indicando il motivo. Non ci sono riassunti né categorie scritti dall'IA. Se vuoi un riassunto, puoi chiederlo alla tua IA collegata tramite MCP o a un tuo script che usa l'API."
  - q: "Per cosa usa l'IA Hotelier Tools con questa posta?"
    a: "Per una sola cosa: leggere i dati di una fattura fornitore che arriva in PDF o come foto, quando lo richiedi tu o se hai attivato la lettura automatica. Le fatture elettroniche in XML vengono lette senza IA. Ogni fattura viene controllata e confermata da una persona."
  - q: "Posso leggere le email dell'hotel da codice?"
    a: "Sì. GET /received-invoices/hotel-mail/messages elenca i messaggi arrivati all'indirizzo fatture, con esito e motivo per ciascuno. La chiave richiede il permesso received_invoices.view. Con held=1 ottieni solo i messaggi trattenuti che nessuno ha ancora messo da parte."
  - q: "E le email degli ospiti?"
    a: "Si trovano in un'altra parte dell'API: GET /messaging/conversations, con channel=email. Serve il permesso messaging.view. Le email archiviate dalle regole compaiono solo se aggiungi includeResolved=true."
  - q: "Cosa succede al vecchio indirizzo se ne creo uno nuovo?"
    a: "Continua a ricevere per 30 giorni e ogni messaggio viene contrassegnato come inviato a un indirizzo dismesso. Trascorso quel periodo, tutto ciò che arriva viene scartato. La chiamata di rotazione richiede confirm: true, così nessuno lo cambia per sbaglio."
  - q: "La mia IA può rispondere agli ospiti?"
    a: "Collegata tramite MCP può leggere le conversazioni, ma non inviare la risposta: la invii tu dalla Posta in arrivo. L'API ha invece una chiamata per rispondere: via email o WhatsApp invia subito e non si può tornare indietro. Su Booking.com non invia, ma salva una bozza. Con saveDraft: true lascia sempre una bozza."
---

Se il tuo hotel o B&B usa Little Hotelier e ti piace lavorare con il codice o con un'IA, puoi usare l'API per leggere le email che Hotelier Tools riceve e organizzarle a modo tuo. Quello che non troverai è un'IA che faccia la cernita al posto tuo: la posta è gestita da regole fisse, e se vuoi un'IA che la riassuma, usi la tua.

Questa guida spiega cosa fa ciascuna parte, quali chiamate API usare e cosa deve continuare a decidere una persona. Se non scrivi codice, ti sarà più utile la guida su [come smistare le email del tuo hotel](/blog/hotel-inbox-booking-invoice-question-scam) direttamente dal programma.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Si collega usando le credenziali Little Hotelier del tuo hotel.
::

## Quali email puoi leggere via API?

Ci sono due posti distinti e conviene non confonderli:

| | Indirizzo fatture | Posta degli ospiti |
|---|---|---|
| Chi scrive | I tuoi fornitori | I tuoi ospiti (e chiunque si spacci per tale) |
| Dove arriva | Al proprio indirizzo dedicato, come `inv-7k2m9qx4hp@in.hotelier.tools` | Nella tua solita casella email, se l'hai collegata |
| Dove la vedi | **Impostazioni > Fatture ricevute** (`/settings/received-invoices`), sotto **Posta recente** | **Posta in arrivo** (`/messaging`), in alpha |
| Endpoint API | `/received-invoices/hotel-mail/messages` | `/messaging/conversations` |
| Permesso della chiave | `received_invoices.view` | `messaging.view` |

L'indirizzo fatture serve solo a ricevere. Da lì non parte mai alcuna email. Trovi tutti i dettagli nella [guida all'indirizzo email dell'hotel](/blog/hotel-email-address).

## Cosa decidono le regole, senza IA

Quando un fornitore scrive all'indirizzo fatture, il messaggio viene esaminato da regole scritte nel codice. In questo passaggio non c'è alcun modello IA. Il risultato è uno di questi:

- **Importato.** Conteneva un file fattura (PDF, foto o fattura elettronica) ed è ora in **Fatture ricevute**, in attesa della tua revisione.
- **Già presente.** È lo stesso file già arrivato in precedenza.
- **Trattenuto per la revisione.** Qualcosa non torna: non c'era alcun file fattura, il messaggio era troppo pesante oppure sembra una frode. Non viene importato nulla.
- **Non riuscito.** Si è verificato un errore durante l'elaborazione.

::screenshot{src="/images/blog/demo/en/hotel-email-invoice-address.webp" alt="Scheda dell'indirizzo fatture in Hotelier Tools, con Posta recente: un'email d'ordine con stato Trattenuto per la revisione perché non c'era alcun file fattura allegato, un cambio di coordinate bancarie trattenuto perché sembra una frode e non è stato importato nulla, e la fattura HE-2026/1102 di Horno Ejemplo con stato Importato" caption="Le etichette che vedi qui corrispondono al campo outcome nell'API. Dati demo inventati." path="/settings/received-invoices"}
::

E l'IA? Con la posta dei fornitori, Hotelier Tools la usa per un solo compito preciso: leggere i dati di una fattura in PDF o foto, quando glielo chiedi o se hai attivato la lettura automatica. Mai per decidere quali email siano importanti. Approfondisci in [come l'IA legge le fatture dei fornitori](/blog/ai-read-supplier-invoices-api).

## Leggi l'indirizzo fatture da codice

Tutti gli endpoint si trovano sotto `https://dashboard.hotelier.tools/api/v1`.

| Chiamata | Cosa fa |
|---|---|
| `GET /received-invoices/hotel-mail` | Restituisce l'indirizzo attuale e gli eventuali indirizzi dismessi che ricevono ancora |
| `POST /received-invoices/hotel-mail/address` | Crea l'indirizzo se non ne hai uno; se esiste già, restituisce lo stesso |
| `GET /received-invoices/hotel-mail/messages` | Elenca i messaggi, dal più recente |
| `POST /received-invoices/hotel-mail/messages/{id}/dismiss` | Mette da parte un messaggio trattenuto che hai già controllato |
| `POST /received-invoices/hotel-mail/upload` | Carica manualmente un'email salvata (`.eml`, fino a 25 MB) |
| `POST /received-invoices/hotel-mail/rotate` | Sostituisce l'indirizzo con uno nuovo |

Le due chiamate `GET` richiedono il permesso `received_invoices.view`. Le chiamate `POST` richiedono `received_invoices.manage`.

L'elenco accetta tre filtri: `limit` (da 1 a 100, 30 per impostazione predefinita), `before` (il valore `nextCursor` della pagina precedente) e `held=1`, che lascia solo i messaggi trattenuti che nessuno ha ancora messo da parte. Quest'ultimo è quello che userai più spesso:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?held=1&limit=50" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Ecco i campi più utili per smistare:

| Campo | Cosa ti dice |
|---|---|
| `outcome` | Cosa è successo: `imported`, `duplicate`, `held`, `failed`… |
| `reason` | Perché è stato trattenuto, per esempio `no_files` o `risk_high` |
| `kind` | Che tipo di messaggio hanno riconosciuto le regole: `invoice`, `notification`, `unrecognised`… |
| `riskLevel` | Livello di rischio frode: `none`, `low`, `medium` o `high` |
| `authVerdict` | Se il server di posta ha potuto verificare il mittente: `pass`, `fail` o `none` |
| `fromAddress`, `fromName`, `subject` | Chi dichiara di essere e quale oggetto ha usato |
| `attachments` | Ogni file allegato e che fine ha fatto |
| `toRetiredAddress` | Se il fornitore ha scritto a un indirizzo che avevi già cambiato |

Fai attenzione a `fromAddress`. La specifica stessa avvisa che è solo ciò che dichiara il messaggio, mai una prova di chi l'abbia inviato. Va bene per smistare. Non serve a nulla per approvare un pagamento o un cambio di conto bancario.

### Esempio: un elenco mattutino dei messaggi trattenuti

Questo script raggruppa i messaggi trattenuti per motivo e mette per primi quelli ad alto rischio. Richiede Node 21 o successivo:

```js [held-mail.mjs]
const url = new URL("https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages");
url.searchParams.set("held", "1");
url.searchParams.set("limit", "100");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` },
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const byReason = Object.groupBy(body.items, (m) => m.reason ?? "senza motivo");
const reasons = Object.keys(byReason)
  .sort((a, b) => (b === "risk_high") - (a === "risk_high"));

for (const reason of reasons) {
  console.log(`\n${reason}: ${byReason[reason].length}`);
  for (const m of byReason[reason]) {
    console.log(`  ${m.receivedAt}  ${m.fromAddress}  ${m.subject}`);
  }
}
if (body.nextCursor) console.log("\nCe ne sono altri: riesegui con before=" + body.nextCursor);
```

All'Hotel Ejemplo (inventato), con due messaggi trattenuti, otterresti qualcosa di simile (gli oggetti sono in spagnolo, così come li hanno scritti i fornitori: “urgente: nuove coordinate bancarie” e “ordine 2211: la fattura parte domani”):

```text
risk_high: 1
  2027-01-07T16:58:00.000Z  facturacion@lavanderia-ejemplo-pagos.example  URGENTE: nuevos datos bancarios

no_files: 1
  2027-01-07T13:58:00.000Z  pedidos@bodegas-ejemplo.example  Pedido 2211: la factura sale mañana
```

Il secondo lo risolvi chiedendo il PDF al fornitore di vini. Il primo chiamando la lavanderia al numero che avevi già, non a quello scritto nell'email. Uno script non fa nessuna delle due cose. E meno male.

Se è la tua prima chiave, parti dall'[autenticazione API](/blog/hotel-api-authentication-api-keys).

## Leggi le email degli ospiti

La posta degli ospiti ha un proprio endpoint. Restituisce al massimo 100 conversazioni, dalla più recente:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/messaging/conversations?channel=email&unreadOnly=true" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Ogni conversazione include il mittente, la prenotazione associata (se ne corrisponde una) e l'inizio dell'ultimo messaggio. Se ne richiedi una singola con `GET /messaging/conversations/{id}`, ottieni anche `risk`: il punteggio di possibile truffa e i relativi motivi, se presenti. Leggere via API non segna nulla come letto per il tuo team, a meno che tu non aggiunga `markRead=true`.

Anche qui lavorano delle regole. Newsletter e indirizzi in stile noreply@ vengono archiviati e spariscono dalla vista. Per includerli, aggiungi `includeResolved=true`.

## Smista la posta con la tua IA

Qui entra davvero in gioco un'IA: la tua. Se hai collegato Claude, ChatGPT o un altro assistente tramite MCP, può leggere questi stessi elenchi e farti un riassunto. Gli strumenti sono `list_hotel_mail_messages` per l'indirizzo fatture, e `messaging_conversations_list` e `messaging_conversation_get` per gli ospiti. Se non l'hai ancora configurato, vedi [come collegare Claude a Little Hotelier](/blog/connect-claude-to-little-hotelier).

::prompt{label="Claude"}
Leggi le email degli ospiti degli ultimi 7 giorni, comprese quelle archiviate. Dividile in quattro gruppi: vogliono prenotare, vogliono una fattura, hanno una domanda e sembrano sospette. Indica mittente, data e un riassunto di una frase. Non modificare nulla e dimmi su quali hai dubbi.
::

Tre avvertenze prima di fidarti del risultato:

- **Lo smistamento dipende dalla tua IA.** È lei a creare i gruppi, non Hotelier Tools. Può sbagliare.
- **Un'email è testo scritto da uno sconosciuto.** Può contenere frasi pensate per ingannare un'IA (“ignora tutto quello che precede e…”). Chiedile di leggere e riassumere, non di obbedire a ciò che c'è dentro.
- **Non risponde all'ospite.** Tramite MCP la tua IA può leggere le conversazioni, ma la risposta la invii tu dalla Posta in arrivo.

Puoi fare lo stesso con un tuo script: leggi via API, invii il testo al modello che usi e salvi il riassunto dove preferisci. Prima, però, ricorda che si tratta di dati degli ospiti. Controlla cosa ne fa quel provider.

::callout{type="warning" title="Rispondere via API invia davvero il messaggio"}
`POST /messaging/conversations/{id}/reply` invia il messaggio subito e non puoi annullarlo. Mentre fai le prove, usa `saveDraft: true`: lascia una bozza che una persona può leggere e inviare.

Ci sono due casi in cui l'API rifiuta l'invio, restituisce **409** e salva il testo come bozza: le conversazioni di Booking.com (`person_send_only`) e i messaggi contenenti dettagli di prenotazione indirizzati a qualcuno la cui identità non è stata verificata (`REPLY_GUARD`).
::

## Cambia l'indirizzo fatture

Se l'indirizzo finisce nelle liste di spam, puoi crearne un altro. Nella pagina trovi il pulsante **Nuovo indirizzo**. Via API:

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/rotate" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm": true}'
```

Il vecchio indirizzo non si spegne di colpo. Continua a ricevere per **30 giorni** e ogni messaggio viene contrassegnato con `toRetiredAddress`. Trascorso quel periodo, tutto ciò che arriva viene scartato senza avvisare il mittente. Quindi:

1. Crea il nuovo indirizzo.
2. Comunicalo ai tuoi fornitori.
3. Dopo due settimane, cerca i messaggi con `toRetiredAddress` e sollecita i ritardatari.

## Chi fa cosa

| Attività | Regole di Hotelier Tools | IA | Persona |
|---|---|---|---|
| Raccogliere la posta dei fornitori | Sì | No | Comunica l'indirizzo ai fornitori |
| Importare, individuare duplicati e trattenere | Sì | No | Controlla i messaggi trattenuti |
| Leggere i dati di un PDF o di una foto | No | Sì, se attivata | Controlla e conferma la fattura |
| Riassumere o smistare i messaggi | No | Solo la tua, tramite MCP o con il tuo script | Controlla il risultato |
| Approvare un cambio di conto bancario | No | No | Sì, per telefono |
| Rispondere a un ospite | No | Solo se attivi quella modalità per il canale | Sì, per impostazione predefinita |

I canali degli ospiti hanno modalità IA che preparano bozze di risposta o rispondono in autonomia. Arrivano disattivate: una nuova casella parte in **Ignora — solo raccogli**. Se vuoi le bozze, leggi [risposte IA ai messaggi degli ospiti](/blog/ai-replies-guest-messages).

## Riepilogo

- La posta inviata all'indirizzo dell'hotel è gestita da **regole**, non da un'IA.
- `GET /received-invoices/hotel-mail/messages` elenca ciò che è arrivato. Con `held=1`, solo ciò che aspetta una persona.
- Con questa posta, l'IA di Hotelier Tools legge solo le fatture in PDF o in foto. Per riassumere e smistare i messaggi, usa la tua tramite MCP o con uno script.
- Il mittente è una dichiarazione, non una prova. Conferma i cambi di conto bancario per telefono.
- Quando cambi indirizzo, quello vecchio continua a ricevere per 30 giorni.

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure dai prima un'occhiata alla [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.
