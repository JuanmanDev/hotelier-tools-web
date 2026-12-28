---
title: "Check-in online con Little Hotelier: invia il link, vedi chi l'ha fatto e prepara il registro per la polizia"
seoTitle: "Check-in online con Little Hotelier: link e stati"
description: "Invia un link di check-in online alle prenotazioni di Little Hotelier, vedi chi manca e, in Spagna, prepara la comunicazione per SES.Hospedajes."
date: 2026-11-25
updated: 2026-12-28
category: guests
tags: [check-in online, registro ospiti, ses hospedajes, chekin, ospiti, little hotelier]
keywords: [check-in online little hotelier, link check-in online hotel, registrazione ospiti hotel online, ses hospedajes check-in online, chekin little hotelier, registro polizia hotel online, link check-in ospiti hotel, modulo check-in online B&B]
feature: guest-inbox
demoPath: /guest-register
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Elenco degli arrivi del 7 novembre 2026 in Hotelier Tools, con la colonna Check-in online: Emma Berg e Onur Marino risultano entrambi su Invitato, quindi hanno ricevuto il link ma non l'hanno ancora compilato"
faq:
  - q: "Little Hotelier ha un proprio check-in online?"
    a: "Sì, dentro Guest Engagement: moduli di check-in e collegamento a SES.Hospedajes, il sistema spagnolo di registrazione degli ospiti per la polizia, secondo il suo centro assistenza a novembre 2026. Verifica se il tuo piano lo include. Se lo usi già, non ti serve un secondo check-in: scegli un solo canale per non inviare la comunicazione due volte."
  - q: "Cosa serve a un ospite per fare il check-in online?"
    a: "Il suo link, il telefono e il documento d'identità di ciascun viaggiatore. Non deve installare nulla né creare un account. Prima che si apra il modulo, conferma il cognome o il codice di prenotazione."
  - q: "La comunicazione viene inviata alla polizia appena l'ospite finisce?"
    a: "No, non per impostazione predefinita. In Spagna, dove la comunicazione è obbligatoria, il check-in resta in attesa nel Registro ospiti finché una persona non lo controlla e preme “Comunica alla polizia”. Esiste una modalità automatica, disattivata di default, che agisce solo quando in Little Hotelier il soggiorno risulta con check-in effettuato."
  - q: "Cosa succede se l'ospite ha perso il link?"
    a: "Premi “Invia un nuovo link via email”. Arriva all'indirizzo email della prenotazione e il vecchio smette di funzionare. Se la prenotazione non ha un'email, crea un link da copiare e invialo tu."
  - q: "La foto del documento viene caricata?"
    a: "No. Il telefono dell'ospite legge la foto e compila i campi; la foto non lascia il telefono. L'unica eccezione è una casella facoltativa, deselezionata e separata, per aiutare a migliorare lo scanner. Compare solo se la struttura la propone, e la struttura non riceve mai quelle foto."
  - q: "Funziona in Catalogna o nei Paesi Baschi?"
    a: "Non per inviare la comunicazione: hanno sistemi di registrazione propri, mentre questo collegamento è con SES.Hospedajes, gestito dal Ministero dell'Interno spagnolo. Il link di check-in e i dati dell'ospite ti servono comunque, ma dovrai trasmetterli nel tuo modo abituale."
---

Il check-in online permette agli ospiti delle tue prenotazioni su Little Hotelier di inserire i propri dati dal telefono prima di arrivare, invece di farlo alla reception con la valigia in mano. Con Hotelier Tools invii un link per prenotazione, vedi quali arrivi devono ancora fare il check-in e, se il tuo hotel o B&B è in Spagna, usi quei dati per preparare il *parte de viajeros* (la comunicazione dei viaggiatori alla polizia).

La funzione è in **alpha** ed è disattivata di default. Ecco come attivarla, cosa vede l'ospite, cosa significa ogni stato e cosa non fa ancora.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Si collega usando le credenziali Little Hotelier del tuo hotel.
::

## Il problema: quattro viaggiatori, quattro documenti e fila alla reception

