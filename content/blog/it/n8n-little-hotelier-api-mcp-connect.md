---
title: "Collegare n8n a Little Hotelier: REST API, server MCP e una configurazione sicura (con esempi)"
seoTitle: "Collegare n8n a Little Hotelier: API e MCP (2026)"
description: "Collega n8n a Little Hotelier con la REST API o il server MCP di Hotelier Tools: credenziali, chiamata di prova, tentativi, paginazione e configurazione sicura."
date: 2026-11-26
category: api
tags: [n8n, mcp, api, automazione, little hotelier, integrazioni, sviluppatori, no-code]
keywords: [n8n little hotelier api, collegare n8n pms hotel, n8n server mcp hotel, integrazione n8n little hotelier, little hotelier n8n, connessione api hotel n8n, n8n mcp client tool, configurazione hotelier tools n8n]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Pagina di configurazione MCP in Hotelier Tools con l'indirizzo del server, il segnaposto della chiave Bearer e le schede di configurazione del client per collegare un client AI"
faq:
  - q: "n8n può collegarsi direttamente a Little Hotelier?"
    a: "Little Hotelier non offre un'API pubblica ai proprietari delle strutture. n8n si collega tramite la REST API di Hotelier Tools o il suo server MCP, usando la tua chiave API di Hotelier Tools, che agisce sulla tua struttura Little Hotelier con i tuoi permessi."
  - q: "Qual è la differenza tra la connessione REST e quella MCP in n8n?"
    a: "La connessione REST usa il nodo HTTP Request e gli endpoint fissi che scegli tu, quindi il workflow è prevedibile. La connessione MCP lascia che un agente AI dentro n8n scelga i tool. Usa REST per le attività programmate e MCP per i flussi in stile agente che rivedi con attenzione."
  - q: "Dove metto la chiave API in n8n?"
    a: "In una credenziale Header Auth con il nome Authorization e il valore Bearer htk_... Riusa quella credenziale in ogni nodo HTTP Request, così cambi la chiave in un solo punto."
  - q: "Un agente n8n può fare modifiche in Little Hotelier?"
    a: "Sì, se la chiave ha permessi di scrittura e l'agente chiama un tool di scrittura. I tool di scrittura vengono eseguiti non appena vengono chiamati, senza scheda di approvazione, quindi tieni gli agenti sui tool di lettura a meno che una persona riveda ogni passaggio."
  - q: "Come provo prima la connessione?"
    a: "Chiama GET /account/context con un nodo HTTP Request. Restituisce come chi agisce la chiave e se l'account è in regola, e non richiede altri dati."
---

n8n è lo strumento a cui si rivolgono molti team alberghieri quando vogliono automatizzare senza uno sviluppatore a disposizione: una programmazione, qualche nodo e un'email o un foglio di calcolo alla fine. Questa guida mostra come collegare n8n a Little Hotelier tramite Hotelier Tools, con la REST API per attività programmate prevedibili oppure con il server MCP per flussi in stile agente. Copre le credenziali, una prima chiamata di prova, i tentativi ripetuti e gli errori che causano fallimenti silenziosi.

Leggi prima [autenticazione API](/blog/hotel-api-authentication-api-keys) per creare una chiave. Little Hotelier stesso non offre un'API ai proprietari, quindi questa è la strada da usare. Per il contesto vedi [Little Hotelier ha un'API?](/blog/little-hotelier-api).

## Scegli REST o MCP

