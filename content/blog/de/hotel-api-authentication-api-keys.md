---
title: "Hotelier-Tools-API-Authentifizierung: API-Schlüssel erstellen, speichern und rotieren (mit curl, Node und Python)"
seoTitle: "Hotelier Tools API: Authentifizierung und API-Schlüssel"
description: "htk_-API-Schlüssel erstellen, als Bearer-Token senden, sicher speichern, rotieren und 401- und 403-Fehler behandeln. Mit curl, Node.js und Python."
date: 2026-11-26
category: api
tags: [api, authentifizierung, api-schlüssel, bearer-token, little hotelier, sicherheit, entwickler]
keywords: [hotelier tools api key, little hotelier api schlüssel, hotel api authentifizierung, bearer token hotel api, htk api key, little hotelier api authentifizierung, hotel api sicherheit, api-schlüssel rotieren hotel]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "Seite API-Schlüssel in Hotelier Tools mit dem Formular Neuen Schlüssel erstellen, einem Namensfeld, der Schaltfläche Schlüssel erstellen und einem aktiven Schlüssel mit Schaltfläche Widerrufen"
faq:
  - q: "Wie erhalte ich einen API-Schlüssel für Hotelier Tools?"
    a: "Melden Sie sich an, verbinden Sie Little Hotelier unter Zugangsdaten, falls noch nicht geschehen, und öffnen Sie dann Entwickler, API & MCP, API-Schlüssel. Geben Sie einen Namen ein, klicken Sie auf Schlüssel erstellen und kopieren Sie den Schlüssel sofort. Er beginnt mit htk_ und wird nur einmal angezeigt."
  - q: "Wie viele API-Schlüssel kann ich haben?"
    a: "Bis zu 10 pro Konto. Geben Sie jedem Tool einen eigenen Schlüssel, etwa n8n-prod oder claude-code-laptop, damit Sie einen widerrufen können, ohne die anderen zu beeinträchtigen."
  - q: "Was bedeutet eine 401-Antwort?"
    a: "Der Schlüssel fehlt, ist falsch geschrieben, widerrufen oder anderweitig ungültig. Nur 401 bedeutet das. Ein 403 heißt, dass der Schlüssel funktioniert, Ihrer Rolle aber die für den Aufruf nötige Berechtigung fehlt."
  - q: "Kann ein API-Schlüssel auf zwei Unterkünfte zugreifen?"
    a: "Nein. Ein Schlüssel ist an eine Unterkunft gebunden. Wenn Sie den Schlüssel einer anderen Unterkunft senden, erhalten Sie 409 account_mismatch. Einen Property-Header senden Sie nicht."
  - q: "Wie rotiere ich einen Schlüssel ohne Ausfallzeit?"
    a: "Erstellen Sie zuerst den neuen Schlüssel, stellen Sie Ihre Skripte oder Workflows darauf um, führen Sie einen erfolgreichen Aufruf aus und widerrufen Sie dann den alten Schlüssel auf der Seite API-Schlüssel. Wer zuerst widerruft, legt jeden Job lahm, der ihn noch nutzt."
---

Jeder Aufruf der Hotelier-Tools-REST-API und jede MCP-Verbindung, die einen Schlüssel nutzt, beginnt mit demselben: einem Bearer-Token, das mit `htk_` anfängt. Diese Anleitung zeigt, wie Sie einen erstellen, wo Sie ihn aufbewahren, wie Sie ihn rotieren und was die Authentifizierungsfehler bedeuten. Die Beispiele nutzen curl, Node.js und Python, damit Sie das passende zu Ihrem Stack kopieren können.

Die vollständige Liste der Endpunkte finden Sie in der [REST-API-Referenz](/blog/hotelier-tools-openapi-rest-api-reference). Für den ersten echten Lesezugriff siehe [Reservierungen mit Code auflisten](/blog/hotel-api-list-reservations-code).

## Was der Schlüssel kann und was nicht

Ein Schlüssel ist an drei Dinge gebunden:

1. **Eine Unterkunft.** Sie senden nie eine Property-ID. Ein Schlüssel einer anderen Unterkunft liefert `409 account_mismatch`.
2. **Eine Person.** Der Schlüssel handelt als der Benutzer, der ihn erstellt hat, mit dessen **aktueller** Rolle. Wenn Sie die Rolle später einschränken, verliert auch der Schlüssel diese Berechtigungen.
3. **Nur deren Berechtigungen.** Ein Rezeptions-Schlüssel kann keine Rechnungen ausstellen, wenn die Rezeption das nicht darf. Die Spezifikation kennzeichnet jede Operation mit der benötigten Berechtigung, etwa `reservations.view`, `reservations.edit` oder `invoicing.issue`.

Zwei Folgen sind in der Praxis wichtig. Wenn ein Teammitglied ausscheidet, funktionieren seine Schlüssel ab der nächsten Anfrage nicht mehr. Und ein Schlüssel ist nie mächtiger als der Zugang dahinter.

## Schritt 1: den Schlüssel erstellen

1. Öffnen Sie **Entwickler, API & MCP, API-Schlüssel** (`/developer/api-keys`).
2. Benennen Sie ihn nach dem Ort, an dem er genutzt wird, zum Beispiel `n8n-production` oder `cursor-laptop`.
3. Klicken Sie auf **Schlüssel erstellen** und kopieren Sie den Wert sofort. Er wird nur einmal angezeigt.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Seite API-Schlüssel in Hotelier Tools: das Formular Neuen Schlüssel erstellen mit Namensfeld, der Schaltfläche Schlüssel erstellen und einem aktiven Schlüssel mit Schaltfläche Widerrufen" caption="Ein Schlüssel pro Tool: Wenn ein Tool ausgemustert wird, widerrufen Sie nur dessen Schlüssel." path="/developer/api-keys"}
::

