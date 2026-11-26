---
title: "WebMCP spiegato: come i siti web offrono strumenti propri agli agenti IA (e cosa significa per gli hotel)"
seoTitle: "WebMCP spiegato: strumenti dei siti per agenti IA (2026)"
description: "WebMCP permette a una pagina web di offrire strumenti propri agli agenti IA. Cosa dice la bozza, come funziona registerTool, supporto browser e hotel."
date: 2026-11-25
category: ai
tags: [webmcp, mcp, agenti ia, browser, sito web hotel, seo]
keywords: [webmcp, cos'è webmcp, webmcp spiegato, navigator.modelContext, document.modelContext, registerTool webmcp, webmcp vs mcp, strumenti sito web per agenti ia, webmcp sito web hotel, webmcp chrome]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Pagina di configurazione MCP in Hotelier Tools con la spiegazione Che cos'è MCP e le schede di configurazione dei client, usata qui come illustrazione di come i client IA si collegano agli strumenti"
faq:
  - q: "Che cos'è WebMCP in una frase?"
    a: "WebMCP è una API del browser in bozza che permette a una pagina web di registrare strumenti JavaScript, con nomi, descrizioni e schemi di input, in modo che un agente IA in esecuzione nello stesso browser possa chiamarli mentre il visitatore si trova su quella pagina."
  - q: "WebMCP è la stessa cosa di MCP?"
    a: "No. MCP collega un client IA a un server tramite una rete. WebMCP collega un agente presente nella pagina a strumenti che la pagina stessa dichiara nel browser. Entrambi usano l'idea di uno strumento con nome, descrizione e schema di input, quindi un sito può offrire entrambi."
  - q: "WebMCP è uno standard W3C?"
    a: "Non ancora. Il documento attuale è un Draft Community Group Report del Web Machine Learning Community Group, datato 24 novembre 2026. Dichiara di non essere uno Standard W3C e di non trovarsi sullo Standards Track."
  - q: "Quali browser supportano WebMCP?"
    a: "Chrome ha rilasciato un'anteprima iniziale e un origin trial, ed Edge lo offre dietro un flag. Le fonti che abbiamo controllato non mostravano impegni definitivi da parte di Firefox o Safari. Consulti le note di rilascio del browser prima di costruire qualcosa da cui dipenda un visitatore."
  - q: "Un hotel dovrebbe aggiungere WebMCP al proprio sito di prenotazione ora?"
    a: "Solo come esperimento. Lo usi per verificare se disponibilità e tariffe possono essere lette tramite strumenti, mantenga il normale modulo di prenotazione come percorso funzionante e non lasci mai che uno strumento incassi un pagamento o annulli una prenotazione senza la conferma dell'ospite."
---

WebMCP è una API del browser proposta che permette a una pagina web di descrivere le proprie azioni a un agente IA. Invece di un agente che indovina quale pulsante cliccare in un modulo di prenotazione, la pagina registra uno strumento come `check_availability`, con una descrizione in linguaggio semplice e uno schema per i suoi input. L'agente legge quell'elenco, chiama lo strumento e riceve dati strutturati. È ancora una bozza, quindi consideri tutto quanto segue come un'istantanea di fine novembre 2026.

Questo articolo spiega cosa dice la bozza, come appare il codice, a che punto è il supporto dei browser e cosa potrebbe significare per il sito web di un hotel. Per lo standard lato server che collega Claude e ChatGPT a software come un property management system, legga prima [che cos'è un server MCP](/blog/what-is-mcp-server-hotels).

## WebMCP in un paragrafo

Una scheda del browser può già eseguire JavaScript che dialoga con la pagina. WebMCP aggiunge un luogo standard in cui pubblicare quel JavaScript come **strumenti**. Uno strumento ha un `name`, una `description`, un `inputSchema` (JSON Schema per i suoi argomenti) e una funzione `execute`. Qualsiasi agente a cui il browser consenta di vedere la pagina può elencare quegli strumenti e chiamarli, di solito per conto del visitatore che si trova lì.

L'idea è la stessa di MCP: dare un nome alle azioni, descriverle e lasciare che sia il modello a scegliere. La differenza è dove risiedono gli strumenti. Gli strumenti MCP stanno su un server. Gli strumenti WebMCP stanno dentro la pagina, quindi possono usare la sessione e i cookie del visitatore e ciò che è già a schermo.

## Cosa dice oggi la bozza della specifica

Sulla base del Draft Community Group Report, queste sono le parti che più probabilmente interesseranno uno sviluppatore:

- **Il punto di ingresso è `document.modelContext`.** Le prime build di Chrome rilasciavano `navigator.modelContext`, e le guide più vecchie lo usano ancora. La bozza attuale definisce la API su `Document`, quindi il codice dovrebbe verificare entrambi finché il nome non si stabilizza.
- **`registerTool(tool, options)`** aggiunge uno strumento e restituisce una Promise. Non esiste un `unregisterTool` separato. Si rimuove uno strumento annullando l'`AbortSignal` passato in `options.signal`.
- **`getTools()`** elenca gli strumenti che un chiamante può vedere. **`executeTool()`** ne chiama uno.
- **I nomi degli strumenti** hanno da 1 a 128 caratteri: lettere, cifre, `_`, `-` e `.`.
- **Le annotazioni** indicano agli agenti quanta cautela usare. `readOnlyHint` contrassegna uno strumento che non modifica nulla. `consequentialHint` ne contrassegna uno con un effetto nel mondo reale, come un pagamento, così un agente può chiedere prima all'utente. La specifica dice che sono indicative e che gli agenti non devono basarsi soltanto su ciò che un sito dichiara dei propri strumenti.
- **`exposedTo`** permette a un sito di limitare quali origin possono vedere uno strumento, cosa importante se la sua pagina è incorporata in altri siti.
- **Gli eventi** come `ontoolchange` avvisano la pagina quando l'elenco degli strumenti cambia.
- **Permessi.** Il permesso `tools` può essere delegato agli iframe con `allow="tools"`, oppure disattivato con un header `Permissions-Policy`.

La bozza non definisce una schermata di consenso. Questo è lasciato al browser e all'agente. Nella versione che abbiamo letto non ci sono nemmeno attributi dichiarativi nei moduli HTML, quindi gli strumenti si registrano da JavaScript.

## Come appare il codice

Questo è uno schizzo della forma prevista dalla bozza per una pagina di prenotazione di un hotel. Controlli la bozza dell'editor prima di pubblicarlo, perché nomi e tipi di ritorno potrebbero ancora cambiare.

```js [booking-page.js]
const controller = new AbortController();

await document.modelContext.registerTool({
  name: "check_availability",
  description: "Check whether rooms are free between two dates and return the lowest price per night.",
  inputSchema: {
    type: "object",
    properties: {
      checkIn:  { type: "string", format: "date", description: "Arrival date, YYYY-MM-DD" },
      checkOut: { type: "string", format: "date", description: "Departure date, YYYY-MM-DD" },
      guests:   { type: "integer", minimum: 1, default: 2 }
    },
    required: ["checkIn", "checkOut"]
  },
  annotations: { readOnlyHint: true },
  execute: async ({ checkIn, checkOut, guests = 2 }) => {
    const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
    return JSON.stringify(await res.json());
  }
}, { signal: controller.signal });

// Più tardi, quando il widget scompare:
controller.abort();
```

Noti cosa lo strumento non fa. Non prenota nulla. Uno strumento di prenotazione sarebbe uno strumento separato con `consequentialHint: true`, e il normale modulo chiederebbe comunque conferma all'ospite.

## A che punto è il supporto dei browser

- **Chrome** ha rilasciato WebMCP in un'anteprima iniziale e in un origin trial. È il posto in cui sperimentare.
- **Edge** lo offre dietro un flag.
- **Firefox e Safari** non vi si erano impegnati nelle fonti che abbiamo controllato.
- **Agenti IA.** Un audit di maggio 2026 ha riportato che nessuno dei principali agenti ospitati chiamava direttamente questi strumenti nella pagina. La maggior parte degli agenti raggiunge ancora i siti web tramite schermate, clic e server MCP, quindi uno strumento WebMCP non è ancora un modo per essere scoperti da un assistente diffuso.

In breve, vale la pena comprendere e prototipare WebMCP fin da ora, ma non è ancora un canale su cui poter contare per le prenotazioni.

## Cosa potrebbe significare per il sito web di un hotel

Il sito di un hotel ha già i dati di cui un agente avrebbe bisogno: camere, tariffe, date e politiche. Hanno senso tre esperimenti:

1. **Disponibilità in sola lettura.** Esponga `check_availability` con `readOnlyHint: true`, basato sullo stesso motore usato dal modulo di prenotazione, così che la risposta corrisponda a ciò che vedrebbe un ospite.
2. **Domande sulle politiche.** Uno strumento `get_cancellation_policy` che restituisce il testo del suo piano tariffario, con la data dell'ultimo aggiornamento.
3. **Passaggio a una persona.** Uno strumento `request_callback` che apre il suo modulo di contatto con le date già compilate.

Mantenga i passaggi di pagamento e annullamento sulle normali pagine di checkout, dove l'ospite vede il prezzo e clicca per confermare.

## WebMCP e il resto della sua configurazione IA

WebMCP non sostituisce il server MCP che permette a Claude o ChatGPT di leggere i dati della sua struttura. I due risolvono problemi diversi:

| | Server MCP | Strumenti WebMCP |
|---|---|---|
| Dove risiedono gli strumenti | Su un server che Lei gestisce o a cui si collega | Nella scheda del browser del visitatore |
| Chi li chiama | Un client IA come Claude, ChatGPT, Cursor | Un agente in esecuzione in quella pagina |
| Richiede che il visitatore sia sulla Sua pagina | No | Sì |
| Uso tipico in hotel | "Quali prenotazioni arrivano questa settimana?" | "Ci sono camere libere venerdì prossimo?" sul sito di prenotazione |
| Stato (fine 2026) | Disponibile in molti client | Bozza, prima anteprima nei browser |

Per collegare oggi i dati di Little Hotelier a un assistente IA, usi il server MCP descritto nelle [guide alla configurazione di MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Per il lato REST, consulti il [riferimento API di Hotelier Tools](/blog/hotelier-tools-openapi-rest-api-reference).

::callout{type="note" title="Controlli la bozza prima di sviluppare"}
La API WebMCP è ancora in evoluzione. Il documento che abbiamo letto era datato 24 novembre 2026 e rinomina elementi da una bozza all'altra. Rilevi la presenza di `document.modelContext` e `navigator.modelContext`, mantenga funzionante il percorso alternativo senza alcuno strumento e rilegga la specifica prima di ogni rilascio.
::

## Checklist di sicurezza e privacy

- Contrassegni con `readOnlyHint: true` tutto ciò che si limita a leggere dati, e con `consequentialHint: true` tutto ciò che spende denaro o modifica una prenotazione.
- Validi ogni input sul server, non solo nello schema. Un agente può inviare qualsiasi valore.
- Restituisca solo ciò che un ospite può vedere. Non restituisca nomi, numeri di telefono o dati di pagamento di altri ospiti.
- Usi `exposedTo` se la Sua pagina non deve poter essere chiamata da altri siti.
- Registri le chiamate agli strumenti per vedere cosa ha richiesto un agente.

## Riepilogo

- WebMCP è una API del browser in bozza per strumenti IA a livello di pagina, non ancora uno Standard W3C.
- La bozza attuale usa `document.modelContext.registerTool()`; le build più vecchie usavano `navigator.modelContext`.
- Chrome ha un'anteprima iniziale, mentre il resto del mercato dei browser non si è impegnato.
- Per gli hotel, si parta da strumenti di disponibilità e politiche in sola lettura su una pagina di prova, e si mantengano prenotazioni e pagamenti sul normale flusso confermato da una persona.
- Per l'accesso IA ai dati della struttura oggi, si usi un server MCP e, per il software personalizzato, la API REST.