| | REST con HTTP Request | MCP con un nodo client MCP |
|---|---|---|
| Ideale per | Programmazioni, report, sincronizzazione con un foglio o un database | Un agente che risponde a domande o sceglie i passaggi |
| Chi decide le chiamate | Tu, nel workflow | L'agente, tra i tool offerti dal server |
| Prevedibilità | Alta: stesso endpoint, stessi campi | Più bassa: l'agente può scegliere tool diversi |
| Rischio di scrittura | Controlli tu ogni scrittura | Le scritture vengono eseguite non appena l'agente le chiama |
| Inizia con | [Elencare le prenotazioni](/blog/hotel-api-list-reservations-code) | [L'elenco dei tool](/blog/hotelier-tools-mcp-tools-list) |

Inizia con REST. Aggiungi MCP quando sai a quali domande vuoi che risponda un agente.

## Opzione 1: REST con il nodo HTTP Request

### Crea la credenziale

In n8n crea una credenziale **Header Auth** chiamata `Hotelier Tools`:

- Nome dell'header: `Authorization`
- Valore dell'header: `Bearer htk_YOUR_KEY`

Ogni nodo HTTP Request usa questa credenziale. Se la chiave cambia, aggiorni un solo punto.

### Prova con l'endpoint dell'account

Aggiungi un nodo **HTTP Request** con:

- Metodo: `GET`
- URL: `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication: Generic Credential Type, Header Auth, `Hotelier Tools`

Eseguilo. Una risposta sana dice come chi agisce la chiave. Se ricevi 401, il valore dell'header è sbagliato. Se ricevi 403, alla chiave manca un permesso per il passaggio successivo.

### Chiama l'endpoint delle prenotazioni

Usa `GET /reservations` con `startDate` e `endDate` nei parametri di query, come mostrato in [il workflow n8n degli arrivi](/blog/n8n-daily-arrivals-email-little-hotelier). Tieni la finestra breve. L'endpoint restituisce fino a 100 righe per chiamata e le righe sono in `data`.

### Rendi il nodo tollerante agli intoppi

Nel nodo HTTP Request apri **Settings** e imposta:

- **Retry On Fail:** attivo, tre tentativi, a 60 secondi l'uno dall'altro
- **Continue On Fail:** solo se un nodo successivo controlla gli errori, altrimenti lascialo disattivato

Riprova liberamente le letture. Non aggiungere tentativi ripetuti a un nodo che crea una prenotazione o invia un messaggio, perché un nuovo tentativo può duplicare l'azione. [La guida a limiti di frequenza e tentativi](/blog/hotel-api-rate-limits-retries-errors) spiega il caso `create_uncertain`.

### Dividi i periodi lunghi in un nodo Loop

Per estrarre un mese, usa un nodo **Split In Batches** o **Loop Over Items** con un elenco di finestre settimanali e un breve nodo **Wait** tra le chiamate. L'API consente 100 richieste al minuto per IP, quindi una chiamata per finestra resta comodamente entro il limite.

Ecco un nodo Code che costruisce le finestre, che puoi incollare prima del ciclo:

```js [Code node: weekly windows]
// Produces one item per 7-day window starting from a date, for a month or more.
const start = new Date($json.startDate + 'T00:00:00Z');
const weeks = Number($json.weeks ?? 4);
const items = [];
for (let i = 0; i < weeks; i++) {
  const s = new Date(start); s.setUTCDate(s.getUTCDate() + i * 7);
  const e = new Date(s);     e.setUTCDate(e.getUTCDate() + 7);
  items.push({ json: {
    startDate: s.toISOString().slice(0, 10),
    endDate: e.toISOString().slice(0, 10),
  }});
}
return items;
```

Associa `startDate` e `endDate` di ogni elemento ai parametri di query del nodo HTTP Request.

## Opzione 2: MCP in n8n

Le versioni recenti di n8n includono un nodo client MCP. Le etichette esatte cambiano da una versione all'altra, quindi controlla la documentazione della tua versione per il nodo MCP Client Tool. Le impostazioni che ti servono sono le stesse ovunque:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Transport:** HTTP streamable (la pagina di configurazione MCP mostra il valore attuale)
- **Authentication:** un header chiamato `Authorization` con `Bearer htk_YOUR_KEY`

Collegalo a un nodo AI Agent e dai all'agente un'istruzione chiara, per esempio: "Rispondi a domande su arrivi e camere. Usa solo tool di lettura. Non modificare mai una prenotazione."

::callout{type="warning" title="I tool di scrittura vengono eseguiti senza scheda di approvazione"}
Dentro la dashboard di Hotelier Tools, una modifica attende l'approvazione di una persona. Tramite MCP, un tool di scrittura viene eseguito non appena l'agente lo chiama. Dai all'agente una chiave con soli permessi di lettura, a meno che una persona riveda ogni passaggio prima che l'agente agisca.
::

## Checklist di sicurezza

- Tieni la chiave in una credenziale, mai nei parametri dei nodi o nelle note.
- Crea una chiave per n8n e chiamala `n8n-production`, così puoi revocarla da sola.
- Dai a quella chiave solo i permessi di cui i workflow hanno bisogno.
- Usa una chiave separata per i test, con una struttura di prova se ne hai una.
- Esporta i workflow senza credenziali e controlla qualsiasi esportazione prima di condividerla.

## Risoluzione dei problemi

- **Il nodo funziona nell'editor ma non in programmazione.** Controlla il fuso orario del workflow e che il workflow sia attivo.
- **Risultati vuoti.** Stampa una volta la risposta completa e controlla la finestra di date e il filtro `status`.
- **Errori che non sai spiegare.** Leggi `data.code` nel corpo della risposta. È più affidabile del messaggio.

## Riepilogo

- Usa credenziali Header Auth con `Authorization: Bearer htk_...`.
- Prova con `GET /account/context` prima di qualsiasi altra cosa.
- Usa REST per il lavoro programmato e riprova solo le letture.
- Usa MCP per gli agenti, con permessi di lettura a meno che una persona approvi ogni scrittura.

Prossimo passo: [il workflow degli arrivi giornalieri](/blog/n8n-daily-arrivals-email-little-hotelier), oppure [l'elenco completo dei tool MCP](/blog/hotelier-tools-mcp-tools-list).