## Schritt 2: den Schlüssel aus dem Code heraushalten

Fügen Sie einen Schlüssel nie in eine Datei ein, die in Git landet. Speichern Sie ihn als Umgebungsvariable und lesen Sie ihn zur Laufzeit.

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

Bei einer `.env`-Datei für ein Node- oder Python-Projekt tragen Sie die Datei in `.gitignore` ein, bevor Sie sie anlegen:

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## Schritt 3: als Bearer-Token senden

Der Header ist in jeder Sprache gleich: `Authorization: Bearer htk_...`. Hier zuerst ein lesender Aufruf des öffentlichen Health-Checks, der keinen Schlüssel braucht, und danach ein authentifizierter Aufruf von `GET /account/context`, der Ihnen zeigt, als wer der Schlüssel handelt.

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

Nur `GET /health`, `GET /openapi.json` und `GET /methods` sind öffentlich. Alles andere braucht den Header.

## Authentifizierungsfehler lesen

| Status | Bedeutung | Was zu tun ist |
|---|---|---|
| 401 | Schlüssel fehlt, ist falsch geschrieben, widerrufen oder ungültig | Prüfen Sie, ob die Variable in der Umgebung gesetzt ist, die den Code ausführt, und vergleichen Sie dann die ersten Zeichen. Erstellen Sie bei Bedarf einen neuen Schlüssel. |
| 403 | Der Schlüssel funktioniert, aber Ihrer Rolle fehlt die Berechtigung (`permission_denied`, mit `data.permission`) | Bitten Sie den Inhaber, Ihre Rolle zu ändern, oder nutzen Sie den Schlüssel einer Person mit dieser Berechtigung. |
| 409 | `account_mismatch`: Der Schlüssel gehört zu einer anderen Unterkunft | Nutzen Sie den Schlüssel, der für die aufgerufene Unterkunft erstellt wurde. |
| 423 | Die Little-Hotelier-Anmeldung ist nach fehlgeschlagenen Logins pausiert (`lh_frozen`) | Es wurde nichts versucht. Korrigieren Sie die Little-Hotelier-Anmeldung unter Zugangsdaten, bevor Sie es erneut versuchen. |

Lesen Sie immer `data.code` statt des Satzes, denn der Satz kann sich zwischen Versionen ändern.

## Einen Schlüssel sicher rotieren

Rotieren Sie Schlüssel, wenn jemand ausscheidet, wenn ein Schlüssel offengelegt worden sein könnte, oder einmal im Jahr als Routine. Die sichere Reihenfolge:

1. Erstellen Sie einen neuen Schlüssel mit klarem Namen, etwa `n8n-production-2027`.
2. Aktualisieren Sie Ihre Umgebungsvariable, die Workflow-Zugangsdaten oder die `.mcp.json`-Datei.
3. Führen Sie einen harmlosen Aufruf aus, etwa die obige `/account/context`-Anfrage, und prüfen Sie, dass 200 zurückkommt.
4. Widerrufen Sie den alten Schlüssel auf der Seite API-Schlüssel.

Wer zuerst widerruft, bricht jedes Skript, das noch den alten Wert nutzt, und erfährt es durch einen fehlgeschlagenen Lauf.

## Wenn ein Schlüssel bekannt wird

1. Widerrufen Sie ihn sofort unter `/developer/api-keys`. Der Widerruf gilt ab der nächsten Anfrage.
2. Prüfen Sie das Team-Audit-Protokoll auf Aufrufe, die Sie nicht erwartet haben.
3. Erstellen Sie einen Ersatz und aktualisieren Sie jede Stelle, die den alten nutzte.

Warten Sie nicht, bis Sie den Verdacht bestätigt haben. Ein widerrufener Schlüssel kostet Sie ein paar Minuten Einrichtung. Ein aktiver Schlüssel in einem öffentlichen Repository kann von jedem genutzt werden.

::callout{type="warning" title="Geben Sie keinen Schlüssel an eine öffentliche oder geteilte KI-App"}
Mit einem Schlüssel kann jeder, der ihn besitzt, mit Ihren Berechtigungen auf Ihre Unterkunft zugreifen. Nutzen Sie einen Schlüssel pro Tool, dem Sie vertrauen, und lassen Sie Schreibrechte bei jedem Tool aus, das nur lesen muss.
::

## Zusammenfassung

- Ein `htk_`-Schlüssel pro Tool, gebunden an eine Unterkunft und an die Person, die ihn erstellt hat.
- Bewahren Sie ihn in einer Umgebungsvariable oder einem Secret Store auf, nie in Git.
- Senden Sie ihn als `Authorization: Bearer`; 401 heißt, der Schlüssel selbst ist falsch, 403 heißt, die Rolle ist es.
- Rotieren Sie so: erst erstellen, dann umstellen, zuletzt widerrufen.

Als Nächstes: [Reservierungen mit Code auflisten](/blog/hotel-api-list-reservations-code) oder lesen Sie [die Anleitung zu Ratenlimits und Wiederholungen](/blog/hotel-api-rate-limits-retries-errors).
