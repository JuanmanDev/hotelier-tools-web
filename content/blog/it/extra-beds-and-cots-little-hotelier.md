---
title: "Letti aggiunti e culle per Little Hotelier: sapere chi ne ha bisogno prima dell'arrivo"
seoTitle: "Letti aggiunti e culle in Little Hotelier (automatico, 2026)"
description: "Trovi ogni arrivo che richiede un letto aggiunto o una culla in Little Hotelier, veda quali camere ne sono sprovviste e avvisi reception e ospite in tempo."
date: 2026-11-25
category: operations
tags: [letti aggiunti, culle, little hotelier, reception, camere, arrivi]
keywords: [letto aggiunto little hotelier, culla little hotelier, gestione letti aggiunti hotel, richiesta culla hotel, capacità camera letto aggiunto hotel, bambini nel letto hotel conteggio, promemoria letto aggiunto hotel, capacità camera little hotelier]
feature: automations
demoPath: /extra-beds/upcoming
cover: /images/blog/demo/en/extra-beds-upcoming.webp
coverAlt: "Prossimi arrivi in Hotelier Tools che richiedono un letto aggiunto o una culla, elencati per data con il tipo di camera e il numero di letti aggiunti"
faq:
  - q: "Come decide il sistema che un soggiorno richiede un letto aggiunto?"
    a: "Confronta gli ospiti della prenotazione con i letti inclusi in ogni tipo di camera. I bambini che condividono un letto e i neonati che richiedono una culla vengono conteggiati come li ha impostati nelle impostazioni dei letti aggiunti."
  - q: "Cosa succede se il numero di letti della camera non è noto?"
    a: "L'arrivo viene elencato a parte, come arrivo di cui non si conoscono i letti della camera. Non viene mai ipotizzato. Inserisca il numero di letti per quel tipo di camera, oppure faccia rileggere a Hotelier Tools i tipi di camera da Little Hotelier."
  - q: "Chi viene avvisato dei letti aggiunti?"
    a: "Le persone che sceglie nelle impostazioni, tramite i canali che sceglie, secondo la pianificazione dell'attività notifyExtraBeds. I destinatari devono essere indirizzi Suoi, e un numero WhatsApp deve essere in formato internazionale."
  - q: "Questo modifica qualcosa in Little Hotelier?"
    a: "No. La lettura dei tipi di camera e dei prossimi arrivi non modifica nulla in Little Hotelier, e gli avvisi vanno solo al Suo team o ai Suoi indirizzi."
  - q: "Cosa succede quando l'accesso a Little Hotelier è sospeso?"
    a: "La lettura delle camere viene rifiutata con un messaggio chiaro, e non viene tentato nulla. Corregga l'accesso in Little Hotelier, poi rilegga i tipi di camera."
---

I letti aggiunti e le culle sono una delle sorprese più comuni alla reception. Una famiglia prenota una doppia standard, la prenotazione ha tre ospiti e nessuno ha preparato un letto. Questa guida mostra come Hotelier Tools trova gli arrivi che richiedono un letto aggiunto o una culla, avvisa le persone che preparano la camera e cosa fare quando il tipo di camera non indica quanti letti ha.

## Cosa conta come letto aggiunto o culla

Little Hotelier memorizza gli ospiti di una prenotazione, ma non sempre il letto che un tipo di camera ha davvero. Hotelier Tools lo calcola con due regole che imposta Lei:

- **Bambini in un letto.** Un bambino che condivide un letto viene conteggiato come un ospite che ha bisogno di un posto, quindi una camera con due ospiti inclusi e un bambino diventa un soggiorno con letto aggiunto.
- **Neonati in culla.** Un neonato che richiede una culla viene elencato a parte, così la reception può prepararne una anche quando la camera ha letti a sufficienza.

Ogni tipo di camera ha il proprio numero di letti: gli ospiti che Little Hotelier include, e il numero inserito dalla Sua struttura quando differisce. La pagina delle impostazioni mostra entrambi, così può vedere da dove proviene il numero di un tipo di camera.

## Vedere gli arrivi che ne hanno bisogno

**Upcoming** (`/extra-beds/upcoming`) elenca gli arrivi che richiedono un letto aggiunto o una culla, da oggi fino a una data che sceglie. L'impostazione predefinita è di 14 giorni e il massimo è 31. Ogni riga mostra la data di arrivo, la camera, gli ospiti e ciò che serve. Un elenco separato mostra gli arrivi di cui non si conoscono i letti della camera, così nulla viene ipotizzato.

::callout{type="tip" title="Controlli prima quelli sconosciuti"}
Un arrivo di cui non si conoscono i letti della camera non è un errore. Significa che il tipo di camera non ha ancora un numero di letti. Compili quel tipo di camera una sola volta, e ogni futuro arrivo in quella camera viene deciso automaticamente.
::

## Avvisare il team in tempo

L'attività **notifyExtraBeds** invia l'avviso alle persone che sceglie, secondo la pianificazione che imposta. Registra anche quando è stata eseguita l'ultima volta, così può vedere che il team è stato avvisato. Lei sceglie:

- chi riceve l'avviso, solo tra i Suoi indirizzi,
- i canali, come email o WhatsApp; un numero WhatsApp deve essere in formato internazionale.

Per le prime esecuzioni confronti l'avviso con la pagina dei prossimi arrivi, così sa che i due coincidono per la Sua struttura.

## Mantenere corretti i tipi di camera

La pagina dei tipi di camera in Little Hotelier include per ogni camera un numero di ospiti e un massimo. Hotelier Tools legge quella pagina quando glielo chiede, e l'attività notifyExtraBeds fa lo stesso a ogni esecuzione. Se modifica una camera in Little Hotelier, rilegga i tipi di camera così la decisione usa i nuovi numeri. Se Le serve un numero diverso per le regole della Sua struttura, lo inserisca nel tipo di camera. Può anche inviare un `null` esplicito per tornare al numero di Little Hotelier.

Alcune impostazioni vengono rifiutate invece di essere corrette in silenzio: un numero fuori intervallo, un indirizzo che non è Suo o un numero WhatsApp senza il prefisso internazionale. Il messaggio indica cosa cambiare, così non resta mai con un valore sbagliato e nascosto.

## Quando l'accesso a Little Hotelier è sospeso

Se Little Hotelier sospende l'accesso dopo tentativi di login falliti, Hotelier Tools lo segnala e non tenta affatto la lettura. Corregga prima l'accesso in Little Hotelier, poi rilegga i tipi di camera.

## Lista di controllo pratica

- Imposti una sola volta il numero di letti per ogni tipo di camera, e lo controlli dopo la ristrutturazione di una camera.
- Decida chi riceve l'avviso e con quanto anticipo guarda.
- Tenga aperto l'elenco dei prossimi arrivi durante il turno del mattino per la prima settimana.
- Per una famiglia con un neonato, confermi la culla con l'ospite; l'avviso è un promemoria, non una prenotazione.

## Riepilogo

- L'elenco dei prossimi arrivi mostra ogni arrivo che richiede un letto aggiunto o una culla, con un elenco separato per i letti di camera sconosciuti.
- I bambini che condividono un letto e i neonati che richiedono una culla vengono conteggiati secondo le regole che imposta.
- L'attività notifyExtraBeds avvisa il Suo team secondo la pianificazione, tramite i canali che sceglie.
- Nulla cambia in Little Hotelier; gli avvisi vanno ai Suoi indirizzi.
- Un accesso sospeso blocca la lettura delle camere con un messaggio chiaro. Corregga l'accesso, poi rilegga i tipi di camera.