Sono le otto di sera. Arriva una famiglia di quattro persone, dietro di loro c'è una coppia e il telefono squilla. In Spagna devi registrare **ogni** viaggiatore, bambini compresi, e comunicarlo entro 24 ore dall'arrivo ([guida al registro ospiti](/blog/ses-hospedajes-little-hotelier)). Quattro persone significano quattro nomi, quattro date di nascita e un indirizzo che qualcuno ti detta lettera per lettera in mezzo al rumore.

Se quei dati arrivano già compilati da casa, alla reception ti resta solo da controllare i documenti e consegnare la chiave.

## Come si fa oggi

Ci sono tre strade comuni, e nessuna è sbagliata:

- **A mano.** Chiedi il documento, trascrivi i dati e carichi la comunicazione sul portale del Ministero. Funziona. Il limite è la fila.
- **Con Little Hotelier.** Il modulo Guest Engagement include i moduli di check-in e può inviare i dati a SES.Hospedajes, il sistema del Ministero dell'Interno per gli hotel in Spagna. A novembre 2026 si configura in **Guest Engagement > Check-in > Settings** ([centro assistenza](https://helpcentre.littlehotelier.com/en/articles/10303885-how-to-connect-automated-compliance-reporting-to-ses-hospedajes-platform)). Verifica se il tuo piano lo include.
- **Con un servizio esterno**, come Chekin, che [si collega a Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8674162-connecting-to-chekin).

::callout{type="warning" title="Un solo canale per la comunicazione"}
Se invii già le comunicazioni con Guest Engagement o Chekin, non attivare un altro strumento che le invia a sua volta. Decidi quale invia la comunicazione e usa gli altri solo per consultazione.
::

## Come attivarlo in Hotelier Tools

1. Nel menu, apri **Registro ospiti > Impostazioni del registro** (`/guest-register/settings`).
2. Attiva **Check-in online**.
3. Se sei in Spagna e vuoi inviare la comunicazione da qui, compila **Connessione a SES.Hospedajes**: codice del locatore, codice della struttura, nome utente e password del web service. Lascia **Ambiente** su **Test (pruebas)** e premi **Prova la connessione**.
4. Salva le modifiche.

Il punto 3 può aspettare. Senza quei codici gli ospiti possono comunque fare il check-in e tu puoi vedere i loro dati; l'unica cosa che non puoi fare è inviare la comunicazione dall'app.

## Inviare il link

### Uno alla volta, oppure tutti gli arrivi insieme

Apri **Registro ospiti** (`/guest-register`). In alto scegli i giorni: **Oggi**, **Domani**, **Prossimi 7 giorni** o **Ultimi 7 giorni**. Ogni arrivo senza link ha un pulsante **Invita**, che lo manda all'email della prenotazione. Per inviarne diversi insieme, seleziona le caselle e premi, per esempio, **Invita (6)**.

La prenotazione non ha un'email, o preferisci inviare il link in un altro modo? Usa **Crea un link da copiare**. Viene mostrato una sola volta, quindi copialo subito.

### Lasciare che parta da solo

Nelle impostazioni, sotto **Email agli ospiti**, puoi attivare:

- **Invia automaticamente il link di check-in via email.** Di default, 3 giorni prima dell'arrivo a partire dalle 9:00. Puoi scegliere tra 1 e 14 giorni. Ogni prenotazione riceve un solo invito.
- **Un promemoria il giorno prima dell'arrivo.** Solo per chi non ha ancora fatto il check-in. Contiene un nuovo link che sostituisce il precedente.
- **Messaggio per l'ospite.** Fino a 600 caratteri. Per esempio: “La reception chiude alle 22:00. Se arrivi più tardi, scrivici.”

La lingua dell'email viene scelta **In base al paese dell'ospite**, oppure puoi fissarne una tu. Il tuo messaggio non viene tradotto in automatico: lo scrivi in ogni lingua che ti serve.

Due dettagli che ti risparmiano grattacapi. Gli inviti automatici vanno sempre all'email della prenotazione. Se non c'è un'email, non parte nulla e sull'arrivo compare un avviso giallo.

## Cosa vede l'ospite sul telefono

