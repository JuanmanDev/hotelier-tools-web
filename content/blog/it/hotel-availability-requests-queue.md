---
title: "Un ospite chiede date che non puoi ancora vendere? Tieni una coda di disponibilità"
seoTitle: "Richieste di disponibilità in hotel: non perderne più una"
description: "Gli ospiti chiedono date piene o senza prezzi e l'email si perde. Tieni un registro, oppure lascia che una coda controlli e li avvisi quando c'è posto."
date: 2026-11-05
updated: 2026-12-28
category: operations
tags: [disponibilità, lista d'attesa, richieste, little hotelier, richieste gruppi, prenotazione diretta]
keywords: [ospite chiede date non ancora disponibili hotel, gestione richieste disponibilità hotel, registro richieste hotel, avvisare ospite camera disponibile, tariffe hotel non ancora caricate booking engine, richiesta camere gruppo hotel al completo, lista d'attesa hotel date future, lista d'attesa little hotelier, come tracciare richieste camere hotel]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-requests.webp
coverAlt: "Pagina Coda di disponibilità in Hotelier Tools: il pulsante Aggiungi alla coda, la scheda Pagina pubblica della lista d'attesa contrassegnata come aperta con il suo link, e la sezione In coda con tre richieste attive: Tom Walker (email e WhatsApp, 1 camera di qualsiasi tipo, dal 27 al 29 novembre), Lena Fischer (1 Doble Superior, dal 18 al 21 dicembre) e Viajes Ejemplo (agenzia), che chiede 3 Doble Estándar più 1 Familiar 4 pax dal 26 al 29 marzo 2027"
featured: true
faq:
  - q: "Cosa devo fare quando un ospite chiede date per cui non ho ancora fissato i prezzi?"
    a: "Annota la richiesta con le notti esatte, le camere e il contatto, avvisa l'ospite che gli scriverai appena aprirai le date e controlla l'elenco ogni volta che carichi nuove tariffe. Uno strumento come la coda di disponibilità di Hotelier Tools fa questo controllo al posto tuo, ogni 3 ore per impostazione predefinita, e scrive all'ospite appena trova le camere libere. Attenzione: questo controllo conta le camere, non i prezzi. Finché non apri le date, impostale in Little Hotelier come chiuse agli arrivi (CTA) su ogni tariffa."
  - q: "Una richiesta di disponibilità blocca una camera per l'ospite?"
    a: "No. Non viene prenotato né bloccato nulla. Quando le camere si liberano, l'ospite riceve un messaggio con un link per prenotare e la camera va a chi prenota per primo. Specificalo chiaramente in ogni risposta."
  - q: "Come fa la coda a sapere se un soggiorno è davvero libero?"
    a: "Legge l'inventario di Little Hotelier per ogni notte del soggiorno e prende il numero più basso. Un giorno di arrivo chiuso agli arrivi, un giorno di partenza chiuso alle partenze o una notte assente dall'inventario valgono zero, così “nessun dato” non viene mai interpretato come “libero”. Soggiorno minimo, prezzo e la casella Close Channels non vengono considerati."
  - q: "Cosa succede se si liberano solo alcune delle camere chieste da un'agenzia?"
    a: "È una corrispondenza “parziale”. Per impostazione predefinita viene avvisata solo la struttura, una volta sola, così puoi chiamare l'agenzia e proporre ciò che è libero. La richiesta resta in coda finché tutte le camere non sono libere."
  - q: "Un ospite può ricevere lo stesso messaggio due volte?"
    a: "No. Una richiesta segnala una sola volta che tutto ciò che è stato chiesto è libero e poi si chiude. Hotelier Tools impedisce anche di mettere in coda due volte la stessa persona per le stesse date, che la richiesta arrivi dalla dashboard, da un assistente, dall'API o dalla pagina pubblica."
  - q: "Hotelier Tools fa parte di Little Hotelier?"
    a: "No. Hotelier Tools è uno strumento indipendente: non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Legge la disponibilità usando le credenziali Little Hotelier del tuo hotel e non crea né modifica mai prenotazioni dalla coda."
---

Se il tuo hotel o B&B usa Little Hotelier e un ospite chiede date che oggi non puoi vendere (al completo, chiuse o ancora senza prezzi), annota la richiesta con le notti esatte, le camere e il contatto, e ricontrolla quell'elenco ogni volta che cambia qualcosa. Il modo più rapido è una coda che controlla Little Hotelier al posto tuo: la **Coda di disponibilità** di Hotelier Tools verifica ogni richiesta ogni 3 ore e invia all'ospite un unico messaggio, con un link per prenotare, appena trova libere tutte le notti richieste.

## Perché le richieste di disponibilità vanno perse?

Perché la domanda arriva in un posto e la risposta compare altrove, settimane dopo. I casi più comuni:

- **L'email o il WhatsApp finiscono sepolti.** “Avete una doppia per la prima settimana di agosto?” arriva a marzo. Quando si libera una camera, il messaggio è finito sotto 400 email e nessuno ricorda chi l'aveva chiesto.
- **Le date non hanno ancora tariffe.** Non hai ancora caricato i prezzi della prossima estate, quindi il motore di prenotazione non mostra nulla e l'ospite ti scrive. Rispondi “le faremo sapere”, poi carichi le tariffe in un pomeriggio frenetico.
- **Le date sono al completo.** Una cancellazione libera una camera martedì alle 10:00. L'ospite che aveva chiesto a gennaio non lo viene mai a sapere e un'OTA la rivende subito.
- **Un'agenzia vuole più camere.** Tre doppie e una familiare per il ponte di Pasqua. Hai due doppie. È un no o vale una telefonata?
- **Diventa possibile solo una parte della richiesta.** Si liberano due notti su tre, oppure una camera su due. Nessuno controlla a mano ogni notte di ogni richiesta.

Ognuno di questi casi è una prenotazione diretta che avevi già nella casella di posta.

## Come tracciare a mano le richieste di disponibilità?

Un semplice registro funziona, se qualcuno lo tiene aggiornato. Una riga per richiesta:

| Cosa annotare | Perché |
|---|---|
| Data della richiesta e canale (email, WhatsApp, telefono) | Per ritrovare il messaggio originale |
| Nome, email e telefono con prefisso internazionale | Per rispondere sullo stesso canale usato dall'ospite |
| Prima notte e giorno di partenza | Un soggiorno richiede tutte le notti, non solo la prima |
| Camere e tipologie, distinte per tipologia nei gruppi | “3 doppie + 1 familiare” non equivale a “4 camere” |
| Perché non potevi venderlo | Al completo, chiuso o senza tariffe: ogni motivo ti dice quando ricontrollare |
| Stato e data | In attesa, offerto, prenotato, chiuso |

**Quando controllare:**

- **Ogni volta che carichi o apri delle tariffe.** In Little Hotelier imposti i prezzi e chiudi o apri le date in **Front Desk > Inventory**, una per una o con **Bulk Update** ([centro assistenza di Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid), dati di novembre 2026). Filtra il registro sulle date che hai appena aperto.
- **Ogni volta che arriva una cancellazione** per date presenti nel registro.
- **Una volta a settimana**, per chiudere le richieste le cui date sono passate.

**Come rispondere:** manda all'ospite un link di prenotazione diretta già sulle sue date esatte, chiarisci che nulla è bloccato e fissa una scadenza se stai facendo l'offerta a più persone. Se usi Gmail, un'etichetta come “Richieste di disponibilità” tiene insieme le email originali ([Guida di Gmail](https://support.google.com/mail/answer/118708)).

Il punto debole resta umano: qualcuno deve confrontare ogni notte di ogni riga con l'inventario, e ricordarsi di farlo.

## Il metodo rapido: la coda di disponibilità di Hotelier Tools

La **Coda di disponibilità** (`/availability-watch`, beta) tiene l'elenco e fa i controlli. Inserisci il soggiorno una volta sola. Un'attività pianificata legge Little Hotelier per tutta la coda e, quando trova le camere libere per ogni notte, avvisa l'ospite, te o entrambi via email o WhatsApp. Nulla viene prenotato né bloccato, e il messaggio lo dice chiaramente.

1. Apri **Coda di disponibilità** e compila **Aggiungi un soggiorno da monitorare**: le notti, **Camere necessarie** e **Tipi di camera**. Per un'agenzia, spunta **Numeri diversi per tipo di camera**. Le date non sono ancora in vendita? Prima di aggiungerle, chiudile agli arrivi (**CTA**) in Little Hotelier: più sotto trovi il perché.
2. Sotto **Avvisa l'ospite** e **Avvisa la struttura**, scegli i canali e quando inviare l'avviso a ciascuno.
3. Clicca su **Aggiungi alla coda**.
4. Controlla la scheda **Controlli sulla coda**. Sugli account con accesso Little Hotelier l'attività viene configurata automaticamente ogni 3 ore, giorno e notte. Se vedi **Non ancora configurato**, premi **Controlla ogni 3 ore**. Per un'altra frequenza, premi **Cambia** (o **Scegli**, se non c'è ancora un'attività); il massimo consentito è ogni 20 minuti. Se qualcuno la mette in pausa o la elimina, non viene controllato più nulla.

La procedura passo passo per date al completo e cancellazioni è nella guida collegata, [come gestire una lista d'attesa per le date al completo](/blog/hotel-waitlist-sold-out-dates). Per le date calde, con risposte già pronte, vedi [agosto, Pasqua e ponti](/blog/hotel-waitlist-august-easter-long-weekends). Questa guida spiega come decide la coda e come ci entrano le richieste.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Pagina Coda di disponibilità: il pulsante Aggiungi alla coda, la scheda Pagina pubblica della lista d'attesa contrassegnata come aperta con il suo indirizzo, e la sezione In coda con tre voci attive: Tom Walker su email e WhatsApp per 1 camera di qualsiasi tipo dal 27 al 29 novembre 2026, e Lena Fischer per 1 Doble Superior dal 18 al 21 dicembre 2026, entrambe segnate come Non ancora controllata; e Viajes Ejemplo (agenzia) per 3 Doble Estándar più 1 Familiar 4 pax dal 26 al 29 marzo 2027" caption="Un solo elenco per ogni richiesta: un ospite singolo, un messaggio su WhatsApp e un gruppo d'agenzia con mesi di anticipo." path="/availability-watch"}
::

### Come decide la coda se un soggiorno è libero?

- **Conta la notte con meno camere.** Una tipologia con quattro camere libere il venerdì e nessuna il sabato non può vendere un soggiorno dal venerdì alla domenica. La coda prende il valore più basso tra tutte le notti, cioè ciò che puoi vendere davvero.
- **Chiuso agli arrivi e chiuso alle partenze valgono come al completo.** Un giorno di arrivo chiuso agli arrivi, un giorno di partenza chiuso alle partenze o una notte mancante nell'inventario valgono zero, anche se il numero di camere dice il contrario. “Nessun dato” non viene mai letto come “libero”.
- **Il soggiorno minimo non conta.** Per il soggiorno esatto, la coda guarda le camere e i giorni di arrivo e partenza, non il numero minimo di notti. Se qualcuno chiede una notte e la tua tariffa ne richiede due, potrebbe ricevere il messaggio e poi non riuscire a prenotare sul tuo sito. Inserisci il soggiorno con le notti che vendi davvero.
- **Non contano nemmeno prezzo e Close Channels.** La coda non verifica se la notte ha una tariffa né guarda la casella **Close Channels** di Little Hotelier. Una notte chiusa solo in quel modo, con camere ancora invendute, può risultare libera.
- **Per le date senza prezzo, usa il CTA.** Imposta le notti della prossima stagione come chiuse agli arrivi (**CTA**), su ogni tariffa di ciascuna camera, finché non hai pronti i prezzi: chiunque chieda di arrivare ad agosto resterà in attesa nella coda. Al primo controllo dopo che avrai caricato i prezzi e tolto quella chiusura, la coda troverà le camere libere e avviserà l'ospite senza che tu debba cercare nulla.
- **Un solo controllo per tutta la coda.** A ogni esecuzione vengono verificate tutte le richieste in attesa, quindi due ospiti in attesa per la stessa notte vengono avvisati nello stesso momento della stessa cancellazione. Little Hotelier viene interrogato una volta per data di arrivo, non una volta per richiesta.
- **Avvisa una sola volta.** Quando una richiesta viene segnalata come disponibile, si chiude. La disponibilità va e viene, e un ospite non deve ricevere un messaggio a ogni controllo per la stessa camera.
- **Un soggiorno già iniziato viene tolto dalla coda** e non parte alcun messaggio.

### Chi riceve cosa: disponibile, parziale o in scadenza

Sotto **Avvisalo quando** (l'ospite) e **Avvisaci quando** (tu), scegli per quali situazioni inviare un avviso:

| Situazione | Etichetta nel modulo | Chi viene avvisato di default |
|---|---|---|
| **Disponibile**: tutte le camere richieste sono prenotabili per ogni notte | **Tutto ciò che è stato chiesto è libero** | Sia l'ospite sia la struttura. La richiesta si chiude. |
| **Parziale**: si è liberato qualcosa, ma meno camere di quelle richieste | **Si sono liberate alcune camere, ma non tutte** | Solo la struttura. È una telefonata, non un'email automatica. |
| **In scadenza**: il soggiorno inizia tra meno di 48 ore e non è stato trovato nulla | **Sta per scadere senza aver trovato nulla** | Solo la struttura. È la tua ultima occasione per proporre un'alternativa. |
| **Date simili**: ciò che è stato chiesto è ancora pieno, ma è libero un altro soggiorno che condivide almeno una notte | **Ci sono date simili libere** | La struttura, solo se attivi questa opzione. L'ospite, se l'ha chiesta anche lui. |
| **Un'altra camera**: la sua tipologia è piena, ma ne è libera un'altra nelle stesse notti | **C'è un altro tipo di camera libero** | Come sopra. |

Solo la prima situazione chiude la richiesta. Le ultime due sono disattivate finché non le attivi in **Date e camere simili** (`/availability-watch/settings`), e ogni suggerimento viene inviato una sola volta.

Una disponibilità parziale che non cambia viene segnalata una sola volta, non a ogni controllo, e la richiesta resta in attesa finché tutte le camere non sono libere. È il caso classico delle agenzie.

Un esempio con cifre inventate: Viajes Ejemplo chiede tre doppie a 90 € e una familiare a 140 €, dal 26 al 29 marzo 2027. Sono 410 € a notte e 1.230 € per le tre notti. Un martedì si liberano due doppie. L'agenzia non riceve un'email con cui non può fare nulla; la ricevi tu: **Disponibilità parziale**. Chiami, proponi le due doppie (540 € per le tre notti) e la richiesta resta in coda nel caso si liberi il resto. Ricordati però una cosa: se l'agenzia prende le due doppie, aggiorna la richiesta lasciando solo ciò che manca ancora. Altrimenti continuerai ad aspettare quattro camere per qualcuno a cui ora ne servono solo due.

### Email o WhatsApp, per l'ospite e per te

L'ospite può essere avvisato via email, WhatsApp o entrambi, e la struttura sui propri canali. I messaggi WhatsApp partono dal tuo numero collegato ([WhatsApp con Little Hotelier](/blog/whatsapp-little-hotelier)); il numero di telefono deve includere il prefisso internazionale e Hotelier Tools non ne aggiunge mai uno di testa sua. Lascia vuoto **Email della struttura** per usare l'indirizzo di notifica del tuo account. L'email all'ospite è scritta nella lingua scelta in **Lingua dell'ospite** e, se tutto ciò che è stato chiesto è libero, include un link di prenotazione diretta con date e numero di camere già precompilati (serve una pagina di prenotazione). Contiene anche una frase fissa che spiega che il controllo avviene ogni 3 ore e che la lista è nuova: non cambia neppure se controlli più spesso. **Storico** (`/availability-watch/history`) conserva il messaggio esatto inviato per ogni richiesta.

::screenshot{src="/images/blog/demo/en/availability-queue-history.webp" alt="Pagina dello storico della lista d'attesa: contatori di 1 Soddisfatta, 1 Scaduta, 1 Annullata e 3 Con messaggio, poi le voci chiuse: Pierre Dubois, soddisfatta, si è liberata una camera ed è stata segnalata (AVAILABLE Doble Superior ×3, avvisati ospite/email, hotel/email) con il pulsante Cosa è stato inviato; Lucas Moreau, scaduta perché il soggiorno è iniziato prima che si liberasse qualcosa; Sean Murphy, annullata dalla struttura perché l'ospite ha prenotato altre date al telefono" caption="Ogni richiesta chiusa resta archiviata, con il messaggio esatto ricevuto dall'ospite." path="/availability-watch/history"}
::

### Le richieste che arrivano nella posta in arrivo

Gli assistenti IA ([Chat IA](/blog/ai-assistant-hotel-front-desk), beta, e l'assistente della Posta in arrivo, alpha) sanno se la tua struttura usa la coda. Quando un ospite chiede delle date e il motore di prenotazione non trova nulla da vendere, l'assistente propone la lista d'attesa nella stessa risposta invece di fermarsi a “nessuna disponibilità”. Prima verifica se quella persona è già in attesa, per email o telefono, e non la aggiunge mai due volte per le stesse date. La richiesta compare come una scheda che confermi tu, con ospite, soggiorno, camere e chi avvisare. Se si possono prenotare solo alcune camere, offre quelle con il relativo prezzo e propone la coda per il resto. Approfondisci in [risposte IA ai messaggi degli ospiti](/blog/ai-replies-guest-messages).

## Fai chiedere agli ospiti dal tuo sito: la pagina pubblica della lista d'attesa

La **Pagina pubblica della lista d'attesa** (`/availability-watch/public`) permette agli ospiti di iscriversi da soli. È spenta finché non attivi **Pagina aperta**, e **Chiedi agli ospiti di confermare l'email (doppio opt-in)** è attiva di default: la richiesta entra in coda solo dopo che l'ospite conferma dall'email. Puoi aprirla per **Qualsiasi soggiorno futuro** oppure per **Solo soggiorni entro queste date**.

**Prenotabile ora: prenotalo, non aspettare.** Quando un ospite sceglie un soggiorno, il modulo controlla la tua pagina di prenotazione pubblica (non entra nel tuo account Little Hotelier) per quelle date e quel numero di ospiti. Se ci sono camere libere, mostra i prezzi con il tuo codice promozionale diretto già applicato e un pulsante **Prenota ora**, senza mettere quel soggiorno in lista d'attesa. Se restano solo altre tipologie o meno camere, le mostra e lascia che l'ospite si iscriva per il resto. Se non riesce a leggere quei prezzi, lo segnala e l'ospite può comunque iscriversi.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Modulo pubblico della lista d'attesa dal 18 al 21 dicembre 2026, 1 camera per 2 adulti: un riquadro verde dice Buone notizie: puoi prenotare queste date subito, con Dormitorio 6 camas mixto, Doble Estándar, Doble Superior e Familiar 4 pax, le camere rimaste, i prezzi barrati e i totali scontati per tariffa, la nota sul codice sconto diretto DEMOSOL e il pulsante Prenota ora" caption="Se le date sono prenotabili, l'ospite vede la tua tariffa diretta e prenota invece di mettersi in attesa." path="/waitlist"}
::

Puoi disattivare questo controllo sotto **Quando una camera è libera adesso**. Nella stessa scheda puoi togliere il link **Prenota sul nostro sito**. Le altre impostazioni definiscono cosa vedono gli ospiti:

- **Aspetto della tua pagina di prenotazione:** incolla il tuo indirizzo direct-book.com e premi **Importa**. Qui scegli se mostrare foto e descrizioni delle camere.
- **Avvisi su arrivi e partenze:** la pagina avvisa, senza mai bloccare, quando un ospite sceglie un giorno in cui di solito chiudi arrivi o partenze, e suggerisce date valide.
- **Banner pubblico e occupazione:** di default mostra solo un avviso di stato per i giorni successivi, come **Al completo** o **Disponibilità limitata**. Numeri e percentuali sono spenti. Pensaci bene prima di attivarli: può vederli chiunque, concorrenti compresi.

Tema, colori, banner, nome, indirizzo, contatti e link alle mappe si trovano altrove, in **Impostazioni del sito pubblico** (`/settings/guest-profile`), perché valgono per tutte le tue pagine rivolte agli ospiti. Ogni dato può arrivare **Dalla scheda della struttura**, avere un **Valore proprio per questa pagina** oppure essere impostato su **Non mostrare**. Gli indirizzi di accesso non vengono mai mostrati agli ospiti.

::screenshot{src="/images/blog/demo/en/availability-queue-public-settings.webp" alt="Impostazioni della Pagina pubblica della lista d'attesa: la scheda Quando una camera è libera adesso con Controlla la disponibilità sul motore di prenotazione e il link Prenota sul nostro sito entrambi attivi, e il codice promozionale diretto DEMOSOL con il suo link di prenotazione; sotto, la scheda Aspetto della tua pagina di prenotazione con un campo per l'indirizzo direct-book.com e il pulsante Importa, Ancora nulla importato" caption="Prima viene controllato il motore di prenotazione; più in basso la pagina riprende l'aspetto della tua pagina di prenotazione." path="/availability-watch/public"}
::

### Condividi un link precompilato o incorpora il modulo

**Condividi e incorpora** (`/availability-watch/embed`) genera due elementi pronti da copiare. Un **Link** che precompila il modulo, usando gli stessi nomi di parametro della tua pagina di prenotazione (`checkInDate`, `checkOutDate`, `items[0][adults]`, `promocode`, `locale`), così puoi rispondere a una richiesta con un link che contiene già le date dell'ospite. E un **Riquadro per il tuo sito**: un `<iframe>` a larghezza piena oppure da 480, 640 o 800 px, con anteprima. Solo questa pagina pubblica può essere incorporata in altri siti; il resto della dashboard no.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="Pagina Condividi e incorpora: la sezione Cosa compila il link con Le tue notti, Camere, Adulti, Bambini, Tipo di camera (facoltativo), Lingua impostata su Quella dell'ospite e Codice promozionale con DEMOSOL, e la scheda Link con l'indirizzo della lista d'attesa, Copia link e Apri" caption="Rispondi a una richiesta con un link che ha già dentro le date dell'ospite." path="/availability-watch/embed"}
::

## La coda alimenta i tuoi prezzi

Le persone in attesa per una notte sono domanda. Nei prezzi dinamici di Hotelier Tools (alpha), ogni gruppo in attesa alza il prezzo consigliato per quella notte del 3%, fino a un massimo del 12% per notte, solo per le tipologie di camera richieste, e lo stesso ospite conta una volta sola. Puoi modificarlo o disattivarlo nelle regole di prezzo (`/pricing/settings/rules`): **Aumentare per ogni ospite in lista d'attesa** e **Per la lista d'attesa non aumentare mai più del**. Vedi [prezzi dinamici per piccoli hotel](/blog/dynamic-pricing-little-hotelier).

## Per gli sviluppatori: MCP e REST

Gli strumenti MCP (`availability_watch_list`, `_add`, `_update`, `_cancel`, `_check_now`, `_schedule`, `_set_schedule`, più `list_room_types`) e l'API REST (`/api/v1/availability-watch`) fanno esattamente lo stesso, con lo stesso controllo sui duplicati. Controllare la coda invia messaggi reali, quindi la Chat IA ti chiede conferma. Vedi [la guida all'API di Little Hotelier](/blog/little-hotelier-api) e [come collegare Claude a Little Hotelier](/blog/connect-claude-to-little-hotelier).

## Cosa non fa la coda

- **Non blocca né prenota nulla.** La camera va a chi prenota per primo, su qualsiasi canale.
- **Non crea prenotazioni** e non modifica nulla in Little Hotelier.
- **È veloce quanto la sua pianificazione.** Con il controllo standard un messaggio può richiedere ore. In alta stagione scendi a ogni 20 o 30 minuti.
- **Non segue l'ordine di arrivo.** Avvisa nello stesso controllo tutti quelli che corrispondono. Se vuoi seguire un ordine, fai avvisare solo te e chiama tu gli ospiti.
- **Vede ciò che mostra Little Hotelier.** Se la lettura dell'inventario restituisce le tariffe ma non il numero di camere, la pagina mostra **Little Hotelier non restituisce il numero di camere** invece di considerare le date al completo.
- **Non guarda i prezzi né il soggiorno minimo.** Prima di mettere in coda date che non vendi ancora, rileggi il trucco del **CTA** più sopra.

::demo-cta{path="/availability-watch"}
::

Tutto ciò che fa la coda è nella [pagina della lista d'attesa](/tools/bot/waitlist). Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure dai prima un'occhiata alla [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a SiteMinder o Little Hotelier, né è approvato da loro. Legge la disponibilità usando le credenziali Little Hotelier del tuo hotel e non crea né modifica mai prenotazioni dalla coda.
::

Vedi anche: [cosa scrivere ad agosto, a Pasqua e nei ponti](/blog/hotel-waitlist-august-easter-long-weekends), [CTA, CTD, soggiorno minimo e stop sell](/blog/little-hotelier-cta-ctd-stop-sell), [un indirizzo email dell'hotel per le fatture dei fornitori](/blog/hotel-email-address), [codici promozionali in Little Hotelier](/blog/little-hotelier-promo-codes).

## Riepilogo

- Le richieste si perdono perché la domanda arriva molto prima della risposta: messaggi sepolti, date senza prezzo, notti al completo, richieste di gruppi, disponibilità parziali.
- A mano: annota notti, camere per tipologia, contatto e motivo per cui non potevi vendere, e ricontrolla ogni volta che carichi tariffe o ricevi una cancellazione.
- La **Coda di disponibilità** di Hotelier Tools (beta) controlla tutte le richieste con un'unica pianificazione, ogni 3 ore di default, considera piene le notti senza dati e gli arrivi chiusi, e avvisa l'ospite una sola volta con un link di prenotazione.
- Di default, le disponibilità parziali e le richieste in scadenza vanno solo alla struttura; quando è tutto libero vengono avvisati entrambi.
- Gli ospiti possono iscriversi da soli da una pagina pubblica che, se le date sono prenotabili adesso, propone prima di prenotarle. Non viene mai bloccato nulla.
