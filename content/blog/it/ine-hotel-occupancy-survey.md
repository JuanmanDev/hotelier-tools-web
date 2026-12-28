---
title: "Indagine INE sull'occupazione alberghiera in Spagna: come compilarla da Little Hotelier"
seoTitle: "Indagine INE occupazione hotel da Little Hotelier (Spagna)"
description: "Indagine INE hotel in Spagna con Little Hotelier: cosa chiede, da dove arriva la provincia, perché una sola settimana viene rifiutata e quando inviarla."
date: 2026-10-03
updated: 2026-12-28
category: compliance
tags: [ine, spagna, adempimenti, report, little hotelier]
keywords: [indagine ine occupazione alberghiera, indagine ine spagna hotel, encuesta ocupacion hotelera ine, indagine ine iria, indagine ine obbligatoria, multa indagine ine, iria rifiuta file xml, provincia ospite little hotelier]
feature: ine-reports
demoPath: /reports/guest-origins
cover: /images/blog/demo/en/ine-guest-origins-report.webp
coverAlt: "Statistiche sulla provenienza degli ospiti (il report INE) in Hotelier Tools dal 27 settembre al 3 ottobre 2026: 8 arrivi, 24 pernottamenti, 3,4 ospiti al giorno e 3 con dati mancanti, sopra le schede Riepilogo giornaliero, Per provenienza, Camere, ADR per cliente e Qualità dei dati"
faq:
  - q: "L'indagine INE sull'occupazione è obbligatoria per un piccolo hostal o B&B in Spagna?"
    a: "Sì, se l'INE, l'istituto di statistica spagnolo, ha selezionato la tua struttura. L'indagine riguarda tutte le strutture alberghiere in Spagna, inclusi hostales e pensiones, e il questionario dell'INE indica che rispondere è obbligatorio. Se hai ricevuto una lettera o un'email dall'INE con un numero d'ordine e una password, devi rispondere."
  - q: "A quanto ammonta la multa per chi non risponde all'indagine INE?"
    a: "La legge spagnola sulla statistica pubblica prevede da 60,11 € a 300,51 € per le infrazioni lievi, da 300,52 € a 3.005,06 € per quelle gravi e da 3.005,07 € a 30.050,61 € per quelle molto gravi. Rispondere in ritardo o non rispondere è un'infrazione lieve se non arreca un danno grave alla statistica. Inviare dati falsi o rifiutarsi ripetutamente è molto grave."
  - q: "L'indagine INE usa la nazionalità dell'ospite o il luogo di residenza?"
    a: "Il luogo di residenza. Servono il paese di residenza di ogni ospite e, per chi vive in Spagna, anche la provincia. Un cittadino tedesco che vive a Valencia conta come residente a Valencia."
  - q: "Posso inviare all'INE solo la settimana che mi richiede?"
    a: "Sul modulo web di IRIA, sì: inserisci solo quei giorni. In un file XML, no: l'INE spiega che l'XML contiene i giorni del mese e una singola settimana da sola viene rifiutata. Hotelier Tools lo prepara dal giorno 1 fino all'ultimo giorno richiesto nell'email. Non abbiamo ancora una ricevuta dell'INE per un XML di questo tipo; per il modulo web, sì."
  - q: "Cosa faccio con la prenotazione di un ospite che non è mai arrivato?"
    a: "Non registrare il check-in. Cancella la prenotazione in Little Hotelier se opportuno oppure, nel report di Hotelier Tools, premi “Non arrivato” accanto alla prenotazione. Non aggiunge viaggiatori né notti e smette di bloccare il report."
  - q: "Funziona anche per appartamenti turistici o case rurali?"
    a: "Appartamenti, campeggi, case rurali e ostelli rispondono ciascuno al proprio questionario INE. Hotelier Tools genera l'indagine sull'occupazione alberghiera (EOH) per le strutture alberghiere: hotel, hostales e pensiones."
---

Se gestisci un piccolo hotel o un hostal in Spagna con Little Hotelier e l'INE (l'Istituto Nazionale di Statistica spagnolo) ti ha selezionato per la sua indagine sull'occupazione, sei tenuto a rispondere, e quasi tutti i dati sono già nelle tue prenotazioni. Puoi inserirli a mano su **IRIA**, il portale web dell'INE, oppure inviare un file XML che Hotelier Tools prepara e controlla a partire da quelle prenotazioni.

Questa guida, pensata per gli hotel in Spagna, spiega cosa chiede l'INE e si concentra sui tre punti in cui è più facile bloccarsi: la provincia che nessuno ha annotato, il file che contiene solo la settimana richiesta e la prenotazione di chi non si è mai presentato.

