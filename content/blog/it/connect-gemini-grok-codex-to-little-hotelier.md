---
title: "Come collegare Gemini, Grok o Codex a Little Hotelier: cosa permette ciascuno"
seoTitle: "Collegare Gemini, Grok o Codex a Little Hotelier (MCP)"
description: "Collega Codex, Grok o Antigravity di Google al tuo hotel su Little Hotelier: cosa permette ogni app, i passaggi, l'accesso in sola lettura e i limiti."
date: 2026-12-28
category: ai
tags: [gemini, grok, codex, antigravity, mcp, little hotelier]
keywords: [collegare gemini a little hotelier, collegare grok a little hotelier, codex little hotelier, antigravity mcp, connettore personalizzato grok, codex mcp, gemini mcp hotel, server mcp little hotelier]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/developer-portal.webp
coverAlt: "Portale sviluppatori di Hotelier Tools con quattro schede: REST API e Swagger, Configurazione MCP, Chiavi API e metodi LH, e la sezione Autenticazione in basso"
faq:
  - q: "Posso collegare l'app Gemini a Little Hotelier fuori dagli Stati Uniti?"
    a: "Non ancora. Al 26 dicembre 2026, la guida di Google indica che le app personalizzate su Gemini richiedono di trovarsi negli Stati Uniti, essere maggiorenni, usare un account Google personale e avere la cronologia delle attività attiva, e funzionano solo in inglese. L'altra strada di Google, Antigravity, include invece la Spagna tra i paesi supportati."
  - q: "Gemini CLI funziona ancora?"
    a: "Solo per alcuni utenti. Dal 18 giugno 2026 Google non supporta più gli account gratuiti né Google AI Pro e Ultra su Gemini CLI: li ha spostati su Antigravity CLI. Gemini CLI rimane per le licenze aziendali di Gemini Code Assist e per le chiavi API a pagamento."
  - q: "Avete testato questi collegamenti?"
    a: "Uno sì: il 26 dicembre 2026 abbiamo collegato Grok da terminale, con una chiave, alla demo pubblica e ha risposto indicando chi arrivava e chi doveva ancora pagare. Non abbiamo testato Codex, Antigravity, grok.com né l'accesso tramite browser: quei passaggi arrivano dalla documentazione ufficiale di ciascuna azienda."
  - q: "Grok o Codex possono modificare le mie prenotazioni su Little Hotelier?"
    a: "Con Accesso completo sì: note, check-in, prezzi e altro, e la modifica avviene appena l'IA chiama lo strumento. Con Sola lettura, no. Rimborsare pagamenti, emettere fatture, creare link di pagamento e inviare il indagine INE sull'occupazione (per gli hotel in Spagna) sono bloccati per impostazione predefinita per qualsiasi IA esterna."
  - q: "Si tratta di un'integrazione ufficiale di Little Hotelier, Google, Grok o OpenAI?"
    a: "No. Hotelier Tools è un prodotto indipendente senza alcun legame con nessuna di queste aziende. Usa MCP, uno standard aperto supportato da queste app per collegare server esterni."
---

Se il tuo hotel usa Little Hotelier, sì: puoi fare domande sulle tue prenotazioni da Codex, da Grok e da Antigravity, lo strumento di Google che utilizza Gemini. Il collegamento passa da Hotelier Tools: inserisci nella tua IA l'indirizzo `https://dashboard.hotelier.tools/api/mcp`, accedi e selezioni **Sola lettura**. L'eccezione è l'app Gemini, su smartphone e su gemini.google.com: Google permette di aggiungere server propri solo negli Stati Uniti e in inglese.

Questo passaggio intermedio serve perché Little Hotelier non offre un proprio server MCP (a ottobre 2026). Se MCP ti sembra la targa di un'auto, leggi prima [cos'è un server MCP](/blog/what-is-mcp-server-hotels) e poi torna qui.

::callout{type="info" title="Cosa abbiamo verificato e cosa no"}
Il 26 dicembre 2026 abbiamo letto la documentazione ufficiale di Google, Grok e OpenAI e l'abbiamo confrontata con ciò che il nostro server supporta. Lo stesso giorno abbiamo collegato **Grok da terminale, con una chiave,** alla nostra demo pubblica: gli abbiamo chiesto chi arrivava e chi doveva ancora pagare, e ha risposto in circa 25 secondi. **Non abbiamo testato Codex, Antigravity, grok.com né l'accesso tramite browser.** I nomi dei menu seguono quella documentazione e possono cambiare.
::

## Cosa cambia alla reception

