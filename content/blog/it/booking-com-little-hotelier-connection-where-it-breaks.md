---
title: "Booking.com e Little Hotelier: dove si rompe la connessione e come Hotelier Tools la controlla per te"
seoTitle: "Problemi connessione Booking.com e Little Hotelier (2026)"
description: "Prenotazioni, restrizioni, messaggi e pagamenti passano tra Booking.com e Little Hotelier. Dove si rompe e come Hotelier Tools controlla ogni anello."
date: 2026-11-26
category: operations
tags: [booking.com, little hotelier, channel manager, sincronizzazione, overbooking, automated checks, operatività]
keywords: [connessione booking.com little hotelier, sincronizzazione little hotelier booking.com, booking.com non sincronizza little hotelier, problemi channel manager booking.com, problemi little hotelier booking.com, overbooking booking.com little hotelier, sincronizzazione disponibilità booking.com hotel, controllo channel manager hotel]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/ota-missing-calendar-double-booked.webp
coverAlt: "Calendario in Hotelier Tools con una camera in overbooking perché una prenotazione Booking.com non è arrivata in tempo nel calendario di Little Hotelier"
faq:
  - q: "Cosa collega Booking.com a Little Hotelier?"
    a: "Little Hotelier funziona da channel manager. Le prenotazioni arrivano da Booking.com, mentre disponibilità, tariffe e restrizioni escono verso di esso. Messaggi degli ospiti e pagamenti seguono percorsi propri, ed è per questo che un collegamento può funzionare mentre un altro si guasta."
  - q: "Qual è il guasto di connessione più comune?"
    a: "Una prenotazione che arriva in ritardo o non arriva affatto. A quel punto la camera risulta ancora in vendita altrove, e il primo segnale è un overbooking o un ospite alla porta. Controlla la prenotazione su Booking.com lo stesso giorno in cui è stata fatta."
  - q: "Hotelier Tools può avvisarmi quando una prenotazione Booking.com scompare?"
    a: "Sì. Gli automated checks e l'avviso di prenotazione mancante confrontano ciò che mostrano i canali con ciò che c'è in Little Hotelier, così un divario viene segnalato invece di essere scoperto al check-in. L'avviso vale quanto la finestra di controllo che imposti, quindi rivedila ogni settimana."
  - q: "Hotelier Tools modifica la mia disponibilità su Booking.com?"
    a: "Restrizioni come stop sell, CTA e CTD si impostano in Little Hotelier e raggiungono poi Booking.com tramite quella connessione. Hotelier Tools può mostrarti la policy delle restrizioni e ciò che contiene ogni canale, così vedi quando non coincidono. Verifica ogni modifica automatica prima di farci affidamento."
  - q: "Hotelier Tools è un prodotto ufficiale di Booking.com o Little Hotelier?"
    a: "No. Hotelier Tools è uno strumento indipendente che usa il tuo accesso a Little Hotelier. Non è affiliato né approvato da Booking.com o SiteMinder e non sostituisce la connessione ai canali."
---

Molti hotel pensano a Booking.com come a una cosa sola: una pagina dove compaiono le prenotazioni. In pratica è una catena. Little Hotelier sta nel mezzo come channel manager, e lungo la catena scorrono quattro flussi diversi: le prenotazioni in arrivo, disponibilità e tariffe in uscita, i messaggi degli ospiti nei due sensi e il denaro, che si muove con i suoi tempi. Ogni anello può guastarsi senza preavviso, e di solito il problema emerge alla reception. Questo articolo segue la catena, mostra dove si rompe e spiega cosa controlla Hotelier Tools, così trovi il problema prima di un ospite.

