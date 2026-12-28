---
title: "n8n e Little Hotelier: ricevi ogni giorno via email gli arrivi di domani (con il codice)"
seoTitle: "n8n + Little Hotelier: email giornaliera con gli arrivi"
description: "Crea un workflow n8n che legge gli arrivi di domani da Little Hotelier e li invia via email alla reception. Passo dopo passo, con codice pronto da copiare."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, automazione, workflow, little hotelier, api, arrivi, reception, no-code]
keywords: [n8n little hotelier, automazione little hotelier n8n, automazione hotel n8n, workflow api hotel n8n, email arrivi giornalieri hotel, n8n http request api hotel, automazione reception hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /daily/arrivals
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Liste del giorno in Hotelier Tools, scheda Arrivi per il 7 novembre 2026: due ospiti demo con camere, orari di arrivo, saldo da pagare ed etichetta Saldo dovuto"
faq:
  - q: "Devo scrivere codice per usare n8n con Little Hotelier?"
    a: "Scriverlo no: copiarlo. Il nodo HTTP Request effettua la chiamata senza codice, e il nodo Code in questo workflow è un unico blocco da incollare così com'è. Se vuoi cambiare il testo dell'email, modifica le frasi tra virgolette."
  - q: "Quale endpoint API chiama il workflow?"
    a: "GET /api/v1/daily/day, con la data di domani nel parametro date. Restituisce gli arrivi, le partenze e gli ospiti presenti in struttura per quel giorno. La chiave ha bisogno del permesso reservations.view, e la modalità sola lettura è sufficiente."
  - q: "Dove salvo la chiave API in n8n?"
    a: "In una credenziale n8n di tipo Header Auth, con nome Authorization e valore Bearer seguito dalla tua chiave htk_. Non scriverla direttamente nel nodo, altrimenti chiunque apra il workflow potrà vederla."
  - q: "Il workflow invia messaggi agli ospiti?"
    a: "No. Legge solo gli arrivi e invia un'email al tuo team. Con una chiave in sola lettura non può nemmeno modificare alcuna prenotazione."
  - q: "E se la chiamata API fallisce alle 7 del mattino?"
    a: "Attiva Retry On Fail nel nodo HTTP Request e crea un secondo workflow con un Error Trigger che ti avvisi. Se non arriva nessuna email, nemmeno quella con zero arrivi, significa che il workflow non ha funzionato."
---

Se il tuo hotel, affittacamere o B&B usa Little Hotelier, questo workflow [n8n](https://n8n.io) ti invia ogni giorno via email gli arrivi di domani: nome, camera, orario di arrivo e quanto resta da pagare. Legge i dati tramite l'API di Hotelier Tools, usa quattro nodi e non modifica nulla nelle tue prenotazioni.

Nella maggior parte delle reception questa lista si fa a mano. Qualcuno apre Little Hotelier, filtra gli arrivi, si segna chi arriva tardi e controlla i pagamenti mancanti. Lo fa bene quasi ogni giorno. Il giorno in cui va storto tende a essere quello della famiglia che arriva alle undici di sera e della camera che nessuno ha assegnato.

Prima di costruire qualsiasi cosa, un'alternativa: se vuoi solo vedere o stampare la lista, **Liste del giorno** (`/daily`) ce l'ha già, senza bisogno di n8n. È spiegato in [Liste del giorno di Little Hotelier](/blog/little-hotelier-daily-lists). Questo workflow serve quando vuoi che sia la lista a venire da te.

## Cosa ti serve

- Little Hotelier collegato a Hotelier Tools, in **Credenziali**.
- Un account n8n, sul loro cloud o sul tuo server.
- Un nodo email già funzionante: Send Email, Gmail o Outlook.
- Una chiave di Hotelier Tools. In **API e MCP > Chiavi API** (`/developer/api-keys`), scegli **Sola lettura** sotto **Cosa può fare** e **365 giorni** sotto **Scade dopo**. Premi **Genera chiave** e copiala, perché non verrà più mostrata.

## Cosa fa il workflow

1. **Schedule Trigger** si avvia alle 07:00.
2. **HTTP Request** chiede a Hotelier Tools gli arrivi di domani.
3. **Code** scrive l'email con gli arrivi.
4. **Send Email** la invia alla reception.

## Passaggio 1: salva la chiave come credenziale

1. In n8n, crea una nuova credenziale **Header Auth**.
2. Chiamala `Hotelier Tools`.
3. Nome header: `Authorization`.
4. Valore header: `Bearer htk_LA_TUA_CHIAVE`, con uno spazio dopo `Bearer`.

In questo modo la chiave non resta scritta dentro il nodo, dove chiunque apra il workflow potrebbe vederla.

## Passaggio 2: imposta orario e fuso orario

Aggiungi uno **Schedule Trigger** che si avvii ogni giorno alle 07:00.

Poi apri le impostazioni del workflow e scegli il fuso orario del tuo hotel in **Timezone**, per esempio `Europe/London`. È facile dimenticarsene. Senza, le 07:00 potrebbero essere le 07:00 di New York, e lo stesso vale per “domani”.

## Passaggio 3: richiedi gli arrivi di domani

Aggiungi un nodo **HTTP Request** dopo il trigger:

| Impostazione | Valore |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/daily/day` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |
| Send Query Parameters | Attivo |
| Nome parametro | `date` |
| Valore parametro, come espressione | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |

Sotto **Settings**, attiva **Retry On Fail** con 3 tentativi. L'attesa massima tra un tentativo e l'altro in n8n è di 5 secondi: abbastanza per un breve problema di connessione, non per un'interruzione prolungata.

Esegui il nodo. Nella risposta, gli arrivi si trovano in `data.arrivals`, e ognuno ha questi campi:

| Campo | Cos'è | Attenzione |
|---|---|---|
| `guestName` | Cognome e nome | |
| `rooms` | Camere assegnate | Vuoto se non ce ne sono |
| `roomTypes` | Tipologie di camera | |
| `nights` | Notti del soggiorno | |
| `adults`, `children`, `infants` | Persone | `null` se non è stato possibile leggerlo |
| `eta` | Orario di arrivo, così come lo fornisce Little Hotelier | `null` se l'ospite non l'ha comunicato |
| `balanceDue` | Importo ancora da pagare | `null` significa “non letto”, non zero |
| `flags` | Avvisi, come `no_room` o `unpaid` | |

Le prenotazioni cancellate non compaiono nella lista.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Liste del giorno in Hotelier Tools, scheda Arrivi per il 7 novembre 2026, con le colonne Ospite, Camera, Ospiti, Soggiorno, Canale, Orario di arrivo, Saldo dovuto, Check-in online e Note" caption="Gli stessi arrivi in Hotelier Tools. Apri la data di domani e confrontala con ciò che riceve n8n." path="/daily/arrivals"}
::

## Passaggio 4: scrivi l'email

Aggiungi un nodo **Code** in modalità **Run Once for All Items** e incolla questo:

```js [Code: arrivi di domani]
const day = $input.first().json.data;
const [year, month, number] = day.date.split('-');
const months = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
  'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const date = `${Number(number)} ${months[Number(month) - 1]} ${year}`;

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const money = n => (n === null
  ? 'non letto, controllalo in Little Hotelier'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const people = r => {
  if (r.adults === null) return 'numero di ospiti non letto';
  const parts = [count(r.adults, 'adulto', 'adulti')];
  if (r.children) parts.push(count(r.children, 'bambino', 'bambini'));
  if (r.infants) parts.push(count(r.infants, 'neonato', 'neonati'));
  return parts.join(', ');
};

const room = r => {
  const parts = [...r.rooms];
  if (r.flags.includes('no_room')) parts.push('DA ASSEGNARE');
  return parts.join(' + ') || 'non letta';
};

const cards = day.arrivals.map(r => [
  r.guestName || 'Ospite senza nome',
  `  Camera: ${room(r)} (${r.roomTypes.join(', ') || 'tipologia non letta'})`,
  `  Soggiorno: ${r.nights === null ? 'notti non lette' : count(r.nights, 'notte', 'notti')}, ${people(r)}`,
  `  Orario di arrivo: ${r.eta ?? 'non indicato'}`,
  `  Da pagare: ${money(r.balanceDue)}`,
  `  Prenotazione: ${r.bookingReference}`,
].join('\n'));

const total = day.arrivals.length;

return [{ json: {
  subject: `Arrivi di domani (${date}): ${total}`,
  text: total
    ? `Buongiorno,\n\nDomani, ${date}, abbiamo ${count(total, 'arrivo', 'arrivi')}.\n\n${cards.join('\n\n')}`
    : `Buongiorno,\n\nDomani, ${date}, non ci sono arrivi.`,
} }];
```

Questo codice non tira a indovinare. Se manca un dettaglio, lo dice. E se non arriva nessuno, scrive comunque, così sai che il workflow ha girato.

## Passaggio 5: inviala alla reception

Aggiungi un nodo **Send Email** (oppure Gmail o Outlook) e compila:

- **To Email:** l'indirizzo della reception
- **Subject:** `{{ $json.subject }}`
- **Email Format:** testo, non HTML, così gli a capo restano intatti
- **Text:** `{{ $json.text }}`

### L'email che riceverai

Gli ospiti sono inventati.

**Oggetto:** Arrivi di domani (15 gennaio 2027): 3

```text [Email di esempio]
Buongiorno,

Domani, 15 gennaio 2027, abbiamo 3 arrivi.

Berg, Emma
  Camera: 201 (Doppia standard)
  Soggiorno: 5 notti, 1 adulto
  Orario di arrivo: 17:00
  Da pagare: 342.78 EUR
  Prenotazione: EXAMPLE-1031

Marino, Onur
  Camera: 104 (Singola)
  Soggiorno: 2 notti, 1 adulto
  Orario di arrivo: non indicato
  Da pagare: 0.00 EUR
  Prenotazione: EXAMPLE-1036

Vidal, Clara
  Camera: DA ASSEGNARE (Familiare)
  Soggiorno: 3 notti, 2 adulti, 1 bambino
  Orario di arrivo: 23:00
  Da pagare: 96.00 EUR
  Prenotazione: EXAMPLE-1042
```

Con quella lista, alle sette e cinque sai tre cose: a Clara serve una camera, Onur va chiamato per sapere a che ora arriva, e qualcuno dovrà essere presente alle undici di sera.

## Come testare il workflow prima di pubblicarlo

1. Inserisci il tuo indirizzo nel campo **To Email**.
2. Premi **Execute workflow**.
3. Apri **Liste del giorno > Arrivi** sulla data di domani e confronta: stesso numero di arrivi, stesse camere, stessi importi.
4. Prova un giorno senza arrivi: scrivi una data fissa nel parametro `date`.
5. Rimetti l'espressione, cambia l'indirizzo con quello della reception e pubblica il workflow. Nelle versioni meno recenti di n8n è un interruttore chiamato **Active**.

Abbiamo scritto questo workflow a partire dalla documentazione dell'API e di n8n, ma non l'abbiamo eseguito su un'installazione reale di n8n. Non saltare questo test.

## Errori e cose da tenere d'occhio

- **401.** La chiave è stata copiata male, è scaduta o è stata revocata. Creane un'altra e aggiorna la credenziale.
- **403 con `permission_denied`.** Alla chiave manca `reservations.view`. Controlla il ruolo di chi l'ha creata.
- **409 con `lh_not_connected`.** Little Hotelier deve ancora essere collegato in **Credenziali**.
- **423 con `lh_frozen`.** L'accesso a Little Hotelier è in pausa dopo tentativi di accesso falliti. Risolvi in Hotelier Tools prima di rieseguire il workflow.
- **502 con `lh_unavailable`.** Little Hotelier non ha risposto. Di solito passa: riprova a eseguire il workflow tra un po'.
- **Zero arrivi in una giornata piena.** Controlla quale data è stata inviata in `date` e quale fuso orario usa il workflow.

Crea un secondo workflow che inizia con **Error Trigger** e ti invia un'email, e selezionalo come workflow di errore nelle impostazioni del primo.

## Miglioramenti semplici e senza rischi

- **Una seconda esecuzione più tardi nella giornata.** Una prenotazione fatta a mezzogiorno per domani non era nell'email delle sette. Aggiungi un altro orario allo Schedule Trigger, per esempio le 20:00.
- **Partenze.** Sono nella stessa risposta, in `data.departures`. [Le tre ricette n8n per la reception](/blog/n8n-little-hotelier-api-mcp-connect) hanno il codice per i saldi non pagati e le partenze senza fattura.
- **Un altro canale.** Sostituisci Send Email con il nodo dell'app di messaggistica che legge il tuo team. Il testo è lo stesso.

Mantieni il workflow in sola lettura. Scrivere a un ospite o modificare una prenotazione è una decisione di una persona. E poiché l'email contiene nomi e importi, inviala solo a indirizzi dell'hotel.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder, Little Hotelier o n8n, né è approvato da loro. Non esiste un nodo ufficiale per n8n: questo workflow utilizza il normale nodo HTTP Request. Il portale sviluppatori è in alpha e può cambiare.
::

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure dai prima un'occhiata alla [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.

## In sintesi

- Quattro nodi: Schedule Trigger, HTTP Request, Code e Send Email.
- La chiamata è `GET /api/v1/daily/day` con la data di domani, e gli arrivi sono in `data.arrivals`.
- Usa una chiave in sola lettura, salvata in una credenziale Header Auth.
- Imposta il fuso orario del workflow. Senza, “domani” potrebbe essere un altro giorno.
- Invia l'email anche quando ci sono zero arrivi, e crea un workflow di errore che ti avvisi.
- Confronta la prima email con **Liste del giorno** prima di pubblicare.
