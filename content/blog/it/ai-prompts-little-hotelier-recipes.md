---
title: "Una giornata in reception con l'IA e Little Hotelier: 25 prompt pronti da copiare"
seoTitle: "25 prompt IA per gestire Little Hotelier (2027)"
description: "Prompt IA pronti da copiare per Little Hotelier: arrivi, pagamenti, fatture e prezzi con Claude o ChatGPT, più cosa possono e cosa non possono cambiare."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, prompt, mcp, claude, chatgpt, little hotelier, reception, operatività, revenue]
keywords: [prompt little hotelier, prompt ia reception hotel, prompt claude gestione hotel, prompt chatgpt hotel, esempi prompt ia hotel, domande assistente ia little hotelier, prompt gestione hotel mcp, gestire little hotelier con ia, prompt revenue hotel ia]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Schermata iniziale dell'assistente IA in Hotelier Tools con domande suggerite: prezzi attuali, prenotazioni di oggi, prenotazioni di questa settimana, trova una prenotazione e conversazioni che richiedono una risposta"
faq:
  - q: "Questi prompt modificano qualcosa in Little Hotelier?"
    a: "No. Tutti e 25 chiedono informazioni, una bozza o una proposta. Ma se dai alla tua IA Accesso completo e le chiedi una modifica, lo strumento viene eseguito appena l'IA lo chiama: fuori dalla dashboard di Hotelier Tools non c'è nessuna scheda di approvazione da parte nostra. Collegala in Sola lettura e non potrà cambiare nulla."
  - q: "Quale app di IA mi serve?"
    a: "Qualsiasi app che ti permetta di aggiungere il tuo server MCP e collegarlo a Hotelier Tools. Abbiamo guide passo dopo passo per Claude e ChatGPT, e un'altra per Codex, Grok e Antigravity basata sulla loro documentazione ufficiale. Ciò che ciascuna può fare dipende dal tuo piano con quel fornitore."
  - q: "Perché la risposta non coincide con la dashboard?"
    a: "Quasi sempre per via delle date o dei filtri. Chiedi all'IA di dirti quali date e filtri ha usato e confronta la stessa cosa nella dashboard prima di fidarti del dato."
  - q: "L'IA può inviare una fattura o rimborsare denaro?"
    a: "No, se è un'IA esterna come Claude o ChatGPT. Emettere e reinviare fatture, rimborsare denaro, creare link di pagamento, rispondere a un ospite dalla posta in arrivo e inviare all'INE il report sull'occupazione (per gli hotel in Spagna) sono operazioni bloccate per impostazione predefinita. Queste operazioni le fa una persona, nella dashboard o in Little Hotelier."
  - q: "Il mio receptionist può usare questi prompt?"
    a: "Per impostazione predefinita, solo il Proprietario, l'Amministratore e il Responsabile possono collegare un'IA esterna. Il ruolo Reception non ha accesso API. L'IA non vede né fa mai più della persona che l'ha collegata."
---

Se il tuo hotel, affittacamere o B&B usa Little Hotelier, puoi chiedere a Claude, ChatGPT o a un'altra IA chi arriva oggi, chi deve ancora pagare e quale fattura è bloccata, e ti risponderà usando i tuoi dati di Little Hotelier. Per farlo colleghi l'IA a Hotelier Tools, una dashboard indipendente per le strutture che usano Little Hotelier, e scrivi frasi come quelle che trovi in questa pagina.

Ecco una giornata intera in reception, 25 prompt da copiare e un elenco chiaro di ciò che l'IA può e non può modificare. Un “prompt” è la frase che le scrivi. Tutto qui.

## Il problema: la risposta c'è già, ma devi andare a cercarla

Sono le otto, ci sono due persone al banco e qualcuno al telefono vuole sapere se la sua camera è pronta. È tutto in Little Hotelier. A mano, apri gli arrivi del giorno, entri in ogni prenotazione e controlli la camera, il saldo e i dati di fatturazione. Con tre arrivi si fa senza problemi. Con quattordici, diventa una corsa.

Potresti anche copiare ogni mattina la lista degli arrivi in ChatGPT, ma così lo stagista sei tu. Collegala, e l'IA legge i dati da sola mentre tu ti limiti a chiedere.

