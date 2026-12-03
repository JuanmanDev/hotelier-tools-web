---
title: "Chiedi a Expedia di pagarti ogni giorno, in automatico: basta copiare gli ID prenotazione in Partner Central"
seoTitle: "Automatizza ogni giorno le richieste di pagamento Expedia"
description: "Basta incollare gli ID prenotazione in Partner Central. Hotelier Tools chiede ogni mattina a Expedia di pagare ogni soggiorno, senza dimenticarne nessuno."
date: 2026-12-03
category: invoicing
tags: [expedia, expedia collect, pagamenti, partner central, automazione, ostello, attività programmate]
keywords: [automatizzare richiesta pagamento expedia, expedia collect pagamento automatico, copiare id prenotazione expedia partner central, richiesta pagamento expedia ogni giorno, incassare expedia automaticamente, pagamenti expedia collect hotel ostello, smettere chiedere pagamenti expedia a mano, automazione partner central pagamenti]
feature: automated-checks
demoPath: /credentials/expedia-extranet/automatic-requests
cover: /images/blog/demo/en/expedia-collect-preview-run.webp
coverAlt: "Dettagli esecuzione dell'attività Request Expedia Collect payments in Hotelier Tools, segnata Success: in anteprima, 1 soggiorno verrebbe richiesto a Expedia (54,08 EUR) e 2 soggiorni rifiutati prima da Expedia restano a una persona"
faq:
  - q: "Expedia mi paga ogni giorno se automatizzo le richieste?"
    a: "No. Ciò che gira ogni giorno è la richiesta. Expedia paga poi ogni richiesta secondo i tuoi termini di pagamento, di solito 30 giorni dopo, più 2-8 giorni bancari. Chiedere ogni mattina significa che nessun soggiorno aspetta settimane e nessuno viene dimenticato."
  - q: "Devo ancora copiare gli ID prenotazione in Partner Central?"
    a: "Non per i soggiorni Expedia Collect richiesti da Hotelier Tools. L'attività programmata trova i soggiorni con check-out effettuato, invia la stessa richiesta Create Invoice di Partner Central e conserva l'ID di coda di Expedia per ciascuno."
  - q: "Può chiedere due volte a Expedia per lo stesso soggiorno?"
    a: "No. Ogni soggiorno viene riservato prima dell'invio, che a chiedere sia una persona, l'attività giornaliera o il controllo al check-out. I soggiorni rifiutati o rimasti senza risposta da Expedia restano da verificare a una persona."
  - q: "È completamente autonomo?"
    a: "Quasi. Non accede mai da solo a Partner Central: una persona accede una volta, e l'attività Keep Expedia signed in mantiene attiva la sessione. Se Expedia chiude la sessione, qualcuno accede di nuovo. Anche i soggiorni rifiutati richiedono una persona."
  - q: "Addebita le carte virtuali di Expedia?"
    a: "No. I soggiorni pagati con carta virtuale compaiono come Virtual card e vengono saltati. Addebitali sul tuo POS a partire dalla data di check-in."
  - q: "Hotelier Tools fa parte di Expedia o di Little Hotelier?"
    a: "No. Hotelier Tools è indipendente e non è affiliato né approvato da Expedia Group, SiteMinder o Little Hotelier. Funziona con il tuo login di Little Hotelier e il tuo login di Partner Central."
---

Con Expedia Collect, Expedia trattiene i soldi dell'ospite finché non glieli chiedi. Per la maggior parte dei piccoli hotel e degli ostelli significa una trafila fissa: aprire Partner Central, cercare un intervallo di date, copiare gli ID prenotazione, spuntare i soggiorni, creare la fattura, annotare l'ID di coda. Se lo fai tardi, i soldi arrivano tardi. Se dimentichi un soggiorno, Expedia non lo paga mai. Hotelier Tools (beta) fa quel giro per te ogni mattina: trova i soggiorni con check-out effettuato, chiede a Expedia di pagarli e tiene traccia di ogni risposta. Smetti di rincorrere Expedia e torni ai tuoi ospiti.

Per tutti i dettagli operativi (carta virtuale, richiesta di pagamento, pagamenti automatici e il limite di 365 giorni), leggi [Expedia Collect: come farsi pagare con la carta virtuale o la richiesta di pagamento](/blog/expedia-collect-payment-requests).

## La trafila che puoi abbandonare

Richiedere a mano un pagamento Expedia Collect funziona così, ogni volta:

1. Accedi a Partner Central e apri **Payments > Request a payment from Expedia Group**.
2. Cerca **By Date Range** (al massimo 31 giorni) oppure incolla fino a 200 ID in **By Reservation ID**.
3. Individua quali soggiorni sono ancora non pagati e non ancora richiesti, di solito confrontando con la tua lista di Little Hotelier.
4. Spuntali, controlla gli importi e premi **Create Invoice**.
5. Copia da qualche parte il **Transmission Queue ID**, così puoi seguire il pagamento in seguito.

