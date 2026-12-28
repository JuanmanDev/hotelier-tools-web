---
title: "Collega n8n a Little Hotelier: tre ricette per la reception con una chiave in sola lettura"
seoTitle: "Collega n8n a Little Hotelier: 3 ricette per la reception"
description: "Collega n8n a Little Hotelier tramite l'API di Hotelier Tools: chiave in sola lettura, chiamata di prova, tre ricette con codice e opzioni se non programmi."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, mcp, api, automazione, little hotelier, integrazioni, reception, no-code]
keywords: [n8n little hotelier, collegare n8n a little hotelier, integrazione n8n little hotelier, api little hotelier n8n, n8n pms hotel, automazione reception hotel n8n, server mcp n8n hotel, n8n mcp client tool, chiave api sola lettura hotel]
feature: automations
demoPath: /daily/departures
cover: /images/blog/demo/en/daily-lists-departures.webp
coverAlt: "Liste del giorno in Hotelier Tools, scheda Partenze del 7 novembre 2026: due ospiti demo, entrambi contrassegnati come Non fatturata, uno dei quali senza camera assegnata"
faq:
  - q: "n8n può collegarsi direttamente a Little Hotelier?"
    a: "Non abbiamo trovato un'API pubblica di Little Hotelier che una struttura possa usare per le proprie prenotazioni. n8n si collega all'API o al server MCP di Hotelier Tools con la tua chiave, e Hotelier Tools legge la tua struttura in Little Hotelier."
  - q: "Esiste un nodo ufficiale di Little Hotelier o Hotelier Tools per n8n?"
    a: "Non per Hotelier Tools. Si usa il nodo HTTP Request incluso in n8n, con una credenziale Header Auth. Non è un'integrazione ufficiale di n8n né di Little Hotelier."
  - q: "n8n può modificare qualcosa nel mio Little Hotelier?"
    a: "Non con una chiave in sola lettura: qualsiasi tentativo di modifica riceve un errore 403 con codice key_read_only. Con una chiave con accesso completo potrebbe farlo, quindi per i report scegli sempre Sola lettura."
  - q: "Dove inserisco la chiave API in n8n?"
    a: "In una credenziale Header Auth, con nome Authorization e valore Bearer seguito dalla tua chiave htk_. Tutti i nodi usano quella credenziale, così se cambi la chiave la aggiorni in un solo posto."
  - q: "Serve l'intelligenza artificiale per queste ricette?"
    a: "No. Le tre ricette leggono dati, filtrano un elenco e inviano un'email. L'IA entra in gioco solo se colleghi un agente tramite MCP, ed è facoltativa."
  - q: "E se non so programmare?"
    a: "Guarda prima Liste del giorno e Controlli automatici in Hotelier Tools, che coprono buona parte di tutto questo senza dover costruire nulla. Se vuoi comunque usare n8n, l'unico codice è un blocco da copiare e incollare in ogni ricetta."
---

Se il tuo piccolo hotel, affittacamere o B&B usa Little Hotelier, puoi collegarci n8n, ma ti serve un intermediario: Hotelier Tools legge le prenotazioni in Little Hotelier e le passa a n8n tramite un'API. In questa guida imposti il collegamento con una chiave che può solo leggere, più tre ricette che una piccola reception usa davvero: arrivi senza camera, saldi da incassare e partenze senza fattura.

Conosci la scena. Sono le otto, ci sono due persone al banco, il telefono squilla e la prenotazione delle undici non ha una camera assegnata. Quel dato era in Little Hotelier già da ieri. Nessuno ha guardato, perché il lavoro di nessuno è fissare uno schermo per sicurezza. È un lavoro per n8n: un programma che esegue un'attività a un'ora fissa e ti manda il risultato.

Preferiresti non toccare nulla di tecnico? Più sotto c'è una sezione apposta per te: gran parte di tutto questo si risolve senza n8n.

## Cosa ti serve prima di iniziare

