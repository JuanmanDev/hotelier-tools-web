---
title: "Meno burocrazia, più hotel: guida per piccoli hotel che usano Little Hotelier"
seoTitle: "Meno burocrazia in un piccolo hotel con Little Hotelier"
description: "Un giorno e un mese in una pensione su Little Hotelier: arrivi, email, prezzi, fatture e indagine INE spagnola, più un piano in 7 giorni per meno burocrazia."
date: 2026-12-28
category: tips
tags: [burocrazia, piccolo hotel, pensione, reception, fatture, ine, little hotelier]
keywords: [ridurre burocrazia hotel, gestione piccolo hotel, come gestire una pensione, automatizzare attività hotel, amministrazione reception hotel, guida little hotelier]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-housekeeping.webp
coverAlt: "Liste del giorno di Hotelier Tools, scheda Pulizie: ogni camera, cosa c'è da fare e quale ospite parte, arriva o resta. Dati dimostrativi inventati"
faq:
  - q: "Da dove comincio per ridurre la burocrazia in un piccolo hotel?"
    a: "Segna ogni check-in prima di chiudere la reception. Non costa nulla, lo fai in Little Hotelier e da questo dipendono il check-out automatico, la fattura al check-out e, in Spagna, l'indagine di occupazione dell'INE."
  - q: "Devo lasciare Little Hotelier per usare Hotelier Tools?"
    a: "No. Le tue prenotazioni, tariffe e fatture restano in Little Hotelier. Hotelier Tools legge ciò che c'è già. Scrive lì solo quando glielo chiedi tu, quando scatta un'attività che hai attivato o quando un ospite compila un modulo che gli hai inviato."
  - q: "Cosa parte in automatico appena collego Little Hotelier?"
    a: "Poche attività che non modificano nulla in Little Hotelier. Le due che noti di più sono il controllo Prima dell'arrivo, che avvisa il tuo team, e il controllo della lista d'attesa, che avvisa chi ha chiesto determinate date appena si liberano. Il check-out automatico, la fattura al check-out, i promemoria di pagamento e il pilota automatico dei prezzi arrivano disattivati."
  - q: "Mi serve l'intelligenza artificiale?"
    a: "No. Le liste, i controlli, le fatture, la lista d'attesa e il report INE funzionano con regole fisse. L'IA è facoltativa: puoi usarla per fare domande in linguaggio naturale, tradurre testi o preparare bozze."
  - q: "Serve a qualcosa se il mio hotel non è in Spagna?"
    a: "Sì, a parte due funzioni. L'indagine di occupazione dell'INE e la comunicazione degli ospiti alla polizia tramite SES.Hospedajes sono obblighi per gli hotel in Spagna. Tutto il resto funziona per qualsiasi hotel che usa Little Hotelier."
---

Per tagliare la burocrazia in un piccolo hotel che usa Little Hotelier, segna ogni dato una volta sola e al momento giusto: il check-in, la camera, il documento d'identità, l'azienda, la provincia. Questa guida segue un hostal (una piccola pensione spagnola) lungo una giornata e un mese, e ti mostra passo dopo passo cosa fai in Little Hotelier, cosa può fare Hotelier Tools al posto tuo e dove trovare la guida completa.

Hostal Siete Gatos (“Sette Gatti”) è inventato, e lo sono anche i suoi ospiti. Ha dodici camere, una proprietaria, Pilar, e un receptionist del pomeriggio, Rubén. Gatti, per ora, nessuno.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Si collega usando le credenziali Little Hotelier del tuo hotel.
::

## Dove finisce il tempo in un piccolo hotel?

Quasi mai in un solo grande lavoro. Finisce nel cercare, ancora una volta, un dato che nessuno ha segnato. Ecco cosa si ferma in Hotelier Tools quando manca un dato in Little Hotelier:

| Dato mancante nella prenotazione | Cosa si blocca dopo |
|---|---|
| **Il check-in** | Il check-out automatico la salta, la fattura al check-out non parte e, in Spagna, il report INE (l'indagine di occupazione dell'istituto di statistica) non è pronto |
| **La camera** | Quell'arrivo non compare sul foglio delle pulizie |
| **Il pagamento** | Il check-out automatico la lascia a una persona |
| **Il documento d'identità** | Nemmeno in questo caso il check-out automatico la chiude e, alla fatturazione di fine mese, finisce in **Errori** |
| **Il CIF (codice fiscale spagnolo) o l'indirizzo dell'azienda** | La fattura aziendale non viene emessa |
| **Il paese o la provincia** | Il report INE resta in attesa |