1. Apre il link e **conferma la propria identità** con il cognome o il codice di prenotazione. Questa verifica è attiva di default ed è meglio lasciarla così. Cinque risposte sbagliate bloccano il link, e spetta a te sbloccarlo.
2. Preme **Scansiona il documento** oppure inserisce i dati a mano. Il telefono legge la foto e compila i campi. La foto non viene caricata.
3. Completa ciò che manca: documento, nome e cognomi, data di nascita, sesso, nazionalità, indirizzo e un numero di telefono o un'email. Per i bambini, il grado di parentela.
4. Con **Aggiungi un altro viaggiatore** ripete l'operazione per ogni accompagnatore.
5. Preme **Invia il check-in** e vede “Check-in ricevuto, grazie!”.

Ha sbagliato una lettera? Può rientrare e correggerla finché la comunicazione non viene inviata. Se preferisci che ogni link funzioni una sola volta — scelta che l'app stessa consiglia — cambialo in **Sicurezza del link**.

La pagina è disponibile in otto lingue. Il link resta valido fino alla fine del giorno successivo al check-out, e comunque mai per meno di 48 ore.

::demo-cta{path="/guest-register"}
::

## Gli stati e cosa fare per ciascuno

In **Arrivi** ogni prenotazione ha uno stato:

| Stato | Cosa significa | Cosa fare |
|---|---|---|
| **Nessun link** | Nessuno ha ancora inviato nulla | Premi **Invita** |
| **Invitato** | Il link esiste e nessuno l'ha aperto | Aspetta, oppure inviane uno nuovo. Se indica che la prenotazione non ha un'email, invialo in un altro modo |
| **Link aperto** | L'hanno aperto ma non hanno inviato nulla | Di solito basta un breve messaggio |
| **Check-in ricevuto** | I dati sono arrivati | Confrontali con il documento all'arrivo |
| **In comunicazione** | La comunicazione è in corso di invio | Nulla |
| **Comunicato alla polizia** | Il Ministero ha risposto che l'ha accettata | Nulla |
| **Rifiutato** | Il Ministero non l'ha accettata, oppure non è stato possibile inviarla | Leggi il motivo, correggi e invia di nuovo |
| **Da controllare** | La comunicazione è rimasta senza conferma, oppure non è riuscita e il check-in va rifatto | Parti da questi |

La scheda **Link di check-in** racconta un'altra storia: quella di ogni singolo link, non della prenotazione. Qui gli stati sono **Non inviato**, **Inviato**, **Aperto**, **Check-in ricevuto**, **Comunicato alla polizia**, **Scaduto**, **Bloccato** e **Revocato**. È il punto dove guardare quando un ospite giura di non aver ricevuto nulla: vedi quando è partito e in che modo.

Se lavori dalla lista del mattino, **Liste del giorno > Arrivi** (`/daily/arrivals`) ha una colonna **Check-in online** con le stesse informazioni in breve: **Non inviato**, **Invitato**, **Ricevuto** o **Comunicato**.

### Esempio: un venerdì con sei arrivi

Hostal Ejemplo, un'ipotetica pensione con 12 camere, ha sei arrivi di venerdì. Gli inviti sono partiti da soli martedì. Venerdì alle 10:00 Marta, la receptionist, apre **Oggi** e vede questo:

- **Tre su “Check-in ricevuto”.** Ha già i dati di sette viaggiatori. Controllerà i documenti alla reception.
- **Uno su “Link aperto”.** Paul Martin ha aperto il link ma non ha inviato nulla. Marta gli scrive: “Paul, vediamo che hai aperto il check-in ma non ci è arrivato. Posso aiutarti in qualcosa?”
- **Uno su “Invitato”.** Ha ricevuto il promemoria giovedì e l'ha ignorato. Marta prenderà i dati al suo arrivo, con **Registra alla reception**.
- **Un altro su “Invitato”, con un avviso giallo:** “La prenotazione non ha l'email dell'ospite: invia il link in un altro modo.” Era una prenotazione telefonica: due notti, 156,00 €. Marta preme **Nuovo link da copiare** e glielo invia.

Su sei arrivi, Marta deve rincorrerne solo due. I nomi sono inventati. La fila del venerdì un po' meno.

## In Spagna: preparare la comunicazione per SES.Hospedajes

Quando il check-in è arrivato, premi **Controlla e comunica**. L'app verifica che i dati siano completi e ti mostra i viaggiatori. Di default non parte nulla finché non premi **Comunica alla polizia**.

