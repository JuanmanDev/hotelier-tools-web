---
title: "Autenticazione API di Hotelier Tools: creare, conservare e ruotare una chiave API (con curl, Node e Python)"
seoTitle: "Autenticazione API e chiavi API di Hotelier Tools (2026)"
description: "Come creare una chiave API htk_, inviarla come token Bearer, conservarla, ruotarla e gestire gli errori 401 e 403. Esempi in curl, Node.js e Python."
date: 2026-11-26
category: api
tags: [api, autenticazione, chiave api, bearer token, little hotelier, sicurezza, sviluppatori]
keywords: [chiave api hotelier tools, chiave api little hotelier, autenticazione api hotel, bearer token api hotel, chiave api htk, autenticazione api little hotelier, sicurezza api hotel, ruotare chiave api hotel]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "Pagina delle chiavi API in Hotelier Tools con il modulo Genera una nuova chiave, un campo nome, il pulsante Genera chiave e una chiave attiva in elenco con un pulsante Revoca"
faq:
  - q: "Come ottengo una chiave API per Hotelier Tools?"
    a: "Accedi, collega Little Hotelier in Credenziali se non l'hai già fatto, poi apri Sviluppatori, API e MCP, Chiavi API. Digita un nome, premi Genera chiave e copia subito la chiave. Inizia con htk_ e viene mostrata una sola volta."
  - q: "Quante chiavi API posso avere?"
    a: "Fino a 10 per account. Assegna a ogni strumento una chiave propria, come n8n-prod o claude-code-laptop, così puoi revocarne una senza compromettere le altre."
  - q: "Cosa significa una risposta 401?"
    a: "La chiave è mancante, scritta male, revocata o comunque non valida. Solo il 401 significa questo. Un 403 significa che la chiave funziona ma il tuo ruolo non ha il permesso richiesto dalla chiamata."
  - q: "Una chiave API può accedere a due strutture?"
    a: "No. Una chiave è legata a una sola struttura. Inviare la chiave di un'altra struttura restituisce 409 account_mismatch, e non si invia alcun header della struttura."
  - q: "Come ruoto una chiave senza interruzioni?"
    a: "Crea prima la nuova chiave, passa a essa i tuoi script o workflow, esegui una chiamata riuscita, poi revoca la vecchia chiave nella pagina Chiavi API. Revocare prima blocca ogni attività che la usa ancora."
---

Ogni chiamata alla REST API di Hotelier Tools, e ogni connessione MCP che usa una chiave, parte dalla stessa cosa: un token Bearer che inizia con `htk_`. Questa guida spiega come crearne uno, dove conservarlo, come ruotarlo e cosa significano gli errori di autenticazione. Gli esempi usano curl, Node.js e Python, così puoi copiare quello adatto al tuo stack.

Per l'elenco completo degli endpoint leggi il [riferimento della REST API](/blog/hotelier-tools-openapi-rest-api-reference). Per la prima vera chiamata di lettura vedi [elencare le prenotazioni con il codice](/blog/hotel-api-list-reservations-code).

## Cosa può e cosa non può fare la chiave

Una chiave è legata a tre cose:

1. **Una struttura.** Non invii mai un ID della struttura. La chiave di un'altra struttura restituisce `409 account_mismatch`.
2. **Una persona.** La chiave agisce come l'utente che l'ha creata, con il ruolo **attuale** di quell'utente. Se in seguito abbassi il suo ruolo, anche la chiave perde quei permessi.
3. **Solo i suoi permessi.** Una chiave della reception non può emettere fatture se la reception non può farlo. La specifica indica per ogni operazione il permesso necessario, come `reservations.view`, `reservations.edit` o `invoicing.issue`.

Due conseguenze contano nella pratica. Se un membro del team se ne va, le sue chiavi smettono di funzionare alla richiesta successiva. E una chiave non è mai più potente dell'accesso che c'è dietro.

## Passo 1: crea la chiave

1. Apri **Sviluppatori, API e MCP, Chiavi API** (`/developer/api-keys`).
2. Dalle il nome del posto in cui vivrà, per esempio `n8n-production` o `cursor-laptop`.
3. Premi **Genera chiave** e copia subito il valore. Viene mostrato una sola volta.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Pagina delle chiavi API in Hotelier Tools: il modulo Genera una nuova chiave con un campo nome, il pulsante Genera chiave e una chiave attiva in elenco con un pulsante Revoca" caption="Una chiave per strumento: quando uno strumento viene dismesso, revochi solo la sua chiave." path="/developer/api-keys"}
::