## Inizia con Sola lettura

Prima del primo prompt devi collegare la tua IA. Segui la guida per quella che usi:

- [Collega Claude a Little Hotelier](/blog/connect-claude-to-little-hotelier)
- [Collega ChatGPT a Little Hotelier](/blog/connect-chatgpt-to-little-hotelier)
- [Collega Gemini, Grok o Codex a Little Hotelier](/blog/connect-gemini-grok-codex-to-little-hotelier)
- [Claude Code, Cursor e VS Code](/blog/little-hotelier-mcp-claude-code-cursor-vscode), se ti trovi a tuo agio nel terminale

Quando accedi, tutte ti portano alla stessa pagina di Hotelier Tools, **Autorizza l'accesso MCP**. È lì che decidi (con una chiave API fai le stesse scelte quando la generi):

1. Sotto **Cosa può fare**, seleziona **Sola lettura**. All'inizio è selezionato **Accesso completo**.
2. Sotto **Scade dopo**, scegli 30, 90, 180 o 365 giorni.
3. Premi **Consenti l'accesso**.

Con Sola lettura, l'IA vede ciò che vede il tuo ruolo e non modifica nulla. I 25 prompt qui sotto sono scritti per essere usati così. Dopo aver passato un po' di tempo a verificarne le risposte, deciderai se ti serve altro. Questa scelta non si può modificare in seguito: per passare ad Accesso completo crei un nuovo collegamento e chiudi il vecchio in **API e MCP → Chiavi API** (`/developer/api-keys`) con **Revoca**.

Il collegamento di un'IA esterna è in beta.

## Una giornata in reception con la tua IA

I nomi e gli importi negli esempi sono inventati.

### Mattina: gli arrivi

::prompt{label="8:00"}
Usando Hotelier Tools, controlla gli arrivi di oggi. Dimmi prima chi non ha una camera assegnata, chi ha un saldo da pagare e a chi manca un dato per la fattura. Chiudi dicendomi quanti arrivi sono del tutto a posto.
::

Una risposta utile assomiglia a questa, presa da un affittacamere immaginario con otto arrivi:

| Cosa manca | Chi | Cosa fai |
|---|---|---|
| Camera | Chloé Martin, 2 notti | La assegni in Little Hotelier |
| Pagamento di 94 € | Andrés Molina, 1 notte | Lo incassi all'arrivo |
| P. IVA dell'azienda (NIF, in Spagna) | Lucía Ferrer, 3 notti | Lo chiedi al check-in |
| Niente | Gli altri 5 arrivi | Fai colazione |

Tre cose da sistemare invece di otto prenotazioni da aprire. Le prime volte, confronta la risposta con **Liste del giorno** (`/daily`).

### Mezzogiorno: partenze e fatture

::prompt{label="12:00"}
Quali partenze di oggi hanno un saldo da pagare? E quali non si possono ancora fatturare? Per ognuna dimmi il dato esatto che manca.
::

L'IA ti dice cosa manca. Non può emettere la fattura: quello lo fai tu in Little Hotelier o in **Download fatture** (`/invoices`).

Se Lucía ti dà i dati della sua azienda, chiedile di confrontarli con quelli già registrati:

::prompt{label="Dati aziendali"}
Per la prenotazione BDC-1234567890, confronta i dati di fatturazione attuali con questi: Reformas Arce, S. L., NIF B00000000, calle del Ejemplo 5, 28000 Madrid. Scrivimi qui il valore attuale e quello nuovo per ogni campo. Non modificare nulla.
::

Con Sola lettura, l'IA li scrive in chat e tu inserisci i dati nella prenotazione. Con Accesso completo, può inserirli quando glielo chiedi.

### Pomeriggio: messaggi e prezzi

::prompt{label="17:00"}
Quali conversazioni con gli ospiti non sono ancora state lette? Metti prima quelle di chi arriva oggi o domani. Riassumi ciascuna in una riga e prepara una breve bozza di risposta nella loro lingua. Non inviare nulla.
::

Per questo devi avere la tua casella email collegata alla **Posta in arrivo** (`/messaging`), che è in alpha. Controlli la risposta e la invii tu stesso da lì.

