---
title: "Come scaricare tutte le fatture di Little Hotelier insieme e creare un mese intero in una volta"
seoTitle: "Scaricare tutte le fatture Little Hotelier in blocco"
description: "Crea un mese di fatture Little Hotelier in una volta senza scrivere agli ospiti, controlla gli errori e invia il trimestre al commercialista in un ZIP."
date: 2026-10-03
updated: 2026-12-28
category: invoicing
tags: [fatture, contabilità, little hotelier, trimestre fiscale, zip]
keywords: [scaricare tutte le fatture little hotelier, report fatture little hotelier, esportare fatture little hotelier, fatture little hotelier, fatturazione little hotelier, creare tutte le fatture hotel mese, fatture trimestrali hotel commercialista]
feature: invoicing
demoPath: /invoices
cover: /images/blog/demo/en/invoices-by-quarter.webp
coverAlt: "Pagina Fatture in Hotelier Tools con 66 fatture in totale, Q4 e Q3 2026 ciascuno con i pulsanti Anteprima CSV e ZIP, e settembre 2026 aperto come tabella con numeri di fattura, ospiti, codici fiscali, date di check-out e totali"
featured: true
faq:
  - q: "Little Hotelier può scaricare tutte le mie fatture in PDF in una volta?"
    a: "Sì, quelle che esistono già. Vai su Front Desk > Reports > Invoices, filtra le date, premi Download invoice PDFs e poi Download zip. Little Hotelier ti chiede prima di confermare con l'autenticazione a più fattori."
  - q: "Se genero un mese intero di fatture, gli ospiti ricevono un'email?"
    a: "No. Generare per data in Hotelier Tools crea le fatture e le archivia, ma non invia nulla a nessuno. Il pulsante Emetti fattura nella pagina Errori è diverso: quello invia effettivamente la fattura via email all'ospite."
  - q: "Posso scaricare uno ZIP per un solo mese?"
    a: "In Hotelier Tools lo ZIP è trimestrale, in base alla data di check-out. Per un singolo mese puoi scaricare le fatture una per una da quel mese, oppure usare il report Invoices di Little Hotelier con le date esatte, che include le fatture già esistenti."
  - q: "Hotelier Tools cambierà la numerazione o il modello delle mie fatture?"
    a: "No. Hotelier Tools chiede a Little Hotelier di generare ogni fattura, quindi è il documento stesso di Little Hotelier, con la tua numerazione, il tuo logo e il layout impostato in Customize invoices."
  - q: "Cosa succede alle fatture annullate nella mia esportazione?"
    a: "In Little Hotelier, una fattura definitiva annullata passa in Older invoices con stato Cancelled, e i suoi dati compaiono comunque nelle esportazioni. Avvisa il tuo commercialista per evitare che l'incasso venga conteggiato due volte."
  - q: "Posso provare Hotelier Tools senza pagare?"
    a: "Sì. Inizi gratis e non serve alcuna carta. Se vuoi prima solo dare un'occhiata, la demo aperta funziona senza registrazione e usa dati inventati."
---

Se il tuo piccolo hotel, affittacamere o B&B usa Little Hotelier, puoi scaricare tutte le fatture che **esistono già** in un unico file ZIP: apri **Front Desk > Reports > Invoices**, filtra le date e premi **Download invoice PDFs**. Quelle che nessuno ha mai creato non sono in quello ZIP, ed è esattamente ciò a cui serve la seconda parte di questa guida: creare un mese intero di fatture in un colpo solo, senza inviare nemmeno un'email agli ospiti, e mandare il trimestre al commercialista.

Il problema di solito salta fuori il 4 del mese successivo. La reception ha fatto tutti i check-out, ma la fattura è stata creata solo quando un ospite l'ha chiesta. Il tuo commercialista le vuole tutte. E aprire quaranta prenotazioni per creare quaranta fatture non è il modo in cui qualcuno vorrebbe passare il lunedì.

## Come scaricare le fatture che esistono già in Little Hotelier

A dicembre 2026, il centro assistenza di Little Hotelier descrive tre modi per estrarre le fatture. Quale ti serva dipende da cosa ti chiede il commercialista.

| Metodo | Cosa ottieni | Il limite |
|---|---|---|
| Report Invoices | Uno ZIP con i PDF delle fatture, oppure un elenco CSV | Solo le fatture già esistenti |
| Report Accounting | Un CSV pensato per l'importazione nel gestionale contabile | Solo le fatture segnate come definitive |
| Una prenotazione alla volta | Un PDF (Print o Save as PDF) | Lento per un mese intero |