Non ti diremo quante ore risparmierai, perché non le abbiamo misurate. Misuralo tu stesso: per una settimana, fai un segno su un foglio ogni volta che apri una prenotazione per cercare qualcosa che avevi già chiesto.

## Prima dell'arrivo degli ospiti: camere e saldi da incassare

Venerdì 12 febbraio 2027, ore 9:20. Pilar apre la posta con il primo caffè.

**A mano**, andresti in **Front Desk > Reservations** su Little Hotelier, filtreresti per data di check-in e cercheresti i vuoti nelle colonne **Room** e **Outstanding**. Funziona, se qualcuno se ne ricorda ogni giorno.

**Con Hotelier Tools**, il controllo **Prima dell'arrivo** esamina ogni mattina gli arrivi dei prossimi 7 giorni e ti scrive via email solo se c'è qualcosa di nuovo o cambiato. Viene creato in automatico quando colleghi Little Hotelier, se non hai già un altro controllo. Verificalo in **Controlli automatici** (`/automated-checks`, beta).

Non c'è? Attivalo con **Salva e attiva l'attività**, ma guarda prima i suoi interruttori. Se lo crei tu, **Correggi i centesimi automaticamente** e **Registrare i prepagamenti OTA in questa fase** sono attivi per impostazione predefinita, ed entrambi scrivono in Little Hotelier. (Un'OTA è un'agenzia di viaggi online, come Booking.com.)

L'email di oggi ha due avvisi:

- La famiglia Duarte ha prenotato ieri sera, arriva oggi e non ha una camera.
- Ana Ferrer, che ha prenotato sul sito dell'hostal, arriva venerdì 19 e deve ancora pagare 116,00 €.

L'avviso sul saldo esclude le prenotazioni che inserisci a mano in Little Hotelier: controlla quelle da solo.

Pilar assegna la camera in Little Hotelier e preme **Verifica** sotto **Problemi**. Per casi come quello di Ana ci sono i **Promemoria di pagamento**, che scrivono all'ospite nei giorni che scegli tu. Arrivano disattivati, e **Anteprima di oggi** mostra a chi scriverebbero senza inviare nulla.