- **Little Hotelier collegato a Hotelier Tools**, in **Credenziali**.
- **Un account n8n**, nel loro cloud o sul tuo server.
- **Il permesso di creare chiavi** in Hotelier Tools. Il proprietario ce l'ha.
- **Un nodo email** in n8n che sai già usare, come Send Email, Gmail o Outlook.

A mano funziona così: apri Little Hotelier, filtri gli arrivi, apri le prenotazioni dubbie e controlli ogni saldo. Funziona. Il punto debole non è Little Hotelier, è che qualcuno deve ricordarsene. E a dicembre 2026 non abbiamo trovato un'API pubblica che un hotel possa usare con le proprie prenotazioni; lo spieghiamo in [Little Hotelier ha un'API?](/blog/little-hotelier-api)

## Passo 1: crea una chiave in sola lettura

1. In Hotelier Tools, apri **API e MCP > Chiavi API** (`/developer/api-keys`).
2. Sotto **Genera una nuova chiave**, scrivi un nome che riconoscerai anche tra un anno: `n8n reception`.
3. Sotto **Cosa può fare**, scegli **Sola lettura**.
4. Sotto **Scade dopo**, scegli **365 giorni** se il workflow girerà tutti i giorni. Segna la data in calendario: la chiave non si rinnova da sola.
5. Premi **Genera chiave** e copiala. Non verrà mostrata di nuovo.

Perché solo lettura? Perché un report non ha bisogno del permesso di modificare nulla. Se qualcuno copia la chiave, o se un giorno incolli in n8n un workflow trovato da qualche parte, qualsiasi tentativo di modifica riceve un errore 403 (`key_read_only`).

Altre due cose su quella chiave. Vale per **una sola struttura**: se ne gestisci due, crea due chiavi. E vede tutto ciò che vede chi l'ha creata, quindi resta comunque sensibile: dà accesso ai nomi degli ospiti e agli importi. Non mandarla su WhatsApp e non incollarla in una nota.

## Passo 2: salva la chiave in n8n e prova il collegamento

1. In n8n, crea una credenziale **Header Auth** e chiamala `Hotelier Tools`.
2. Come nome dell'header, scrivi `Authorization`.
3. Come valore, scrivi `Bearer htk_LA_TUA_CHIAVE`, con uno spazio dopo `Bearer`.
4. In un nuovo workflow, aggiungi un nodo **HTTP Request** con queste impostazioni:

| Impostazione | Valore |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/account/context` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |

Eseguilo. Se risponde, i due sistemi si parlano. Se ricevi un **401**, controlla l'header di autenticazione: cerca prima un `Bearer` mancante o uno spazio mancante.

## L'unica chiamata dietro tutte e tre le ricette

Tutte e tre le ricette usano lo stesso indirizzo e cambiano solo il giorno:

`GET https://dashboard.hotelier.tools/api/v1/daily/day?date=2027-01-15`

Restituisce l'intera giornata dentro `data`: `arrivals`, `departures`, `inHouse` (ospiti ancora presenti) e `housekeeping`. Sono le stesse informazioni che vedi in **Liste del giorno** (`/daily`), così puoi confrontare l'email con lo schermo. Le prenotazioni cancellate non compaiono.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Liste del giorno in Hotelier Tools, scheda Arrivi del 7 novembre 2026, con due ospiti demo, le loro camere, gli orari di arrivo, il saldo dovuto e l'etichetta Saldo dovuto su uno di loro" caption="Questo è ciò che riceve n8n, senza lo schermo. La prima volta confronta i due." path="/daily/arrivals"}
::

Ogni ricetta ha quattro nodi, sempre in quest'ordine:

1. **Schedule Trigger**, impostato sull'ora in cui vuoi ricevere l'email.
2. **HTTP Request**, con la credenziale `Hotelier Tools`, l'indirizzo qui sopra senza la parte `?date=` e, sotto **Send Query Parameters**, un parametro chiamato `date`. Il suo valore va scritto come espressione, non come testo fisso.
3. **Code**, in modalità **Run Once for All Items**, con il blocco della ricetta.
4. **Send Email**, con `{{ $json.subject }}` come oggetto e `{{ $json.text }}` come testo.

