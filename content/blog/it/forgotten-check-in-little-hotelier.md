---
title: "L'ospite sta dormendo, ma per Little Hotelier non è mai arrivato: cosa succede se dimentichi il check-in"
seoTitle: "Check-in dimenticato in Little Hotelier? Ecco cosa fare"
description: "Cosa si blocca se non segni il check-in in Little Hotelier, come trovare quelle prenotazioni stasera o domani e una breve routine di chiusura."
date: 2026-12-28
category: operations
tags: [check-in, reception, arrivi, no-show, liste del giorno, little hotelier]
keywords: [dimenticato check-in ospite little hotelier, come fare check-in little hotelier, ospite senza check-in, cambiare stato prenotazione little hotelier, prenotazione ancora confermata dopo arrivo, no-show little hotelier, arrivi senza check-in]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Liste del giorno di Hotelier Tools nella scheda Arrivi per sabato 7 novembre 2026: Emma Berg in camera 201 e Onur Marino in camera 104, e nessuno dei due mostra “Check-in fatto” nella colonna Note"
faq:
  - q: "Come faccio il check-in di un ospite in Little Hotelier?"
    a: "Nella versione classica, apri la prenotazione da Front Desk, in Reservations o Calendar, vai alla scheda Details e cambia lo stato da Confirmed a Checked-in nel menu a tendina in basso a destra. Si fa una prenotazione alla volta."
  - q: "Posso fare il check-in di un ospite il giorno dopo?"
    a: "Sì, se l'ospite è arrivato davvero. Il report INE in Hotelier Tools (l'indagine sull'occupazione alberghiera in Spagna) conta l'arrivo in base alla data di arrivo della prenotazione, non all'ora in cui hai premuto il pulsante, quindi segnarlo in ritardo non sposta l'arrivo a un altro giorno."
  - q: "Hotelier Tools mi avvisa la sera stessa se manca un check-in?"
    a: "No. Non c'è nessun avviso per gli arrivi di oggi. Devi aprire Liste del giorno, andare nella scheda Arrivi e cercare i nomi senza “Check-in fatto”. Il giorno dopo, il blocco “Serve qualcuno” mostra chi è ancora in struttura senza check-in."
  - q: "Little Hotelier ha uno stato per i no-show?"
    a: "Non ne abbiamo trovato uno nel suo centro assistenza. Il filtro delle prenotazioni sulla nuova piattaforma offre Confirmed, Checked in, Checked out e Cancelled. Se l'ospite non è venuto, la prenotazione resta su Confirmed finché qualcuno non la cancella o la modifica."
  - q: "E se l'ospite è già partito e non gli ho mai fatto il check-in?"
    a: "Assicurati che abbia davvero dormito lì, segna prima il check-in e poi il check-out, in quest'ordine. Poi controlla a mano se gli manca ancora la fattura."
  - q: "Hotelier Tools è fatto da Little Hotelier?"
    a: "No. Hotelier Tools è indipendente: non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Legge e modifica le tue prenotazioni usando le credenziali Little Hotelier della tua struttura."
---

Se il tuo piccolo hotel, affittacamere o B&B usa Little Hotelier e dimentichi di segnare il check-in, la prenotazione resta su **Confirmed**, anche quando l'ospite dorme già da sei ore. Risolvi cambiando lo stato in **Checked-in**, e puoi farlo anche il giorno dopo. Sistemarlo è facile. Accorgersene è la parte difficile.

Capita a tutti. Arrivano tre coppie insieme, squilla il telefono, consegni le chiavi, spieghi la colazione e rimandi il clic a dopo. Alle undici di sera l'ospite della camera 12 sta russando e, secondo il computer, non è ancora arrivato.

Questa guida spiega cosa va storto, come trovare queste prenotazioni a mano e con Hotelier Tools, e cosa fare con chi invece non è proprio venuto. Abbiamo verificato i passaggi di Little Hotelier sul suo centro assistenza a dicembre 2026. I nomi dei suoi menu sono indicati in inglese, come nel centro assistenza; sul tuo schermo potresti vederli tradotti.

## Cosa succede se non segni il check-in in Little Hotelier?

Quella notte, quasi nulla. L'ospite dorme benissimo lo stesso. I problemi arrivano dopo, perché molti processi guardano lo stato della prenotazione per decidere cosa fare.

La guida di Little Hotelier spiega che **Confirmed** significa che l'ospite non ha ancora fatto il check-in, e che gli stati servono ad avere report corretti e a sapere quando una camera è pronta da pulire ([Cambiare lo stato di una prenotazione](https://helpcentre.littlehotelier.com/en/articles/8674163-change-the-status-of-a-reservation)).

