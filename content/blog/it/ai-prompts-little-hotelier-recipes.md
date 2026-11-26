---
title: "Prompt che funzionano con gli assistenti AI di Little Hotelier: 25 ricette per reception, pulizie, revenue e contabilità"
seoTitle: "25 prompt AI per la gestione di Little Hotelier (2026)"
description: "25 prompt pronti da copiare per Claude o ChatGPT collegati a Hotelier Tools: arrivi, pagamenti, disponibilità, prezzi, fatture e posta, con cosa controllare."
date: 2026-11-26
category: ai
tags: [ai, prompt, mcp, claude, chatgpt, little hotelier, reception, operatività, revenue]
keywords: [prompt little hotelier, prompt ai reception hotel, prompt claude gestione hotel, prompt chatgpt hotel, esempi prompt ai hotel, domande assistente ai little hotelier, prompt operatività hotel mcp, prompt revenue hotel ai]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Schermata iniziale della chat dell'assistente AI di Hotelier Tools con domande suggerite su arrivi, pagamenti e disponibilità"
faq:
  - q: "Questi prompt cambiano qualcosa in Little Hotelier?"
    a: "La maggior parte no. Chiedono informazioni. I prompt indicati come proposte chiedono all'assistente di mostrare prima una modifica. Qualsiasi prompt che applica una modifica richiede la tua conferma, e alcuni tool vengono eseguiti senza scheda fuori dalla dashboard."
  - q: "Quale app AI funziona meglio con questi prompt?"
    a: "Qualsiasi client MCP che elenchi i tool di Hotelier Tools: Claude, ChatGPT, Cursor o VS Code. I risultati dipendono da quali tool consente la tua chiave, quindi controlla prima i permessi."
  - q: "Perché le mie risposte differiscono dalla dashboard?"
    a: "L'assistente legge tramite tool con finestre di date e filtri. Chiedigli di indicare le date e i filtri che ha usato, poi confronta la stessa finestra nella dashboard prima di fidarti del numero."
  - q: "Posso salvare questi prompt?"
    a: "Sì. Salva nella tua app AI quelli che usi spesso e conserva la formulazione che ti ha dato una risposta chiara. Aggiungi la finestra di date al prompt, perché 'questa settimana' può significare cose diverse per tool diversi."
  - q: "Un ospite dovrebbe mai vedere questi prompt?"
    a: "No. Sono per il personale. Un assistente rivolto agli ospiti richiede una progettazione propria, con meno tool e limiti chiari. Per questo vedi le guide su WebMCP e REST."
---

Un buon prompt per un assistente d'hotel fa tre cose: indica la finestra di date, indica l'output che vuoi e indica cosa fare se la risposta non è chiara. Le ricette qui sotto seguono questo schema. Ognuna dice quale tipo di tool usa e cosa controllare prima di agire sulla risposta.

