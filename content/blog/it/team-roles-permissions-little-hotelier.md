---
title: "Ruoli e permessi del team per Little Hotelier: chi può invitare, cambiare i prezzi e rimuovere l'accesso"
seoTitle: "Ruoli e permessi del team in Little Hotelier (Guida 2026)"
description: "Dia a ogni utente di Little Hotelier l'accesso giusto: inviti il personale, usi ruoli predefiniti o personalizzati, rimuova l'accesso e controlli il log."
date: 2026-11-25
category: operations
tags: [team, ruoli, permessi, little hotelier, accesso del personale, log delle attività]
keywords: [ruoli utente little hotelier, permessi little hotelier, ruoli personale software hotel, controllo accessi utenti hotel, invitare personale little hotelier, rimuovere accesso personale hotel, log attività software hotel, ruoli personalizzati software hotel]
feature: dashboard
demoPath: /team
cover: /images/blog/demo/en/team-hotelier-tools-logins.webp
coverAlt: "Pagina Team di Hotelier Tools con l'elenco degli accessi della struttura, con i rispettivi ruoli e stato"
faq:
  - q: "Qual è la differenza tra un ruolo e un permesso?"
    a: "Un permesso è una singola cosa che una persona può fare, come consultare le prenotazioni o emettere fatture. Un ruolo è un insieme di permessi con un nome. I ruoli predefiniti sono inclusi nell'app, mentre un ruolo personalizzato è uno che Lei crea per il Suo personale."
  - q: "Un collaboratore può cambiare il proprio ruolo?"
    a: "No. Il ruolo del titolare non può essere cambiato e Lei non può cambiare il Suo. Una persona può assegnare solo un ruolo che potrebbe assegnarsi da sé, e mai uno che contenga un permesso che non possiede."
  - q: "Quanto dura un invito?"
    a: "Il link inviato via email è valido per 7 giorni. Un nuovo invio genera un nuovo link, valido per altri 7 giorni, e quello vecchio smette di funzionare. Può reinviare l'invito tre volte, a distanza di almeno dieci minuti l'una dall'altra. Per accettare, la persona deve accedere con l'indirizzo invitato."
  - q: "Che cosa succede quando rimuovo qualcuno?"
    a: "Il suo accesso alla struttura termina subito e, nello stesso passaggio, vengono eliminate le sue chiavi API e i suoi codici OAuth per quella struttura."
  - q: "Dove posso vedere chi ha cambiato che cosa?"
    a: "Nel log delle attività del team, dal più recente: inviti, adesioni, cambi di ruolo, sospensioni, rimozioni, modifiche dei ruoli e azioni sui link degli ospiti. Non mostra mai un token, una password o un valore fiscale."
---

Un software alberghiero è sicuro quanto le persone che lo usano. La reception deve registrare gli ospiti, il responsabile deve cambiare i prezzi e il commercialista ha bisogno delle fatture, ma nessuno ha bisogno di tutto. Little Hotelier Le consente di condividere l'account e Hotelier Tools aggiunge ruoli, inviti e un log delle attività. Questa guida spiega come invitare il personale, scegliere il ruolo giusto, sospendere o rimuovere l'accesso e leggere la traccia di controllo.

## Ruoli e permessi

Ogni persona del team ha un ruolo. Un ruolo è un insieme di permessi e ciascun permesso copre un tipo di azione: consultare le prenotazioni, emettere una fattura, cambiare un prezzo, gestire il team.

- Il **titolare** è chi detiene l'account. Il ruolo del titolare non può essere cambiato da nessun altro.
- I **ruoli predefiniti** sono inclusi nell'app. Vengono salvati per la Sua struttura come copia completa, quindi una modifica successiva ai valori predefiniti non amplia silenziosamente ciò che il Suo personale può fare.
- I **ruoli personalizzati** servono per la Sua combinazione di mansioni, per esempio una reception notturna che effettua i check-in ma non può emettere fatture. Può averne fino a 20 per struttura e ogni nome deve essere univoco.

