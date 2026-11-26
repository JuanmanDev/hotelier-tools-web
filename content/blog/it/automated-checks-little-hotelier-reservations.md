---
title: "Controlli automatici per le prenotazioni di Little Hotelier: individuare camere, documenti e saldi mancanti in ogni fase del soggiorno"
seoTitle: "Controlli automatici prenotazioni per Little Hotelier (2026)"
description: "I controlli automatici leggono Little Hotelier in cinque momenti del soggiorno e segnalano camere, documenti, indirizzi, saldi e ospiti da non riaccettare."
date: 2026-11-25
category: operations
tags: [controlli automatici, prenotazioni, little hotelier, reception, conformità]
keywords: [controlli automatici little hotelier, controlli prenotazioni hotel, controllo camera mancante hotel, controllo documento ospite hotel, automazione checklist check-in hotel, avviso saldo non pagato hotel, controllo ospiti da non riaccettare hotel, problemi prenotazioni little hotelier]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/automated-checks-issues.webp
coverAlt: "Pagina dei problemi di Automated Checks in Hotelier Tools con problemi di prenotazione come camera mancante, documento mancante o saldo non pagato, raggruppati per prenotazione con un pulsante Verify"
faq:
  - q: "Cosa cercano i controlli automatici in Little Hotelier?"
    a: "Una camera non assegnata, un documento d'identità o un indirizzo mancante, un saldo non pagato e un ospite presente nella Sua lista di ospiti da non riaccettare. Quali controlli vengono eseguiti dipende dal momento del soggiorno."
  - q: "I controlli modificano le mie prenotazioni?"
    a: "No. Avvisano soltanto. Nessun controllo modifica, cancella o addebita una prenotazione. L'unica eccezione è il check-out automatico facoltativo, che scrive in Little Hotelier ed è disattivato per impostazione predefinita."
  - q: "Come chiudo un problema?"
    a: "Corregga la prenotazione in Little Hotelier, poi prema Verify sul problema. I controlli vengono eseguiti di nuovo su quella singola prenotazione, e il problema si chiude quando non c'è più."
  - q: "Ogni quanto vengono eseguiti i controlli?"
    a: "Al massimo una volta all'ora per ogni attività, perché ogni esecuzione effettua l'accesso a Little Hotelier."
  - q: "Quali controlli devo ancora fare a mano?"
    a: "Le carte Booking.com non valide, il numero di ospiti e gli orari di arrivo. Servono una persona che legga la prenotazione e decida."
---

La maggior parte dei problemi della reception è visibile in Little Hotelier giorni prima dell'arrivo dell'ospite: un soggiorno senza camera, un documento mancante, un indirizzo vuoto, un saldo che nessuno ha sollecitato. I controlli automatici leggono le Sue prenotazioni secondo una pianificazione e raccolgono quei problemi in un unico elenco, raggruppati per prenotazione, così vengono risolti prima che l'ospite sia al banco. Questa guida spiega i cinque momenti di un soggiorno, come attivarli e come si chiude un problema.

## Cinque momenti di un soggiorno

Ogni momento è un'attività pianificata a sé e controlla un insieme diverso di elementi:

| Momento | Quali prenotazioni | Cosa controlla |
|---|---|---|
| Dopo una prenotazione | Prenotate ieri e oggi | Camera, documento, indirizzo e lista degli ospiti da non riaccettare |
| Prima dell'arrivo | Check-in da oggi a 7 giorni (da 1 a 60 giorni, regolabile) | Camera, pagamento e lista degli ospiti da non riaccettare |
| All'arrivo | Check-in oggi | Documento, indirizzo e camera |
| Durante il soggiorno | Check-in negli ultimi 7 giorni (regolabile) | Documento e indirizzo |
| Alla partenza | Check-out oggi | Documento, indirizzo e saldo |

Il momento «prima dell'arrivo» è il miglior punto di partenza. Individua un soggiorno senza camera quando c'è ancora tempo per assegnarne una.

