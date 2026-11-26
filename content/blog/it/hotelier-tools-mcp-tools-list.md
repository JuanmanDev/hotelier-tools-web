---
title: "I tool MCP di Hotelier Tools: cosa può leggere e cosa può cambiare un assistente AI (lettura e scrittura)"
seoTitle: "Elenco tool MCP di Hotelier Tools: lettura e scrittura (2026)"
description: "I tipi di tool del server MCP di Hotelier Tools per Claude, ChatGPT e Cursor: lettura, scrittura, azioni solo da dashboard e come vedere l'elenco aggiornato."
date: 2026-11-26
category: ai
tags: [mcp, tool, assistente ai, claude, chatgpt, cursor, little hotelier, permessi]
keywords: [tool mcp hotelier tools, elenco tool server mcp hotel, tool mcp little hotelier, claude little hotelier tool, chatgpt little hotelier mcp, tool mcp lettura scrittura hotel, check_availability mcp, tool mcp list_arrivals]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Pagina di configurazione MCP in Hotelier Tools con l'indirizzo del server, il segnaposto della chiave e le schede di configurazione del client"
faq:
  - q: "Quanti tool ha il server MCP di Hotelier Tools?"
    a: "Più di 100 tool per l'hotel, a fine novembre 2026. L'elenco aggiornato cambia con le versioni, quindi chiedi al tuo client di elencare i tool, oppure controlla la pagina di configurazione MCP."
  - q: "Quali tool leggono soltanto i dati?"
    a: "Alcuni esempi sono list_arrivals, check_availability, list_room_types, list_hotel_mail_messages, list_hotel_mail_addresses, list_expedia_payment_requests e get_cancellation_policy. I loro nomi dicono cosa fanno e non cambiano nulla."
  - q: "Quali tool modificano i dati?"
    a: "Alcuni esempi sono apply_reservation_changes, apply_price_recommendations, set_channel_stop_sell, create_payment_link, request_expedia_payments e rotate_hotel_mail_address. Una scrittura viene eseguita quando il tool viene chiamato."
  - q: "Un assistente AI può inviare una fattura a un ospite?"
    a: "Non tramite MCP. L'invio delle fatture agli ospiti via email, i rimborsi, l'invio dell'indagine INE, gli inviti al team, l'invio dei link per gli ospiti via email, le risposte alle domande di Booking.com e il controllo della lista d'attesa che invia messaggi agli ospiti sono solo da dashboard."
  - q: "Come impedisco a un agente di fare modifiche?"
    a: "Usa una chiave con soli permessi di lettura e di' all'agente nelle sue istruzioni di usare i tool di lettura. Una chiave non può fare più di quanto la persona dietro di essa sia autorizzata a fare, quindi i permessi sono il vero controllo."
---

Quando colleghi Claude, ChatGPT o Cursor a Hotelier Tools, l'assistente riceve un elenco di tool. Ogni tool ha un nome, una descrizione semplice e gli input che accetta. Questo articolo spiega i tipi di tool presenti sul server, fornisce esempi di quelli di lettura e di scrittura, elenca le azioni riservate alla dashboard e mostra come controllare tu stesso l'elenco aggiornato.