::prompt{label="Al telefono"}
Quanto costa una camera doppia per 2 persone sul nostro sito dal 12 al 14 febbraio 2027?
::

Questo è il prezzo che un ospite pagherebbe sulla tua pagina di prenotazione diretta di Little Hotelier, quindi deve essere attiva. Se l'IA non riesce a leggerlo, deve dirtelo: non accettare un “all'incirca”.

### Sera: il passaggio di consegne

::prompt{label="22:00"}
Fammi il passaggio di consegne in meno di 150 parole: chi era previsto per oggi e non ha ancora fatto il check-in, quali camere si liberano domani e chi arriva domani con qualcosa in sospeso. Dimmi le date che hai controllato.
::

La prima parte è la più preziosa. Un ospite che sta già dormendo nella camera 12, ma secondo Little Hotelier non è ancora arrivato, crea problemi il giorno dopo. Lo spieghiamo in [cosa succede se dimentichi di fare il check-in a un ospite](/blog/forgotten-check-in-little-hotelier).

::screenshot{src="/images/blog/demo/en/ai-chat-arrivals-this-week.webp" alt="Assistente IA nella dashboard di Hotelier Tools con la domanda Quali prenotazioni arrivano questa settimana? e un elenco di prenotazioni con nome dell'ospite, date, stato e se ciascuna è pagata o in sospeso" caption="Questa è la Chat IA della dashboard, con una risposta preparata e dati demo inventati. La tua IA esterna la mostrerà nel suo stile." path="/chat"}
::

## Cosa può modificare e cosa no

Questo vale per un'IA esterna: Claude, ChatGPT, Codex, Grok o qualsiasi altra tu usi.

| | Con Sola lettura | Con Accesso completo |
|---|---|---|
| Leggere prenotazioni, saldi, fatture, prezzi e problemi | Sì | Sì |
| Scrivere in chat cosa cambierebbe in una prenotazione, con valore attuale e nuovo | Sì, come testo | Sì |
| Aggiungere note interne a una prenotazione | No | Sì |
| Confermare, fare check-in o check-out | No | Sì |
| Aggiungere azienda, codice fiscale/P. IVA o indirizzo a una prenotazione | No | Sì |
| Creare una prenotazione | No | Sì |
| Scrivere prezzi in Little Hotelier | No | Sì |
| Chiudere le vendite su un canale, con il channel manager collegato | No | Sì |

