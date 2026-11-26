---
title: "MCP Apps erklärt: interaktive Tool-Ansichten in Claude und anderen KI-Chats"
seoTitle: "MCP Apps erklärt: Interaktive Oberflächen in KI-Chats (2026)"
description: "Mit MCP Apps zeigt ein Tool eine interaktive Ansicht im KI-Chat. So funktionieren ui://-Ressource, _meta.ui und Sandbox, und was ein Hotel damit bauen kann."
date: 2026-11-25
category: ai
tags: [mcp apps, mcp, benutzeroberfläche, claude, chatgpt, ki-agenten, hotelsoftware]
keywords: [mcp apps, mcp apps erklärt, ui:// resource, text/html;profile=mcp-app, mcp ui ressource, interaktives mcp tool, mcp apps claude, mcp apps chatgpt, mcp apps erweiterung, io.modelcontextprotocol/ui]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-oauth-consent-card.webp
coverAlt: "Zustimmungskarte während der MCP-Anmeldung in Hotelier Tools mit den angefragten Berechtigungen und den Optionen Allow und Deny, hier als Beispiel für eine kleine interaktive Karte in einem KI-Workflow"
faq:
  - q: "Was sind MCP Apps?"
    a: "MCP Apps ist eine offizielle, optionale Erweiterung des Model Context Protocol. Damit kann ein Tool eine interaktive HTML-Ansicht zurückgeben, etwa eine Tabelle, ein Formular oder ein Diagramm, die der KI-Host in einem Sandbox-iframe direkt im Chat anzeigt."
  - q: "Wie verknüpft ein Tool seine Oberfläche?"
    a: "Die Metadaten des Tools enthalten _meta.ui.resourceUri mit einer ui://-Adresse. Der Server liefert diese Adresse über resources/read als text/html;profile=mcp-app aus. Der Host lädt das HTML in ein Sandbox-iframe und tauscht mit ihm JSON-RPC-Nachrichten über postMessage aus."
  - q: "Zeigen alle KI-Clients MCP Apps an?"
    a: "Nein. Hosts müssen die Erweiterung aushandeln. Laut Spezifikation verhält sich ein Tool ohne Host-Unterstützung wie ein reines Text-Tool, daher sollten Server immer auch eine brauchbare Textantwort liefern. Prüfen Sie die Dokumentation des jeweiligen Clients auf den aktuellen Stand der Unterstützung."
  - q: "Sind MCP Apps sicher?"
    a: "Die Spezifikation schreibt Sandbox-iframes vor, eine Content Security Policy, die aus den deklarierten Domains der Ressource erstellt wird, und das Blockieren von Verbindungen zu nicht deklarierten Domains. Apps sollten nicht davon ausgehen, dass Berechtigungen für Kamera, Mikrofon oder Standort erteilt sind."
  - q: "Kann eine MCP App meine Daten ändern?"
    a: "Sie kann Tools aufrufen, und ein Tool, das nur für die App bestimmt ist, kann vor dem Modell verborgen werden. Jede Änderung läuft trotzdem über die eigenen Tools des Servers. Behalten Sie daher die Schreibprüfungen, Freigaben und Bestätigungen bei, die Sie auch bei einem normalen Tool-Aufruf verwenden würden."
---

Eine MCP App ist ein Tool, das nicht nur mit Text antwortet, sondern mit einer kleinen interaktiven Ansicht. Fragen Sie einen KI-Assistenten nach den Anreisen dieser Woche, erhalten Sie statt eines Absatzes eine sortierbare Tabelle, die Sie filtern können, mit Schaltflächen, die denselben Server erneut aufrufen. Die Ansicht läuft im Chat, in einer Sandbox, und wird vom MCP-Server definiert.

Dieser Artikel erklärt, wie MCP Apps laut Spezifikation funktioniert, was ein Entwickler bauen muss, welche Sicherheitsregeln gelten und was ein Hotel damit machen könnte. Die Spezifikation ist noch jung, prüfen Sie also die aktuelle Version, bevor Sie etwas bauen.

## Woher MCP Apps stammt

MCP Apps begann als Vorschlag (SEP-1865), der zwei frühere Projekte zusammenführte: das Community-Projekt MCP-UI und das Apps SDK von OpenAI. Das Ergebnis ist eine optionale Erweiterung mit der Kennung `io.modelcontextprotocol/ui`. Die von uns gelesene Version ist auf den **2026-01-26** datiert, und der Entwurf im Repository entwickelt sich weiter.

Da es sich um eine Erweiterung handelt, müssen sich Client und Server auf ihre Nutzung einigen. Ein Client signalisiert die Unterstützung bei der Einrichtung. Tut er das nicht, sollte der Server auf eine reine Textantwort zurückfallen.

## Die drei Bestandteile einer MCP App

1. **Ein Tool**, das die Arbeit erledigt, etwa `list_arrivals`. Wie jedes MCP-Tool hat es einen Namen, eine Beschreibung und ein Eingabeschema.
2. **Eine UI-Ressource** mit einer `ui://`-Adresse, etwa `ui://hotel-desk/arrivals`. Der Server gibt ihr HTML zurück, wenn der Host es mit `resources/read` anfordert.
3. **Eine Verknüpfung** zwischen beiden. Das `_meta` des Tools verweist auf die Ressource.

Die Verknüpfungsregeln der Spezifikation in Kürze:

- Der MIME-Typ der Ressource ist `text/html;profile=mcp-app`. Der Inhalt muss ein gültiges HTML5-Dokument sein, gesendet als Text oder base64.
- Das Tool verknüpft die Ressource mit `_meta.ui.resourceUri`. Der ältere Schlüssel `_meta["ui/resourceUri"]` ist veraltet und wird „vor GA entfernt“.
- `_meta.ui.visibility` legt fest, wer das Tool sehen darf: `"model"` (die KI kann es auswählen) und/oder `"app"` (die Ansicht selbst kann es aufrufen). Standardmäßig gilt beides.
- Hosts dürfen dem Modell ein Tool nur anbieten, wenn es `"model"` enthält, und müssen Aufrufe einer App an ein Tool ohne `"app"` ablehnen.

Eine vereinfachte Tool-Definition sieht so aus:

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

## Wie die Ansicht mit dem Host kommuniziert

Das HTML läuft in einem iframe. Iframe und Host tauschen **JSON-RPC 2.0**-Nachrichten über `postMessage` aus. Die Spezifikation nennt die Nachrichten, die Ihnen am häufigsten begegnen:

- **Einrichtung:** Die Ansicht sendet `ui/initialize` und danach `ui/notifications/initialized`. Der Host darf der Ansicht nichts senden, bevor er diese Benachrichtigung erhalten hat.
- **Eingehende Daten:** Der Host sendet `ui/notifications/tool-input` und danach `ui/notifications/tool-result`. Ein optionales `tool-input-partial` kann Argumente streamen, während sie noch eintreffen.
- **Ausgehende Aufrufe:** Die Ansicht kann die Standardaufrufe `tools/call` und `resources/read` nutzen, außerdem `ui/open-link`, `ui/message`, `ui/request-display-mode` (`inline`, `fullscreen` oder `pip`) und `ui/update-model-context`.
- **Größe und Abbau:** `ui/notifications/size-changed` und `ui/resource-teardown`.

Von Hand schreiben Sie das selten. Das offizielle SDK `@modelcontextprotocol/ext-apps` kapselt es, und seine Dokumentation ist der beste Ausgangspunkt.

## Sicherheitsregeln, auf die Sie sich verlassen können

Die Spezifikation ist bei der Sandbox streng:

- **Sandbox-iframes.** Alle Inhalte der Ansicht „MÜSSEN in Sandbox-iframes mit eingeschränkten Berechtigungen dargestellt werden“. Bei Web-Hosts liegt die Ansicht hinter einem Proxy auf einem anderen Origin.
- **Standard-CSP.** Deklariert die Ressource keine eigene, verwendet der Host eine restriktive Richtlinie: `default-src 'none'`, keine Netzwerkverbindungen (`connect-src 'none'`) und Bilder, Skripte und Styles nur vom selben Origin oder aus `data:`, soweit aufgeführt.
- **Nur deklarierte Domains.** `_meta.ui.csp` kann `connectDomains`, `resourceDomains`, `frameDomains` und `baseUriDomains` auflisten. Alles nicht Deklarierte wird blockiert, und Hosts dürfen die Richtlinie nicht lockern.
- **Berechtigungen.** `_meta.ui.permissions` kann `camera`, `microphone`, `geolocation` oder `clipboardWrite` anfordern. Hosts können sie gewähren, und Apps sollten nicht davon ausgehen, dass sie das tun.

Lesen Sie den restlichen Sicherheitsabschnitt der Spezifikation, bevor Sie eine öffentliche App veröffentlichen. Er verlangt von Hosts außerdem, die CPU- und Speichernutzung von Ansichten zu begrenzen.

## Was ein Hotel damit bauen könnte

Eine MCP App ist sinnvoll, wenn eine Tabelle, ein Formular oder ein Kalender klarer ist als ein Absatz. Gute Kandidaten für ein Hotel:

- **Anreisetafel.** `list_arrivals` liefert eine Tabelle mit Status-Badges. Schaltflächen können `send_invoice` nur aufrufen, wenn der Server das für Apps erlaubt.
- **Verfügbarkeitskalender.** Ein Monatsraster der Belegung, dahinter ein nur lesendes Tool.
- **Rechnungsprüfung.** Eine Karte für eine Reservierung, die zeigt, ob eine Rechnung existiert und warum noch keine ausgestellt werden kann.

Halten Sie Schreibvorgänge hinter einer Bestätigung. Eine App-Schaltfläche, die eine Reservierung ändert, sollte denselben Schritt aus Vorschlag und anschließender Anwendung durchlaufen, den der MCP-Server von Hotelier Tools für Änderungen nutzt, damit nie versehentlich eine E-Mail an einen Gast geht.

## Welche Clients unterstützen es?

Wir konnten die aktuelle Unterstützung nicht für jeden Client bestätigen. Die Beispiele der Spezifikation nennen Claude Desktop als Host. Das Apps SDK von OpenAI war eine der Grundlagen der Erweiterung, aber in dem von uns geprüften Material fanden wir keine eindeutige Aussage zur aktuellen Unterstützung von MCP Apps in ChatGPT. Bevor Sie sich auf eine App verlassen, testen Sie sie in dem Client, den Ihr Personal tatsächlich nutzt, und stellen Sie sicher, dass die Textantwort allein weiterhin nützlich ist.

## Wie das mit dem MCP-Server von Hotelier Tools zusammenhängt

Der MCP-Server von Hotelier Tools stellt Claude, ChatGPT, Cursor und VS Code schon heute mehr als 100 Hotel-Tools mit Klartext- und strukturierten Ergebnissen zur Verfügung. Hotelier Tools hat keine interaktiven MCP-App-Ansichten angekündigt. Wenn Sie das funktionierende Setup jetzt nutzen möchten, folgen Sie [der MCP-Einrichtungsanleitung](/blog/little-hotelier-mcp-claude-code-cursor-vscode), und lesen Sie [was ein MCP-Server ist](/blog/what-is-mcp-server-hotels), falls die Begriffe neu für Sie sind.

::prompt{label="Claude"}
Zeig mir die Anreisen dieser Woche als sortierbare Tabelle, mit Zahlungsstatus.
::

::screenshot{src="/images/blog/demo/en/mcp-setup-demo-live.jpg" alt="MCP-Setup-Seite der Hotelier-Tools-Demo: Erklärung Was ist MCP? und Reiter für die Client-Konfiguration bei Claude Desktop, VS Code, Cursor und Custom / SDK" caption="Wähle den Reiter deines Clients und kopiere die Konfiguration. Die Demo zeigt eine Beispieladresse; nutze deine eigene." path="/developer/mcp-setup" width="1568" height="744"}
::

::callout{type="tip" title="Behalten Sie immer die Textantwort bei"}
Nicht jeder Host zeigt Apps an. Liefern Sie in jedem Tool-Ergebnis eine kurze Textzusammenfassung mit, damit die Antwort auch in einem Client funktioniert, der nur Text anzeigt.
::

## Zusammenfassung

- MCP Apps ist eine offizielle, optionale MCP-Erweiterung (`io.modelcontextprotocol/ui`, Spezifikationsversion 2026-01-26) für interaktive Tool-Ansichten.
- Ein Tool verweist über `_meta.ui.resourceUri` auf eine `ui://`-Ressource. Die Ressource wird als `text/html;profile=mcp-app` ausgeliefert.
- Die Ansicht läuft in einem Sandbox-iframe und kommuniziert mit dem Host per JSON-RPC über `postMessage`.
- Deklarierte CSP-Domains sind der einzige erlaubte Netzwerkzugriff. Berechtigungen sind Anfragen, keine Garantien.
- Liefern Sie immer auch eine Textantwort und halten Sie Schreibvorgänge hinter denselben Prüfungen wie bei jedem anderen Tool.