Prima di continuare, apri le impostazioni del workflow e imposta il fuso orario del tuo hotel in **Timezone**. Altrimenti “domani” potrebbe essere il giorno di un'altra città.

## Tre ricette utili per la reception

### Ricetta 1: arrivi di domani senza camera assegnata

**Quando:** ogni sera alle 18:00. **Valore di `date`:** `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: arrivi senza camera]
const day = $input.first().json.data;
const rows = day.arrivals.filter(r => r.flags.includes('no_room'));

const lines = rows.map(r =>
  `- ${r.guestName} | ${r.roomTypes.join(', ') || 'tipologia non letta'} | ${r.bookingReference}`);

return [{ json: {
  subject: `Arrivi senza camera (${day.date}): ${rows.length}`,
  text: rows.length
    ? `Assegna queste camere in Little Hotelier:\n\n${lines.join('\n')}`
    : `Tutti gli arrivi del ${day.date} hanno una camera.`,
} }];
```

Con ospiti inventati, l'email appare così:

> **Arrivi senza camera (2027-01-15): 2**
>
> Assegna queste camere in Little Hotelier:
>
> - Marino, Onur | Doppia standard | EXAMPLE-1042
> - Vidal, Clara | Singola | EXAMPLE-1057

Compare anche una prenotazione da tre camere con una sola camera non assegnata. È voluto.

### Ricetta 2: partenze di oggi con saldo ancora da pagare

**Quando:** ogni mattina alle 07:30. **Valore di `date`:** `{{ $now.toFormat('yyyy-MM-dd') }}`

```js [Code: saldi da incassare]
const day = $input.first().json.data;
const amount = n => (n === null
  ? 'importo non letto'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const rows = day.departures.filter(r => r.flags.includes('unpaid'));
const unread = day.departures.filter(
  r => r.balanceDue === null && !r.flags.includes('unpaid'));

const lines = rows.map(r =>
  `- Camera ${r.rooms.join(', ') || 'non assegnata'} | ${r.guestName} | ${amount(r.balanceDue)}`);
const warning = unread.length
  ? `\n\nSaldo non letto per ${unread.length} partenza/e: controlla a mano.` : '';

return [{ json: {
  subject: `Da incassare prima del check-out (${day.date}): ${rows.length}`,
  text: (rows.length
    ? lines.join('\n')
    : 'Nessuna partenza oggi con importi ancora da pagare.') + warning,
} }];
```

Guarda `unread`. Se l'API non è riuscita a leggere un saldo, restituisce `null`. Significa “non lo so”, non “zero”. Un report che confonde le due cose è peggio di nessun report.

Preferisci averlo all'arrivo? Cambia `day.departures` in `day.arrivals` sulle due righe, e aggiorna il testo dell'oggetto.

### Ricetta 3: partenze di ieri senza fattura

**Quando:** ogni mattina alle 09:00. **Valore di `date`:** `{{ $now.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: partenze senza fattura]
const day = $input.first().json.data;
const notInvoiced = day.departures.filter(r => r.invoiceStatus === 'not_invoiced');
const noData = day.departures.filter(r => r.invoiceStatus === 'unknown');

const line = r => `- ${r.guestName} | ${r.bookingReference}`;
const parts = [];
if (notInvoiced.length) parts.push(`Non fatturate:\n${notInvoiced.map(line).join('\n')}`);
if (noData.length) parts.push(`Senza dati, controlla a mano:\n${noData.map(line).join('\n')}`);

return [{ json: {
  subject: `Partenze di ieri non fatturate (${day.date}): ${notInvoiced.length}`,
  text: parts.join('\n\n') || 'Tutte le partenze di ieri hanno una fattura.',
} }];
```