Se non ti sei ancora collegato, segui [la guida alla configurazione MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Per la differenza tra il server e una semplice chiamata REST, leggi [cos'è un server MCP](/blog/what-is-mcp-server-hotels).

## Quanti tool ci sono?

Il server MCP di Hotelier Tools offre più di 100 tool per l'hotel. Quel numero cambia man mano che si aggiungono funzioni, quindi non farci affidamento per un piano a lungo termine. Chiedi al tuo client di elencare i tool, oppure apri la pagina di configurazione MCP nella dashboard, che mostra cosa può usare la tua chiave.

## Tool di lettura: sicuri da chiedere liberamente

I tool di lettura restituiscono informazioni e non cambiano nulla. Usali per domande, report e controlli. Esempi:

| Tool | Cosa può ottenere l'assistente |
|---|---|
| `list_arrivals` | Ospiti attesi al check-in in un intervallo di date, con stato e stato del pagamento |
| `check_availability` | Se le tipologie di camera sono libere per un intervallo di date |
| `list_room_types` | Le tipologie di camera e i loro nomi |
| `list_hotel_mail_messages` | I messaggi arrivati all'indirizzo fatture della struttura |
| `list_hotel_mail_addresses` | Gli indirizzi che ricevono la posta dell'hotel |
| `list_expedia_payment_requests` | Le richieste di pagamento Expedia Collect e il loro stato |
| `get_cancellation_policy` | La politica di cancellazione che si applica a una prenotazione |

I tool di lettura sono la scelta predefinita giusta per un assistente. Chiedigli cose come "quali arrivi di questa settimana non hanno ancora una camera assegnata?" e controlla la risposta con la dashboard le prime volte.

## Tool di scrittura: vengono eseguiti alla chiamata

I tool di scrittura cambiano dati in Little Hotelier o inviano qualcosa a un ospite. Esempi:

| Tool | Cosa cambia |
|---|---|
| `propose_reservation_changes` | Mostra un prima e un dopo per una prenotazione. Da solo non cambia nulla. |
| `apply_reservation_changes` | Applica la modifica proposta. Richiede `confirmed: true`. |
| `apply_price_recommendations` | Scrive i prezzi consigliati in Little Hotelier |
| `set_channel_stop_sell` | Blocca o riapre le vendite su un canale |
| `create_payment_link` | Crea un link di pagamento che un ospite può usare |
| `request_expedia_payments` | Chiede a Expedia di incassare il pagamento |
| `rotate_hotel_mail_address` | Sostituisce l'indirizzo fatture della struttura |

Il flusso delle prenotazioni è in due passaggi per scelta. Chiedi una proposta, leggi il prima e il dopo, poi applica con conferma. Fanne un'abitudine con qualsiasi tool che scrive.

::callout{type="warning" title="Nessuna scheda di approvazione fuori dalla dashboard"}
Nella dashboard, una modifica attende l'approvazione di una persona. Quando Claude, ChatGPT o Cursor chiama un tool di scrittura, viene eseguito subito. La conferma dentro la tua app AI è l'unico controllo, quindi tienila attiva e non usare modalità di esecuzione automatica con questo server.
::

## Azioni solo da dashboard

Alcune azioni sono tenute fuori dal server MCP di proposito, perché raggiungono ospiti o autorità e richiedono che una persona prema il pulsante. Al momento in cui scriviamo sono:

- invio delle fatture agli ospiti via email
- rimborsi
- invio dell'indagine INE
- inviti al team
- invio dei link per gli ospiti via email
- risposte alle domande di Booking.com
- il controllo della lista d'attesa che invia messaggi agli ospiti

Se ti serve una di queste da codice, la REST API ha le sue regole. Leggi [la guida all'API delle fatture](/blog/hotel-api-invoices-pdf-download) prima di automatizzare qualsiasi cosa che invii a un ospite.

## I permessi decidono cosa può fare un tool

Un tool non è un permesso. Una chiave porta i permessi della persona che l'ha creata, su una struttura. Una chiave della reception può elencare gli arrivi, ma non può applicare prezzi se il suo ruolo non lo consente. Quindi la configurazione più sicura è:

1. Crea una chiave per l'assistente, con il nome dell'app, come `claude-desk`.
2. Dai alla persona dietro di essa solo il ruolo che serve al lavoro dell'assistente.
3. Controlla che l'assistente riceva un chiaro errore di permesso quando prova qualcosa al di fuori di quel ruolo.

## Come vedere l'elenco aggiornato

- Nel tuo client AI, chiedigli di elencare i tool disponibili dal server di Hotelier Tools. Ogni client MCP li mostra.
- Apri la pagina di configurazione MCP nella dashboard per l'indirizzo attuale e i segnaposto della chiave.
- Leggi la descrizione di ogni tool prima di usarlo per la prima volta.

## Riepilogo

- Più di 100 tool; leggi l'elenco aggiornato invece di fidarti di un numero.
- I tool di lettura sono sicuri per le domande. I tool di scrittura vengono eseguiti non appena vengono chiamati.
- Le modifiche alle prenotazioni sono in due passaggi: proponi, poi applica con `confirmed: true`.
- Alcune azioni restano nella dashboard di proposito.
- I permessi della chiave sono il vero limite, quindi circoscrivili.

Prossimo passo: [prompt di esempio per gli assistenti AI](/blog/ai-prompts-little-hotelier-recipes) e [il confronto tra MCP e REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
