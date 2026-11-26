---
title: "n8n mit Little Hotelier verbinden: REST API, MCP-Server und eine sichere Einrichtung (mit Beispielen)"
seoTitle: "n8n mit Little Hotelier verbinden: API und MCP einrichten"
description: "n8n über die Hotelier Tools REST API oder den MCP-Server mit Little Hotelier verbinden: Zugangsdaten, Testaufruf, Wiederholungen, Paging, sichere Einrichtung."
date: 2026-11-26
category: api
tags: [n8n, mcp, api, automatisierung, little hotelier, integrationen, entwickler, no-code]
keywords: [n8n little hotelier api, n8n hotel pms verbinden, n8n mcp server hotel, n8n little hotelier integration, little hotelier n8n, n8n hotel api verbindung, n8n mcp client tool, hotelier tools n8n einrichtung]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "MCP-Einrichtungsseite in Hotelier Tools mit der Serveradresse, dem Platzhalter für den Bearer-Schlüssel und Tabs zur Client-Konfiguration für die Verbindung eines KI-Clients"
faq:
  - q: "Kann sich n8n direkt mit Little Hotelier verbinden?"
    a: "Little Hotelier bietet Unterkunftsbetreibern keine öffentliche API. n8n verbindet sich über die Hotelier Tools REST API oder deren MCP-Server mit Ihrem Hotelier-Tools-API-Schlüssel, der mit Ihren Berechtigungen auf Ihre Little-Hotelier-Unterkunft zugreift."
  - q: "Was ist der Unterschied zwischen der REST- und der MCP-Verbindung in n8n?"
    a: "Die REST-Verbindung nutzt den HTTP-Request-Knoten und feste Endpunkte, die Sie wählen, der Workflow ist also vorhersehbar. Die MCP-Verbindung lässt einen KI-Agenten in n8n Tools wählen. Nutzen Sie REST für geplante Jobs und MCP für agentenartige Abläufe, die Sie sorgfältig prüfen."
  - q: "Wo trage ich den API-Schlüssel in n8n ein?"
    a: "In eine Header-Auth-Zugangsdaten-Ressource mit dem Namen Authorization und dem Wert Bearer htk_... Verwenden Sie diese Zugangsdaten in jedem HTTP-Request-Knoten wieder, damit Sie den Schlüssel an einer Stelle ändern."
  - q: "Kann ein n8n-Agent Änderungen in Little Hotelier vornehmen?"
    a: "Ja, wenn der Schlüssel Schreibberechtigungen hat und der Agent ein Schreib-Tool aufruft. Schreib-Tools werden ohne Freigabekarte ausgeführt, sobald sie aufgerufen werden. Lassen Sie Agenten daher bei Lese-Tools, es sei denn, eine Person prüft jeden Schritt."
  - q: "Wie teste ich die Verbindung zuerst?"
    a: "Rufen Sie GET /account/context mit einem HTTP-Request-Knoten auf. Er liefert, als wer der Schlüssel handelt und ob das Konto in gutem Zustand ist, und braucht keine weiteren Daten."
---

n8n ist das Werkzeug, zu dem viele Hotelteams greifen, wenn sie Automatisierung ohne Entwickler in Bereitschaft wollen: ein Zeitplan, ein paar Knoten und am Ende eine E-Mail oder eine Tabelle. Diese Anleitung zeigt, wie Sie n8n über Hotelier Tools mit Little Hotelier verbinden, entweder mit der REST API für vorhersehbare geplante Jobs oder mit dem MCP-Server für agentenartige Abläufe. Sie behandelt Zugangsdaten, einen ersten Testaufruf, Wiederholungen und die Fehler, die zu stillen Ausfällen führen.

Lesen Sie zuerst [API-Authentifizierung](/blog/hotel-api-authentication-api-keys), um einen Schlüssel zu erstellen. Little Hotelier selbst bietet Inhabern keine API, dieser Weg ist also der richtige. Den Hintergrund finden Sie in [Hat Little Hotelier eine API?](/blog/little-hotelier-api).

## REST oder MCP wählen

| | REST mit HTTP Request | MCP mit einem MCP-Client-Knoten |
|---|---|---|
| Am besten für | Zeitpläne, Berichte, Abgleich mit einer Tabelle oder Datenbank | Einen Agenten, der Fragen beantwortet oder Schritte wählt |
| Wer die Aufrufe bestimmt | Sie, im Workflow | Der Agent, aus den Tools, die der Server anbietet |
| Vorhersehbarkeit | Hoch: gleicher Endpunkt, gleiche Felder | Geringer: Der Agent kann andere Tools wählen |
| Schreibrisiko | Sie steuern jeden Schreibzugriff | Schreibaktionen laufen, sobald der Agent sie aufruft |
| Beginnen mit | [Reservierungen auflisten](/blog/hotel-api-list-reservations-code) | [Der Tool-Liste](/blog/hotelier-tools-mcp-tools-list) |

Beginnen Sie mit REST. Ergänzen Sie MCP, sobald Sie wissen, welche Fragen ein Agent beantworten soll.

## Option 1: REST mit dem HTTP-Request-Knoten

### Die Zugangsdaten erstellen

Erstellen Sie in n8n eine **Header Auth**-Zugangsdaten-Ressource namens `Hotelier Tools`:

- Header-Name: `Authorization`
- Header-Wert: `Bearer htk_YOUR_KEY`

Jeder HTTP-Request-Knoten nutzt diese Zugangsdaten. Wenn sich der Schlüssel ändert, aktualisieren Sie eine Stelle.