Nulla di tutto ciò è difficile. È solo facile rimandarlo, e ogni settimana che rimandi è una settimana più tardi in cui Expedia fa partire il suo conteggio per il pagamento. In un mese pieno è anche facile perdersi una prenotazione tra decine.

## Prima e dopo

| | A mano in Partner Central | Con Hotelier Tools |
|---|---|---|
| Trovare i soggiorni da chiedere | Cercare le date, confrontare col PMS | Ogni soggiorno Expedia mostra già il suo stato di pagamento |
| ID prenotazione | Copiati e incollati, 31 giorni alla volta | Mai copiati: li raccoglie l'attività |
| Quando succede | Quando qualcuno si ricorda | Ogni giorno, in modo predefinito alle 09:30 |
| Chiedere due volte per sbaglio | Possibile | Bloccato: ogni soggiorno è riservato una sola volta |
| ID di coda e risposte | Su un blocco note o un foglio di calcolo | Salvati su ogni soggiorno, con chi ha chiesto |
| Soggiorni dimenticati | Persi dopo 365 giorni | Visibili come **To request** finché qualcuno se ne occupa |

I soldi non arrivano prima di quanto consentano i termini di Expedia, di solito 30 giorni dopo ogni richiesta. Ciò che cambia è che ogni richiesta parte il giorno dopo il check-out invece che quando qualcuno trova il tempo.

## Come funziona in Hotelier Tools

### 1. Collega Partner Central una volta

In **Credentials > Expedia Partner Central** (`/credentials/expedia-extranet`) accedi con il tuo login di Partner Central, o meglio ancora con un utente Partner Central separato che inviti per Hotelier Tools. La prima volta Expedia può inviare un codice via email; lo inserisci. Da lì in poi, l'attività **Keep Expedia signed in** mantiene attiva la sessione ogni 20 minuti.

La stessa pagina elenca ogni soggiorno Expedia con check-out nelle date che scegli, mostrando a che punto sono i soldi: **To request**, **Requested**, **Refused by Expedia**, **Reconciled by Expedia**, **Paid by Expedia**, **Virtual card** e altri stati.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-states.webp" alt="Scheda Expedia Collect payments in Hotelier Tools: chip All 7, To request 2 (€224.08), Refused by Expedia 1, Check in Partner Central 1, Requested 1, Reconciled by Expedia 1 e Cancelled 1, e sette soggiorni demo con importo, stato, chi ha chiesto e ID di coda Expedia" caption="Ogni soggiorno Expedia con lo stato del relativo pagamento. Nessun ID prenotazione da copiare: i soggiorni da richiedere sono già segnati." path="/credentials/expedia-extranet"}
::

### 2. Attiva la richiesta giornaliera

In **Automatic Expedia payment requests** (`/credentials/expedia-extranet/automatic-requests`), premi **Every day at 09:30**. Così crei l'attività programmata **Request Expedia Collect payments**. Parte in **Preview**: ogni esecuzione scrive quali soggiorni richiederebbe senza inviare nulla, così puoi controllare qualche mattina prima. Quando la lista ti convince, imposta **What a run does** su **Request: ask Expedia to pay**.

I valori predefiniti vanno bene per la maggior parte delle strutture: chiedere quando il check-out ha 1 giorno, guardare indietro di 30 giorni e inviare al massimo 20 soggiorni per esecuzione. Puoi anche fissare un tetto per soggiorno, così un importo insolitamente alto aspetta una persona.

::screenshot{src="/images/blog/demo/en/expedia-collect-preview-run.webp" alt="Dettagli dell'esecuzione dell'attività Request Expedia Collect payments, segnata Success: Preview, nothing sent: 1 stay would be requested from Expedia (54.08 EUR). 2 stays Expedia refused or did not answer before are left for a person" caption="In anteprima, l'esecuzione di ogni mattina elenca cosa richiederebbe. Passa a Request quando ti fidi della lista." path="/credentials/expedia-extranet/automatic-requests"}
::

### 3. Oppure chiedi alla partenza dell'ospite

Se esegui già i controlli **When they leave**, il controllo **Expedia Collect payment** può inviare la richiesta al check-out. Possono essere attivi entrambi insieme: un soggiorno viene riservato una sola volta.

::screenshot{src="/images/blog/demo/en/expedia-collect-checkout-check.webp" alt="Pagina dei controlli When they leave con il controllo Expedia Collect payment, che avvisa di un importo non ancora richiesto e, con la correzione attiva, chiede a Expedia una volta per soggiorno" caption="Il controllo al check-out può chiedere a Expedia ogni soggiorno quando l'ospite parte." path="/automated-checks/moment/at_checkout"}
::

### 4. Guarda solo le eccezioni