### Il report Invoices (PDF in uno ZIP)

1. Vai su **My Apps > Front Desk > Reports** e clicca su **Invoices**.
2. Scegli l'intervallo di date. Controlla a quale data si riferisce il filtro: la pagina di assistenza parla di **Reservation date** per il report e di **Stay date** per scaricare i PDF, e le due opzioni non restituiscono lo stesso elenco.
3. Se vuoi, filtra per **Invoice status** e **Payment status**, poi clicca su **Apply**.
4. Clicca su **Download invoice PDFs**, poi su **Download zip**.
5. Conferma la richiesta di autenticazione a più fattori. Parte il download dello ZIP.

**Export** nello stesso report ti dà invece un CSV. Fonte: [Come eseguire un report Invoices](https://helpcentre.littlehotelier.com/en/articles/14390555-how-to-run-an-invoice-report).

Se tutte le tue fatture sono già state create, non ti serve altro. Davvero: questa è la via più breve.

### Il report Accounting e le singole prenotazioni

In **My Apps > Front Desk > Reports > Accounting** scegli le date, che qui sono le date di creazione delle fatture, e premi **Export**. Ottieni un CSV con contatto, numero di fattura, date, importi e codici IVA. Sono incluse solo le fatture **segnate come definitive**, e il file va importato a mano ([centro assistenza](https://helpcentre.littlehotelier.com/en/articles/8672956-accounting-export-invoices-marked-as-final)).

Per una singola fattura, apri la prenotazione, clicca su **Print**, scegli **Invoice** e seleziona **Save as PDF** ([centro assistenza](https://helpcentre.littlehotelier.com/en/articles/8673812-generate-print-and-email-a-guest-invoice)). Se lo fai spesso, lo script gratuito [Extra Invoice Print Button](/tools/ui/extra-invoice-print-button) aggiunge un link di stampa diretto nella prenotazione.

### Cosa non fa l'esportazione

- **Non crea le fatture mancanti.** Il centro assistenza spiega come crearle una alla volta (scheda **Invoices** > **Generate invoice**). Un soggiorno su cui nessuno ha cliccato non è nello ZIP, e lo ZIP non te lo segnala.
- **Non impedisce i duplicati.** Ogni richiesta di generazione crea un nuovo documento in Little Hotelier. Se due persone fatturano lo stesso soggiorno, il commercialista riceve due fatture dove se ne aspetta una.
- **Non impedisce le fatture anticipate.** Una fattura emessa prima del check-out diventa subito superata appena si aggiunge un extra. Sistemarla richiede un altro documento: in Spagna, una *factura rectificativa* (una fattura rettificativa).

## Come creare un mese intero di fatture in una volta

Hotelier Tools è una dashboard che si collega a Little Hotelier con le tue credenziali di accesso. La sua pagina **Download fatture** (`/invoices`) legge le prenotazioni in un intervallo di date e chiede a Little Hotelier la fattura per ogni soggiorno che soddisfa le condizioni. I soggiorni già fatturati non vengono riemessi: il loro PDF viene semplicemente archiviato.

Se non hai ancora un account, prima registrati e collega Little Hotelier nella pagina **Credenziali**. Poi segui questi passaggi.

### 1. Scegli le date

1. Apri **Download fatture** nel menu e premi **Genera fatture**.
2. Sotto **Date**, premi **Mese scorso**. Se non tocchi nulla, il modulo propone il mese in corso fino a oggi.
3. Sotto **Tipo di data**, lascia **Data di check-out**. In questo modo un soggiorno dal 30 dicembre al 2 gennaio conta come gennaio.
4. Sotto **Lingua delle fatture**, controlla come verranno emesse. Le opzioni sono spiegate più avanti.

### 2. Controlla le condizioni

Prenditi un momento qui, perché alcune di queste caselle scrivono su Little Hotelier. Non è un report di sola lettura.

| Casella | Stato iniziale | Cosa significa per te |
|---|---|---|
| **Check-out automatico delle prenotazioni in sospeso** | Selezionata | Se un ospite risulta ancora “checked-in” e la sua data di check-out è arrivata, l'app esegue il check-out in Little Hotelier |
| **Segna come pagate le prenotazioni prepagate Expedia/OTA** | Selezionata | Registra il pagamento sulle prenotazioni già incassate dal portale (OTA) |
| **Correggi le differenze di centesimi da arrotondamento** | Segue le tue impostazioni | Chiude un saldo residuo di pochi centesimi dovuto agli arrotondamenti |
| **Richiedi un documento (NIF/passaporto)** | Selezionata | Un soggiorno senza numero di documento non viene fatturato e finisce in **Errori**. Il NIF è il codice fiscale spagnolo |
| **Ricrea le fatture esistenti** | Non selezionata | Lasciala così: se selezionata, crea nuove fatture con nuovi numeri |
| **SOLO ESPORTAZIONE: scarica un CSV delle prenotazioni** | Non selezionata | Lasciala così: con questa attiva, non viene creata nessuna fattura |

Se preferisci fare i check-out o registrare i pagamenti dei portali a mano, deseleziona quelle due caselle prima di iniziare. Tutte le altre caselle non presenti in questa tabella possono restare così come sono.

La casella del documento è quella che più facilmente può coglierti di sorpresa. La fattura di un ospite privato può essere emessa a suo nome senza numero di documento, ma il modulo parte in modalità rigorosa. Se molti dei tuoi ospiti privati non hanno il DNI (la carta d'identità spagnola) o un altro documento registrato, e il tuo commercialista è d'accordo, deselezionala. Una fattura aziendale senza CIF (il codice fiscale aziendale spagnolo) o senza indirizzo fiscale registrato non viene mai emessa.

### 3. Premi Avvia generazione

Puoi chiudere la finestra: l'operazione continua e la pagina mostra l'avanzamento. Può essere attiva solo una generazione alla volta per account, quindi un secondo clic impaziente non serve a nulla.

Al termine vedrai la scheda **Ultima generazione**, con le fatture create e il link **Vedi tutti gli errori**.

### Cosa non fa questa operazione

- **Non invia email agli ospiti.** Nemmeno una. Crea la fattura e la archivia. Se vuoi che ogni ospite riceva la sua, vedi [come inviare la fattura al check-out](/blog/send-invoice-to-guest-at-checkout). Per un singolo ospite, apri la prenotazione e usa **Invia di nuovo**: invia la stessa fattura, senza generare un nuovo numero.
- **Non fattura i soggiorni di cui nessuno ha fatto il check-in.** Se un ospite ha dormito da te ma la prenotazione risulta ancora “confermata”, compare come “Check-out non effettuato”. Per evitare che succeda di nuovo, leggi [cosa fare quando si dimentica un check-in](/blog/forgotten-check-in-little-hotelier).
- **Non fattura check-out futuri, cancellazioni o no-show.**
- **Non verifica i codici fiscali presso l'Agenzia delle Entrate spagnola.** Controlla solo che il formato sia corretto.
- **Non cambia il tuo modello.** Numerazione, logo e layout di **Customize invoices** restano quelli di Little Hotelier.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Si collega utilizzando le credenziali di accesso a Little Hotelier del tuo hotel.
::

## La lista degli errori: cosa non ha funzionato e cosa fare

Tutto ciò che non è stato possibile fatturare finisce in **Errori** (`/invoices/errors`), una riga per prenotazione con il motivo indicato chiaramente. La pagina si apre sul trimestre corrente. Nelle prime settimane di un nuovo trimestre mostra quello precedente, cioè quello che stai chiudendo.

::screenshot{src="/images/blog/demo/en/invoice-failures.webp" alt="Pagina Errori e problemi dal 1° luglio al 30 settembre 2026 con Copia CSV, filtri per tipo di problema come DNI mancante, Pagamento in sospeso, Check-out non effettuato e Download non riuscito, e una tabella di prenotazioni con ID fattura, date di soggiorno, totale, etichetta del problema, motivo (in spagnolo in questi dati demo) e azioni" caption="Ogni prenotazione con un problema, con il motivo e le relative azioni. I motivi in questa demo sono in spagnolo." path="/invoices/errors"}
::

### Un esempio: dicembre all'Hostal Los Tilos

L'affittacamere è inventato, e lo sono anche gli ospiti. Il 4 gennaio Clara lancia **Mese scorso**. Ecco cinque dei soggiorni:

| Soggiorno | Cosa vede Clara | Cosa fa |
|---|---|---|
| Marta Ruiz, partita il 3, 142,00 € | Fattura creata | Nulla |
| Noah Nilsson, partito il 9, 96,00 € | **DNI mancante** (nessun numero di documento) | Chiede il documento all'ospite e lo aggiunge alla prenotazione |
| Talleres Ficticios, S.L., partita il 15, 310,00 € | **DNI mancante** | Chiede all'azienda il CIF e l'indirizzo fiscale registrato |
| Camila Berg, partita il 20, 188,00 € | **Check-out non effettuato** | Nessuno aveva segnato il suo arrivo: corregge la prenotazione in Little Hotelier |
| Onur Marino, partito il 28, 254,00 € | **Pagamento in sospeso** di 68,00 € | Verifica se ha pagato in contanti senza che venisse registrato |

L'ultimo caso ha una particolarità. Un soggiorno con check-out effettuato ma con un importo ancora da saldare può comparire in **Errori** e avere comunque una fattura. Quindi non cercare di far tornare “fatture create più errori” uguale al numero di soggiorni. Non sempre combacia, e non hai sbagliato i conti.

### L'ordine che funziona

1. **Correggi il dettaglio in Little Hotelier**: il documento, il pagamento o il check-out.
2. **Premi di nuovo Genera fatture con le stesse date.** I soggiorni già fatturati non vengono duplicati.
3. **Ricontrolla Errori** e lascia solo ciò che davvero non deve avere fattura, come una cancellazione.

I pulsanti nella pagina aiutano, ma ciascuno fa il proprio lavoro.

- **Verifica se è risolto** rilegge la prenotazione e chiude la riga se il dato ora c'è. Non fermarti a quel clic: correggere il dato non crea la fattura. Su una riga “Check-out non effettuato” la cui data è passata, può anche eseguire il check-out dell'ospite in Little Hotelier.
- **Segna come risolto** è solo una spunta per te. Anche questo non crea nulla.
- **Correggi centesimi** chiude un saldo residuo da arrotondamento.
- **Copia CSV** ti fornisce l'elenco da condividere con un collega.

::callout{type="warning" title="Emetti fattura invia l'email all'ospite"}
Il pulsante con il fulmine, **Emetti fattura**, crea la fattura per quella prenotazione e la invia via email all'ospite. Usalo quando è esattamente quello che vuoi. Per chiudere il mese senza inviare nulla, torna su **Genera fatture**.
::

## Come scaricare il trimestre in un unico ZIP con riepilogo CSV

Le tue fatture compaiono raggruppate per trimestre e per mese. Il pulsante **ZIP** è sul trimestre, non sul mese.

1. Premi **Anteprima CSV** e controlla il riepilogo: numero di fattura, data di check-out, totale, NIF, prenotazione e nome.
2. Verifica che non ci siano buchi né doppioni nella numerazione.
3. Premi **ZIP**. Dentro ci sono i PDF e lo stesso riepilogo in formato CSV. Se Excel lo apre tutto in una sola colonna, importalo scegliendo la tabulazione come separatore.
4. Conta: il numero dei PDF deve corrispondere alle righe del CSV. Se un PDF non è stato letto, viene escluso dallo ZIP senza avvisi. Scarica quella fattura dal suo mese con **Scarica fattura**.

::screenshot{src="/images/blog/demo/en/invoices-quarter-zip-downloaded.webp" alt="Pagina Fatture raggruppata per trimestre, con i pulsanti Anteprima CSV e ZIP su Q4 e Q3 2026, la tabella delle fatture di settembre 2026 aperta e una notifica di pacchetto scaricato che conferma il download del pacchetto fatture per Q3 2026" caption="Ogni trimestre ha il proprio ZIP di PDF e un riepilogo CSV. Con un clic su ZIP scarichi l'intero trimestre." path="/invoices"}
::

Due dettagli che ti risparmiano telefonate:

- **È la data di check-out a decidere il trimestre**, non la data di emissione. Se emetti le fatture di dicembre a gennaio, finiscono nel Q4 2026. Chiedi al tuo commercialista se per lui conta invece la data della fattura.
- **Entrano solo le fatture archiviate in Hotelier Tools.** Se un soggiorno è stato fatturato a mano in Little Hotelier e non è mai passato da una generazione, non c'è. Generare l'intero mese archivia anche quelle, tranne le prenotazioni rimaste in **Errori** perché manca il numero di documento.

E per un solo mese? Aprilo dentro il trimestre e scarica ogni PDF con **Scarica fattura**. Se sono tanti, usa il report **Invoices** di Little Hotelier: una volta create le fatture, quello ZIP le include.

::demo-cta{path="/invoices"}
::

## Cosa inviare al commercialista ogni trimestre

Nessun pulsante invia le fatture al commercialista. Scarichi lo ZIP e glielo mandi tu, così hai modo di controllarlo prima. Questa routine previene parecchie domande:

1. **Genera ogni mese all'inizio del successivo**, quando tutti i check-out sono chiusi. Tre controlli brevi sono più semplici di uno lungo.
2. **Svuota Errori** finché non restano solo i soggiorni che non prevedono fattura.
3. **Scarica lo ZIP** e confronta i PDF con il CSV.
4. **Segnala le fatture annullate.** In Little Hotelier, una fattura definitiva annullata passa in **Older invoices** con stato Cancelled, e i suoi dati restano nelle esportazioni ([centro assistenza](https://helpcentre.littlehotelier.com/en/articles/8672961-mark-reservation-invoices-as-final)).
5. **Scrivi tre righe** su ciò che i file non mostrano.

Clara, nel nostro affittacamere inventato, scrive così:

> Ciao Andrés, ti allego le fatture emesse per il Q4, raggruppate per data di check-out, con il riepilogo CSV. C'è una fattura annullata e sostituita, relativa al check-out del 12 novembre. Talleres Ficticios è ancora in sospeso perché non ci hanno ancora mandato il CIF.

Per gli hotel in Spagna, tutto questo serve per la dichiarazione trimestrale dell'IVA spagnola, il [modelo 303](https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml). Il CSV riporta i totali senza scorporo dell'IVA, quindi è un indice e non un registro IVA. Se usi VeriFactu (il sistema spagnolo di fatturazione verificata), Little Hotelier segna le fatture come definitive inviandole all'AEAT, l'agenzia delle entrate spagnola ([centro assistenza](https://helpcentre.littlehotelier.com/en/articles/15220249-mark-an-invoice-as-final-spain-with-verifactu)). Hotelier Tools non ha una funzione VeriFactu propria, quindi quel passaggio resta in Little Hotelier. Negli altri paesi con fatturazione elettronica obbligatoria, considera lo ZIP una copia per il tuo archivio e verifica le regole con il commercialista.

Il tuo commercialista vorrà anche l'altra metà: la lavanderia, la luce, le commissioni dei portali. È a questo che serve [la pagina delle fatture ricevute](/blog/supplier-invoices-by-email). E se gli servono i dati delle prenotazioni, vedi [come esportare le prenotazioni in Excel](/blog/export-little-hotelier-reservations-excel).

## In che lingua usciranno le fatture?

La tua preferenza si salva in **Impostazioni > Fatture** (`/settings/invoices`):

- **Dal paese dell'ospite**: ogni fattura usa la lingua del paese presente nell'indirizzo dell'ospite. Se il paese manca o non viene riconosciuto, viene usata la tua lingua di riserva.
- **Sempre la stessa lingua**: tutte le fatture nella stessa lingua, chiunque sia l'ospite.

Scegli la **Lingua di riserva** e premi **Salva modifiche**. Il limite per la correzione dei centesimi si trova nella stessa pagina.

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure dai prima un'occhiata alla [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.

## Riepilogo

- Il report **Invoices** di Little Hotelier raccoglie in uno ZIP le fatture che esistono già. Se le hai già tutte, è la via più breve.
- Per creare quelle mancanti di un mese, apri **Download fatture**, premi **Genera fatture**, scegli **Mese scorso** e controlla le condizioni.
- La generazione non invia nessuna email agli ospiti. **Emetti fattura**, nella pagina Errori, sì.
- Correggi il dettaglio, genera di nuovo le stesse date e ricontrolla **Errori**. I soggiorni già fatturati non vengono duplicati.
- Lo ZIP è trimestrale, in base alla data di check-out. Confronta i PDF con il CSV prima di inviarlo.
- Per evitare che si accumulino, [invia ogni fattura al check-out](/blog/send-invoice-to-guest-at-checkout) oppure leggi [come ridurre la burocrazia in un piccolo hotel](/blog/less-paperwork-small-hotel-guide). Tutto ciò che fa questa funzione è nella [pagina Fatturazione](/tools/bot/invoicing).
