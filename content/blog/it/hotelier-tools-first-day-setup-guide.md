---
title: "Configura Hotelier Tools in un pomeriggio: guida passo passo con screenshot per gli hotel su Little Hotelier"
seoTitle: "Guida alla configurazione di Hotelier Tools: primo giorno (2026)"
description: "Configura Hotelier Tools per Little Hotelier in un pomeriggio: collega l'account, inserisci i dati della struttura, aggiungi il team e attiva i controlli."
date: 2026-11-26
category: tips
tags: [configurazione, onboarding, little hotelier, guida, checklist, team, automazione, ia]
keywords: [configurazione hotelier tools, come configurare hotelier tools, guida hotelier tools little hotelier, onboarding hotelier tools, configurare componente aggiuntivo little hotelier, guida configurazione software hotel, hotelier tools primo giorno, checklist automazione hotel]
feature: dashboard
demoPath: /
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Panoramica della dashboard di Hotelier Tools, la prima schermata dopo l'accesso, con gli arrivi di oggi, le voci aperte e i link ai moduli principali"
faq:
  - q: "Quanto tempo richiede la configurazione?"
    a: "Circa un pomeriggio per un piccolo hotel: collegare Little Hotelier, aggiungere il team, attivare i controlli e i promemoria che vuoi e configurare le fonti dell'IA. Le chiavi API e gli strumenti IA puoi aggiungerli più tardi."
  - q: "Devo cambiare qualcosa in Little Hotelier?"
    a: "No. Hotelier Tools accede con il tuo login di Little Hotelier e legge e scrive attraverso le stesse schermate di Little Hotelier che il tuo staff usa già. Lascia il tuo login di Little Hotelier com'è."
  - q: "I promemoria di pagamento automatici sono attivi per impostazione predefinita?"
    a: "No. Una regola di promemoria resta disattivata finché non la attivi nell'elenco delle regole. Usa prima Preview per vedere cosa farebbe oggi."
  - q: "Il mio team può usare login personali?"
    a: "Sì. Invita ogni persona con il suo login e assegna un ruolo, così reception, governante e titolare vedono solo ciò che serve loro."
  - q: "Mi serve una chiave API il primo giorno?"
    a: "No. Creane una solo quando uno strumento la richiede, come un assistente IA o un workflow n8n. Dalle il nome di quello strumento, così potrai revocarla da sola."
---

Hotelier Tools aggiunge controlli, promemoria, fatturazione, risposte IA e report sopra Little Hotelier. Non devi spostare nulla e puoi attivare ogni parte quando sei pronto. Questa guida percorre il primo pomeriggio, nell'ordine che riserva meno sorprese. Ogni passaggio dice cosa cliccare, cosa dovresti vedere e cosa lasciare spento per ora.