Alcuni permessi sono bloccati dal Suo piano. Vengono indicati nella pagina dei ruoli, così sa che cosa sbloccherebbe un passaggio a un piano superiore.

::callout{type="note" title="Assegni solo ciò che serve per il lavoro"}
Parta da ciascuna persona con il ruolo più ristretto che le permetta di svolgere il proprio lavoro. È più facile aggiungere un permesso in seguito che spiegare perché un ex dipendente poteva ancora emettere fatture.
::

## Invitare qualcuno

Inviti l'indirizzo con un ruolo che Lei è autorizzato ad assegnare. L'invito è un'email, scritta nella lingua dell'invitato, e contiene l'unica copia del link. Il link è valido 7 giorni. Per accettare, l'invitato ha bisogno di quel link e deve aver effettuato l'accesso con l'indirizzo invitato.

Ogni invito occupa un posto nel Suo piano e una struttura può inviare al massimo 20 inviti al giorno. Un invito scaduto negli ultimi 30 giorni resta nell'elenco, così può reinviarlo. Un nuovo invio crea un nuovo link e quello precedente smette di funzionare.

## Cambiare un ruolo o sospendere qualcuno

Il cambio di ruolo ha effetto immediato. Sospendere una persona ne conserva la scheda ma ne blocca l'accesso; riammetterla occupa di nuovo un posto, quindi controlli prima il numero di posti.

Alcune modifiche vengono rifiutate e il messaggio ne spiega il motivo. Non può cambiare il titolare né Lei stesso e non può assegnare a qualcuno un ruolo che contiene un permesso che Lei non ha. La stessa regola vale per la modifica di un ruolo: non può modificare il ruolo che possiede.

## Rimuovere qualcuno

Rimuovere una persona le toglie subito l'accesso. L'appartenenza resta come record rimosso, così la cronologia viene conservata, ma nulla di suo continua a funzionare. Le sue chiavi API e i suoi codici OAuth per questa struttura vengono eliminati nello stesso passaggio.

Quest'ultimo punto è importante per le integrazioni. Una chiave creata da un ex dipendente per un assistente o uno script smette di funzionare quando il dipendente viene rimosso, quindi lo script si interrompe invece di continuare silenziosamente con il suo accesso. Crei una nuova chiave a nome di un membro attuale del team e aggiorni lo script.

## Leggere il log delle attività del team

Il log delle attività elenca, dal più recente, gli eventi che cambiano chi può fare che cosa:

- inviti inviati e revocati,
- persone che si uniscono al team,
- cambi di ruolo e sospensioni,
- rimozioni,
- modifiche dei ruoli,
- azioni sui link degli ospiti, come un link revocato o prorogato.

Il log non mostra mai un token, una password o un valore fiscale, quindi può condividerlo con un commercialista o un responsabile senza esporre dati riservati.

## Buone pratiche

- Riveda il team una volta a trimestre e rimuova lo stesso giorno le persone che hanno lasciato la struttura.
- Assegni i diritti di fatturazione a una o due persone, non a tutta la reception.
- Dopo un grande cambio di personale controlli il log per vedere che cosa ha fatto per ultima la persona che se ne va.
- Riservi l'account del titolare all'attività, non a un accesso personale.

## Riepilogo

- I ruoli sono insiemi di permessi: i ruoli predefiniti sono inclusi nell'app e i ruoli personalizzati si adattano alle Sue mansioni.
- Gli inviti sono email valide 7 giorni e l'invitato deve accedere con l'indirizzo invitato.
- Le modifiche hanno effetto immediato e Lei non può cambiare il ruolo del titolare né il Suo.
- Rimuovere qualcuno elimina nello stesso passaggio le sue chiavi e i suoi codici per la struttura.
- Il log delle attività mostra ogni modifica di chi può fare che cosa, senza token né valori fiscali.