Approfondisci in [gli 8 problemi da intercettare prima dell'arrivo degli ospiti](/blog/hotel-front-desk-checklist-automation) e [link e promemoria di pagamento](/blog/little-hotelier-payment-links).

### E i dati dei viaggiatori?

Possono arrivare prima delle valigie. Con il [check-in online](/blog/online-check-in-links-little-hotelier) (alpha, disattivato per impostazione predefinita), l'ospite compila i dati di tutto il gruppo dal telefono. Se lo fai già con Little Hotelier o Chekin, non attivarne un altro: due moduli sono più burocrazia, non meno.

## Email e messaggi: hanno una prenotazione?

12:30. Quattro email non lette e quattro compiti diversi:

| Cosa dice | Ha una prenotazione? | Cosa fa Pilar |
|---|---|---|
| Javier Olmo chiede una fattura intestata alla sua azienda | Sì, arriva oggi | Gli invia il modulo per i dati di fatturazione |
| Una coppia chiede informazioni per maggio | No | Risponde con un prezzo e un link per prenotare |
| Irene Soler chiede se c'è l'ascensore | Sì, arriva oggi | Risponde e si appunta di controllare la descrizione |
| Qualcuno pretende un rimborso e invia un link | No | Non clicca nulla e verifica a parte |

La domanda che li smista trova risposta cercando il mittente in Little Hotelier. Con la tua casella collegata, **Posta in arrivo** (`/messaging`, alpha) lo cerca per te, affianca la prenotazione al messaggio e ti avvisa se nota segnali di truffa. Non li intercetta tutti e non decide al posto tuo. Il metodo completo è in [come smistare la posta del tuo hotel](/blog/hotel-inbox-booking-invoice-question-scam), e i trucchi più comuni sono in [truffe via messaggio rivolte agli hotel](/blog/hotel-scam-messages). Se scrivi codice, puoi anche [leggere la posta del tuo hotel tramite API](/blog/ai-review-hotel-emails-api).

Se ogni settimana qualcuno chiede dell'ascensore, il problema è la tua pagina di prenotazione, che non lo dice. Sistemala una volta sola, in tutte le lingue: [migliora e traduci la descrizione della struttura](/blog/translate-property-description-little-hotelier).

## Prezzi e date al completo

### Sabato prossimo ho prezzi troppo bassi?

17:00. Pilar guarda sabato 20 febbraio, per due persone. La sua doppia costa 54 € in Little Hotelier e appare a 63 € su Booking.com. Sullo stesso sito, i suoi tre vicini chiedono 74 €, 78 € e 81 €.

Il confronto corretto è portale con portale: 63 € contro 74 €, 11 € in meno del più economico. Porta la doppia a 60 € in **Front Desk > Inventory** e, con lo stesso ricarico sul portale, apparirà intorno ai 70 €.

Puoi controllarlo nel report **Competitor rates** di Little Hotelier, se il tuo account lo include, oppure in **Prezzi dei concorrenti** (`/competitor-prices`, beta), che raccoglie diversi siti di prenotazione. Non sono prezzi in tempo reale e la pagina non modifica alcuna tariffa. Di più in [prezzi dei concorrenti nel mercato alberghiero](/blog/competitor-prices-hotel-market).

### Cosa dico a chi chiede quando sono al completo?

17:40. Chiama Carla Nieto: vuole una doppia da giovedì 25 a domenica 28 marzo, settimana di Pasqua. Non c'è più posto. Rubén potrebbe segnarla sul quaderno, che ha già tre Carla senza cognome. Invece la aggiunge alla **Coda di disponibilità** (`/availability-watch`, beta), la lista d'attesa.

Per impostazione predefinita, la disponibilità viene controllata ogni 3 ore. Se si liberano tutte e tre le notti, Carla riceve un messaggio con il link per prenotare. La lista non blocca la camera per lei e avvisa contemporaneamente tutte le persone compatibili.

- Cosa dire e cosa preparare: [agosto, Pasqua e ponti](/blog/hotel-waitlist-august-easter-long-weekends).
- I passaggi: [una lista d'attesa per le date al completo](/blog/hotel-waitlist-sold-out-dates).
- Agenzie e gruppi: [la coda delle richieste](/blog/hotel-availability-requests-queue).

## Il giorno dell'arrivo: una lista stampata e un check-in segnato

Al mattino Pilar aveva stampato le **Liste del giorno** (`/daily`): arrivi, partenze, ospiti in casa e pulizie, con **Stampa tutte le liste**. Anche Little Hotelier ha [i propri report mattutini](/blog/little-hotelier-daily-lists). Questi sono gli arrivi:

| Ospite | Camera | Notti | Saldo dovuto | Cosa fare |
|---|---|---|---|---|
| Famiglia Duarte, 4 persone | 11, appena assegnata | 3 | 0,00 € | Avvisare le pulizie |
| Javier Olmo | 5 | 1 | 0,00 € | Fattura alla sua azienda |
| Irene Soler, 2 persone | 3 | 2 | 0,00 € | Nulla |
| Lukas Brandt | 9 | 1 | 58,00 € | Incassare all'arrivo |

Lukas arriva alle 21:40, mentre squilla il telefono. Rubén incassa il pagamento, lo registra, gli dà la chiave e gli spiega la colazione. Non segna il check-in.

Si sarebbe visto nella scheda **Arrivi**, dove Lukas è l'unico senza “Check-in fatto”. Ma qualcuno deve aprirla: **quella sera stessa non arriva nessun avviso**. Rubén chiude e va a casa. Ricordati di Lukas.

La routine che evita che succeda anche a te è in [cosa succede se dimentichi di segnare il check-in](/blog/forgotten-check-in-little-hotelier).

## Il check-out e la fattura

Sabato 13. Javier parte presto e la sua fattura viene inviata da sola. Ecco cosa è successo dietro le quinte:

1. **Ha inserito i dati da solo.** Venerdì, in **Link per gli ospiti** (`/invoice-on-leave/links`, disattivato finché non lo attivi tu), Pilar ha premuto **Nuovo link** e scelto **Crea e invia all'ospite**. Javier ha inserito la sua azienda, il CIF e l'indirizzo. Poiché quei campi erano vuoti, sono finiti direttamente nella prenotazione.
2. **Pilar li ha controllati e ha contrassegnato il soggiorno.** Sotto **Fattura al check-out > Aggiungi prenotazioni** (`/invoice-on-leave/add`) ha attivato **Fattura automatica**.
3. **Alle 15:05** l'attività di check-out ha chiuso il suo soggiorno. Aveva il check-in fatto, un documento d'identità registrato e nessun saldo dovuto.
4. **Alle 16:00** l'attività di fatturazione ha chiesto a Little Hotelier di generare la fattura e inviarla via email.

Entrambe le attività arrivano disattivate, perché una modifica le prenotazioni e l'altra scrive ai tuoi ospiti. Le crei in **Fattura al check-out** (`/invoice-on-leave`, beta). Senza l'attività di fatturazione, il modulo salva i dati e finisce tutto lì.

**A mano**, in Little Hotelier, è **Invoices > Generate invoice** e poi **Email > Invoice** su ogni prenotazione. Per due partenze, va benissimo così.

E Lukas? Se n'è andato anche lui. La sua prenotazione è ancora su **Confirmed**, quindi nulla la chiude. L'email dell'attività di check-out lo segnala come possibile no-show quel giorno e nei giorni seguenti, ma nessuno si ferma a leggerla.

::screenshot{src="/images/blog/demo/en/daily-lists-departures.webp" alt="Scheda Partenze delle Liste del giorno nella demo: due ospiti in partenza, ciascuno con saldo dovuto di 0,00 € ed etichetta Non fatturata" caption="Le partenze del giorno, con quanto devono pagare e se hanno già una fattura." path="/daily/departures"}
::

Approfondisci in [inviare la fattura al check-out](/blog/send-invoice-to-guest-at-checkout), [fatture intestate a un'azienda](/blog/invoice-in-company-name) e [le pagine dove gli ospiti fanno da soli](/blog/hotel-guest-self-service-pages).

## Fine mese: l'indagine INE e le fatture

### L'indagine INE, in Spagna

Lunedì 22 febbraio. L'INE, l'Istituto Nazionale di Statistica spagnolo, ha selezionato Siete Gatos per la sua indagine di occupazione (solo hotel in Spagna) e chiede la settimana dal 15 al 21 febbraio. A mano, Pilar conterebbe ospiti e pernottamenti per paese e provincia e li inserirebbe sul sito dell'INE. In **Provenienza ospiti** (`/reports/guest-origins`) genera il report dal 1° al 21, perché il file parte dal giorno 1 del mese.

La schermata dice **Non ancora pronto per l'invio**, per due motivi: tre prenotazioni non hanno la provincia e un certo Lukas Brandt, arrivato il 12, non ha ancora il check-in segnato.

Rubén se lo ricorda: è venuto, ha dormito e ha lasciato una buona mancia. Pilar segna il suo check-in e check-out in Little Hotelier, completa le province e aggiorna il report, che guadagna un arrivo e una notte. Se Lukas non fosse venuto, avrebbe premuto **Non arrivato**.

Il clic mancato un venerdì è saltato fuori dieci giorni dopo. Di più in [l'indagine INE da Little Hotelier](/blog/ine-hotel-occupancy-survey).

### Le fatture del mese

Lunedì 1° marzo. Pilar apre **Download fatture** (`/invoices`), preme **Genera fatture** e sceglie **Mese scorso**. Prima di avviare passa in rassegna le caselle di spunta, perché alcune arrivano già selezionate e scrivono in Little Hotelier: completare i check-out in sospeso, segnare come pagate le prenotazioni già incassate dal portale e, a seconda delle impostazioni, sistemare differenze di pochi centesimi.

L'hostal ha avuto 43 partenze a febbraio. Alla fine, 41 hanno una fattura e 2 sono in **Errori** con “DNI mancante” (il DNI è la carta d'identità spagnola), perché il modulo richiede un documento d'identità a meno che non togli la spunta a quella casella. Quella di Javier esisteva già e non viene ripetuta. Non viene inviato nulla agli ospiti.

Lo ZIP con tutti i PDF è trimestrale, non mensile, quindi Pilar scaricherà la copia per il commercialista ad aprile. I passaggi e le caselle di spunta sono in [scaricare ed emettere le fatture di Little Hotelier](/blog/download-all-little-hotelier-invoices). L'altra metà, lavanderia ed elettricità, è in [fatture dei fornitori](/blog/supplier-invoices-by-email).

## Con la tua IA

Puoi anche chiedere invece di aprire schermate. Collega [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) o [Grok, Codex e le opzioni di Google](/blog/connect-gemini-grok-codex-to-little-hotelier), scegli **Sola lettura** e prova questo alla chiusura:

::prompt{label="Prima di chiudere la reception"}
Con Hotelier Tools: chi doveva arrivare oggi e non ha ancora il check-in effettuato? Chi arriva domani senza camera assegnata? Chi parte domani con qualcosa da pagare? Dimmi quali date hai controllato e non modificare nulla.
::

La prima domanda avrebbe scovato Lukas. Intendiamoci, l'IA risponde quando glielo chiedi; non fa la guardia da sola. E tutto ciò che legge, nomi e importi inclusi, va all'azienda che la fornisce.

- Altri prompt: [25 prompt per la reception](/blog/ai-prompts-little-hotelier-recipes).
- Senza collegare un'altra IA: [la Chat IA della dashboard](/blog/ai-assistant-hotel-front-desk) (beta).
- Per cambiare prezzi o chiusure: [configura Little Hotelier con la tua IA](/blog/configure-little-hotelier-with-ai).
- Per riceverlo via email senza chiedere: [tre ricette n8n](/blog/n8n-little-hotelier-api-mcp-connect) e [gli arrivi di domani](/blog/n8n-daily-arrivals-email-little-hotelier).

## Cosa resta compito tuo

- **Sapere chi ha varcato la porta.** Nessun software ha visto Lukas.
- **Controllare i dati.** Nessuno verifica il CIF con Hacienda (il fisco spagnolo), e sei tu a guardare il documento d'identità.
- **Decidere.** Il prezzo, il rimborso, l'email sospetta e l'invio del report INE spettano a una persona.
- **Tenere d'occhio le novità.** La dashboard è in beta, mentre Posta in arrivo, check-in online e portale ospiti sono in alpha. Mantieni il tuo metodo abituale finché non ti fidi.

## La tua prima settimana, giorno per giorno

Una cosa al giorno, in questo ordine:

| Giorno | Cosa fai | Come capisci che funziona |
|---|---|---|
| **1** | Collega Little Hotelier in **Credenziali** (`/credentials`), preferibilmente con l'accesso **Avanzato**. Scegli chi riceve gli avvisi in **Impostazioni > Destinatari dei report** | Sotto **Prenotazioni**, una prenotazione che conosci mostra date e camera |
| **2** | Stampa le **Liste del giorno** e usale accanto alla tua lista abituale. La sera, controlla **Arrivi** | Entrambe le liste dicono le stesse cose e tutti quelli che dormono in struttura risultano con “Check-in fatto” |
| **3** | Apri **Problemi** e sistema ciò che ha trovato **Prima dell'arrivo** | Quando premi **Verifica**, l'avviso si chiude |
| **4** | Crea l'attività **Fattura al check-out** e attiva **Fattura automatica** per una sola prenotazione che abbia un indirizzo email. Fai il check-out a mano, prima delle 16:00 | L'ospite riceve una fattura, una sola volta, con i suoi dati |
| **5** | Aggiungi alla **Coda di disponibilità** qualcuno che ha chiesto una data al completo | La scheda **Controlli sulla coda** mostra **In funzione** |
| **6** | In **Concorrenti e mercato**, inserisci la tua città, il nome del tuo hotel e quelli di tre-cinque vicini, esattamente come appaiono sul sito di prenotazione. Salva e, in **Prezzi dei concorrenti**, premi **Rileva dati…** e **Metti in coda la rilevazione** | Vedi il tuo prezzo e i loro per la stessa notte |
| **7** | Collega la tua IA in **Sola lettura** e chiedile degli arrivi di domani | Dice le stesse cose delle **Liste del giorno** |

**Lascia disattivati questa settimana:** il check-out automatico (in **Fattura al check-out** vedrai un avviso rosso che lo suggerisce; può aspettare), i promemoria di pagamento, il pilota automatico dei prezzi e **Accesso completo** per l'IA. **Per la seconda settimana:** la casella email, il modulo fattura e, se ti serve, il check-in online.

La configurazione schermata per schermata è nella [guida al primo giorno](/blog/hotelier-tools-first-day-setup-guide).

::demo-cta{path="/daily"}
::

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure guarda prima la [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.

## Riepilogo

- La burocrazia in un piccolo hotel consiste quasi sempre nel rincorrere dati mancanti. Segnali una volta sola, con l'ospite davanti a te.
- Il primo è il check-in: senza di esso, il check-out automatico, la fattura al check-out e, in Spagna, il report INE si bloccano tutti.
- Al mattino, **Prima dell'arrivo** e **Liste del giorno**. La sera, **Arrivi**. A inizio mese, **Genera fatture** e svuota **Errori**.
- Attiva una cosa al giorno e verifica ciascuna prima di passare alla successiva.
