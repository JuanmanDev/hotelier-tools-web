---
title: "Promemoria di pagamento automatici per Little Hotelier: sollecitare i saldi aperti prima dell'arrivo"
seoTitle: "Promemoria di pagamento per Little Hotelier (automatici, 2026)"
description: "Promemoria di pagamento automatici per le prenotazioni Little Hotelier non saldate: avvisi agli ospiti, riepilogo al team, anteprima e registro degli invii."
date: 2026-11-25
category: operations
tags: [pagamenti, promemoria, little hotelier, saldo, automazione]
keywords: [promemoria pagamento little hotelier, promemoria saldo non pagato hotel, email promemoria pagamento hotel, prenotazioni non pagate little hotelier, promemoria pagamento automatico hotel, promemoria prima del check-in non pagato, saldo da pagare little hotelier, promemoria caparra hotel]
feature: automations
demoPath: /payments/reminders
cover: /images/blog/demo/en/payment-reminders-rule-editor.webp
coverAlt: "Editor delle regole di promemoria di pagamento in Hotelier Tools con il nome della regola, i passaggi di promemoria per gli ospiti e per il team e l'interruttore per attivare la regola"
faq:
  - q: "Little Hotelier può inviare da solo i promemoria di pagamento?"
    a: "Non come regola di promemoria che Lei controlla. Hotelier Tools legge le prenotazioni non pagate in Little Hotelier e invia i promemoria che imposta, nei giorni che sceglie. Ogni regola resta disattivata finché non la attiva."
  - q: "Con quali promemoria parte una nuova regola?"
    a: "Due promemoria per l'ospite, a 7 e a 2 giorni dal check-in, più un riepilogo per il team. Può cambiare i giorni, aggiungere o togliere passaggi e rinominare la regola."
  - q: "Posso vedere cosa invierebbe una regola prima che diventi attiva?"
    a: "Sì. L'anteprima legge Little Hotelier e mostra cosa farebbe la regola oggi, comprese le prenotazioni che contatterebbe. Non invia nulla e non crea nulla."
  - q: "Le prenotazioni pagate o cancellate ricevono il promemoria?"
    a: "No. Il promemoria viene rifiutato per una prenotazione cancellata o pagata, e un promemoria già inviato a una prenotazione non viene inviato due volte."
  - q: "Un promemoria addebita l'ospite?"
    a: "No. Il promemoria chiede all'ospite di pagare. Non incassa denaro, e il link di pagamento che lo accompagna è lo stesso che Lei crea in Hotelier Tools."
---

I saldi non pagati sono il motivo più comune per cui una struttura chiama un ospite il giorno prima dell'arrivo. I promemoria di pagamento automatici inviano quel messaggio al Suo posto, con una pianificazione che Lei controlla, e registrano ogni invio per vedere chi è stato sollecitato e chi ha pagato. Questa guida spiega come funzionano le regole in Hotelier Tools per Little Hotelier, come provarne una in sicurezza e cosa mostra il registro.

## Perché automatizzare il promemoria

La maggior parte dei saldi non pagati non è un rifiuto. L'ospite ha prenotato, voleva pagare e si è dimenticato. Un promemoria una settimana prima dell'arrivo, e uno più breve due giorni prima, di solito risolve la questione. Farlo a mano significa controllare ogni prenotazione, scrivere ogni messaggio e ricordarsi di smettere quando l'ospite paga. Una regola fa tutte e tre le cose, e le fa per ogni soggiorno idoneo nello stesso momento.

## Cosa fa una regola

Una **regola** sceglie quali prenotazioni non pagate sollecitare e poi invia i suoi promemoria:

- **Promemoria per l'ospite.** Ogni passaggio ha il proprio momento, per esempio 7 e 2 giorni prima del check-in. Ogni promemoria può includere un link di pagamento, così l'ospite paga con un clic.
- **Riepilogo per il team.** Un messaggio al Suo team con l'elenco di ciò che resta da incassare, così la reception può dare seguito con una telefonata.
- **Un interruttore.** Una regola viene salvata **disattivata**. La attivi quando è soddisfatto/a del risultato, e inizierà a scrivere agli ospiti secondo la sua pianificazione.