## Passo 2: tienila fuori dal codice

Non incollare mai una chiave in un file che finisce in Git. Conservala come variabile d'ambiente e leggila a runtime.

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

Per un file `.env` usato da un progetto Node o Python, aggiungi il file a `.gitignore` prima di crearlo:

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## Passo 3: inviala come token Bearer

L'header è lo stesso in ogni linguaggio: `Authorization: Bearer htk_...`. Qui trovi prima una chiamata di sola lettura al controllo di stato pubblico, che non richiede chiave, e poi una chiamata autenticata a `GET /account/context`, che ti dice come chi agisce la chiave.

```bash [curl]
# Public: no key needed
curl -s https://dashboard.hotelier.tools/api/v1/health

# Authenticated: who does this key act as?
curl -s https://dashboard.hotelier.tools/api/v1/account/context \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/account/context", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) {
  console.error(res.status, body.data?.code ?? "", body.statusMessage);
  process.exit(1);
}
console.log(JSON.stringify(body, null, 2));
```

```python [Python 3.11+]
import os, json, urllib.request, urllib.error

req = urllib.request.Request(
    "https://dashboard.hotelier.tools/api/v1/account/context",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        print(json.dumps(json.load(r), indent=2))
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
```

Solo `GET /health`, `GET /openapi.json` e `GET /methods` sono pubblici. Tutto il resto richiede l'header.

## Leggere gli errori di autenticazione

| Stato | Cosa significa | Cosa fare |
|---|---|---|
| 401 | Chiave mancante, scritta male, revocata o non valida | Controlla che la variabile sia impostata nell'ambiente che esegue il codice, poi confronta i primi caratteri. Crea una nuova chiave se serve. |
| 403 | La chiave funziona, ma il tuo ruolo non ha il permesso (`permission_denied`, con `data.permission`) | Chiedi al proprietario di cambiare il tuo ruolo, oppure usa la chiave di qualcuno con quel permesso. |
| 409 | `account_mismatch`: la chiave appartiene a un'altra struttura | Usa la chiave creata sulla struttura che stai chiamando. |
| 423 | L'accesso a Little Hotelier è in pausa dopo login falliti (`lh_frozen`) | Non è stato tentato nulla. Correggi il login di Little Hotelier in Credenziali prima di riprovare. |

Leggi sempre `data.code` invece della frase, perché la frase può cambiare da una versione all'altra.

## Ruotare una chiave in sicurezza

Ruota le chiavi quando qualcuno se ne va, quando una chiave potrebbe essere trapelata o una volta all'anno come routine. L'ordine sicuro è:

1. Genera una nuova chiave con un nome chiaro, come `n8n-production-2027`.
2. Aggiorna la variabile d'ambiente, la credenziale del workflow o il file `.mcp.json` per usarla.
3. Fai una chiamata innocua, come la richiesta `/account/context` qui sopra, e controlla che restituisca 200.
4. Revoca la vecchia chiave nella pagina Chiavi API.

Revocare prima rompe ogni script che usa ancora il vecchio valore, e te ne accorgi da un'esecuzione fallita.

## Se una chiave trapela

1. Revocala subito in `/developer/api-keys`. La revoca ha effetto alla richiesta successiva.
2. Controlla il registro di audit del team per chiamate che non ti aspettavi.
3. Crea una sostituta e aggiorna ogni posto che usava la vecchia.

Non aspettare di confermare la fuga prima di revocare. Una chiave revocata ti costa qualche minuto di configurazione. Una chiave attiva in un repository pubblico può essere usata da chiunque.

::callout{type="warning" title="Non dare una chiave a un'app AI pubblica o condivisa"}
Una chiave permette a chi la possiede di agire sulla tua struttura con i tuoi permessi. Usa una chiave per ogni strumento di cui ti fidi e tieni disattivati i permessi di scrittura per qualsiasi strumento che deve solo leggere.
::

## Riepilogo

- Una chiave `htk_` per strumento, legata a una struttura e alla persona che l'ha creata.
- Conservala in una variabile d'ambiente o in un archivio di segreti, mai in Git.
- Inviala come `Authorization: Bearer`; 401 significa che la chiave stessa è sbagliata, 403 che lo è il ruolo.
- Ruota creando prima, passando alla nuova poi, revocando per ultimo.

Prossimo passo: [elenca le tue prenotazioni con il codice](/blog/hotel-api-list-reservations-code), oppure leggi [la guida a limiti di frequenza e tentativi](/blog/hotel-api-rate-limits-retries-errors).
