---
title: "Sei modi per controllare Little Hotelier con AI e codice: dashboard, REST API, MCP, WebMCP, n8n ed estensioni Chrome a confronto"
seoTitle: "Controllare Little Hotelier con l'AI: 6 modi a confronto (2026)"
description: "Sei modi per lavorare con Little Hotelier tramite Hotelier Tools: dashboard, REST API, MCP, n8n, WebMCP ed estensioni Chrome, con i rischi di ciascuno."
date: 2026-11-26
category: ai
tags: [ai, mcp, api, webmcp, n8n, automazione, little hotelier, integrazioni, gestione hotel]
keywords: [controllare little hotelier con ai, little hotelier ai, modi per usare api little hotelier, automazione little hotelier, software hotel strumenti ai, little hotelier mcp webmcp n8n, integrazione ai pms hotel, integrazioni hotelier tools]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Panoramica della dashboard di Hotelier Tools con gli arrivi di oggi, le attività aperte e i collegamenti rapidi ai principali moduli della struttura"
faq:
  - q: "Qual è il modo più semplice per controllare Little Hotelier con l'AI?"
    a: "Collega Claude, ChatGPT o Cursor al server MCP di Hotelier Tools con la tua chiave API, poi fai domande in linguaggio naturale. Inizia con domande di sola lettura, come quali ospiti arrivano domani."
  - q: "Devo essere uno sviluppatore?"
    a: "No per la dashboard, la connessione MCP e i modelli n8n. La REST API e WebMCP richiedono un po' di codice, ma gli esempi di questo sito sono da copiare e adattare."
  - q: "Quale opzione è la più sicura?"
    a: "La dashboard, perché ogni scrittura attende una scheda di approvazione. MCP e l'API eseguono le scritture non appena vengono chiamate, quindi usa chiavi con i soli permessi che ti servono."
  - q: "Il browser di un ospite può usare questi tool?"
    a: "Solo con WebMCP, e solo su una pagina che costruisci e controlli tu. I tool WebMCP vivono nella pagina. Sono uno standard in bozza, quindi per ora consideralo un esperimento."
  - q: "Posso usare più di un metodo alla volta?"
    a: "Sì. Molti team usano la dashboard per il lavoro quotidiano, MCP per le domande, l'API per i report e n8n per le attività programmate. Usa una chiave separata per ciascuno."
---

Oggi non esiste un unico modo di lavorare con il software di un hotel. La stessa domanda, "chi arriva domani e non ha pagato?", può trovare risposta da una persona che naviga nella dashboard, da Claude in una finestra di chat, da uno script che gira ogni mattina o da un workflow n8n che invia l'elenco via email. Ogni metodo si adatta a un lavoro diverso e comporta un rischio diverso. Questo articolo mappa i sei che Hotelier Tools supporta, così puoi scegliere quello giusto per ogni compito.

La versione breve: usa la dashboard per le decisioni, MCP per le domande, la REST API per il codice affidabile, n8n per le programmazioni, WebMCP per i tool sul tuo sito e le estensioni del browser per la schermata di Little Hotelier stessa.

## I sei modi in sintesi

| Metodo | Chi lo usa | Compito tipico | Scritture? | Parti da qui |
|---|---|---|---|---|
| Dashboard | Reception, titolari | Lavoro quotidiano con approvazioni | Sì, con schede di approvazione | [Guida a Hotelier Tools](/blog/little-hotelier-tips) |
| Server MCP | Client AI: Claude, ChatGPT, Cursor, VS Code | Domande e aiuto in più passaggi | Sì, vengono eseguite alla chiamata | [Configurazione MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) |
| REST API | Sviluppatori, fogli di calcolo, dashboard | Report, sincronizzazioni, esportazioni | Sì, vengono eseguite alla chiamata | [Autenticazione API](/blog/hotel-api-authentication-api-keys) |
| n8n | Chiunque si trovi a suo agio con i nodi | Messaggi e report programmati | Solo se aggiungi nodi di scrittura | [Workflow degli arrivi giornalieri](/blog/n8n-daily-arrivals-email-little-hotelier) |
| WebMCP | Sviluppatori con un sito dell'hotel | Tool per un agente sulla tua pagina | Dipende dal tuo codice | [WebMCP spiegato](/blog/webmcp-explained-ai-agents-websites) |
| Estensioni Chrome | Personale che usa Little Hotelier ogni giorno | Piccole correzioni alla schermata di Little Hotelier | No, cambiano la vista | [Estensioni Chrome](/blog/little-hotelier-chrome-extensions) |