In **Partes inviati** (`/guest-register/communications`) vedi com'è andata ogni comunicazione: **In elaborazione**, **Accettato**, **Rifiutato**, **Non riuscito**, **Incerto**, **In annullamento** o **Annullato**. Lo stato da tenere d'occhio è **Incerto**: significa che la connessione è caduta e non si sa se la comunicazione sia arrivata. L'app non la reinvia da sola. Controlla sul sito del Ministero prima di inviarla di nuovo.

Per correggere una comunicazione già accettata devi prima **annullarla** e inviarne un'altra.

::callout{type="warning" title="Inizia in Test"}
La connessione a SES.Hospedajes è nuova e **con questa connessione non è ancora stata inviata alcuna comunicazione reale**. Usa l'ambiente di test e, quando passi in produzione, verifica le prime comunicazioni sul portale del Ministero. Nel frattempo, continua a usare il tuo metodo abituale.
::

Esiste una modalità chiamata **Comunica automaticamente quando l'ospite ha fatto il check-in**. È disattivata di default e invia solo quando in Little Hotelier il soggiorno risulta con check-in effettuato. Il nostro consiglio: non attivarla finché non avrai controllato a mano per qualche settimana.

## Se usi già Chekin

Puoi collegare il tuo account in **Credenziali** (`/credentials`), nella scheda Chekin. Hotelier Tools legge soltanto: non modifica nulla lì. In cambio, ogni prenotazione mostra se gli ospiti hanno fatto il check-in su Chekin e se Chekin ha inviato la comunicazione, senza aprire un'altra scheda. Se qualcosa non è stato possibile leggerlo, te lo segnala invece di dare per scontato che manchi.

## Chi può vedere i documenti

Gli elenchi mostrano lo stato, mai il numero del documento. Le foto non arrivano al tuo hotel: vengono lette sul telefono dell'ospite. Escono dal telefono solo se proponi la casella facoltativa per migliorare lo scanner (disattivata di default) e l'ospite la spunta. In quel caso le riceve Hotelier Tools, non tu. I dati dei viaggiatori possono essere aperti solo da chi ha il permesso di gestire il registro. Concedi quel permesso con attenzione; ecco come funzionano [ruoli e permessi del team](/blog/team-roles-permissions-little-hotelier).

I dati vengono conservati per 3 anni dopo il check-out, come prevede la normativa spagnola per il registro, e poi eliminati. Puoi modificare il periodo in **Privacy e notifiche**.

## Cosa non fa ancora

- **Non comunica la prenotazione.** In Spagna esistono due comunicazioni: quella dei viaggiatori e quella della prenotazione stessa, entro 24 ore dal momento in cui viene effettuata. Qui è coperta solo la prima.
- **Non raccoglie la firma dell'ospite** sul modulo.
- **Non invia ad altri registri.** Catalogna e Paesi Baschi hanno sistemi propri.
- **Non sostituisce il controllo del documento.** L'ospite inserisce i dati e tu verifichi che corrispondano.
- **Non garantisce la conformità.** Prepara e invia i dati. Il responsabile del registro resti tu.

Se la tua struttura si trova fuori dalla Spagna, guarda prima [cosa richiede ogni paese](/blog/guest-registration-rules-by-country).

## In sintesi

- Attivalo in **Registro ospiti > Impostazioni del registro**. È in alpha e disattivato di default.
- Un link per prenotazione, inviato all'email della prenotazione o copiato. Un link nuovo annulla il precedente.
- L'ospite lo compila dal telefono, per ogni viaggiatore. La foto del documento non viene caricata.
- In **Arrivi** vedi chi deve ancora fare il check-in. Parti da “Da controllare” e dagli avvisi gialli.
- In Spagna, di default, non viene comunicato nulla finché non premi **Comunica alla polizia**. Inizia nell'ambiente di test.
- Se invii già le comunicazioni con Little Hotelier o Chekin, usa un solo canale.

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure dai prima un'occhiata alla [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.

Guide correlate: [pagine self-service per gli ospiti](/blog/hotel-guest-self-service-pages), [liste del giorno di Little Hotelier](/blog/little-hotelier-daily-lists) e [il registro ospiti SES.Hospedajes](/blog/ses-hospedajes-little-hotelier).
