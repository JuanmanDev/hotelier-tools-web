---
title: "Lascia fare all'ospite: dati di fatturazione, check-in e lista d'attesa dal suo telefono"
seoTitle: "Portale ospiti per piccoli hotel: 4 pagine self-service"
description: "Little Hotelier ti dà la pagina di prenotazione. Queste quattro pagine aggiungono lista d'attesa, dati di fatturazione, check-in online e portale ospiti."
date: 2026-12-28
category: guests
tags: [self-service, portale ospiti, check-in online, fattura, lista d'attesa, little hotelier]
keywords: [portale ospiti piccolo hotel, self-service ospiti hotel, pagina self-service hotel, modulo dati fattura hotel, check-in online B&B, lista d'attesa online hotel, portale ospiti little hotelier]
feature: waitlist
demoPath: /waitlist/hotel-demo-sol
cover: /images/blog/demo/en/guest-invoice-links-invite.webp
coverAlt: "Impostazioni dei link per gli ospiti in Hotelier Tools: l'invito parte il giorno del check-out alle 11:00 via email e a destra Cosa vede l'ospite mostra il modulo dati di fatturazione di Hotel Demo Sol"
faq:
  - q: "Cos'è un portale ospiti per hotel?"
    a: "Una pagina della tua struttura in cui gli ospiti chiedono da soli ciò che serve. In Hotelier Tools offre fino a quattro opzioni: il link per la fattura, il link per il check-in, la lista d'attesa e la tua pagina di prenotazione. Non mostra la prenotazione e non permette di pagare o cancellare."
  - q: "Non lo fa già Little Hotelier?"
    a: "Little Hotelier ti offre la pagina di prenotazione e, in Guest Engagement, dei propri moduli di check-in; verifica se il tuo piano li include. Se usi già quel check-in, lascia disattivato quello di Hotelier Tools e attiva solo le pagine che ti mancano."
  - q: "Gli ospiti devono installare un'app o creare un account?"
    a: "No. Sono pagine web che si aprono dal telefono o dal computer. In alcune, l'ospite conferma la propria identità con il cognome o il codice di prenotazione."
  - q: "Queste pagine sono attive per impostazione predefinita?"
    a: "No, nessuna. La lista d'attesa e il modulo di fatturazione sono in beta; il check-in online e il portale sono in alpha. Ognuna si attiva separatamente e puoi fermarti anche a una sola."
  - q: "In quali lingue sono disponibili?"
    a: "Spagnolo, inglese, francese, tedesco, italiano, portoghese, indonesiano e tailandese. I testi scritti da te non vengono tradotti automaticamente."
  - q: "Posso inserire queste pagine nel mio sito web?"
    a: "Solo la lista d'attesa può essere incorporata in un altro sito copiando un frammento di codice. Le altre si aprono da un link, che puoi mettere su un pulsante, in un'email o su un cartoncino."
---

Se usi Little Hotelier, hai già la pagina in cui gli ospiti prenotano. Hotelier Tools può dargliene altre quattro, così fanno dal telefono ciò che di solito finisce in reception: i dati di fatturazione, il check-in, la lista d'attesa e un portale che riunisce tutto.

Funzionano sopra il tuo account Little Hotelier e **sono tutte disattivate di default**. Puoi attivarne una e lasciare le altre per un altro giorno.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Si collega usando le credenziali Little Hotelier del tuo hotel.
::

## Il problema: domande a cui può rispondere solo l'ospite

Ci sono dati che non hai, e che non avrai mai finché qualcuno non te li dà: la partita IVA dell'azienda (in Spagna il CIF), il numero di passaporto, le date in cui potrebbe venire. Chiederli al banco crea fila. Chiederli via email vuol dire tre messaggi avanti e indietro.

Oggi ci si arrangia un po' con tutto:

- Un foglio in reception per i dati di fatturazione, scritto con calligrafia da medico.
- Un'email modello che qualcuno copia, incolla e ogni tanto dimentica di inviare.
- Un quaderno con chi ha chiesto per agosto.
- Il modulo di check-in di Little Hotelier (Guest Engagement), se il tuo piano lo include e lo hai attivato.

Funziona tutto. Il guaio è che ogni passaggio deve passare dalle tue mani.

## Le quattro pagine

| Pagina | A cosa serve | Come ci arriva l'ospite | Stato |
|---|---|---|---|
| **Modulo di fatturazione** | Inserisce ragione sociale, partita IVA o documento (CIF o DNI in Spagna) e indirizzo | Un link personale, inviato via email o copiato | Beta |
| **Check-in online** | Compila i dati di ogni viaggiatore prima dell'arrivo | Un link personale, inviato via email o copiato | Alpha |
| **Lista d'attesa** | Chiede di essere avvisato se si libera una camera | Un indirizzo pubblico, o dentro il tuo sito | Beta |
| **Portale ospiti** | Riunisce le altre tre pagine e la tua pagina di prenotazione | Un indirizzo pubblico e fisso | Alpha |

Nel menu di Hotelier Tools si trovano insieme, sotto **Guest self-service**. Nessuna richiede intelligenza artificiale. E condividono aspetto, recapiti e lingue: li imposti una volta sola.

## Modulo di fatturazione: la partita IVA la scrive chi la sa

**Dove:** **Fattura al check-out > Impostazioni dei link** (`/invoice-on-leave/links/settings`).

1. Attiva **Link per gli ospiti**.
2. Per una singola prenotazione, vai su **Link per gli ospiti** (`/invoice-on-leave/links`), premi **Nuovo link** e scegli **Crea e invia all'ospite** o **Crea e copia il link**.
3. Per smettere di farlo a mano, attiva **Invia l'invito automaticamente**, sotto **Invita tutti gli ospiti**. Per impostazione predefinita parte il giorno del check-out alle 11:00, via email, una volta per soggiorno.

L'ospite vede un breve modulo: azienda, documento d'identità, indirizzo e lingua della fattura. Non può modificare email né numero di telefono.

Che fine fanno i dati inseriti? Di default, se si limitano a **riempire campi vuoti**, vanno dritti in Little Hotelier. Se invece **modificano qualcosa che c'era già**, restano in attesa della tua approvazione. Puoi anche scegliere **Rivedi tutto**.

::callout{type="note" title="Dati salvati non significa fattura emessa"}
Il modulo raccoglie i dati. Perché la fattura parta da sola il giorno del check-out ti serve anche l'attività **Fattura al check-out**. E nessuno verifica la partita IVA presso il fisco (Hacienda in Spagna): se l'ospite sbaglia una cifra, resterà sbagliata.
::

La guida completa è in [fatture intestate a un'azienda](/blog/invoice-in-company-name).

## Check-in online: i dati arrivano prima della valigia

**Dove:** **Registro ospiti > Impostazioni del registro** (`/guest-register/settings`), interruttore **Check-in online**.

L'ospite riceve il link, conferma la propria identità, scansiona il documento con la fotocamera o digita i dati, aggiunge chi viaggia con lui e invia tutto. La foto viene letta sul suo stesso telefono e non viene caricata, a meno che tu non offra una casella facoltativa per migliorare lo scanner e l'ospite la spunti. Tu vedi l'elenco di chi lo ha fatto e di chi manca.

Per gli hotel in Spagna, quei dati servono a preparare il *parte de viajeros* (la schedina alloggiati) per SES.Hospedajes, il sistema del Ministero dell'Interno. Di default non parte alcuna comunicazione finché una persona non preme il pulsante. È la parte più recente: si avvia in ambiente di test, perché con questa connessione non è ancora stata inviata nessuna comunicazione reale.

Se fai già il check-in con Little Hotelier o Chekin, non te ne serve un altro. Due moduli allo stesso ospite sono uno di troppo. Trovi di più in [check-in online con Little Hotelier](/blog/online-check-in-links-little-hotelier).

## Lista d'attesa: per le date oggi al completo

**Dove:** **Coda di disponibilità > Pagina pubblica** (`/availability-watch/public`).

1. Attiva **Pagina aperta**.
2. Scegli **Qualsiasi soggiorno futuro** o **Solo soggiorni entro queste date**. La seconda opzione è molto comoda per agosto o Pasqua.
3. Salva e premi **Copia link**.

Hotelier Tools deve conoscere la tua pagina di prenotazione Little Hotelier: è da lì che arrivano l'indirizzo della pagina e il prezzo che vedrà l'ospite. Se la pagina dice che non ha ancora un indirizzo, controlla le credenziali di Little Hotelier sotto **Credenziali**.

L'ospite sceglie le date e lascia la sua email. Se quelle notti **sono già prenotabili**, la pagina non lo mette in lista: gli mostra il prezzo del tuo sito e un pulsante **Prenota ora**. Se le notti sono piene, l'ospite conferma la propria email ed entra in lista.

Di default il programma controlla la disponibilità ogni 3 ore. Quando tutte le notti richieste sono libere, gli scrive una volta con il link per prenotare. **Non blocca la camera né segue un ordine di coda**: avvisa tutti quelli che corrispondono e chi prenota per primo la prende.

È l'unica delle quattro che puoi inserire nel tuo sito: **Condividi e incorpora** (`/availability-watch/embed`) ti dà il link e il codice.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="La pagina Condividi e incorpora della lista d'attesa: campi facoltativi per precompilare il link (notti, camere, adulti, bambini, tipologia di camera, lingua e codice promozionale) e sotto il link pubblico della demo con il pulsante Copia link" caption="Il link può già includere le date del ponte che vuoi riempire." path="/availability-watch/embed"}
::

::demo-cta{path="/waitlist/hotel-demo-sol"}
::

Trovi più dettagli in [la lista d'attesa per agosto, Pasqua e i ponti](/blog/hotel-waitlist-august-easter-long-weekends).

## Portale ospiti: un solo indirizzo per tutto

**Dove:** **Portale ospiti** (`/settings/guest-portal`).

I link di fattura e check-in sono personali: uno per prenotazione. Non puoi stamparli su un cartoncino. Il portale serve proprio a questo, con un indirizzo fisso come `…/p/example-hotel`.

1. Scrivi l'**Indirizzo della pagina**: da 3 a 40 lettere, numeri e trattini.
2. Sotto **Cosa offre la pagina**, spunta ciò che vuoi: **Voglio la fattura**, **Check-in online**, **Mettimi in lista d'attesa** e **Prenota direttamente**.
3. Attiva **Pagina attiva**, salva e premi **Copia indirizzo**.

Un pulsante compare solo se quella funzione è già attiva. Se non hai attivato il check-in, non appare.

Per la fattura e il check-in, l'ospite inserisce **codice di prenotazione** e **cognome**. Mai l'email. Se i dati coincidono, il link parte verso l'indirizzo già presente sulla prenotazione. La pagina dà sempre la stessa risposta, che la prenotazione esista o no: “Controlla la posta. Se troviamo quella prenotazione, inviamo il link all'indirizzo indicato.” Così nessuno può usarla per scoprire chi dorme nel tuo hotel.

### Cosa non fa il portale

- **Non mostra la prenotazione**, né permette di modificarla, cancellarla o pagarla.
- **Non invia un secondo link.** Se quel soggiorno ne ha già ricevuto uno, non ne parte un altro e l'ospite vede lo stesso messaggio di sempre. Nel tuo elenco **Richieste** risulta come **Già inviato**, e spetta a te decidere se inviare un nuovo link. Succede, per esempio, a chi ha già ricevuto l'invito automatico il giorno del check-out.
- **Senza email sulla prenotazione, non arriva nulla.** Lo vedrai anche in **Richieste**.
- **Non genera un codice QR.** Ti dà l'indirizzo e puoi creare il codice con qualsiasi generatore. Se poi cambi l'indirizzo, il codice stampato smette di funzionare.

## I tuoi colori e i tuoi recapiti su tutte e quattro

Una pagina che non somiglia per niente al tuo hotel mette in guardia le persone, ed è giusto così. In **Impostazioni del sito pubblico** (`/settings/guest-profile`) decidi una volta sola:

- **L'aspetto.** Sette temi: Classico, Nordico, Costiero, Storico, Plaza, Mezzanotte e **Come la mia pagina di prenotazione**, che copia i colori della tua pagina di prenotazione una volta importata.
- **I recapiti.** Nome, indirizzo, telefono ed email, esattamente come li vedrà l'ospite.
- **Orari e mappa.**

Sotto **Anteprima di ciò che vedono gli ospiti** (`/settings/guest-profile/preview`) puoi aprire il modulo di fatturazione, il check-in e la lista d'attesa con il tuo tema, sia in formato telefono sia da computer. Dai un'occhiata prima di inviare il primo link.

Le pagine sono disponibili in otto lingue. Ciò che scrivi tu, come un messaggio di benvenuto, non viene tradotto automaticamente.

## Cosa chiedi e come è protetto il link

Un link personale è una chiave. Ecco le protezioni e cosa dipende da te:

| | Modulo di fatturazione | Check-in online |
|---|---|---|
| Chiede chi sei? | Sì sui link riutilizzabili; su quelli monouso, se lo attivi | Sì, di default |
| Risposte errate | Alla quinta si blocca | Alla quinta si blocca |
| Possono funzionare due link insieme per la stessa prenotazione? | No: il nuovo annulla il vecchio | No: il nuovo annulla il vecchio |

Chiedi solo ciò che ti serve davvero. Per una fattura non servono i passaporti dei bambini. E controlla l'informativa sulla privacy mostrata in ogni pagina: la tua struttura è il titolare del trattamento di quei dati. C'è una sola eccezione: Hotelier Tools risponde delle foto inviate tramite la casella facoltativa dello scanner.

## Esempio: un venerdì con tutte e quattro attive

L'Hotel Esempio ha 14 camere e una persona in reception.

- **11:00.** Nuria Prat è appena partita: tre notti, 267,00 €. Riceve l'invito e dal taxi inserisce ragione sociale e CIF (la partita IVA spagnola). Quei campi erano vuoti, quindi entrano nella prenotazione.
- **12:30.** Tom Becker arriva lunedì e ha già completato il check-in online per il suo gruppo di quattro persone. Il **Registro ospiti** mostra **Check-in ricevuto**.
- **16:00.** Una coppia vuole venire a Pasqua ma l'hotel è al completo. Si iscrive alla lista d'attesa dal sito dell'hotel. Sabato si libera una camera per tutte quelle notti e al controllo successivo riceve l'avviso con il link per prenotare.
- **19:00.** Iván Soto, che resta fino a domenica, vede in camera il cartoncino con l'indirizzo del portale. Vuole sistemare la fattura. Inserisce codice di prenotazione e cognome e riceve il link all'email della prenotazione.

La reception ha ancora lavoro da fare: controllare i documenti di Tom e verificare che il CIF di Nuria sia corretto. Ciò che non fa più è ricopiarli a mano.

## Da quale iniziare

Una alla volta. Di solito questo ordine ha senso:

1. **Se fatturi alle aziende**, il modulo di fatturazione. È utile fin dal primo check-out.
2. **Se vai al completo in stagione**, la lista d'attesa. Prima carica tariffe e disponibilità di quelle date in Little Hotelier.
3. **Se hai fila agli arrivi**, il check-in online. È in alpha: provalo prima su poche prenotazioni.
4. **Il portale, per ultimo.** Senza le altre pagine attive ha ben poco da offrire.

Prova ogni pagina come se fossi l'ospite. Se non la capisci subito dal telefono, non la capirà nemmeno lui.

## In sintesi

- Little Hotelier ti dà la pagina di prenotazione. Hotelier Tools aggiunge dati di fatturazione, check-in, lista d'attesa e un portale che li riunisce.
- Sono tutte disattivate di default. La lista d'attesa e il modulo di fatturazione sono in beta; check-in e portale in alpha.
- Il portale non chiede mai l'email né dice se una prenotazione esiste. Il link parte all'indirizzo email della prenotazione.
- La lista d'attesa avvisa gli ospiti, non prenota. Il modulo salva i dati, non emette la fattura.
- Se usi già il check-in di Little Hotelier o Chekin, non attivarne un altro.

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure guarda prima la [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.
