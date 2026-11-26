---
title: "Attività pianificate per Little Hotelier: quando gira ogni automazione, come modificarla e perché a volte non fa nulla"
seoTitle: "Attività pianificate e automazioni di Little Hotelier (2026)"
description: "Scopra quando gira ogni automazione di Little Hotelier, imposti il cron, la esegua subito, la metta in pausa e legga il log. Risolva il caso del nulla di fatto."
date: 2026-11-25
category: operations
tags: [attività pianificate, automazioni, cron, little hotelier, log, operatività]
keywords: [automazione little hotelier, attività pianificate hotel, cron software hotel, automazione hotel non funziona, report pianificati little hotelier, processi in background software hotel, fatture automatiche pianificazione hotel, log automazioni hotel]
feature: automations
demoPath: /automations
cover: /images/blog/demo/en/automated-checks-lifecycle.webp
coverAlt: "Ciclo di vita dei controlli automatici in Hotelier Tools: i momenti pianificati di un soggiorno, dalla prenotazione al check-out, ciascuno con il proprio compito"
faq:
  - q: "Perché un'automazione non fa nulla?"
    a: "Il motivo più comune è che per essa non esiste alcuna attività pianificata. La funzione può essere configurata correttamente e non girare mai, perché nulla la richiama a intervalli stabiliti. Controlli prima l'attività, poi la funzione."
  - q: "Come imposto la pianificazione?"
    a: "Usi un'espressione cron a cinque campi. Per esempio, 0 1 * * * significa ogni notte alle 01:00. Ogni funzione ha un intervallo minimo e una pianificazione più breve viene rifiutata invece di essere modificata silenziosamente."
  - q: "Posso eseguire un'automazione subito?"
    a: "Sì. Run now usa l'attività così com'è configurata, con tutti i suoi effetti. Può emettere fatture, inviare email agli ospiti o scrivere tariffe, quindi controlli prima la sua configurazione e si assicuri di avere il permesso di eseguirla."
  - q: "Posso mettere in pausa un'attività senza eliminarla?"
    a: "Sì. Può mettere in pausa e riprendere un'attività. La pianificazione viene conservata, quindi può riprenderla allo stesso orario."
  - q: "Dove posso vedere che cosa è stato eseguito?"
    a: "Nel log delle esecuzioni. Ogni esecuzione viene registrata e un errore Le arriva via email."
---

Le automazioni sono i processi che girano senza di Lei: i controlli automatici, le fatture al check-out, l'aggiornamento dei prezzi dei concorrenti e il polling della posta. Ciascuna è un'attività pianificata. Questa guida spiega dove vederle, come impostare o cambiare una pianificazione, come eseguirne una manualmente e perché un'automazione a volte sembra non fare nulla.

## Perché un'automazione sembra non fare nulla

La maggior parte delle segnalazioni "la funzione non fa nulla" nasce da un'unica causa: la funzione è configurata correttamente, ma nessuna attività pianificata la esegue. Hotelier Tools controlla prima questo aspetto. Per ogni funzione che può girare a intervalli stabiliti, la pagina delle attività mostra se esiste un'attività e quando viene eseguita. Guardi lì prima di modificare qualsiasi impostazione della funzione.

Esempi di funzioni pianificate sono il monitoraggio della disponibilità, le fatture al check-out, il polling della messaggistica e la rilevazione dei prezzi dei concorrenti.

## Vedere le attività

Ogni funzione crea la propria attività quando la salva. Per esempio:

- **Controlli automatici**: salvando e attivando un momento si imposta la pianificazione consigliata, come ogni notte alle 23:30 per le nuove prenotazioni.
- **Fattura al check-out**: l'attività giornaliera viene creata per le 16:00, dopo il check-out.
- **Check-out automatico**: l'attività giornaliera viene creata per le 15:05.

La pagina **Automations** (`/automations`) elenca le attività, le loro pianificazioni, se sono in pausa e le ultime esecuzioni.

## Impostare o cambiare una pianificazione

Una pianificazione è un'espressione cron a cinque campi, da leggere come minuto, ora, giorno del mese, mese e giorno della settimana. Per esempio:

- `0 1 * * *` viene eseguita ogni notte alle 01:00.
- `30 23 * * *` viene eseguita ogni notte alle 23:30.

Ogni funzione ha il proprio limite minimo. Un'attività che accede a Little Hotelier non può girare ogni minuto, quindi una pianificazione più breve del limite viene rifiutata. Non viene modificata silenziosamente, così sa sempre che cosa verrà eseguito.

## Pausa e ripresa

Può mettere in pausa un'attività e riprenderla più tardi. La pianificazione resta la stessa, quindi riprendere non significa dover scegliere di nuovo l'orario.

Metta in pausa un'attività quando sta cambiando un'impostazione da cui dipende, come le tariffe o i dati della fattura. La riprenda quando la modifica è salvata e verificata.

## Run now

**Run now** avvia un'attività così com'è configurata, con tutta la sua portata. Si assicuri di sapere che cosa fa prima di premerlo. Un'attività può emettere fatture, inviare email agli ospiti o scrivere tariffe su Little Hotelier. Per eseguirla serve il permesso per quella funzione e il piano deve includerne la funzionalità.

Per una prova, guardi prima che cosa farà l'attività nella pagina della funzione stessa, poi la esegua su una sola prenotazione o su un breve intervallo di date, se la funzione lo prevede.

## Leggere il log

Ogni esecuzione viene registrata nel log con il suo avvio, il risultato ed eventuali errori. Quando un'esecuzione fallisce, riceve un'email, quindi un'automazione guasta non resta in silenzio per una settimana.

Controlli il log dopo una modifica a una pianificazione e dopo la prima esecuzione di una nuova funzione. Se un'esecuzione manca nel log, l'attività non è girata affatto, il che riporta alla pianificazione.

## Buone pratiche

- Verifichi che esista un'attività prima di cambiare qualsiasi altra cosa.
- Usi la pianificazione consigliata dalla funzione e la cambi solo quando ne conosce il motivo.
- Metta in pausa, non elimini, mentre prova una modifica.
- Legga il log dopo ogni modifica, non solo quando qualcosa si rompe.

## Riepilogo

- La maggior parte delle segnalazioni "non fa nulla" dipende da un'attività pianificata mancante. Controlli prima l'attività.
- Le pianificazioni sono espressioni cron a cinque campi e ogni funzione ha un intervallo minimo.
- Pausa e ripresa conservano la pianificazione. Run now usa l'attività come configurata, con tutti i suoi effetti.
- Il log registra ogni esecuzione e un errore Le invia un'email.