Collega prima il tuo assistente usando [la guida alla configurazione MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Leggi [l'elenco dei tool](/blog/hotelier-tools-mcp-tools-list) per vedere cosa può fare ogni tipo di tool.

## Reception

1. **Arrivi con problemi.** "Elenca gli arrivi di domani. Per ciascuno, dimmi se è assegnata una camera e se c'è ancora un pagamento in sospeso. Metti per primi i problemi."
   *Tool: lettura. Controlla: la finestra di date nella risposta corrisponde a quella della dashboard.*

2. **Prontezza per il check-in.** "Quali arrivi dei prossimi 3 giorni non hanno una camera assegnata o non hanno un documento d'identità? Indica il nome dell'ospite e la data."
   *Tool: lettura. Controlla: i controlli sui documenti mancanti dipendono da ciò che contiene il registro degli ospiti.*

3. **Arrivi tardivi.** "Chi fa il check-in oggi dopo le 20:00, in base ai dati delle prenotazioni? Riassumi le loro tipologie di camera in una riga ciascuno."
   *Tool: lettura. Controlla: gli orari di arrivo valgono quanto i dati contenuti nella prenotazione.*

4. **Ospiti che devono ancora pagare.** "Quali prenotazioni con check-out nei prossimi 7 giorni hanno un saldo non pagato? Calcola il totale dell'importo."
   *Tool: lettura. Controlla: il totale usa gli importi che l'assistente può vedere, non la tua banca.*

5. **Scrivi un sollecito, non inviarlo.** "Per le tre prenotazioni con un saldo non pagato, scrivi un cortese sollecito in italiano. Non inviare nulla."
   *Tool: nessuno oltre alla lettura. Controlla: lo invii tu.*

## Disponibilità e vendite

6. **Date libere.** "Controlla la disponibilità per ogni tipologia di camera dal 3 al 7 marzo. Mostra una tabella con le tipologie di camera come righe e le notti come colonne."
   *Tool: lettura (`check_availability`). Controlla: la tabella corrisponde al calendario.*

7. **Notti isolate.** "Quali notti singole dei prossimi 30 giorni sono libere per ogni tipologia di camera? Sono i buchi da riempire con una promozione."
   *Tool: lettura. Controlla: le offerte per riempirli richiedono una persona che imposti i prezzi.*

8. **Controllo dei canali.** "Quali canali sono attualmente bloccati per qualche tipologia di camera? Elenca il canale e le date."
   *Tool: lettura. Controlla: le modifiche ai blocchi vendita avvengono solo nella dashboard o tramite una scrittura approvata.*

## Prezzi e revenue

9. **Confronto prezzi.** "Confronta i nostri prezzi delle prossime 14 notti con i prezzi dei concorrenti che hai. Dimmi dove siamo più economici e dove siamo più cari, notte per notte."
   *Tool: lettura. Controlla: i dati dei concorrenti hanno una propria data di aggiornamento.*

10. **Raccomandazioni da rivedere.** "Mostra le raccomandazioni sui prezzi per le prossime 14 notti, con il motivo e la variazione attesa. Non applicare nulla."
    *Tool: lettura. Controlla: applica nella dashboard dopo aver letto i motivi.*

11. **Riepilogo settimanale dei ricavi.** "Riassumi le prenotazioni della settimana scorsa per tipologia di camera: numero di notti, importo totale e media per notte. Segnala qualsiasi anomalia."
    *Tool: lettura. Controlla: conferma il totale con la tua contabilità per una tipologia di camera.*

## Prenotazioni

12. **Modifica proposta.** "Per la prenotazione 1234, proponi di spostare il check-out al 9. Mostra il prima e il dopo e non applicarla ancora."
    *Tool: lettura e proposta (`propose_reservation_changes`). Controlla: leggi la proposta riga per riga.*

13. **Trova una prenotazione.** "Trova la prenotazione di un ospite di nome Ana Pérez in arrivo a febbraio. Se ce ne sono diverse, elencale con le date."
    *Tool: lettura. Controlla: confronta le date, non solo i nomi.*

14. **Regole di cancellazione.** "Qual è la politica di cancellazione per la prenotazione 1234 e quando termina la finestra di cancellazione gratuita?"
    *Tool: lettura (`get_cancellation_policy`). Controlla: cita la politica all'ospite solo dopo averla letta.*

## Fatture e contabilità

15. **Fatture mancanti.** "Quali soggiorni con check-out la settimana scorsa non hanno ancora una fattura? Perché ciascuno non può ancora essere fatturato?"
    *Tool: lettura. Controlla: il motivo mostrato è la prima cosa da risolvere.*

16. **Riepilogo del trimestre per il commercialista.** "Elenca le fatture emesse nell'ultimo trimestre per mese, con il numero e il totale. Non includere le bozze."
    *Tool: lettura. Controlla: confronta il totale con il tuo registro delle fatture.*

17. **Fatture fornitori da rivedere.** "Quali fatture dei fornitori ricevute questo mese sono in attesa di revisione? Mostra il fornitore, l'importo e la data."
    *Tool: lettura (fatture ricevute). Controlla: qualsiasi avviso IBAN viene per primo.*

## Posta e amministrazione

18. **Smistamento della posta.** "Elenca i messaggi ricevuti all'indirizzo fatture negli ultimi 3 giorni, raggruppati per mittente. Segna come urgente tutto ciò che menziona un cambio di conto bancario o un pagamento."
    *Tool: lettura (posta dell'hotel). Controlla: il mittente è una dichiarazione, non una prova; verifica per telefono.*

19. **Richieste di pagamento Expedia.** "Quali richieste di pagamento Expedia Collect sono ancora aperte? Mostra la prenotazione e l'importo."
    *Tool: lettura. Controlla: conferma nella schermata di Expedia prima di sollecitare un ospite.*

20. **Link di pagamento.** "Quali prenotazioni con un saldo non hanno ancora un link di pagamento? Non crearne nessuno."
    *Tool: lettura. Controlla: creare i link è un passaggio separato che approva una persona.*

## Team e pianificazione

21. **Passaggio di consegne del turno.** "Preparami le consegne per stanotte: arrivi, partenze, problemi aperti e qualsiasi cosa con un problema di pagamento. Resta sotto le 150 parole."
    *Tool: lettura. Controlla: una rapida occhiata alla dashboard prima che inizi il turno.*

22. **Elenco per le pulizie.** "Elenca le camere con check-out oggi e le camere con check-in domani, in due colonne, così le pulizie possono pianificare il cambio."
    *Tool: lettura. Controlla: le assegnazioni delle camere cambiano durante la giornata.*

23. **Letti aggiuntivi.** "Quali arrivi dei prossimi 7 giorni hanno bisogno di un letto aggiuntivo o di una culla? Mostra la tipologia di camera e il numero di ospiti."
    *Tool: lettura. Controlla: conferma con l'ospite prima di preparare la camera.*

## Lavorare con le risposte

24. **Chiedi il metodo.** "Dimmi quali tool hai usato, la finestra di date e i filtri. Poi dammi la risposta."
    *Usalo ogni volta che la risposta conta, come per un pagamento o una fattura.*

25. **Chiedi l'incertezza.** "Cosa c'è di incerto o mancante in questa risposta? Quale campo non hai trovato?"
    *Usalo quando un numero sembra troppo pulito.*

## Regole per ogni prompt

- Scrivi le date per intero, come dal 3 al 7 marzo 2027.
- Chiedi i tool e i filtri usati quando un numero guiderà una decisione.
- Chiedi una proposta prima di qualsiasi modifica e leggila.
- Tieni l'assistente sui tool di lettura a meno che una persona segua ogni passaggio.

Prossimo passo: [i sei modi per controllare Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code), oppure [la guida alla scelta tra WebMCP, MCP e REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