## Attivare un momento

Apra il momento in **Automated Checks** (`/automated-checks`), attivi o disattivi i suoi controlli e prema **Save and activate task**. Hotelier Tools crea l'attività con una pianificazione. Prima di farci affidamento, controlli la pianificazione nella pagina delle attività pianificate, così sa quando viene eseguita.

Serve Little Hotelier collegato in **Credentials**, e i destinatari del report impostati in **Settings > Notifications**. Ogni esecuzione invia un'email di report a quei destinatari.

::callout{type="note" title="Beta, e solo avvisi"}
I controlli automatici sono in beta. Leggono Little Hotelier e segnalano problemi, ma non modificano, cancellano né addebitano una prenotazione. Controlli l'elenco dei problemi prima di agire e mantenga il Suo processo per il contatto con gli ospiti.
::

## Lavorare sui problemi

I problemi compaiono in **Issues** (`/automated-checks/issues`), raggruppati per prenotazione, quindi una prenotazione con due problemi appare come una sola voce. Per ciascuno:

1. Apra la prenotazione e la corregga in Little Hotelier: assegni la camera, aggiunga il documento, completi l'indirizzo o registri il pagamento.
2. Tornato/a sul problema, prema **Verify**. I controlli vengono eseguiti di nuovo su quella singola prenotazione, e il problema si chiude se non c'è più.

Se un problema non spetta a Lei risolverlo, per esempio un ospite che non ha inviato il documento, lasci il problema aperto e annoti il passo successivo nella prenotazione. Il report continua a mostrarlo finché non viene risolto.

## La lista degli ospiti da non riaccettare

La **Do-not-rebook list** (`/automated-checks/watchlist`) contiene gli ospiti che ha segnalato. Ogni notte i controlli confrontano le nuove prenotazioni e i prossimi arrivi con quella lista. Una corrispondenza diventa un problema e una riga nel report.

Una corrispondenza non rifiuta mai un ospite. Indica al Suo team che una prenotazione richiede una decisione. Come mantenere lecita una lista simile, e cosa inserirvi, è trattato nella [guida alla lista di ospiti da non accettare](/blog/hotel-do-not-rent-list).

## Cosa non fanno i controlli

Alcuni problemi richiedono una persona, e i controlli non fingono il contrario:

- Le **carte Booking.com non valide** richiedono una decisione su cosa fare con l'ospite.
- Il **numero di ospiti e gli orari di arrivo** non vengono controllati automaticamente; restano un controllo manuale.
- I **pagamenti** vengono segnalati come saldo non pagato, ma il promemoria e la conversazione restano a Lei. Per i promemoria, vedi i [promemoria di pagamento automatici](/blog/payment-reminders-little-hotelier).

Per la routine alla base dei controlli, legga [la checklist della reception](/blog/hotel-front-desk-checklist-automation).

## Limiti da conoscere

- **Frequenza.** Al massimo una volta all'ora per ogni attività, perché ogni esecuzione effettua l'accesso a Little Hotelier.
- **Accesso.** Se la password di Little Hotelier scade, le attività si mettono in pausa invece di riprovare finché non salva quella nuova.
- **Solo avvisi.** Nulla viene modificato in Little Hotelier a meno che non attivi il check-out automatico facoltativo, che è disattivato per impostazione predefinita.

## Riepilogo

- I controlli vengono eseguiti in cinque momenti di un soggiorno, ognuno con la propria attività e il proprio elenco di controlli.
- I problemi sono raggruppati per prenotazione, quindi una prenotazione con più problemi è un'unica voce.
- Corregga la prenotazione in Little Hotelier, poi prema Verify per chiudere il problema.
- La lista degli ospiti da non riaccettare viene confrontata ogni notte, e una corrispondenza è una decisione per il Suo team, non un rifiuto automatico.
- I controlli avvisano soltanto, e tre casi restano manuali: carte Booking.com non valide, numero di ospiti e orari di arrivo.