**Bloccate per impostazione predefinita per qualsiasi IA esterna:** rimborsare denaro, emettere o reinviare una fattura, creare un link di pagamento, rispondere a un ospite dalla posta in arrivo, inviare il report INE (la rilevazione ufficiale sull'occupazione, per gli hotel in Spagna) e invitare qualcuno nel team.

**Fai sempre queste operazioni in Little Hotelier, perché non esiste uno strumento dedicato:** cancellare, segnare un no-show, cambiare le date, assegnare una camera a una prenotazione esistente e modificare l'email o il numero di telefono dell'ospite. Non scambiarlo per un blocco: con Accesso completo, la tua IA vede anche strumenti tecnici che non controllano ciò che invii loro. Il blocco vero è Sola lettura.

::callout{type="warning" title="Con Accesso completo non chiediamo una seconda volta"}
Nella **Chat IA** della dashboard (beta), ogni modifica compare su una scheda, **Conferma necessaria**, e attende che tu prema **Conferma ed esegui**. Fuori dalla dashboard quella scheda non esiste: se la tua IA chiama uno strumento che scrive, viene eseguito. Lascia attiva l'approvazione della tua app. E ricorda che alcune modifiche finiscono poi per inviare un'email all'ospite, come aggiungerlo alla lista d'attesa o alla [fattura al check-out](/blog/send-invoice-to-guest-at-checkout).
::

Vuoi che modifichi impostazioni, prezzi o testi? Quello merita una guida a parte: [configura Little Hotelier con la tua IA](/blog/configure-little-hotelier-with-ai).

## I 25 prompt, per argomento

Un buon prompt dice tre cose: le date, cosa vuoi vedere e cosa non deve fare. Sotto ognuno trovi cosa conviene controllare. Alcuni rispondono solo se usi quella parte di Hotelier Tools: prezzi dei concorrenti, fatture ricevute, controlli automatici, reportistica, link di pagamento o chiusure dei canali.

### Reception

1. **Arrivi con problemi.** “Elenca gli arrivi di domani. Per ognuno dimmi se ha una camera assegnata e se resta qualcosa da pagare. Metti prima i problemi.”
   *Controlla: che la data nella risposta sia quella di domani.*

2. **Preparare il check-in.** “Quali arrivi dei prossimi 3 giorni non hanno una camera o non hanno ancora il documento d'identità registrato? Nome e data.”
   *Controlla: l'IA sa solo ciò che è registrato nella prenotazione.*

3. **Arrivi tardivi.** “Chi arriva dopo le 20:00 oggi, in base all'orario indicato? Una riga per prenotazione.”
   *Controlla: se l'ospite non ha indicato un orario, non comparirà nell'elenco.*

4. **Chi deve ancora pagare.** “Quali prenotazioni con check-out nei prossimi 7 giorni hanno un saldo da pagare? Somma il totale.”
   *Controlla: è il saldo in Little Hotelier, non quello in banca.*

5. **Un promemoria, senza inviarlo.** “Per le tre prenotazioni con il saldo più alto, prepara una bozza di promemoria cordiale nella lingua di ciascun ospite. Non inviare nulla.”
   *Controlla: importo e nome prima di copiarlo.*

### Disponibilità e vendite

6. **Date libere.** “Mostrami quante camere di ogni tipologia restano dal 3 al 7 marzo 2027. Tipologie di camera nelle righe, notti nelle colonne.”
   *Controlla: confrontalo con il calendario di Little Hotelier.*

7. **Notti isolate.** “Quali singole notti sono libere tra due notti al completo nei prossimi 30 giorni? Per tipologia di camera.”
   *Controlla: verifica il soggiorno minimo prima di aprirle.*

8. **Canali chiusi.** “Quali canali hanno le vendite chiuse nei prossimi 14 giorni? Tipologia di camera, canale e notti.”
   *Controlla: serve l'accesso al channel manager collegato.*

### Prezzi e revenue

9. **Confronto con i concorrenti.** “Confronta i nostri prezzi per le prossime 14 notti con i prezzi dei concorrenti che hai salvato. Dimmi anche quando è stato letto ciascuno.”
   *Controlla: non sono prezzi in tempo reale, ma solo l'ultima rilevazione.*

10. **Raccomandazioni da rivedere.** “Mostrami i prezzi consigliati per le prossime 14 notti con il motivo di ogni variazione. Non applicare nulla.”
    *Controlla: devono essere stati calcolati prima nella dashboard.*

11. **La settimana in breve.** “Riassumi i soggiorni della settimana scorsa per tipologia di camera: notti, ricavo camere e media per notte.”
    *Controlla: devi prima premere **Inizia a costruire** in **Reportistica** (`/reporting`). I numeri non sono ancora stati verificati rispetto ai report di Little Hotelier, quindi confronta una tipologia di camera con la tua contabilità.*

### Prenotazioni

12. **Preparare una modifica.** “Leggi le note della prenotazione BDC-1234567890 e scrivi come apparirebbero se aggiungessi: arriva con un cane di piccola taglia. Mostrami il prima e il dopo, e non modificare nulla.”
    *Controlla: che sia la prenotazione giusta.*

13. **Trovare qualcuno.** “Trova la prenotazione di Ana Pérez con arrivo a febbraio. Se ce n'è più di una, mostrale tutte con le date.”
    *Controlla: identificala dalle date, non solo dal nome.*

14. **Condizioni di cancellazione.** “Secondo i dati salvati per la nostra struttura, quali sono le nostre condizioni di cancellazione? Citale parola per parola e dimmi se il campo è vuoto.”
    *Controlla: queste sono le condizioni generali; una singola tariffa può averne altre.*

### Fatture e contabilità

15. **Soggiorni senza fattura.** “Quali soggiorni si sono conclusi la settimana scorsa e non hanno fattura? Cosa manca a ognuno prima di poterla emettere?”
    *Controlla: le prenotazioni delle OTA compaiono nell'elenco anche se hanno già una fattura, e lo stesso vale per quelle fatturate a mano in Little Hotelier. Controllale una per una prima di emettere qualsiasi cosa.*

16. **Riepilogo per il commercialista.** “Dammi il numero e il totale delle fatture dello scorso trimestre, mese per mese.”
    *Controlla: il conteggio include le fatture generate con Hotelier Tools, per data di check-out. Per il file ZIP, vedi [come scaricare tutte le fatture di un trimestre](/blog/download-all-little-hotelier-invoices).*

17. **Fatture dei fornitori.** “Quali fatture dei fornitori di questo mese sono in attesa di revisione? Fornitore, importo e data.”
    *Controlla: prima di tutto quelle con un avviso di cambio IBAN.*

### Posta e amministrazione

18. **Posta dell'hotel.** “Mostrami i messaggi arrivati al nostro indirizzo fatture di Hotelier Tools negli ultimi 3 giorni, per mittente. Avvisami se qualche oggetto parla di un cambio di conto bancario.”
    *Controlla: chiama il fornitore al numero che usi da sempre.*

19. **Problemi aperti.** “Quali problemi dei controlli automatici sono ancora aperti? Parti dai più recenti e dimmi cosa manca in ciascuno.”
    *Controlla: compaiono solo i controlli che hai attivato.*

20. **Link di pagamento.** “Tra gli arrivi di domani con un saldo da pagare, quali hanno già un link di pagamento e quali no?”
    *Controlla: l'IA guarda una prenotazione alla volta, quindi chiedi solo per pochi giorni. Il link lo crei tu; un'IA esterna non può.*

### Team e organizzazione

21. **Passaggio di consegne.** “Scrivimi un passaggio di consegne per stasera: arrivi, partenze, problemi aperti e saldi non pagati. Al massimo 150 parole.”
    *Controlla: dai un'occhiata alla dashboard prima di andare.*

22. **Lista per le pulizie.** “Due colonne: camere in partenza oggi e camere in arrivo domani.”
    *Controlla: le camere possono essere spostate durante la giornata.*

23. **Letti aggiuntivi.** “Quali arrivi dei prossimi 7 giorni hanno bisogno di un letto aggiuntivo o di una culla?”
    *Controlla: conferma con l'ospite prima di prepararlo.*

### Per poterti fidare della risposta

24. **Chiedi il metodo.** “Dimmi quali strumenti hai usato, quali date e quali filtri. Poi dammi la risposta.”
    *Usalo ogni volta che ci sono di mezzo soldi.*

25. **Chiedi i dubbi.** “Quale parte di questa risposta non è certa? Quali informazioni non sei riuscita a trovare?”
    *Usalo quando un numero torna fin troppo bene.*

## Limiti da tenere a mente

- **L'IA può sbagliare.** Controlla sempre qualsiasi importo che stai per incassare, fatturare o inviare in una risposta.
- **Legge ciò che c'è.** Se qualcosa manca in Little Hotelier, l'IA non lo sa.
- **I dati escono verso la tua IA.** Nomi, date e importi passano all'azienda dietro l'IA che usi, e il tuo hotel ne resta responsabile. Chiedi solo ciò che ti serve.
- **Il tuo piano IA conta.** In ChatGPT, per esempio, ciò che puoi fare dipende dal piano che hai.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a Little Hotelier, SiteMinder o ad alcuna delle aziende di IA citate, né è approvato da loro. Si collega usando le credenziali di Little Hotelier della tua struttura.
::

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure guarda prima la [demo aperta](https://demo.hotelier.tools), che non richiede registrazione.

## In sintesi

- Collega la tua IA a Hotelier Tools e seleziona **Sola lettura**. I 25 prompt sono pensati per questo.
- Inizia con quattro domande al giorno: arrivi, partenze, messaggi e passaggio di consegne.
- Scrivi sempre le date e chiedile quali ha usato.
- Con **Accesso completo**, una modifica avviene appena l'IA la richiede. Soldi, fatture e messaggi agli ospiti restano compito tuo.
- Non sai se ti serve MCP, l'API o la dashboard? Guarda [i modi per controllare Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code).