**Expedia payments** (`/automated-checks/expedia-payments`) conserva ogni richiesta: chi ha chiesto (una persona, l'attività giornaliera, il controllo al check-out, l'assistente o l'API), l'ID di coda e cosa ha risposto Expedia. Quasi tutti i giorni non c'è nulla da fare. Quando Expedia rifiuta un soggiorno, ad esempio perché l'importo non corrisponde, compare qui con il motivo e un pulsante **Ask again**.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-history.webp" alt="Pagina storico Expedia payments con filtri, chip Requested 12, Refused by Expedia 1 e Check in Partner Central 1, un pulsante Ask again e l'elenco delle richieste con chi ha chiesto e risposta di Expedia" caption="Il registro di ogni richiesta. Lo apri solo per i pochi soggiorni che Expedia ha rifiutato o lasciato senza risposta." path="/automated-checks/expedia-payments"}
::

## Cosa ti riprendi

- **Tempo.** Niente sessione settimanale in Partner Central, niente ID copiati, niente foglio di calcolo con gli ID di coda.
- **Soldi che ti sarebbero sfuggiti.** Un soggiorno mai richiesto da nessuno resta visibile come **To request**, invece di scadere in silenzio dopo 365 giorni.
- **Flusso di cassa più regolare.** Le richieste partono ogni giorno, quindi i pagamenti di Expedia arrivano distribuiti nel mese anziché in un'unica mandata tardiva.
- **Tranquillità.** Ogni richiesta ha un responsabile, un ID di coda e una risposta da mostrare al tuo commercialista.
- **Attenzione per gli ospiti.** La reception dedica il suo tempo agli arrivi e ai messaggi, non a una extranet.

## Cosa non fa

Essere sinceri sui limiti conta più della promessa:

- **Beta.** Le richieste di pagamento Expedia sono uscite a novembre 2026.
- **Non accede mai da solo.** Se Expedia chiude la sessione, una persona accede di nuovo prima che possa partire la richiesta successiva.
- **Non addebita mai carte virtuali.** Quei soggiorni sono segnati come **Virtual card**; addebitali sul tuo POS.
- **Non chiede mai di nuovo da solo** per un soggiorno che Expedia ha rifiutato o lasciato senza risposta. Una persona controlla prima Partner Central, perché chiedere due volte potrebbe significare farsi pagare due volte.
- **Usa il tuo utente Partner Central.** I termini per i partner di Expedia limitano l'accesso automatizzato a Partner Central, quindi Hotelier Tools agisce solo come l'utente con cui accedi, e nulla è condiviso tra strutture.

## Expedia è solo una parte

Le richieste di pagamento sono uno dei tanti compiti che Hotelier Tools toglie dalla scrivania di un piccolo hotel o ostello che usa Little Hotelier. La stessa dashboard inoltre:

- **Controlla le prenotazioni Expedia e Booking.com** e avvisa quando una manca in Little Hotelier. Vedi [prenotazioni OTA che mancano in Little Hotelier](/blog/ota-bookings-missing-little-hotelier).
- **Raccoglie i messaggi degli ospiti Expedia** in un'unica casella insieme a WhatsApp, Booking.com ed email. Vedi [messaggi degli ospiti Expedia](/blog/expedia-guest-messages).
- **Verifica ogni prenotazione** in cinque momenti del soggiorno: camera, pagamento, documento e indirizzo. Vedi [controlli automatici](/blog/automated-checks-little-hotelier-reservations).
- **Emette le fatture al check-out** e le tiene pronte per il tuo commercialista. Vedi la [pagina Invoicing](/tools/bot/invoicing).
- **Prepara bozze di risposta agli ospiti con l'AI** che approvi prima dell'invio. Vedi la [pagina Guest inbox](/tools/bot/guest-inbox).

L'elenco completo è su [cosa può fare Hotelier Tools](/what-hotelier-tools-can-do). La dashboard è gratuita per ogni hotel finché non inizierà la fatturazione il 10 gennaio 2027.

::demo-cta{path="/credentials/expedia-extranet/automatic-requests"}
::

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato né approvato da Expedia Group, SiteMinder o Little Hotelier. Si collega con il login Little Hotelier della tua struttura e con il tuo login di Expedia Partner Central.
::

## Riepilogo

- I soldi di Expedia Collect vengono pagati solo quando li richiedi, soggiorno per soggiorno.
- Hotelier Tools chiede a Expedia ogni mattina per i soggiorni con check-out effettuato, senza ID prenotazione da copiare.
- Parte in anteprima, non chiede mai due volte, non addebita mai carte virtuali e non accede mai da solo.
- Expedia paga sempre secondo i suoi termini, di solito 30 giorni dopo ogni richiesta; la differenza è che nessuna richiesta arriva tardi o viene dimenticata.
- Guardi solo i pochi soggiorni che Expedia rifiuta, e dedichi il resto del tempo ai tuoi ospiti.