## 1. La dashboard

La dashboard è il modo più sicuro di agire. In Hotelier Tools, tutto ciò che cambia una prenotazione, un prezzo o un messaggio a un ospite attende una scheda di approvazione che una persona legge prima che venga eseguito. Usala per il lavoro che richiede giudizio.

## 2. Il server MCP

MCP collega un client AI a Hotelier Tools con la tua chiave. Il client può elencare i tool disponibili, chiamarli e rispondere in linguaggio naturale. È il modo più rapido di fare domande su tutta la struttura: arrivi, tipologie di camera, fatture, posta. Ricorda che fuori dalla dashboard un tool di scrittura viene eseguito non appena l'agente lo chiama. Leggi [l'elenco dei tool](/blog/hotelier-tools-mcp-tools-list) prima di dare accesso in scrittura a un agente.

## 3. La REST API

La REST API è per il codice che deve funzionare sempre allo stesso modo. Ogni endpoint ha uno scopo fisso, un permesso documentato e un codice di errore prevedibile. Si adatta a report, esportazioni e sincronizzazioni. Inizia con [elencare le prenotazioni](/blog/hotel-api-list-reservations-code) e tieni a mente [limiti di frequenza e tentativi](/blog/hotel-api-rate-limits-retries-errors).

## 4. n8n

n8n ti dà programmazioni, diramazioni e notifiche senza scrivere un server. Un'email giornaliera degli arrivi, un riepilogo settimanale dell'occupazione o un avviso Slack per un pagamento fallito sono lavori tipici. Collegati con il nodo HTTP Request, usando una credenziale Header Auth. Leggi [collegare n8n](/blog/n8n-little-hotelier-api-mcp-connect) per la configurazione.

## 5. WebMCP

WebMCP è un'API del browser in bozza che permette a una pagina web di pubblicare i propri tool per un agente in esecuzione nel browser del visitatore. Per un hotel, potrebbe significare "controlla la disponibilità" sul sito di prenotazione. Non è ancora uno standard W3C e il supporto dei browser è iniziale. Usalo come esperimento, mantieni funzionante il normale modulo di prenotazione e non lasciare mai che un tool incassi un pagamento o cancelli una prenotazione senza la conferma di un ospite. La spiegazione completa è in [WebMCP spiegato](/blog/webmcp-explained-ai-agents-websites) e la guida alla scelta è in [WebMCP, MCP o REST: quale usare](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).

## 6. Estensioni Chrome

Le estensioni Chrome di Hotelier Tools cambiano l'aspetto e il comportamento della schermata di Little Hotelier per il personale: calendari compatti, tabelle migliori, layout adatti al tocco e una vista delle commissioni. Non sono un'interfaccia AI. Usale quando il problema è la schermata stessa.

## Quale scegliere?

- **"Chi fa il check-in domani?"** Chiedilo al server MCP, oppure leggi l'elenco degli arrivi nella dashboard.
- **"Mandami quell'elenco ogni mattina."** Usa n8n.
- **"Esporta in un foglio le prenotazioni dell'ultimo trimestre."** Usa la REST API con uno script.
- **"Fai controllare le date agli ospiti sul mio sito."** Costruisci tool WebMCP come esperimento e mantieni il modulo normale.
- **"Il calendario è difficile da leggere su un tablet."** Usa l'estensione Chrome.

## Regole di sicurezza valide per tutti e sei

1. Una chiave per strumento, con il nome dello strumento, così puoi revocarne una sola.
2. Prima i permessi di lettura. Aggiungi le scritture solo per un compito specifico.
3. Tieni i tool di scrittura dietro l'approvazione di una persona, o dentro un workflow che hai testato.
4. Non salvare mai una chiave in un repository e non incollarla in una chat condivisa.

## Riepilogo

- Dashboard per le decisioni, MCP per le domande, REST per il codice affidabile, n8n per le programmazioni, WebMCP per il tuo sito, estensioni per la schermata.
- Usa il permesso più piccolo che fa il lavoro.
- Le scritture fuori dalla dashboard vengono eseguite subito; pianifica di conseguenza.

Prossimo passo: [l'elenco dei tool MCP](/blog/hotelier-tools-mcp-tools-list) e [prompt di esempio per gli assistenti AI](/blog/ai-prompts-little-hotelier-recipes).