La ricetta ti avvisa, ma non emette fatture. Con una chiave in sola lettura non potrebbe, ed è meglio così: una fattura con dati sbagliati costa più fatica da correggere che da emettere. Per emettere quelle mancanti, vedi [come creare un mese di fatture in una volta sola](/blog/download-all-little-hotelier-invoices).

La pagina **Errori** in Hotelier Tools, quella che spiega perché ogni fattura non è stata emessa, per ora non è leggibile tramite API v1. Quella va controllata a schermo.

### Perché mandare l'email anche quando il risultato è zero

Tutte e tre le ricette ti scrivono anche quando non c'è nulla da fare. Un'email con scritto “0” conferma che il workflow funziona. Se scrive solo quando c'è un problema, il silenzio può voler dire due cose, e una delle due è che è fermo da una settimana.

## Se non sai programmare

Hai tre strade, dalla meno impegnativa alla più tecnica.

**1. Usa quello che è già pronto.** In Hotelier Tools, **Liste del giorno** (`/daily`) mostra arrivi, partenze, ospiti presenti e pulizie per qualsiasi giorno, e ti permette di stampare tutto. I **Controlli automatici** esaminano le prenotazioni in arrivo e ti avvisano via email di ciò che manca, come una camera non assegnata o un pagamento ancora dovuto. Sono in beta. Per molte reception basta questo: vedi [le liste del giorno](/blog/little-hotelier-daily-lists) e [la checklist automatizzata per la reception](/blog/hotel-front-desk-checklist-automation).

**2. Chiedi a un'IA.** La **Chat IA** in Hotelier Tools (beta) capisce “chi arriva domani senza camera?”. Puoi anche [collegare Gemini, Grok o Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). È comoda per domande estemporanee, ma devi ricordarti di chiedere.

**3. Falla costruire a qualcuno.** Copia questo brief e passalo al tuo tecnico IT, a tuo nipote o al tuo assistente IA:

::prompt{label="Brief per chi lo realizza"}
Ho bisogno di un workflow n8n con quattro nodi: Schedule Trigger ogni giorno alle 18:00 (fuso orario del mio hotel), HTTP Request GET verso https://dashboard.hotelier.tools/api/v1/daily/day con il parametro date impostato sulla data di domani (YYYY-MM-DD), Code e Send Email. La chiave va in una credenziale Header Auth, mai nel nodo, ed è in sola lettura. Il nodo Code legge data.arrivals, tiene le prenotazioni il cui campo flags contiene “no_room” e scrive un'email in italiano con nome, tipologia di camera e riferimento. Deve essere inviata anche quando il risultato è zero. Se fallisce, voglio ricevere un avviso.
::

Non mettere la chiave nel brief. Creala tu e inseriscila tu nella credenziale di n8n. Se non puoi, creane una per quella persona e premi **Revoca** quando ha finito.

## Come collegare un agente n8n tramite MCP

Le ricette qui sopra fanno sempre la stessa cosa. Se vuoi un agente che decida cosa cercare in base alla domanda, n8n ha il nodo **MCP Client Tool**. MCP è un modo standard per dare strumenti a un'IA.

| | API con HTTP Request | MCP con un agente |
|---|---|---|
| Utile per | Report a un'ora fissa | Domande che cambiano ogni volta |
| Chi decide la chiamata | Tu | L'agente |
| Risultato | Sempre lo stesso elenco | Può variare |
| Serve l'IA | No | Sì, con il tuo modello in n8n |

Queste sono le impostazioni:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Server Transport:** HTTP Streamable
- **Authentication:** Bearer Auth, con la tua chiave `htk_`
- **Tools to Include:** scegli **Selected** e spunta solo quelli che leggono

::callout{type="warning" title="Tramite MCP non c'è nessuna scheda di approvazione"}
Nella dashboard di Hotelier Tools, una modifica aspetta finché una persona non la approva. Tramite MCP, uno strumento che scrive si esegue appena l'agente lo chiama. Usa la chiave in sola lettura anche qui: così, anche se l'agente sbaglia, non può modificare nulla.
::