### Mit dem Konto-Endpunkt testen

Fügen Sie einen **HTTP Request**-Knoten hinzu mit:

- Method: `GET`
- URL: `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication: Generic Credential Type, Header Auth, `Hotelier Tools`

Führen Sie ihn aus. Eine gesunde Antwort sagt, als wer der Schlüssel handelt. Bei 401 ist der Header-Wert falsch. Bei 403 fehlt dem Schlüssel eine Berechtigung für den nächsten Schritt.

### Den Reservierungs-Endpunkt aufrufen

Nutzen Sie `GET /reservations` mit `startDate` und `endDate` in den Query-Parametern, wie im [n8n-Anreise-Workflow](/blog/n8n-daily-arrivals-email-little-hotelier) gezeigt. Halten Sie das Fenster kurz. Der Endpunkt liefert bis zu 100 Zeilen pro Aufruf, und die Zeilen stehen in `data`.

### Den Knoten Aussetzer verkraften lassen

Öffnen Sie beim HTTP-Request-Knoten **Settings** und stellen Sie ein:

- **Retry On Fail:** an, drei Versuche, 60 Sekunden Abstand
- **Continue On Fail:** nur, wenn ein späterer Knoten auf Fehler prüft, sonst ausgeschaltet lassen

Wiederholen Sie Lesezugriffe gern. Fügen Sie keine Wiederholungen zu einem Knoten hinzu, der eine Reservierung erstellt oder eine Nachricht sendet, denn eine Wiederholung kann die Aktion duplizieren. [Die Anleitung zu Ratenlimits und Wiederholungen](/blog/hotel-api-rate-limits-retries-errors) erklärt den Fall `create_uncertain`.

### Lange Zeiträume in einem Loop-Knoten aufteilen

Um einen Monat abzurufen, nutzen Sie einen **Split In Batches**- oder **Loop Over Items**-Knoten mit einer Liste wöchentlicher Fenster und einem kurzen **Wait**-Knoten zwischen den Aufrufen. Die API erlaubt 100 Anfragen pro Minute und IP, ein Aufruf pro Fenster liegt also bequem darunter.

Hier ist ein Code-Knoten, der die Fenster erzeugt und den Sie vor die Schleife setzen können:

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

Ordnen Sie `startDate` und `endDate` aus jedem Element den Query-Parametern des HTTP-Request-Knotens zu.

## Option 2: MCP in n8n

Neuere n8n-Versionen enthalten einen MCP-Client-Knoten. Die genauen Bezeichnungen ändern sich zwischen Versionen, prüfen Sie daher die Dokumentation Ihrer Version zum MCP Client Tool-Knoten. Die nötigen Einstellungen sind überall dieselben:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Transport:** HTTP streamable (die MCP-Einrichtungsseite zeigt den aktuellen Wert)
- **Authentication:** ein Header namens `Authorization` mit `Bearer htk_YOUR_KEY`

Verbinden Sie ihn mit einem AI-Agent-Knoten und geben Sie dem Agenten eine klare Anweisung, zum Beispiel: "Beantworte Fragen zu Anreisen und Zimmern. Nutze nur Lese-Tools. Ändere nie eine Reservierung."

::callout{type="warning" title="Schreib-Tools laufen ohne Freigabekarte"}
Im Hotelier-Tools-Dashboard wartet eine Änderung darauf, dass eine Person sie freigibt. Über MCP läuft ein Schreib-Tool, sobald der Agent es aufruft. Geben Sie dem Agenten einen Schlüssel nur mit Leseberechtigungen, es sei denn, eine Person prüft jeden Schritt, bevor der Agent handelt.
::

## Sicherheits-Checkliste

- Bewahren Sie den Schlüssel in einer Zugangsdaten-Ressource auf, nie in Knotenparametern oder Notizen.
- Erstellen Sie einen Schlüssel für n8n und nennen Sie ihn `n8n-production`, damit Sie ihn einzeln widerrufen können.
- Geben Sie diesem Schlüssel nur die Berechtigungen, die die Workflows brauchen.
- Nutzen Sie einen separaten Schlüssel zum Testen, mit einer Testunterkunft, falls Sie eine haben.
- Exportieren Sie Workflows ohne Zugangsdaten und prüfen Sie jeden Export, bevor Sie ihn teilen.

## Fehlerbehebung

- **Der Knoten funktioniert im Editor, aber nicht nach Zeitplan.** Prüfen Sie die Zeitzone des Workflows und ob der Workflow aktiv ist.
- **Leere Ergebnisse.** Geben Sie die vollständige Antwort einmal aus und prüfen Sie das Datumsfenster und den `status`-Filter.
- **Fehler, die Sie nicht erklären können.** Lesen Sie `data.code` im Antwort-Body. Er ist zuverlässiger als die Meldung.

## Zusammenfassung

- Nutzen Sie Header-Auth-Zugangsdaten mit `Authorization: Bearer htk_...`.
- Testen Sie mit `GET /account/context`, bevor Sie irgendetwas anderes tun.
- Nutzen Sie REST für geplante Arbeit und wiederholen Sie nur Lesezugriffe.
- Nutzen Sie MCP für Agenten, mit Leseberechtigungen, es sei denn, eine Person gibt jeden Schreibzugriff frei.

Als Nächstes: [der Workflow für tägliche Anreisen](/blog/n8n-daily-arrivals-email-little-hotelier) oder [die vollständige Liste der MCP-Tools](/blog/hotelier-tools-mcp-tools-list).
