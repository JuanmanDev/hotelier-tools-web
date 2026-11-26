---
title: "MCP Apps spiegato: schermate interattive degli strumenti dentro Claude e altre chat IA"
seoTitle: "MCP Apps spiegato: interfaccia interattiva nelle chat IA (2026)"
description: "MCP Apps permette a uno strumento di mostrare una schermata interattiva nella chat IA. Come funzionano ui://, _meta.ui e la sandbox, e cosa può creare un hotel."
date: 2026-11-25
category: ai
tags: [mcp apps, mcp, ui, claude, chatgpt, agenti ia, software per hotel]
keywords: [mcp apps, mcp apps spiegato, risorsa ui://, text/html;profile=mcp-app, risorsa ui mcp, strumento mcp interattivo, mcp apps claude, mcp apps chatgpt, estensione mcp apps, io.modelcontextprotocol/ui]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-oauth-consent-card.webp
coverAlt: "Scheda di consenso mostrata durante l'accesso MCP in Hotelier Tools, con l'elenco dei permessi richiesti e la scelta Consenti o Nega, usata qui come esempio di una piccola scheda interattiva dentro un flusso di lavoro IA"
faq:
  - q: "Che cosa sono le MCP Apps?"
    a: "MCP Apps è un'estensione ufficiale e facoltativa del Model Context Protocol. Permette a uno strumento di restituire una schermata HTML interattiva, come una tabella, un modulo o un grafico, che l'host IA mostra dentro la chat in un iframe in sandbox."
  - q: "Come collega uno strumento la propria interfaccia?"
    a: "I metadati dello strumento contengono _meta.ui.resourceUri con un indirizzo ui://. Il server serve quell'indirizzo tramite resources/read come text/html;profile=mcp-app. L'host carica l'HTML in un iframe in sandbox e scambia con esso messaggi JSON-RPC tramite postMessage."
  - q: "Tutti i client IA mostrano le MCP Apps?"
    a: "No. Gli host devono negoziare l'estensione. La specifica dice che uno strumento senza supporto dell'host si comporta come uno strumento solo testuale, quindi i server dovrebbero restituire sempre anche una risposta testuale utile. Consulti la documentazione di ciascun client per il supporto attuale."
  - q: "Le MCP Apps sono sicure?"
    a: "La specifica richiede iframe in sandbox, una Content Security Policy costruita a partire dai domini dichiarati dalla risorsa e il blocco delle connessioni verso domini non dichiarati. Le app non dovrebbero dare per scontato che i permessi di fotocamera, microfono o posizione siano concessi."
  - q: "Una MCP App può modificare i miei dati?"
    a: "Può chiamare strumenti, e uno strumento riservato all'app può essere nascosto al modello. Qualsiasi modifica passa comunque dagli strumenti del server, quindi mantenga i controlli di scrittura, le approvazioni e le conferme che userebbe per una normale chiamata a uno strumento."
---

Una MCP App è uno strumento che risponde con una piccola schermata interattiva, non solo con testo. Chieda a un assistente IA gli arrivi di questa settimana e, invece di un paragrafo, otterrà una tabella ordinabile che può filtrare, con pulsanti che richiamano lo stesso server. La schermata viene eseguita dentro la chat, in una sandbox, ed è definita dal server MCP.

Questo articolo spiega come funziona MCP Apps nella specifica, cosa deve costruire uno sviluppatore, quali sono le regole di sicurezza e cosa potrebbe fare un hotel con questa tecnologia. La specifica è recente, quindi controlli la versione attuale prima di costruire qualsiasi cosa.

## Da dove nasce MCP Apps

MCP Apps è nato come proposta (SEP-1865) che ha fuso due iniziative precedenti: il progetto comunitario MCP-UI e l'Apps SDK di OpenAI. Il risultato è un'estensione facoltativa con l'identificatore `io.modelcontextprotocol/ui`. La versione che abbiamo letto è datata **2026-01-26**, e la bozza del repository è ancora in movimento.

Trattandosi di un'estensione, client e server devono accordarsi per usarla. Il client dichiara il supporto durante la configurazione. Se non lo fa, il server dovrebbe ripiegare su una semplice risposta testuale.

## Le tre parti di una MCP App

1. **Uno strumento** che svolge il lavoro, come `list_arrivals`. Come ogni strumento MCP, ha un nome, una descrizione e uno schema di input.
2. **Una risorsa UI** con un indirizzo `ui://`, come `ui://hotel-desk/arrivals`. Il server ne restituisce l'HTML quando l'host lo richiede con `resources/read`.
3. **Un collegamento** tra i due. Il `_meta` dello strumento punta alla risorsa.

Le regole di collegamento della specifica, in breve:

- Il tipo MIME della risorsa è `text/html;profile=mcp-app`. Il contenuto deve essere un documento HTML5 valido, inviato come testo o in base64.
- Lo strumento vi si collega con `_meta.ui.resourceUri`. La vecchia chiave `_meta["ui/resourceUri"]` è deprecata e "will be removed before GA".
- `_meta.ui.visibility` indica chi può vedere lo strumento: `"model"` (l'IA può sceglierlo) e/o `"app"` (la schermata stessa può chiamarlo). L'impostazione predefinita prevede entrambi.
- Gli host non devono offrire uno strumento al modello se non include `"model"`, e devono rifiutare le chiamate di un'app a uno strumento che non include `"app"`.

Una definizione semplificata di strumento appare così:

```json [tool definition]
{
  "name": "list_arrivals",
  "description": "List reservations arriving between two dates, with payment status.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "startDate": { "type": "string", "format": "date" },
      "endDate":   { "type": "string", "format": "date" }
    },
    "required": ["startDate", "endDate"]
  },
  "_meta": {
    "ui": {
      "resourceUri": "ui://hotel-desk/arrivals",
      "visibility": ["model", "app"]
    }
  }
}
```

## Come la schermata dialoga con l'host

L'HTML viene eseguito in un iframe. L'iframe e l'host si scambiano messaggi **JSON-RPC 2.0** tramite `postMessage`. La specifica nomina i messaggi che incontrerà più spesso:

- **Avvio:** la vista invia `ui/initialize`, poi `ui/notifications/initialized`. L'host non deve inviare nulla alla vista prima di aver ricevuto quella notifica.
- **Dati in ingresso:** l'host invia `ui/notifications/tool-input` e poi `ui/notifications/tool-result`. Un `tool-input-partial` facoltativo può trasmettere gli argomenti in streaming mentre stanno ancora arrivando.
- **Chiamate in uscita:** la vista può usare i comandi standard `tools/call` e `resources/read`, oltre a `ui/open-link`, `ui/message`, `ui/request-display-mode` (`inline`, `fullscreen` o `pip`) e `ui/update-model-context`.
- **Dimensioni e chiusura:** `ui/notifications/size-changed` e `ui/resource-teardown`.

Raramente la scriverà a mano. L'SDK ufficiale `@modelcontextprotocol/ext-apps` la incapsula, e la sua documentazione è il punto di partenza.

## Regole di sicurezza su cui può fare affidamento

La specifica è rigorosa sulla sandbox:

- **Iframe in sandbox.** Tutto il contenuto delle viste "MUST be rendered in sandboxed iframes with restricted permissions." Sugli host web, la vista sta dietro un proxy su un'origin diversa.
- **CSP predefinita.** Se la risorsa non ne dichiara una, l'host usa una policy restrittiva: `default-src 'none'`, nessuna connessione di rete (`connect-src 'none'`), e immagini, script e stili solo dalla stessa origin o da `data:` dove elencato.
- **Solo domini dichiarati.** `_meta.ui.csp` può elencare `connectDomains`, `resourceDomains`, `frameDomains` e `baseUriDomains`. Tutto ciò che non è dichiarato viene bloccato, e gli host non devono allentare la policy.
- **Permessi.** `_meta.ui.permissions` può richiedere `camera`, `microphone`, `geolocation` o `clipboardWrite`. Gli host possono concederli, e le app non dovrebbero darlo per scontato.

Legga il resto della sezione sulla sicurezza della specifica prima di pubblicare un'app pubblica. Chiede inoltre agli host di limitare l'uso di CPU e memoria da parte delle viste.

## Cosa potrebbe costruire un hotel

Una MCP App ha senso quando una tabella, un modulo o un calendario sono più chiari di un paragrafo. Buoni candidati per un hotel:

- **Tabellone degli arrivi.** `list_arrivals` restituisce una tabella con badge di stato. I pulsanti possono chiamare `send_invoice` solo se il server lo consente alle app.
- **Calendario della disponibilità.** Una griglia mensile dell'occupazione, con uno strumento in sola lettura dietro.
- **Verifica fattura.** Una scheda per una singola prenotazione che mostra se esiste una fattura e perché non ne può ancora essere emessa una.

Mantenga le scritture dietro conferma. Un pulsante dell'app che modifica una prenotazione dovrebbe passare per lo stesso passaggio di proposta e applicazione che il server MCP di Hotelier Tools usa per le modifiche, così che un ospite non riceva mai un'email per errore.

## Quali client la supportano?

Non abbiamo potuto confermare il supporto attuale di ogni client. Gli esempi della specifica indicano Claude Desktop come host. L'Apps SDK di OpenAI è stato una delle fonti dell'estensione, ma nel materiale che abbiamo controllato non abbiamo trovato una dichiarazione definitiva sul supporto attuale di ChatGPT per MCP Apps. Prima di fare affidamento su un'app, la provi nel client che il personale della Sua struttura usa davvero, e si assicuri che la sola risposta testuale sia comunque utile.

## Il rapporto con il server MCP di Hotelier Tools

Il server MCP di Hotelier Tools offre oggi a Claude, ChatGPT, Cursor e VS Code più di 100 strumenti per hotel come testo e risultati strutturati. Hotelier Tools non ha annunciato schermate MCP App interattive. Se desidera la configurazione funzionante adesso, segua [la guida alla configurazione di MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) e consulti [che cos'è un server MCP](/blog/what-is-mcp-server-hotels) se i termini Le sono nuovi.

::prompt{label="Claude"}
Mostrami gli arrivi di questa settimana come tabella ordinabile, con lo stato del pagamento.
::

::screenshot{src="/images/blog/demo/en/mcp-setup-demo-live.jpg" alt="Pagina di configurazione MCP della demo Hotelier Tools: spiegazione Che cos'è MCP? e schede di configurazione per Claude Desktop, VS Code, Cursor e Custom / SDK" caption="Scegli la scheda del tuo client e copia la configurazione. La demo mostra un indirizzo di esempio; usa il tuo." path="/developer/mcp-setup" width="1568" height="744"}
::

::callout{type="tip" title="Mantenga sempre la risposta testuale"}
Non tutti gli host mostrano le app. Restituisca un breve riepilogo testuale in ogni risultato di uno strumento, così che la risposta funzioni anche in un client che mostra solo testo.
::

## Riepilogo

- MCP Apps è un'estensione MCP ufficiale e facoltativa (`io.modelcontextprotocol/ui`, versione della specifica 2026-01-26) per schermate interattive degli strumenti.
- Uno strumento punta a una risorsa `ui://` tramite `_meta.ui.resourceUri`. La risorsa viene servita come `text/html;profile=mcp-app`.
- La schermata viene eseguita in un iframe in sandbox e dialoga con l'host tramite JSON-RPC su `postMessage`.
- I domini CSP dichiarati sono l'unico accesso di rete consentito. I permessi sono richieste, non garanzie.
- Restituisca sempre anche una risposta testuale e mantenga le scritture dietro gli stessi controlli di qualsiasi altro strumento.
