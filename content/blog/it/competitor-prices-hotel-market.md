---
title: "Prezzi dei concorrenti per il Suo hotel: cosa chiedono ogni notte le strutture vicine e come stanno i Suoi canali"
seoTitle: "Prezzi dei concorrenti per hotel: controllo tariffe (2026)"
description: "Monitori cosa chiedono ogni notte le strutture vicine, veda quanto è recente ogni prezzo, pesi i rivali e confronti le tariffe dei canali con Little Hotelier."
date: 2026-11-25
category: pricing
tags: [prezzi concorrenti, rate shopping, prezzi, parità dei canali, revenue]
keywords: [prezzi concorrenti hotel, rate shopping hotel, confronto prezzi hotel vicini, monitoraggio tariffe concorrenti hotel, parità canali hotel, controllo parità booking.com hotel, strumento confronto prezzi hotel, prezzi concorrenti little hotelier]
feature: dynamic-pricing
demoPath: /competitor-prices
cover: /images/blog/demo/en/competitor-prices.webp
coverAlt: "Pagina Competitor Prices in Hotelier Tools con i prezzi notturni delle strutture vicine accanto alla tariffa della struttura e la data dell'ultima lettura per ogni notte"
faq:
  - q: "Ogni quanto vengono letti i prezzi dei concorrenti?"
    a: "Ogni notte ha una data di aggiornamento, l'ultima volta in cui è stata letta. Un aggiornamento mette in coda una scansione solo per le notti più vecchie dell'impostazione di freschezza, e un periodo senza notti obsolete non viene riletto a meno che non lo forzi."
  - q: "Posso vedere cosa farebbe l'aggiornamento prima che parta?"
    a: "Sì. Una prova (dry run) indica soltanto quali notti verrebbero lette e non invia alcuna scansione."
  - q: "Quali concorrenti contano nel prezzo?"
    a: "La città e i concorrenti diretti che fissa determinano la mediana di mercato. Ogni concorrente fissato ha un peso da 0 a 5: 0 mostra la struttura ma non la conteggia, 3 è il valore predefinito per una struttura fissata, e le altre strutture comparabili contano 1."
  - q: "Cos'è la parità dei canali?"
    a: "La parità confronta il Suo prezzo su ogni canale con la Sua tariffa base di Little Hotelier, notte per notte fino a 28 notti. Mostra parità, uno sconto come un'offerta mobile o per iscritti, oppure un rincaro."
  - q: "I prezzi dei concorrenti cambiano da soli le mie tariffe?"
    a: "No, a meno che non attivi il pilota automatico. Le raccomandazioni vengono scritte in Little Hotelier solo dopo la Sua conferma."
---

Una tariffa è buona solo se sa cosa chiede il mercato per la stessa notte. I prezzi dei concorrenti Le mostrano cosa chiedono le strutture intorno a Lei, notte per notte, accanto alla Sua tariffa. Hotelier Tools conserva le letture, mostra quanto è recente ciascuna e Le dice come si posiziona ogni canale di vendita rispetto alla Sua tariffa base. Questa guida spiega cosa mostra la pagina, come scegliere i rivali che contano e come leggere la parità dei canali.

## Definire prima il mercato

I prezzi dei concorrenti hanno senso solo per il mercato giusto. Nelle impostazioni dei prezzi scelga la Sua città e i veri rivali: le strutture con cui un ospite La confronterebbe, non l'intero quartiere. I rivali fissati sono quelli che contano di più, perché mantengono il proprio peso nella mediana.

## Leggere la pagina

**Competitor Prices** (`/competitor-prices`) mostra l'ultimo prezzo rilevato per ogni canale, ogni struttura e ogni notte di un periodo che sceglie. Tre elementi aiutano a leggerla:

- **Freschezza.** Ogni notte mostra quando è stata letta l'ultima volta. Una lettura della settimana scorsa non è come una di questa mattina.
- **Copertura.** La pagina mostra quali periodi hanno dati, così può vedere una lacuna prima di fidarsi della media.
- **Le Sue tariffe pubbliche.** I Suoi prezzi dal Suo widget di prenotazione compaiono accanto agli altri. Se il widget non risponde in tempo, la pagina lo dice invece di mostrare un numero vecchio.

## Aggiornare solo ciò che è obsoleto

Un aggiornamento mette in coda una scansione delle notti più vecchie della Sua impostazione di freschezza. Risponde subito e prosegue in background; segua il lavoro sulla stessa pagina. Un periodo in cui ogni notte è recente non viene rimesso in coda a meno che non lo forzi. Se non è sicuro/a di quanto tempo richiederà un aggiornamento, esegua prima una **dry run**. Indica quali notti verrebbero lette e non invia nulla.

::prompt{label="ChatGPT"}
Per le prossime 14 notti, dove sono più del 10% sopra la mediana dei miei concorrenti diretti?
::

## Scegliere i rivali che contano

Ogni concorrente diretto può essere regolato:

- Il **peso** da 0 a 5 controlla quanto la struttura conta nella mediana di mercato. Una struttura fissata parte da 3, e qualsiasi altra struttura comparabile parte da 1. Un peso di 0 mantiene la struttura nella pagina senza lasciare che influisca sul Suo prezzo.
- L'**undercut** Le permette di fissare un prezzo inferiore di un importo stabilito rispetto al prezzo OTA di un rivale. Il risultato termina sempre appena sotto di esso dopo l'arrotondamento, e mai sotto il Suo prezzo minimo.
- **Unpin** rimuove una struttura ed elimina con essa le sue impostazioni.

Inizi con da tre a cinque veri concorrenti. Un lungo elenco di strutture solo vagamente comparabili Le dà una media che sembra precisa ma non descrive i Suoi ospiti.

## Leggere la parità dei canali

Gli ospiti vedono la Sua tariffa su più canali, e ogni canale può mostrare un prezzo diverso. La **parità dei canali** (`/competitor-prices/parity`) confronta il Suo prezzo su ogni canale con la Sua tariffa base di Little Hotelier, notte per notte fino a 28 notti da oggi. Ogni notte è una di tre cose:

- **Parità.** Il canale mostra lo stesso prezzo della Sua tariffa base.
- **Sconto.** Il canale mostra meno, per esempio un'offerta mobile o per iscritti.
- **Rincaro.** Il canale mostra di più.

Uno sconto non è sempre un errore. Lo è quando è più grande di quello che aveva pianificato, o quando un canale taglia in silenzio la Sua tariffa diretta per la stessa camera. La parità Le mostra quale dei due casi è.

## Cosa resta sotto il Suo controllo

I dati dei concorrenti informano le Sue decisioni. Le raccomandazioni arrivano con il motivo di ogni numero, e nulla viene scritto in Little Hotelier finché non lo conferma, a meno che non abbia attivato Lei stesso/a il pilota automatico. Legga prima i motivi, soprattutto dopo un grande cambiamento del mercato.

## Buone pratiche

- Aggiorni prima di una revisione dei prezzi, non ogni ora.
- Controlli la freschezza prima di agire su una lacuna nei dati.
- Riveda la parità ogni settimana, perché un canale può allontanarsi dalla Sua tariffa base senza alcuna modifica da parte Sua.
- Mantenga realistico il Suo prezzo minimo, così un undercut non vende mai sotto costo.

## Riepilogo

- Competitor Prices mostra i prezzi notturni dei rivali che sceglie, con una data di aggiornamento per ogni notte.
- Un aggiornamento mette in coda solo le notti obsolete, e una dry run mostra cosa farebbe.
- I pesi da 0 a 5 decidono quanto ogni concorrente sposta la mediana, e 0 mostra una struttura senza conteggiarla.
- La parità dei canali confronta ogni canale con la Sua tariffa base: parità, sconto o rincaro, fino a 28 notti.
- Nulla cambia in Little Hotelier finché non conferma una raccomandazione.