Senza collegamento, il lavoro lo fai tu. Apri Little Hotelier, guardi gli arrivi, apri ogni prenotazione per controllare il saldo e la camera e, se vuoi farti aiutare dall'IA, copi l'elenco e lo incolli nella chat. Dieci minuti dopo entra una nuova prenotazione e il tuo elenco è già vecchio.

Con il collegamento, è l'IA a recuperare quei dati quando glielo chiedi. Non esporti nulla e non incolli nulla, e la risposta arriva da Little Hotelier, con al massimo qualche minuto di ritardo sulle liste del giorno.

## Quale IA conviene usare?

| App | Piano richiesto, secondo la documentazione | Chiede conferma prima di modificare qualcosa? |
|---|---|---|
| **Codex** (app desktop di ChatGPT, terminale o editor) | Terminale ed editor: Plus e superiori. App desktop: anche Free e Go, con il rilascio graduale | Dipende da come lo configuri |
| **Grok** su grok.com | Tutti gli utenti. In Business ed Enterprise lo aggiunge prima un amministratore | La pagina dei connettori non lo specifica |
| **Grok** da terminale | La pagina MCP non lo specifica | Per impostazione predefinita, un filtro automatico decide cosa passa |
| **Antigravity** (Google) | Ha piani gratuiti e a pagamento. La Spagna è nella lista dei paesi | Sì, per impostazione predefinita |
| **Gemini CLI** | Licenze aziendali o chiavi a pagamento | Sì, per impostazione predefinita |
| **App Gemini** | Stati Uniti, inglese e account personale | Sì, secondo Google |