| Cosa va storto | Perché |
|---|---|
| **I totali degli ospiti** | Little Hotelier avverte che un ospite che ha soggiornato ed è ancora su Confirmed non viene contato ([guida sull'esportazione delle prenotazioni](https://helpcentre.littlehotelier.com/en/articles/8673668-run-and-export-reservations-information)) |
| **La comunicazione degli arrivi alle autorità**, se usi Guest Engagement di Little Hotelier | La sua guida dice che la comunicazione viene inviata [dopo il check-in](https://helpcentre.littlehotelier.com/en/articles/10066500-automated-compliance-reporting) |
| **Check-out automatico** in Hotelier Tools, se l'hai attivato | Chiude solo i soggiorni con check-in effettuato. Lascia gli altri così come sono |
| **Fattura al check-out** in Hotelier Tools (`/invoice-on-leave`, beta) | Parte solo per i soggiorni con check-out effettuato. Se la prenotazione è ancora su Confirmed, non viene emessa nessuna fattura |
| **Il report INE** in Hotelier Tools (l'indagine sull'occupazione alberghiera per l'istituto di statistica spagnolo; solo per hotel in Spagna) | Una prenotazione senza check-in non aggiunge né arrivi né pernottamenti, e il report non è pronto finché un arrivo passato resta senza spiegazione |
| **Il controllo dei dati mancanti** in Hotelier Tools (beta) | Il controllo su paese e provincia guarda le prenotazioni con check-in o check-out segnato. Nessuno chiede niente a un ospite che “non è ancora arrivato” |

Sei cose appese a un solo clic.

## Come trovare gli ospiti di oggi senza check-in?

Fallo la sera, quando ormai non aspetti quasi più nessuno. La lista è corta e ti ricordi ancora i volti.

### In Little Hotelier

Nella versione classica:

1. Vai su **My Apps > Front Desk > Reservations**.
2. Scegli **Check-in** come tipo di data e imposta oggi.
3. Scegli lo stato **Confirmed** e premi **Search**.

Sulla nuova piattaforma è la scheda **Reservations**: tipo di data **Check-in**, stato **Confirmed**, oggi sia come primo che come ultimo giorno, poi **Search** ([guida della piattaforma](https://help-platform.littlehotelier.com/en/articles/10748772-managing-reservations-in-little-hotelier)).

Quello che ottieni sono gli arrivi di oggi che nessuno ha segnato. Anche il calendario aiuta: una prenotazione confermata è arancione o gialla, mentre una con check-in effettuato è verde. Trovi di più sui colori nella [guida al calendario prenotazioni](/blog/little-hotelier-reservation-calendar).

Per correggere una prenotazione nella versione classica, aprila, vai alla scheda **Details** e cambia lo stato nel menu a tendina in basso a destra. Una prenotazione alla volta.

### In Hotelier Tools: Liste del giorno, scheda Arrivi

1. Apri **Liste del giorno** e vai alla scheda **Arrivi** (`/daily/arrivals`).
2. Premi **Aggiorna**. La pagina tiene in memoria ciò che ha letto per qualche minuto, e la sera vuoi i dati più recenti.
3. Guarda la colonna **Note**. Chi ha già fatto il check-in mostra “Check-in fatto”. Gli altri sono quelli da controllare.
4. Premi sul nome dell'ospite. La prenotazione si apre in un pannello laterale, senza uscire dalla lista.
5. Se l'ospite è in struttura, premi **Fai il check-in** e conferma. La modifica viene salvata su Little Hotelier.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Scheda Arrivi di Liste del giorno per sabato 7 novembre 2026 nella demo di Hotelier Tools: Emma Berg in camera 201 con 342,78 € di saldo da pagare e nota Saldo dovuto, e Onur Marino in camera 104; nessuno dei due ha la nota Check-in fatto" caption="Due arrivi e nessuno mostra “Check-in fatto” sotto Note. Se sono già in camera, a entrambi manca un clic." path="/daily/arrivals"}
::

Non confondere due colonne. **Check-in online** indica se l'ospite ha compilato il modulo online prima di arrivare. “Check-in fatto”, sotto **Note**, indica che il suo arrivo è stato segnato. Qualcuno può avere un modulo perfetto ed essere ancora su Confirmed.

Se sbagli ospite, nello stesso pannello c'è **Annulla il check-in**. Ti serve un accesso con i permessi per modificare le prenotazioni.

### Una vista salvata, per non impostare i filtri ogni sera

La tabella **Prenotazioni** (`/reservations`) fa la stessa cosa con i filtri. Scegli **Oggi** per le date, imposta “Date di” su **Arrivo** e **Stato** su **Confermata**. Quello che resta sono gli arrivi di oggi senza check-in.

Salvala con **Salva come nuova vista…** e dalle un nome chiaro, come “Senza check-in oggi”. Con **Condividi con il team**, la vede tutto il turno. Domani mostrerà gli arrivi di domani.

::callout{type="warning" title="Nessun avviso in giornata"}
Nessuna di queste liste ti suonerà alle undici di sera. Hotelier Tools non invia alcun avviso per gli arrivi di oggi senza check-in: devi aprire tu la lista. Funziona quindi meglio come abitudine di chiusura turno che come buon proposito.
::

## E quelli di ieri? Il blocco “Serve qualcuno”

La mattina dopo, apri **Liste del giorno** (`/daily`) nella scheda **Panoramica**. Il blocco **Serve qualcuno** mostra una riga come “Nuria Campos non ha ancora fatto il check-in” per ogni ospite arrivato un giorno precedente, ancora in struttura e senza check-in. Nella scheda **In struttura**, la stessa prenotazione porta la nota “Senza check-in”.

C'è un dettaglio importante da sapere: **i soggiorni di una sola notte non compaiono lì**. Chi è arrivato ieri e parte oggi non risulta più in struttura. Per vederlo, premi la freccia **Giorno precedente** e apri **Arrivi**. Chiunque nella lista di ieri non abbia “Check-in fatto” non è stato segnato, che si fermi una notte o dieci.

| Quando guardi | Dove | Cosa trovi | Cosa manca |
|---|---|---|---|
| Stasera | **Arrivi** di oggi | Tutti gli arrivi di oggi non segnati | Niente, ma devi aprirla tu |
| Domani | **Panoramica**, “Serve qualcuno” | Ospiti ancora in struttura senza check-in | Soggiorni di una notte |
| Domani | **Giorno precedente** e **Arrivi** | Tutti gli arrivi di ieri non segnati | Quelli di giorni precedenti |
| Con l'attività di check-out attiva | L'email con il suo resoconto | Prenotazioni confermate degli ultimi 30 giorni con data di arrivo già passata | Gli arrivi di oggi |

A proposito dell'ultima riga: l'attività **Check-out degli ospiti**, in **Controlli automatici** (`/automated-checks`), elenca quelle prenotazioni come possibili no-show e non le tocca. Ma il suo compito principale è un altro: fa il check-out, in Little Hotelier, dei soggiorni che si possono chiudere. È disattivata per impostazione predefinita. Attivala se vuoi entrambe le cose, non solo la lista. È in beta, e la spieghiamo nella [checklist della reception](/blog/hotel-front-desk-checklist-automation).

## Esempio: tre prenotazioni non segnate, tre risposte diverse

L'Hostal Mirador (un *hostal* è una piccola pensione spagnola) è inventato e ha dodici camere. Giovedì 14 gennaio 2027 aspettava cinque arrivi. Alle undici di sera, in **Arrivi**, due mostrano “Check-in fatto” e tre no:

| Ospite | Camera | Soggiorno | Importo | Cosa è successo davvero |
|---|---|---|---|---|
| Nuria Campos, 2 persone | 12 | dal 14 al 16 gennaio | 138,00 € | Arrivata alle sei di sera |
| Paul Weber, 1 persona | 7 | dal 14 al 15 gennaio | 62,00 € | Arrivato alle nove e ha chiesto fattura |
| Tomás Rivas, 2 persone | 3 | dal 14 al 17 gennaio | 207,00 € | Non è venuto |

Se qualcuno apre la lista quella sera, bastano due clic e una telefonata a Tomás.

Se non la apre nessuno, ecco come si presenta venerdì:

- **“Serve qualcuno” mostra Nuria e Tomás.** Entrambi risultano in struttura, perché le loro notti sono ancora in corso. Il programma non sa che una sta facendo colazione e l'altro non si è mai presentato. Lo sai solo tu.
- **Paul non compare.** Parte proprio quel venerdì. Devi cercarlo negli **Arrivi** di giovedì.
- **La fattura di Paul non viene generata.** L'attività di fatturazione cerca i soggiorni con check-out effettuato, e il suo è ancora su Confirmed.
- **Se nessuno corregge e l'hostal compila l'indagine INE, al report mancheranno 3 arrivi e 5 pernottamenti.** Nuria sono 2 persone per 2 notti, quindi 4. Paul è 1 persona per 1 notte, quindi 1.

Come si sistema venerdì: fai il check-in a Nuria; fai prima il check-in e poi il check-out a Paul, e controlla la sua fattura; e per Tomás, nessun check-in.

## E se non è venuto? Gestire un no-show in Little Hotelier

Prima di segnare qualsiasi cosa, chiediti se quella persona ha dormito lì. **Non fare mai il check-in a chi non è arrivato** solo per ripulire la lista. Creeresti un soggiorno finto: verrebbe contato nel report INE e potrebbe finire con un check-out e una fattura.

Non abbiamo trovato uno stato no-show nella guida di Little Hotelier. Un ospite che non è venuto e uno che nessuno ha segnato sembrano uguali, quindi conviene decidere presto, finché qualcuno del turno se lo ricorda ancora.

A seconda del caso:

1. **Prenotazione Booking.com:** segnala il no-show su Booking.com entro i suoi tempi limite. Passaggi e scadenze sono in [carta non valida o no-show su Booking.com](/blog/booking-com-invalid-card-no-show).
2. **Prenotazione diretta o telefonica:** chiama prima. Poi applica le tue condizioni e, se è il caso, cancella la prenotazione in Little Hotelier. Nella dashboard di Hotelier Tools non c'è un pulsante per cancellare una prenotazione.
3. **Se compili l'indagine INE (Spagna):** nel report di Hotelier Tools puoi premere **Non arrivato** accanto alla prenotazione così smette di bloccare il report. Lo vediamo passo passo nella [guida all'indagine INE sull'occupazione alberghiera](/blog/ine-hotel-occupancy-survey).

## Una breve routine prima di chiudere la reception

Attaccala vicino al computer:

1. Apri **Arrivi** di oggi e premi **Aggiorna**.
2. Per ogni nome senza “Check-in fatto”, chiediti: è in struttura?
3. **Se c'è:** completa prima i suoi dati, poi segna il check-in.
4. **Se non c'è ma potrebbe ancora arrivare:** controlla l'orario previsto e lascia una nota per il turno successivo.
5. **Se non c'è e non lo aspetti più:** chiama, e gestiscilo come no-show.
6. La mattina, premi **Giorno precedente** e ripassa gli **Arrivi** di ieri. Così recuperi anche chi è arrivato a notte fonda.

L'ordine del punto 3 conta se usi Guest Engagement. Little Hotelier chiede di completare il modulo di check-in **prima** di passare la prenotazione a Checked-in, altrimenti la comunicazione può partire con dati mancanti.

In Spagna, i dati dei viaggiatori vanno inoltre comunicati entro 24 ore dall'inizio del soggiorno, che il check-in sia segnato o no. I dettagli sono in [SES.Hospedajes con Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes è il registro degli ospiti del Ministero dell'Interno spagnolo).

::demo-cta{path="/daily"}
::

## Puoi anche chiederlo alla tua IA

Se hai collegato il tuo assistente a Hotelier Tools, può leggere la lista del giorno. Il collegamento è in beta, e c'è una guida per [Claude](/blog/connect-claude-to-little-hotelier), una per [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) e una per [Gemini, Grok e Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Copia questo:

::prompt{label="Claude"}
Chi arriva oggi e non ha ancora fatto il check-in? Dammi nome, camera, codice prenotazione e orario di arrivo previsto. Controlla anche gli arrivi di ieri. Non modificare nulla, dammi solo l'elenco.
::

Risponde quando glielo chiedi. Non fa la guardia alla porta. E tieni quel “non modificare nulla”: l'assistente può anche segnare un check-in se glielo chiedi, ma chi sa se l'ospite è in camera sei tu.

## Limiti, per non avere sorprese

- **Non c'è nessun avviso in giornata**, né via email né sul telefono.
- **Hotelier Tools non sa chi ha varcato la porta.** Ti mostra quali prenotazioni non sono segnate. Decidere se l'ospite è arrivato tocca a te.
- **Gli stati seguono un ordine.** In Hotelier Tools, una prenotazione confermata passa a check-in effettuato e poi a check-out, senza salti.
- **Segnarlo in ritardo sistema lo stato, non tutto il resto.** Se è già partito, controlla a mano fattura e dati. Trovi aiuto in [come inviare la fattura all'ospite al check-out](/blog/send-invoice-to-guest-at-checkout).
- **La dashboard di Hotelier Tools è indicata come beta.** Il suo registro degli ospiti è in alpha, e l'invio automatico prende solo le prenotazioni con check-in effettuato.

Hotelier Tools è uno strumento indipendente. Non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Usa le credenziali Little Hotelier della tua struttura.

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure guarda prima la [demo aperta](https://demo.hotelier.tools), senza registrazione.

## In sintesi

- Senza check-in la prenotazione resta su Confirmed, e da questo dipendono i totali, il check-out, la fattura e, in Spagna, il report INE.
- Stasera: **Liste del giorno > Arrivi** (`/daily/arrivals`) e controlla chi non mostra “Check-in fatto”. In Little Hotelier, Reservations per data di check-in e stato Confirmed.
- Domani: “Serve qualcuno” per chi è ancora in struttura, e **Giorno precedente** con **Arrivi** per i soggiorni di una notte.
- Prima assicurati che sia arrivato. Fare il check-in a chi non è venuto crea un soggiorno finto.
- Se è già partito, fai check-in, poi check-out, e controlla la fattura.

Per avere tutte le liste del mattino su carta, continua con [liste stampabili di arrivi, partenze e pulizie](/blog/little-hotelier-daily-lists).