Tieni pronti: il tuo login di Little Hotelier, l'elenco del tuo team, l'indirizzo della tua pagina FAQ (se ce l'hai) e le regole della casa.

## Passaggio 1: accedi e controlla la panoramica

Accedi a Hotelier Tools con il tuo account. La prima schermata è la panoramica della dashboard, con gli arrivi di oggi, le voci aperte e le scorciatoie verso ogni modulo.

::screenshot{src="/images/blog/demo/en/dashboard-overview.webp" alt="Dashboard della struttura in Hotelier Tools con il nome dell'hotel, gli avvisi di configurazione per sito web e indirizzo di risposta mancanti, due canali di messaggistica che richiedono attenzione e riquadri per Little Hotelier, Booking.com, conoscenza IA e prezzi" caption="La panoramica mostra cosa manca ancora. Risolvi i suoi avvisi prima di attivare qualsiasi cosa." path="/"}
::

**Verifica:** il nome della struttura e i riquadri di stato corrispondono a ciò che vedi in Little Hotelier. Leggi gli avvisi in alto: elencano ciò che manca ancora alla struttura.

## Passaggio 2: collega Little Hotelier

Apri **Credentials** (`/credentials`) e collega il tuo account Little Hotelier. Hotelier Tools conserva il login cifrato e lo usa solo per ciò che l'app web di Little Hotelier consente.

**Verifica:** una prenotazione che conosci bene compare con lo stesso nome dell'ospite, le stesse date e la stessa camera. Se la connessione fallisce con un errore di login, controlla prima la password su Little Hotelier. Ripetuti accessi falliti possono bloccare l'accesso per un po', quindi non continuare a riprovare.

## Passaggio 3: inserisci i dati della struttura

La panoramica segnala le lacune che impediscono agli ospiti di ricevere risposte. Apri **Settings, Your property** e inserisci:

- l'indirizzo del sito web (o la pagina di prenotazione diretta)
- un numero di telefono e un indirizzo email di risposta, così i messaggi degli ospiti hanno un modo per ricevere risposta

La panoramica ti avvisa quando manca un dato, così puoi spuntarlo da lì.

## Passaggio 4: aggiungi il team con login personali

Apri **Settings, Team** e invita ogni persona. Assegna a ciascuna un ruolo adatto al compito, come reception, governante o titolare.

::screenshot{src="/images/blog/demo/en/team-hotelier-tools-logins.webp" alt="Pagina Team in Settings di Hotelier Tools con un avviso che questi login valgono solo per Hotelier Tools, il numero di posti e l'elenco del team con ruolo e stato di ogni persona" caption="Un login per persona. L'avviso spiega che Little Hotelier continua a vedere le modifiche come fatte dall'utente collegato, e che rimuovere qualcuno qui ne interrompe subito l'accesso." path="/settings/team"}
::

**Verifica:** ogni persona accede con il proprio account. I login condivisi rendono inutile la traccia di controllo, quindi evitali.

I login di Hotelier Tools sono separati dagli utenti di Little Hotelier. La tua unica connessione a Little Hotelier è quella che usa la struttura; i membri del team non ne vedono mai la password. Ruoli e permessi sono spiegati nella [guida ai ruoli del team](/blog/team-roles-permissions-little-hotelier).

## Passaggio 5: attiva i controlli che ti servono

Apri **Automated checks** e attiva i controlli che corrispondono ai tuoi problemi: camere mancanti, documenti d'identità mancanti, saldi non pagati e prenotazioni che richiedono un'occhiata più attenta in ogni fase del soggiorno. Parti con due o tre, così il primo elenco è abbastanza breve da essere smaltito.

**Verifica:** apri l'elenco dei problemi e risolvi le prime voci. Se un controllo segnala qualcosa che sai essere a posto, regolalo prima di aggiungerne altri.

Maggiori dettagli nella [guida ai controlli automatici](/blog/automated-checks-little-hotelier-reservations).

## Passaggio 6: configura i promemoria di pagamento, ma tienili spenti per ora

Apri **Payment reminders**. Una nuova regola è **off**: non viene inviato nulla finché non la attivi nell'elenco delle regole.

::screenshot{src="/images/blog/demo/en/payment-reminders-rule-editor.webp" alt="Editor delle regole dei promemoria di pagamento con la regola disattivata, l'importo minimo in sospeso, la scelta dei canali e le impostazioni di tempistica dei promemoria" caption="Imposta la regola, poi usa Preview per vedere cosa invierebbe oggi. Attivala solo dopo aver letto l'anteprima." path="/payment-reminders"}
::

1. Imposta l'importo minimo in sospeso, così i piccoli saldi da arrotondamento vengono ignorati.
2. Scegli i canali a cui si applica la regola.
3. Imposta i giorni dei promemoria.
4. Premi **Preview** e leggi l'elenco degli ospiti che contatterebbe.
5. Solo allora attiva la regola.

**Verifica:** l'elenco dell'anteprima contiene solo ospiti che vuoi davvero contattare. Le prenotazioni cancellate e i no-show non sono mai inclusi.

## Passaggio 7: insegna all'IA le tue FAQ e le note della casa

Apri **Inbox**, poi la scheda **FAQ & knowledge**. Aggiungi la tua pagina FAQ pubblica tramite indirizzo, incolla le regole della casa come testo semplice e scrivi le note della casa. L'IA risponde da queste fonti e da nient'altro.

::screenshot{src="/images/blog/demo/en/guest-messaging-faq-knowledge.webp" alt="Schermata FAQ and knowledge con una fonte FAQ salvata e il riquadro di testo delle note della casa" caption="Le fonti sono ciò che l'IA può citare. Tienile brevi, concrete e aggiornate." path="/messaging/faq"}
::

**Verifica:** poniti tre domande che gli ospiti fanno spesso e leggi le risposte. Poi fai una domanda di cui sai che la risposta non è nelle tue fonti. Una buona risposta dice che non lo sa. Il metodo completo è nella [guida a FAQ e note della casa](/blog/teach-hotel-ai-your-faq-and-house-notes).

## Passaggio 8: collega i tuoi strumenti IA, solo se ti servono

Se vuoi che un assistente IA legga i tuoi dati, crea una chiave API e collega lo strumento. Apri **Developer, API and MCP, API Keys**, dai alla chiave il nome dello strumento (per esempio `claude-desk`), copiala una sola volta e conservala nelle impostazioni dello strumento, mai in un file condiviso.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Pagina delle chiavi API con il modulo Generate a new key e una chiave attiva con il pulsante Revoke" caption="Una chiave per strumento. Revoca la chiave di ogni strumento che smetti di usare." path="/developer/api-keys"}
::

Dai alla prima chiave solo permessi di lettura. Aggiungi i permessi di scrittura solo quando hai un passaggio di approvazione. La configurazione di ogni strumento è nella [guida alla configurazione MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) e nella [guida all'autenticazione API](/blog/hotel-api-authentication-api-keys).

## Passaggio 9: annota cosa hai configurato

Tieni una breve nota: quali controlli sono attivi, quali regole di promemoria sono attive e con quali giorni, chi ha quale ruolo, quali chiavi esistono e a quale strumento serve ciascuna. Rivedi quella nota una volta al mese. È il modo più rapido per spiegare la tua configurazione a un nuovo collaboratore o a un commercialista.

## Cosa lasciare per dopo

- L'automazione della fatturazione, finché non hai controllato una fattura a mano.
- I prezzi dinamici, finché non sai quali prezzi vuoi proteggere.
- I link di check-in per gli ospiti e il registro di pubblica sicurezza, finché lo staff non concorda su chi li invia.
- Gli strumenti IA con permessi di scrittura, finché non hai usato per qualche settimana strumenti in sola lettura.

## Riepilogo

1. Accedi e controlla la panoramica.
2. Collega Little Hotelier e conferma una prenotazione che conosci.
3. Inserisci i dati della struttura richiesti dalla panoramica.
4. Invita il team con login e ruoli personali.
5. Attiva due o tre controlli e risolvi il primo elenco.
6. Usa Preview per i promemoria di pagamento, poi attivali.
7. Aggiungi FAQ e note della casa, poi mettile alla prova.
8. Crea chiavi API solo per gli strumenti che usi.
9. Annota la configurazione e rivedila ogni mese.

Prossimo passo: [insegna all'assistente IA le tue FAQ](/blog/teach-hotel-ai-your-faq-and-house-notes), oppure [cosa può fare Hotelier Tools per te](/what-hotelier-tools-can-do).