Fonti, verificate il 26 dicembre 2026: [piani Codex](https://learn.chatgpt.com/docs/pricing), [connettori Grok](https://docs.grok.com/grok/connectors), [permessi Grok da terminale](https://docs.grok.com/build/features/permissions), [MCP in Antigravity](https://antigravity.google/docs/mcp), [Gemini CLI](https://github.com/google-gemini/gemini-cli) e [app personalizzate Gemini](https://support.google.com/gemini/answer/17209137?hl=en).

In breve:

- **Usi già Grok nel browser:** è la strada più corta, un solo modulo e un solo indirizzo.
- **Usi già l'app desktop di ChatGPT:** prova Codex dalle impostazioni, senza bisogno del terminale.
- **Usi Gemini o preferisci restare con Google:** Antigravity, sul tuo computer.
- **Per te è indifferente:** inizia da Claude o ChatGPT. Codex e Antigravity sono nati per programmatori, e a volte si nota.

## Prima di iniziare

### L'indirizzo del server

Ti servono tre cose:

1. **Little Hotelier collegato** in Hotelier Tools, nella sezione **Credenziali** (`/credentials`).
2. **Un account con accesso API.** Per impostazione predefinita ce l'hanno Proprietario, Amministratore e Responsabile. Il ruolo Reception no.
3. **L'indirizzo del server**, uguale per tutte le app: `https://dashboard.hotelier.tools/api/mcp`

Lo trovi anche nel menu, sotto **API e MCP → Configurazione MCP** (`/developer/mcp-setup`). Il collegamento MCP è in beta.

### Accesso in sola lettura e scadenza

La prima volta che la tua IA si collega, nel browser si apre una pagina di Hotelier Tools: **Autorizza l'accesso MCP**. È la schermata più importante di tutta la procedura.

1. Accedi con il tuo account Hotelier Tools.
2. Se gestisci più strutture, scegline una sotto **Struttura**. Ogni collegamento vale per una sola struttura.
3. Sotto **Cosa può fare**, seleziona **Sola lettura**. Attenzione: all'inizio è selezionato **Accesso completo**.
4. Sotto **Scade dopo**, scegli 30, 90, 180 o 365 giorni.
5. Premi **Consenti l'accesso**.

Perché tanta insistenza sulla Sola lettura? Nella dashboard di Hotelier Tools, ogni modifica proposta dall'IA aspetta il tuo clic. Fuori dalla dashboard quella scheda di conferma non esiste: se Grok o Codex chiamano uno strumento che scrive, la modifica viene eseguita. L'unico freno è la richiesta di conferma della tua app e, come mostra la tabella, non tutte chiedono allo stesso modo.

Due dettagli. Sola lettura limita questo collegamento, non il tuo accesso a Little Hotelier. E non si può cambiare in seguito: se un giorno vorrai l'Accesso completo, dovrai creare un altro collegamento.

### Accedere dal browser o usare una chiave

Accedere tramite browser è il modo più semplice. L'alternativa è una chiave API: torna utile quando l'app non riesce ad aprire o completare bene quella finestra, ed è così che abbiamo testato Grok.

1. Apri **API e MCP → Chiavi API** (`/developer/api-keys`).
2. Sotto **Genera una nuova chiave**, scrivi un nome che riconoscerai, come `codex-front-desk`.
3. Seleziona **Sola lettura**, scegli **Scade dopo** e premi **Genera chiave**.
4. Copiala subito: non verrà mostrata di nuovo. Inizia con `htk_`.

Trattala come il passe-partout dell'hotel. Non incollarla in una chat e non inviarla su WhatsApp.

## Come collegare Gemini a Little Hotelier

### Si può fare con l'app Gemini?

Solo se ti trovi negli Stati Uniti, quindi non dalla Spagna né dal resto d'Europa. Google consente di aggiungere una “app personalizzata” con l'indirizzo di un server MCP, ma [la sua pagina di assistenza](https://support.google.com/gemini/answer/17209137?hl=en) richiede di trovarsi negli Stati Uniti, avere più di 18 anni, accedere con un account personale (gli account di lavoro non valgono) e avere la cronologia delle attività attiva. Inoltre funziona solo in inglese.

Se il tuo hotel si trova negli Stati Uniti, il percorso è gemini.google.com, **Settings → Connected Apps → Add a custom app**, poi incolli l'indirizzo.

### Antigravity, passo dopo passo sul computer

[Antigravity](https://antigravity.google/docs/mcp) è la piattaforma di agenti di Google. Funziona su Windows, macOS e Linux. La sua app mobile non è disponibile nello Spazio Economico Europeo, quindi fai questa procedura da computer.

1. Nella barra laterale, apri **Plugins → Installed** e cerca **MCP Servers**.
2. Se non vedi questa sezione, vai su **Settings → General → Interface Layout** e scegli **Software Engineering**. La vista **Knowledge Work** la nasconde.
3. Premi **Add MCP Server** (**+**), poi **+ Custom**.
4. In **Server URL**, incolla `https://dashboard.hotelier.tools/api/mcp` e premi **Continue**.
5. Chiamalo `hotelier-tools`, lascia **OAuth client** su **Automatic** e premi **Add**.
6. Premi **Authenticate**. Nel browser, seleziona **Sola lettura** e premi **Consenti l'accesso**.
7. Copia il codice che compare e incollalo in **Enter authorization code**. Fai in fretta: il nostro codice dura un minuto. Premi **Submit**.

Per impostazione predefinita, Antigravity ti chiede il permesso prima di usare qualsiasi strumento di un server MCP. Lascialo così.

### Antigravity da terminale

Se preferisci la finestra nera, il comando è `agy`. Con una chiave:

```bash [Terminale]
agy mcp add --type http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Per accedere senza chiave, togli la parte `-H "…"`, apri `agy`, digita `/mcp`, scegli il server e premi **Authenticate**. Se salvi la chiave, resta scritta in un file sul tuo computer (`~/.gemini/config/mcp_config.json`). Un motivo in più per crearla in sola lettura.

### Gemini CLI: solo per le aziende

Molte guide rimandano ancora a Gemini CLI. Google ha [annunciato il cambiamento](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) a maggio 2026: dal 18 giugno 2026 non funziona più con gli account gratuiti né con Google AI Pro e Ultra. Continua a funzionare per le licenze Gemini Code Assist Standard ed Enterprise e per le chiavi API a pagamento.

Se rientri in questo caso, la configurazione è in [Claude Code, Cursor, VS Code e Gemini CLI](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Non copiare quel file così com'è in Antigravity: Gemini CLI usa `httpUrl`, mentre Antigravity usa `serverUrl`.

## Come collegare Codex a Little Hotelier

Codex è l'agente di OpenAI. Secondo [la sua documentazione](https://learn.chatgpt.com/docs/extend/mcp), l'app desktop di ChatGPT, il terminale e l'estensione per editor condividono lo stesso elenco di server: lo configuri in uno e funziona in tutti e tre.

### Nell'app desktop

1. Apri **Settings → MCP servers** e premi **Add server**.
2. Scrivi `hotelier-tools`, scegli **Streamable HTTP** e incolla `https://dashboard.hotelier.tools/api/mcp`.
3. Salva e premi **Restart**.
4. Nell'elenco, premi **Authenticate**. Nella pagina di Hotelier Tools, seleziona **Sola lettura** e premi **Consenti l'accesso**.
5. Nella casella di testo, scrivi `/mcp` per verificare che sia collegato.

### Da terminale

```bash [Terminale]
codex mcp add hotelier-tools --url https://dashboard.hotelier.tools/api/mcp
codex mcp login hotelier-tools
```

Il secondo comando apre il browser: seleziona **Sola lettura** e premi **Consenti l'accesso**. Se l'accesso non si conclude mai, usa una chiave. Salvala in una variabile chiamata `HT_API_KEY` (su Windows, `setx HT_API_KEY "htk_YOUR_API_KEY"`; su macOS, `export HT_API_KEY="htk_YOUR_API_KEY"` dentro `~/.zshrc`), apri un nuovo terminale e modifica il file di configurazione:

```toml [~/.codex/config.toml]
[mcp_servers.hotelier-tools]
url = "https://dashboard.hotelier.tools/api/mcp"
bearer_token_env_var = "HT_API_KEY"
default_tools_approval_mode = "writes"
```

L'ultima riga fa sì che Codex chieda conferma prima di usare qualsiasi strumento che non sia contrassegnato come sola lettura. In Hotelier Tools, gli strumenti che si limitano a leggere hanno quel contrassegno.

## Come collegare Grok a Little Hotelier

### Su grok.com

[La documentazione di Grok](https://docs.grok.com/grok/connectors) indica che i connettori sono disponibili per tutti gli utenti e che puoi collegare il tuo server MCP:

1. Vai su [grok.com/connectors](https://grok.com/connectors).
2. Premi **New Connector** e scegli **Custom**.
3. Incolla `https://dashboard.hotelier.tools/api/mcp` e completa l'accesso richiesto.
4. Nella pagina di Hotelier Tools, seleziona **Sola lettura** e premi **Consenti l'accesso**.

In Grok Business ed Enterprise, [un amministratore lo aggiunge prima](https://docs.grok.com/grok/connector-management) con **+ Add Connector → Other**. Poi ogni persona collega il proprio account.

Quella pagina non dice se Grok chieda conferma prima di modificare qualcosa su un server aggiunto da te. Finché non lo verifichi di persona, collegalo solo in **Sola lettura**.

### Da terminale

Grok ha anche una versione da terminale, [Grok Build](https://docs.grok.com/build/features/mcp-servers):

```bash [Terminale]
grok mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

La prima volta che lo usi si apre il browser per farti accedere. Seleziona **Sola lettura**, come prima.

Con una chiave, che è il modo in cui l'abbiamo testato, il comando è questo (assicurati che la chiave sia in sola lettura):

```bash [Terminale]
grok mcp add --transport http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

`grok mcp doctor hotelier-tools` ti dice cosa non va, se c'è un problema. La chiave viene salvata in `~/.grok/config.toml`, quindi non condividere quel file.

Qui la modalità predefinita è automatica: un filtro approva ciò che ritiene sicuro. Per fargli chiedere conferma, aggiungi `permission_mode = "ask"` nella sezione `[ui]` di `~/.grok/config.toml`.

## Claude e ChatGPT

Questi due hanno le loro guide dedicate, con ogni schermata spiegata: [collegare Claude a Little Hotelier](/blog/connect-claude-to-little-hotelier) e [collegare ChatGPT a Little Hotelier](/blog/connect-chatgpt-to-little-hotelier). In ChatGPT, quello che puoi fare dipende dal tuo piano.

## La tua prima domanda

Inizia da qualcosa di cui conosci già la risposta. Così verifichi il collegamento e, già che ci sei, controlli se l'IA sa fare i conti.

::prompt{label="Codex, Grok o Antigravity"}
Usando Hotelier Tools, chi arriva domani? Dammi una tabella con ospite, notti, camera assegnata e importo ancora da pagare. Metti per primi quelli a cui manca qualcosa e dimmi quale data hai controllato.
::

Un esempio inventato dall'Hostal Tres Limones, che non esiste nemmeno lui:

| Ospite | Notti | Camera | Da pagare |
|---|---|---|---|
| Kenji Tanaka | 3 | Non assegnata | 186 € |
| Sophie Laurent | 1 | 7 | 62 € |
| Marta Ibáñez | 2 | 4 | 0 € |

Marta è a posto. Sophie deve 62 €. A Kenji mancano sia la camera sia il pagamento, ed è meglio saperlo oggi piuttosto che domani con la valigia al banco. In totale ci sono 248 € da incassare.

L'IA te lo segnala, ma non assegna la camera: non ha uno strumento per farlo. Lo fai tu su Little Hotelier. Le prime volte confronta la tabella con **Liste del giorno** (`/daily`).

Quando funziona, trovi altre domande in [25 prompt per una giornata alla reception](/blog/ai-prompts-little-hotelier-recipes).

## Cosa può fare e cosa non può fare un'IA esterna

Con **Sola lettura** vede quello che vedi tu: prenotazioni, saldi, fatture, prezzi, problemi. Non modifica nulla.

Con **Accesso completo** può, tra le altre cose, aggiungere note interne, fare il check-in o il check-out degli ospiti e scrivere i prezzi su Little Hotelier. Prima di arrivare a quel punto, leggi [come configurare Little Hotelier con la tua IA](/blog/configure-little-hotelier-with-ai).

In nessuno dei due casi può rimborsare pagamenti, emettere o reinviare una fattura, creare un link di pagamento, invitare qualcuno nel team o inviare l'indagine INE (l'indagine ufficiale sull'occupazione, per gli hotel in Spagna). Queste azioni sono bloccate per impostazione predefinita per qualsiasi IA esterna.

### Dove finiscono i dati dei tuoi ospiti?

All'azienda che gestisce l'IA che usi. Nomi, date e importi entrano nella conversazione e vengono trattati da Google, Grok o OpenAI secondo i termini del tuo piano. Controlla se il tuo piano usa le conversazioni per addestrare i modelli e disattiva quell'opzione, se puoi. Il tuo hotel resta comunque responsabile di quei dati, quindi chiedi solo ciò che ti serve.

## Se non riesce a collegarsi

| Cosa vedi | Causa probabile | Cosa fare |
|---|---|---|
| Errore 401 | L'accesso è scaduto o è stato revocato, oppure la chiave è stata copiata male | Collegati di nuovo o genera un'altra chiave |
| “No Little Hotelier credentials configured” | Little Hotelier non è ancora collegato | Collegalo in **Credenziali** (`/credentials`) |
| Errore 403 `api_access_not_allowed` | Il tuo ruolo non ha accesso API | Chiedilo al proprietario |
| Errore 403 `permission_denied` | Al tuo ruolo manca il permesso per quella specifica operazione | Chiedilo al proprietario |
| Errore 423 `lh_frozen` | L'accesso a Little Hotelier è in pausa dopo tentativi falliti | Controlla nome utente e password in **Credenziali** prima di riprovare |
| `key_read_only` | L'IA ha provato a modificare qualcosa con accesso in Sola lettura | Nulla: ha funzionato |
| Antigravity rifiuta il codice | È passato più di un minuto | Premi **Authenticate** e incollalo più velocemente |
| Antigravity non accetta `httpUrl` | Hai copiato la configurazione di Gemini CLI | Cambialo in `serverUrl` |
| L'accesso non si conclude mai | L'app e il browser non vanno d'accordo | Usa una chiave in sola lettura |

Per interrompere l'accesso, apri **API e MCP → Chiavi API** e premi **Revoca** sotto **Chiavi attive**. Tutto ciò che l'IA ha già letto rimane in quella conversazione.

::callout{type="info" title="Strumento indipendente"}
Hotelier Tools non è affiliato a Little Hotelier, SiteMinder, Google, Grok o OpenAI, né è approvato da loro. Si collega utilizzando le credenziali Little Hotelier della tua struttura.
::

Puoi iniziare con Hotelier Tools **gratis, senza carta**: [crea il tuo account](https://dashboard.hotelier.tools/register), oppure guarda prima la [demo aperta](https://demo.hotelier.tools), senza registrazione.

## In sintesi

- **Codex** e **Grok** accettano il tuo server MCP, con accesso dal browser o con una chiave. L'indirizzo è `https://dashboard.hotelier.tools/api/mcp`.
- Con **Google**, la strada fuori dagli Stati Uniti è **Antigravity** (la Spagna è nella lista dei paesi; controlla il tuo). L'app Gemini lo permette solo negli Stati Uniti, e Gemini CLI ora è riservato ad aziende e chiavi a pagamento.
- Abbiamo testato Grok da terminale, con una chiave, sulla demo. Gli altri passaggi arrivano dalla documentazione ufficiale, verificata il 26 dicembre 2026.
- Seleziona **Sola lettura** quando autorizzi: fuori dalla dashboard, Hotelier Tools non chiede conferma per le modifiche. Se non la chiede nemmeno la tua app, vengono applicate subito.
- Prima domanda: chi arriva domani, chi deve ancora pagare e chi non ha ancora una camera.