Quando crea una regola, questa parte già con i due promemoria per l'ospite e il riepilogo per il team. Può rinominarla, cambiare i giorni, sostituire le sue impostazioni nel loro insieme o eliminarla. Eliminare una regola rimuove la regola e la sua pianificazione, ma i messaggi già inviati restano nel registro.

## Provare prima di attivare

Usi l'**anteprima** di una qualsiasi regola prima di attivarla. L'anteprima legge Little Hotelier e mostra cosa farebbe la regola oggi: quali prenotazioni contatterebbe, in quale passaggio di promemoria rientra ciascuna e quanto resta da pagare. Non invia nulla e non crea nulla. Può anche vedere in anteprima impostazioni non ancora salvate, così può provare una modifica prima di confermarla.

::prompt{label="Claude"}
Quali degli arrivi di questa settimana devono ancora pagare, e cosa invierebbe oggi una regola di promemoria?
::

Se l'anteprima elenca una prenotazione che non si aspettava, la corregga in Little Hotelier prima di attivare la regola. Una volta attiva, la regola scrive agli ospiti in autonomia.

## Cosa blocca un promemoria

I promemoria sono prudenti su ciò che inviano:

- Una prenotazione **cancellata** non riceve mai il promemoria.
- Una prenotazione **pagata** non riceve il promemoria.
- Un promemoria **già inviato** per una prenotazione non viene inviato di nuovo.
- Un **singolo promemoria** può anche essere inviato subito, fuori dalla sua pianificazione, per una prenotazione. Viene rifiutato per una prenotazione cancellata, pagata o già sollecitata.

Questi controlli vengono eseguiti sulla prenotazione reale, non su una copia, quindi un ospite che paga dopo l'anteprima non viene sollecitato per errore.

## Leggere il registro

Il registro elenca ogni promemoria, dal più recente. Per ciascuno vede:

- la prenotazione, e se il messaggio è andato all'ospite o al team,
- se è stato inviato, è fallito o è stato saltato, e il motivo quando non è stato inviato,
- l'importo ancora dovuto al momento della scrittura,
- se il link di pagamento che lo accompagnava è stato pagato.

Controlli il registro dopo i primi giorni. Una serie di errori di solito indica un indirizzo dell'ospite che rimbalza, e può correggerlo in Little Hotelier prima del passaggio successivo.

## I promemoria e il resto della Sua configurazione

I promemoria di pagamento lavorano insieme agli altri strumenti che già leggono le Sue prenotazioni:

- I **controlli automatici** segnalano un saldo non pagato all'arrivo, così la reception lo vede anche se il promemoria non ha raggiunto l'ospite. Vedi i [controlli automatici delle prenotazioni](/blog/hotel-front-desk-checklist-automation).
- I **link di pagamento** sono il link che un promemoria può contenere. Ne crei uno per una singola prenotazione in [link di pagamento per Little Hotelier](/blog/little-hotelier-payment-links).
- Le esecuzioni pianificate usano lo stesso sistema di attività delle altre automazioni, con un registro e un'email in caso di errore.

## Buone pratiche

- Inizi con una regola per un solo tipo di camera o canale, e controlli il registro per una settimana prima di aggiungerne altre.
- Mantenga il primo promemoria abbastanza anticipato perché l'ospite possa ancora pagare prima dell'arrivo.
- Non usi un promemoria per sollecitare una contestazione. Quei casi vanno affidati a una persona.
- Esamini il riepilogo per il team ogni mattina: è il modo più semplice per individuare chi non ha risposto.

## Riepilogo

- Una regola di promemoria legge le prenotazioni Little Hotelier non pagate e invia i promemoria che imposta, nei giorni che sceglie.
- Le nuove regole partono con due promemoria per l'ospite (7 e 2 giorni prima del check-in) e un riepilogo per il team, e partono disattivate.
- L'anteprima mostra cosa farebbe una regola senza inviare né creare nulla.
- Le prenotazioni cancellate, pagate e già sollecitate vengono saltate.
- Il registro mostra ogni invio, errore e salto, con l'importo dovuto.