Il collegamento MCP è in beta. [L'elenco degli strumenti MCP](/blog/hotelier-tools-mcp-tools-list) mostra cosa fa ognuno.

## Tentativi, errori e dati dei tuoi ospiti

Nel nodo HTTP Request, apri **Settings**:

- **Retry On Fail:** attivalo con 3 tentativi. n8n aspetta al massimo 5 secondi tra un tentativo e l'altro, quindi risolve un intoppo momentaneo, non un'interruzione lunga.
- **On Error:** lascia **Stop Workflow**. Un workflow che prosegue senza dati finisce per inviare un falso “tutto ok”.

Crea anche un workflow che inizia con **Error Trigger** e ti scrive, poi sceglilo come workflow di errore nelle impostazioni di ogni ricetta.

| Errore | Cosa succede di solito | Cosa fare |
|---|---|---|
| 401 | Chiave copiata male, scaduta o revocata | Creane un'altra e aggiorna la credenziale |
| 403 `permission_denied` | Alla chiave manca un permesso | Controlla il ruolo di chi l'ha creata |
| 409 `lh_not_connected` | Little Hotelier non è collegato | Collegalo in **Credenziali** |
| 423 `lh_frozen` | Accesso sospeso dopo tentativi falliti | Controlla l'accesso in **Credenziali** prima di riprovare |
| 429 | Più di 100 chiamate al minuto dal tuo IP | Distanzia i workflow |
| 502 `lh_unavailable` | Little Hotelier non ha risposto | Riprova tra un po' |

Il codice esatto si trova in `data.code`, dentro la risposta. Trovi più dettagli nella [guida a limiti e tentativi](/blog/hotel-api-rate-limits-retries-errors).

E i dati: n8n salva ciò che passa in ogni workflow, e qui si tratta di nomi e importi. Nelle impostazioni del workflow, imposta **Save successful production executions** su **Do not save**. Invia le email solo a indirizzi dell'hotel.

## Limiti da conoscere

- **È n8n a chiedere; non viene avvisato.** Hotelier Tools non notifica ancora altri programmi quando arriva una prenotazione. Per questo le ricette girano a orario fisso.
- **Le ricette usano i campi API documentati, ma non le abbiamo eseguite su un n8n reale.** Premi **Execute workflow** e confronta il risultato con **Liste del giorno** prima di pubblicarle. I nomi delle impostazioni cambiano leggermente tra una versione di n8n e l'altra.
- **I dati possono avere qualche minuto di ritardo.** La giornata viene mantenuta in memoria per un breve periodo per non interrogare Little Hotelier a ogni chiamata.
- **Il portale sviluppatori è in alpha.** Potrebbe cambiare.
- **Non esiste un nodo o un modello ufficiale** nel catalogo di n8n.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools è un prodotto indipendente. Non è affiliato a SiteMinder, Little Hotelier o n8n, né è approvato da loro.
::

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure dai prima un'occhiata alla [demo aperta](https://demo.hotelier.tools), senza registrazione.

## Riepilogo

- Crea una chiave in **API e MCP > Chiavi API** con **Sola lettura** e salvala in una credenziale Header Auth di n8n.
- Una sola chiamata, `GET /daily/day`, ti restituisce arrivi, partenze e saldi di una giornata.
- Tre ricette: arrivi senza camera, saldi di oggi e partenze di ieri senza fattura.
- `null` e `unknown` significano “non lo so”. Gestiscili a parte.
- Se non sai programmare, inizia da **Liste del giorno** e **Controlli automatici**.
- Tramite MCP, usa una chiave in sola lettura e scegli gli strumenti a mano.

Passo successivo: [l'email quotidiana con gli arrivi di domani](/blog/n8n-daily-arrivals-email-little-hotelier), spiegata nodo per nodo.