Per il caso specifico di una prenotazione mai arrivata, leggi [Prenotazione Booking.com o Expedia che non compare in Little Hotelier](/blog/ota-bookings-missing-little-hotelier). Per le regole sulle restrizioni, leggi [CTA, CTD, soggiorno minimo e stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## I quattro flussi

| Flusso | Direzione | Cosa va storto | Cosa ti costa |
|---|---|---|---|
| Prenotazioni | Da Booking.com a Little Hotelier | Prenotazione in ritardo, mancante o duplicata | Overbooking, un ospite senza camera o una camera venduta due volte |
| Disponibilità, tariffe, restrizioni | Da Little Hotelier a Booking.com | Stop sell o data chiusa non aggiornati, oppure una tariffa diversa | Una vendita che non volevi o una vendita persa |
| Messaggi degli ospiti | In entrambe le direzioni, spesso tramite l'extranet | Un messaggio visto in ritardo o risposto nel posto sbagliato | Ospiti scontenti, domande sul check-in perse |
| Denaro | Da Booking.com all'hotel, con tempi propri | Una carta rifiutata o un addebito no-show non incassato | Notti non pagate, tempo speso a rincorrere i pagamenti |

Ogni riga ha i suoi segnali d'allarme. La tabella è la prima cosa da controllare quando qualcosa non quadra.

## Dove la catena si rompe nella pratica

**Una prenotazione arriva in ritardo.** La camera resta in vendita per qualche minuto dopo che l'ospite ha pagato. Se in quella finestra un altro canale la prenota, hai un overbooking. La soluzione è controllare le nuove prenotazioni sul calendario lo stesso giorno, non a fine settimana.

**Una restrizione non raggiunge il canale.** Chiudi una data in Little Hotelier, ma Booking.com continua a venderla. O il contrario: hai riaperto una notte e il canale non l'ha mai ricevuto. In ogni caso calendario e canale non coincidono, e se ne accorge solo un ospite.

**Due sistemi modificano la stessa camera.** Una tariffa cambiata nell'extranet di Booking.com, poi cambiata di nuovo in Little Hotelier. Vince l'ultima scritta, che potrebbe non essere quella che volevi. Scegli un solo posto dove modificare prezzi e restrizioni e considera l'altro una semplice vista.

**I messaggi restano nell'extranet.** Un ospite scrive su Booking.com per un check-in tardivo. Alla reception nessuno lo vede, perché il messaggio si trova in una schermata che la reception non apre. Un messaggio che aspetta un giorno diventa un reclamo.

**La carta fallisce o l'ospite non si presenta.** Una prenotazione Booking.com con carta non valida o un no-show richiede una risposta diversa da un soggiorno normale: un addebito, una nota o una cancellazione, a seconda della policy. [Carta non valida o no-show su Booking.com: cosa fare](/blog/booking-com-invalid-card-no-show) spiega i passaggi.

## Perché succede di continuo

La catena ha quattro responsabili: Booking.com, SiteMinder (che gestisce la connessione ai canali dietro Little Hotelier), Little Hotelier e tu. Nessuno di loro vede il quadro completo, quindi nessuno sorveglia il divario. La connessione funziona inoltre meglio con un ritmo regolare. Se cambia una password, una connessione viene riautorizzata o un piano viene messo in pausa, i flussi si fermano in silenzio.

::screenshot{src="/images/blog/demo/en/ota-missing-checks-issues.webp" alt="Elenco dei problemi degli Automated checks in Hotelier Tools che segnala una prenotazione presente su un canale ma assente da Little Hotelier" caption="Un divario tra il canale e Little Hotelier appare come problema, con la prenotazione e il canale indicati, così non lo scopri al check-in." path="/automated-checks/issues"}
::

## Cosa controlla Hotelier Tools per te

Hotelier Tools non sostituisce la connessione. Ne osserva i risultati da un secondo punto di vista:

- **Prenotazioni mancanti.** Il controllo OTA confronta ciò che mostra Booking.com con ciò che c'è in Little Hotelier e genera un avviso in caso di divario. Vedi [la guida agli automated checks](/blog/automated-checks-little-hotelier-reservations).
- **Overbooking.** Il controllo del calendario mostra dove due soggiorni si sovrappongono sulla stessa camera, così vedi il conflitto lo stesso giorno.
- **Restrizioni.** Le policy delle restrizioni ti fanno vedere come sono impostati stop sell, CTA e CTD, per confrontarli con ciò che contiene ogni canale. Leggi [la guida alle restrizioni](/blog/little-hotelier-cta-ctd-stop-sell) per capire come funziona ciascuna.
- **Messaggi.** I messaggi di Booking.com si leggono nella stessa inbox di WhatsApp ed email, così la reception li vede senza aprire l'extranet. Vedi [come gestire i messaggi degli ospiti di Booking.com](/blog/booking-com-guest-messages).
- **Denaro.** La vista delle commissioni mostra quanto trattiene Booking.com, così il netto che ti aspettavi corrisponde al netto ottenuto. Vedi [quanta commissione prende Booking.com](/blog/booking-com-commission).

::screenshot{src="/images/blog/demo/en/ota-missing-calendar-double-booked.webp" alt="Calendario delle prenotazioni in Hotelier Tools con una camera mostrata due volte nella stessa notte, segnalata come overbooking" caption="Un overbooking è visibile sul calendario lo stesso giorno in cui accade, non al check-in." path="/reservations/calendar"}
::

## Una routine quotidiana di cinque minuti

1. **Apri l'elenco dei problemi.** Risolvi ogni problema OTA o di calendario delle ultime 24 ore.
2. **Controlla le nuove prenotazioni.** Verifica che ognuna proveniente da Booking.com esista in Little Hotelier con le stesse date e la stessa camera.
3. **Dai un'occhiata al calendario.** Cerca ogni camera con due prenotazioni nella stessa notte.
4. **Leggi i messaggi di Booking.com.** Rispondi o fai in modo che la reception li prenda in carico prima del prossimo check-in.
5. **Annota ogni errore di connessione.** Un accesso fallito o una connessione in pausa va a chi gestisce l'account, lo stesso giorno.

## Cosa non fare

- Non modificare lo stesso prezzo o la stessa restrizione in due posti.
- Non dare per scontato che il canale abbia ragione solo perché sembra sicuro; controlla il calendario.
- Non cancellare una prenotazione Booking.com per risolvere un problema di sincronizzazione prima di aver confermato che è un duplicato.
- Non condividere un accesso per rendere più facile la riparazione della connessione. Usa gli accessi personali del team e i ruoli descritti in [ruoli e permessi del team](/blog/team-roles-permissions-little-hotelier).

## Riepilogo

- Il collegamento con Booking.com è fatto di quattro flussi, non di uno: prenotazioni, restrizioni, messaggi e denaro.
- Ogni flusso può guastarsi in silenzio, e il primo segnale arriva di solito alla reception.
- Little Hotelier resta il channel manager; Hotelier Tools ne controlla i risultati da un secondo punto di vista.
- Una routine quotidiana di cinque minuti intercetta la maggior parte dei divari prima che arrivi un ospite.

Guide correlate: [prenotazioni OTA mancanti](/blog/ota-bookings-missing-little-hotelier), [restrizioni e stop sell](/blog/little-hotelier-cta-ctd-stop-sell) e [automated checks](/blog/automated-checks-little-hotelier-reservations).