::callout{type="info" title="Ultimo controllo"}
Abbiamo verificato i riferimenti normativi, il questionario e il funzionamento del file XML a dicembre 2026 sul BOE (la gazzetta ufficiale spagnola), sulla [metodologia 2025 dell'indagine alberghiera dell'INE](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf) e sul relativo [questionario alberghiero](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) (entrambi in spagnolo). La lettera o l'email che ti invia l'INE ha sempre l'ultima parola su date e scadenze.
::

## Che cos'è l'indagine INE sull'occupazione alberghiera?

Il nome ufficiale è **Encuesta de Ocupación en Alojamientos Turísticos** (indagine sull'occupazione negli alloggi turistici). La parte dedicata agli hotel è la **Encuesta de Ocupación Hotelera (EOH)**. L'INE la usa per pubblicare ogni mese i dati su viaggiatori, pernottamenti, occupazione e occupazione lavorativa negli hotel in Spagna.

Riguarda ogni *establecimiento hotelero* (struttura alberghiera): hotel, aparthotel, motel, **hostal**, **pensión**, fonda e casa de huéspedes. Appartamenti turistici, campeggi, turismo rurale e ostelli (*albergues*) hanno questionari dedicati ([INE: statistiche su ospitalità e turismo](https://www.ine.es/dyngs/INEbase/en/categoria.htm?c=Estadistica_P&cid=1254735576863)).

### Chi deve rispondere?

Non tutti gli hotel. L'INE estrae un campione casuale per provincia, categoria e dimensione. Gli hotel a cinque stelle e le strutture più grandi di ciascun gruppo rientrano sempre. Un hotel selezionato resta di solito nel campione per quattro anni ([metodologia, sezione 6](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)).

Se vieni selezionato, l'INE ti scrive fornendoti un **numero d'ordine** (il “NOrden”) e una password per il portale. Quel messaggio è il segnale che l'indagine ora riguarda anche te.

## L'indagine INE è obbligatoria? A quanto ammonta la multa?

Sì, dal momento in cui vieni selezionato. La legge spagnola sulla statistica pubblica (Ley 12/1989, LFEP) stabilisce che i soggetti interpellati devono rispondere “in modo veritiero, esatto, completo ed entro il termine previsto” (articolo 10.4; il questionario dell'INE cita ancora il 10.2, la vecchia numerazione). Ecco le sanzioni previste dall'articolo 51:

| Infrazione | Esempio nella legge | Multa |
|---|---|---|
| Lieve | Dati in ritardo, mancanti o incompleti, senza danno grave | Da 60,11 € a 300,51 € |
| Grave | Lo stesso, con danno grave per la statistica | Da 300,52 € a 3.005,06 € |
| Molto grave | Dati falsi o rifiuto ripetuto | Da 3.005,07 € a 30.050,61 € |

Gli esempi provengono dall'articolo 50. Puoi consultarli nella [Ley 12/1989 (BOE, in spagnolo)](https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767). Le tue risposte sono protette dal segreto statistico (articolo 13).

## Quali dati chiede l'indagine INE?

| Cosa chiede l'INE (termine spagnolo) | Cosa dichiari | Dove lo trovi |
|---|---|---|
| *Viajeros entrados* | Ospiti arrivati, per luogo di residenza | Prenotazioni e indirizzi degli ospiti |
| *Pernoctaciones* | Notti trascorse, per luogo di residenza | Date del soggiorno e numero di ospiti |
| *Habitaciones ocupadas* | Camere occupate (uso doppio o singolo) | Assegnazione delle camere |
| *Camas supletorias* | Letti aggiuntivi e culle usati | I tuoi registri |
| *Personal ocupado* | Personale non retribuito, retribuito fisso e retribuito temporaneo | Buste paga, non Little Hotelier |
| *ADR por tipo de cliente* | Tariffa media giornaliera e quota di camere per tipo di cliente | Tariffe e canale di prenotazione |

Due dettagli su cui è facile sbagliare:

- **L'ADR (tariffa media giornaliera) ha regole precise.** L'INE vuole la tariffa di una camera doppia, solo pernottamento, con commissioni incluse e senza IVA.
- **Le culle contano come letti aggiuntivi.** Dichiarale, altrimenti i pernottamenti possono superare il numero dei tuoi posti letto.

L'indagine non chiede nomi né numeri di documento. Le schedine degli ospiti che invii alla polizia sono un obbligo separato in Spagna: vedi [SES.Hospedajes con Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes è il registro degli ospiti del Ministero dell'Interno).

## Quali date copre e come si invia?

Il questionario base copre **sette giorni consecutivi di ciascun mese, scelti a caso**. Agli hotel a tre, quattro e cinque stelle vengono chiesti anche i totali dell'intero mese ([metodologia, sezioni 7 e 8](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)). La tua scadenza è quella indicata nella richiesta. Per il personale e l'ADR, il [modulo dell'INE](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) concede i cinque giorni di calendario successivi alla fine del mese.

Ci sono due modi per rispondere, e non gestiscono le date allo stesso modo:

1. **Modulo web IRIA.** Accedi su [iria.ine.es](https://iria.ine.es/iriaPortal/contents/index.jsf) con il numero d'ordine e la password ricevuti nel messaggio, e inserisci i numeri **solo per i giorni richiesti**. Quando invii, IRIA rilascia una ricevuta con un codice univoco ([guida IRIA](https://iria.ine.es/iriaPortal/contents/static/varios/ayuda.jsf), in spagnolo).
2. **File XML.** Lo genera un gestionale, così nessuno deve ricopiare numeri a mano. Il file include **i giorni del mese a partire dal 1°**, anche se l'email chiede una sola settimana.

A mano, significa scorrere ogni prenotazione e contare ospiti e notti per paese e provincia.

## Paese e provincia: da dove arriva la provenienza di ogni ospite

L'INE raggruppa i viaggiatori in base a dove vivono, non alla nazionalità. Ti servono due dati:

- **Il paese, per ogni ospite.**
- **La provincia, solo per chi vive in Spagna.**

Per un ospite di Lione basta il paese, Francia. Per un ospite di Gijón servono Spagna e Asturie. Un cittadino francese che vive a Malaga conta come Malaga.

### In Little Hotelier

Apri la prenotazione, vai alla scheda **Guests** e compila **Country** e **Province/Region**. L'elenco dei paesi è in inglese (“Spain”, “France”). Le prenotazioni da Booking.com e altri canali di solito arrivano senza indirizzo, quindi quei campi sono vuoti. Il momento migliore è il check-in, con l'ospite davanti a te. Due settimane dopo dovresti chiamarlo per chiedergli dove abita, il che suona strano.

Inserisci la provincia, non il comune. Un comune o una provincia scritta male finisce in **Mancante/Sconosciuto**. I nomi bilingui vengono riconosciuti: Vizcaya o Bizkaia, Gerona o Girona.

Lo script gratuito [Easy Save Province and Country](/tools/ui/easy-save-province-country) aggiunge l'elenco delle province a quel campo. Quando ne scegli una, imposta automaticamente Spagna come paese. Si installa nel browser del tuo computer e dovrai comunque premere tu **Save**.

::screenshot{src="/images/scripts/easy-save-province-country/to.webp" alt="Scheda degli ospiti di una prenotazione in Little Hotelier, mostrata in spagnolo, con l'elenco delle province spagnole dello userscript Easy Save Province and Country aperto sotto il campo Provincia/Región" caption="Lo script gratuito trasforma il campo della provincia in un elenco a discesa e imposta il paese (qui Little Hotelier è in spagnolo)."}
::

### In Chekin, se lo usi già

Se i tuoi ospiti si registrano con Chekin, potrebbero aver già inserito dove vivono. Collega il tuo account su `/credentials/chekin`. Poi, nella scheda **Qualità dei dati** del report:

1. Premi **Cerca in Chekin**.
2. Controlla ogni suggerimento. “Da verificare: è di un altro ospite della prenotazione” ti invita a controllare prima di accettare.
3. Premi **Salva in Little Hotelier**, oppure **Salva** su una singola riga.

Vengono compilati solo i campi vuoti. Se Chekin dice una cosa e Little Hotelier un'altra, te lo segnala e non modifica nulla.

### Cosa compila Hotelier Tools e cosa resta a te

| Voce | Chi la fornisce |
|---|---|
| Arrivi e notti per provenienza | Hotelier Tools, dalle tue prenotazioni |
| Camere occupate | Hotelier Tools, dalle camere assegnate |
| Letti aggiuntivi | Hotelier Tools conta le persone oltre il numero incluso nella tariffa. Controllalo |
| ADR per tipo di cliente | Hotelier Tools, dalle tariffe e dal canale |
| Paese e provincia | Tu, in Little Hotelier. Di base non vengono compilati in automatico |
| Personale del periodo | Tu, nel report |
| Accesso IRIA e dati della struttura | Tu |

Un limite: ogni viaggiatore della prenotazione viene conteggiato con la provenienza dell'ospite principale. Se una persona di Bordeaux e una di Bilbao viaggiano insieme, il report le inserisce nello stesso posto.

Anche i [controlli automatici](/tools/bot/automated-checks) (beta) cercano gli ospiti senza paese o provincia. Devi attivarli sotto **All'arrivo**, **Durante il soggiorno** o **Alla partenza**, e controllano solo le prenotazioni con check-in o check-out già registrato.

## Come fare l'indagine INE con Hotelier Tools, passo dopo passo

A dicembre 2026 non abbiamo trovato alcuna esportazione per questa indagine nel centro assistenza di Little Hotelier. Hotelier Tools legge le tue prenotazioni con il tuo accesso e prepara il report. La funzione è indicata come stabile.

### 1. Configura la tua struttura

Apri **Configurazione INE** (`/ine-setup`). Inserisci il **NOrden** e la password, premi **Prova connessione IRIA** e compila indirizzo, capienza, tipologia e categoria. I dati della struttura li inserisci una volta sola. La password cambia: usa quella dell'ultimo messaggio dell'INE. Viene salvata in forma cifrata.

::screenshot{src="/images/blog/demo/en/ine-establishment-setup.webp" alt="Configurazione INE, pagina della struttura in Hotelier Tools: avviso di sola lettura nella demo, scheda di accesso IRIA con il campo NOrden, la password IRIA nascosta e salvata in forma cifrata e il pulsante Prova connessione IRIA, poi i dati della struttura con ragione sociale e indirizzo" caption="Accesso IRIA e dati della struttura." path="/ine-setup"}
::

### 2. Genera il report dal giorno 1 del mese

Apri **Provenienza ospiti** (`/reports/guest-origins`). Seleziona dal **giorno 1 del mese fino all'ultimo giorno richiesto dall'INE** e premi **Genera report**. Se l'email chiede dal 18 al 24 gennaio, il report va dal 1° al 24. **Settimana di riferimento (dall'email dell'INE)** prende le date dell'email, dal 18 al 24.

Se la casella che riceve le email dell'INE è collegata alla posta in arrivo di Hotelier Tools (alpha), vedrai la richiesta con un pulsante **Genera il report** che imposta già le date giuste.

::screenshot{src="/images/blog/demo/en/ine-guest-origins-by-origin.webp" alt="Scheda Per provenienza del report Provenienza ospiti: arrivi e pernottamenti per ogni notte dal 27/9 al 3/10, raggruppati sotto Altri paesi (Irlanda, Países Bajos e Reino Unido, indicati in spagnolo) e Mancante/Sconosciuto per gli ospiti senza provincia spagnola, sopra l'inizio della scheda di invio all'INE" caption="Arrivi e notti per provenienza nella demo, con gli ospiti senza provincia elencati a parte. È una settimana di esempio: per rispondere all'INE, il report parte dal giorno 1." path="/reports/guest-origins"}
::

### 3. Sistema gli ospiti senza provenienza

La scheda **Qualità dei dati** elenca le prenotazioni senza paese o provincia. Correggile in Little Hotelier e premi **Aggiorna** su quella riga. Non serve rifare tutto il report.

### 4. Convalida, controlla l'anteprima e invia

Sotto **Personale impiegato nel periodo**, compila **Non retribuito (titolari)**, **Retribuito, fisso (equivalente a tempo pieno)** e **Retribuito, temporaneo**. Premi **Convalida per l'INE**, poi **Anteprima XML** per vedere cosa verrà inviato. **Invia all'INE** lo invia a IRIA. Non si torna indietro: un report inviato viene bloccato.

### 5. Conserva la ricevuta

La ricevuta dell'INE (*justificante*) viene salvata insieme al report. **Report salvati** (`/reports/list`) mostra ogni report con periodo e stato.

::demo-cta{path="/reports/guest-origins"}
::

La demo usa un hotel fittizio e da lì non viene inviato nulla all'INE. Non inserire lì la tua password di IRIA.

## Perché l'INE rifiuta un file XML con una sola settimana?

Perché si aspetta il mese dall'inizio. L'INE spiega che il questionario raccoglie sette giorni e aggiunge: “Il file XML raccoglie le informazioni di tutti i giorni del mese”. Specifica inoltre che l'XML viene convalidato al momento dell'invio e, se non supera il controllo, non viene caricato ([relazione metodologica INE, sezione 18](https://www.ine.es/dynt3/metadatos/en/RespuestaPrint.htm?oper=238)).

Uno di questi controlli è pura aritmetica da reception: i pernottamenti di stasera sono quelli di ieri sera, più gli arrivi, meno le partenze. Prendiamo il fittizio Hostal Mirador:

| Giorno | Arrivi | Partenze | Pernottamenti |
|---|---|---|---|
| 17 gennaio | 2 | 1 | 10 |
| 18 gennaio | 4 | 3 | 11 |
| 19 gennaio | 1 | 5 | 7 |

Il 18 torna: 10 + 4 − 3 = 11. Se il file parte dal 18, il 17 non c'è e conta come zero: 0 + 4 − 3 = 1, mentre tu ne dichiari 11. Rifiutato, anche se i tuoi numeri sono giusti.

Ecco perché Hotelier Tools prepara il file dal giorno 1 fino all'ultimo giorno richiesto. Tutto ciò che viene dopo quella data resta fuori. Se il tuo report è più corto, ti propone **Genera il report dal giorno 1 del mese alla fine di queste date**.

E una cosa che è bene sapere: l'INE ha già accettato un questionario settimanale inviato con Hotelier Tools tramite il modulo web di IRIA. Per un file XML che termina all'ultimo giorno richiesto non abbiamo ancora una ricevuta. Quel file supera la somma qui sopra, ma se IRIA lo rifiuta, inserisci i numeri dei giorni richiesti nel modulo web.

Altre cause di rifiuto, raccolte dagli sviluppatori di un gestionale alberghiero open source ([commitsun/pms, pull request 233](https://github.com/commitsun/pms/pull/233)): usare il questionario alberghiero per appartamenti, date a cavallo di due mesi, letti aggiuntivi o culle non dichiarati e un ospite proveniente da un paese privo di codice standard.

## Quando il report è pronto per l'invio?

Quando il periodo è concluso e ogni prenotazione è stata verificata. In cima al report vedrai **Pronto per l'invio all'INE** oppure **Non ancora pronto per l'invio**, con i motivi. Deve essere vero tutto questo:

- L'ultimo giorno richiesto è passato. Per una richiesta dal 18 al 24 gennaio, vuol dire dal 25 in poi.
- I dati sono stati letti dopo quel giorno. Altrimenti, premi **Aggiorna report**.
- Nessun arrivo passato è ancora senza check-in e nessuna partenza passata è senza check-out.
- Nessuna prenotazione è ancora provvisoria (non confermata).
- Ogni soggiorno ha una camera, un paese e, quando serve, una provincia.

Finché manca qualcosa, **Invia all'INE** è bloccato. **Invia comunque** compare solo quando la scadenza sta per arrivare o non è nota. Usalo solo se sei sicuro dei numeri, perché ciò che viene inviato non può essere corretto.

### E l'ospite che non è mai arrivato?

La sua prenotazione resta “Confirmed” in Little Hotelier, esattamente come quella di chi è venuto ma non ha mai avuto il check-in registrato. Il report non può distinguerle, quindi lo chiede a te.

- **Non è venuto:** premi **Non arrivato** accanto alla prenotazione e conferma con **L'ospite non è arrivato**. I numeri non cambiano, perché non era stato conteggiato. L'azione viene registrata con il tuo nome e può essere annullata. Puoi anche cancellare la prenotazione in Little Hotelier, se opportuno.
- **È venuto:** registra il check-in e il check-out in Little Hotelier e aggiorna il report. Viene conteggiato nella sua data di arrivo, anche se lo segni in ritardo.

Per evitare che si accumulino, controlla gli arrivi ogni sera: [cosa succede se dimentichi di registrare il check-in](/blog/forgotten-check-in-little-hotelier).

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure guarda prima la [demo aperta](https://demo.hotelier.tools), senza registrazione.

## In sintesi

- L'indagine INE è obbligatoria dal momento in cui l'INE seleziona la tua struttura, e le multe arrivano fino a 30.050,61 € in caso di dati falsi.
- Paese per ogni ospite; provincia per chi vive in Spagna. Registrali in Little Hotelier, idealmente al check-in, con lo [script gratuito per le province](/tools/ui/easy-save-province-country).
- Sul modulo IRIA inserisci i giorni richiesti. Il file XML parte dal giorno 1 del mese.
- Invialo quando il periodo è concluso e ogni prenotazione è stata verificata, inclusa quella di chi non è mai arrivato.
- I [report INE di Hotelier Tools](/tools/bot/ine-reports) generano e convalidano il report, lo inviano tramite IRIA quando lo richiedi e conservano le ricevute. Hotelier Tools è indipendente: non è affiliato a SiteMinder, Little Hotelier o all'INE, né è approvato da loro.

Per la comunicazione degli ospiti alla polizia e le regole degli altri paesi, leggi [regole per la registrazione degli ospiti per paese](/blog/guest-registration-rules-by-country).
