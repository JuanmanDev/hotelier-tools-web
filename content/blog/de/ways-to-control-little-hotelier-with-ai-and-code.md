---
title: "Sechs Wege, Little Hotelier mit KI und Code zu steuern: Dashboard, REST API, MCP, WebMCP, n8n und Chrome-Erweiterungen im Vergleich"
seoTitle: "Little Hotelier mit KI steuern: 6 Wege im Vergleich"
description: "Sechs Wege, mit Little Hotelier zu arbeiten: Dashboard, REST API, MCP, n8n, WebMCP und Chrome-Erweiterungen, verglichen mit den jeweiligen Risiken."
date: 2026-11-26
category: ai
tags: [ki, mcp, api, webmcp, n8n, automatisierung, little hotelier, integrationen, hotelbetrieb]
keywords: [little hotelier mit ki steuern, little hotelier ki, little hotelier api nutzen, little hotelier automatisierung, hotelsoftware ki tools, little hotelier mcp webmcp n8n, hotel pms ki integration, hotelier tools integrationen]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Dashboard-Übersicht von Hotelier Tools mit den heutigen Anreisen, den offenen Aufgaben und den Schnellzugriffen auf die wichtigsten Module der Unterkunft"
faq:
  - q: "Was ist der einfachste Weg, Little Hotelier mit KI zu steuern?"
    a: "Verbinden Sie Claude, ChatGPT oder Cursor mit dem Hotelier-Tools-MCP-Server und Ihrem API-Schlüssel und stellen Sie dann Fragen in normaler Sprache. Beginnen Sie mit reinen Leseanfragen, etwa welche Gäste morgen anreisen."
  - q: "Muss ich Entwickler sein?"
    a: "Nein, nicht für das Dashboard, die MCP-Verbindung und die n8n-Vorlagen. Die REST API und WebMCP erfordern etwas Code, aber die Beispiele auf dieser Website lassen sich kopieren und anpassen."
  - q: "Welche Option ist am sichersten?"
    a: "Das Dashboard, denn jeder Schreibzugriff wartet auf eine Freigabekarte. MCP und die API führen Schreibaktionen aus, sobald sie aufgerufen werden. Nutzen Sie daher Schlüssel mit nur den Berechtigungen, die Sie brauchen."
  - q: "Kann der Browser eines Gastes diese Tools nutzen?"
    a: "Nur mit WebMCP, und nur auf einer Seite, die Sie selbst bauen und kontrollieren. WebMCP-Tools leben in der Seite. Sie sind ein Entwurfsstandard, betrachten Sie sie daher vorerst als Experiment."
  - q: "Kann ich mehrere Methoden gleichzeitig nutzen?"
    a: "Ja. Viele Teams nutzen das Dashboard für die tägliche Arbeit, MCP für Fragen, die API für Berichte und n8n für geplante Jobs. Nutzen Sie für jede einen eigenen Schlüssel."
---

Es gibt heute nicht den einen Weg, mit der Software eines Hotels zu arbeiten. Dieselbe Frage, "wer reist morgen an und hat noch nicht bezahlt?", kann eine Person beantworten, die sich durch das Dashboard klickt, Claude in einem Chatfenster, ein Skript, das jeden Morgen läuft, oder ein n8n-Workflow, der die Liste per E-Mail sendet. Jede Methode passt zu einer anderen Aufgabe und bringt ein anderes Risiko mit. Dieser Artikel stellt die sechs vor, die Hotelier Tools unterstützt, damit Sie für jede Aufgabe die richtige wählen können.

Die Kurzfassung: Nutzen Sie das Dashboard für Urteilsvermögen, MCP für Fragen, die REST API für zuverlässigen Code, n8n für Zeitpläne, WebMCP für Tools auf Ihrer eigenen Website und Browser-Erweiterungen für den Little-Hotelier-Bildschirm selbst.

## Die sechs Wege auf einen Blick

| Methode | Wer nutzt sie | Typische Aufgabe | Schreibzugriff? | Hier beginnen |
|---|---|---|---|---|
| Dashboard | Rezeption, Inhaber | Tägliche Arbeit mit Freigaben | Ja, mit Freigabekarten | [Hotelier-Tools-Leitfaden](/blog/little-hotelier-tips) |
| MCP-Server | KI-Clients: Claude, ChatGPT, Cursor, VS Code | Fragen und mehrstufige Hilfe | Ja, läuft beim Aufruf | [MCP-Einrichtung](/blog/little-hotelier-mcp-claude-code-cursor-vscode) |
| REST API | Entwickler, Tabellen, Dashboards | Berichte, Abgleiche, Exporte | Ja, läuft beim Aufruf | [API-Authentifizierung](/blog/hotel-api-authentication-api-keys) |
| n8n | Alle, die mit Knoten umgehen können | Geplante Nachrichten und Berichte | Nur wenn Sie Schreibknoten hinzufügen | [Workflow für tägliche Anreisen](/blog/n8n-daily-arrivals-email-little-hotelier) |
| WebMCP | Entwickler mit einer Hotel-Website | Tools für einen Agenten auf Ihrer Seite | Hängt von Ihrem Code ab | [WebMCP erklärt](/blog/webmcp-explained-ai-agents-websites) |
| Chrome-Erweiterungen | Mitarbeitende, die täglich Little Hotelier nutzen | Kleine Korrekturen am Little-Hotelier-Bildschirm | Nein, sie ändern die Ansicht | [Chrome-Erweiterungen](/blog/little-hotelier-chrome-extensions) |

## 1. Das Dashboard

Das Dashboard ist der sicherste Weg zu handeln. In Hotelier Tools wartet alles, was eine Buchung, einen Preis oder eine Gästenachricht ändert, auf eine Freigabekarte, die eine Person liest, bevor es ausgeführt wird. Nutzen Sie es für Arbeit, die Urteilsvermögen braucht.

## 2. Der MCP-Server

MCP verbindet einen KI-Client mit Ihrem Schlüssel mit Hotelier Tools. Der Client kann die verfügbaren Tools auflisten, aufrufen und in normaler Sprache antworten. Es ist der schnellste Weg, Fragen über die ganze Unterkunft zu stellen: Anreisen, Zimmerkategorien, Rechnungen, E-Mails. Denken Sie daran, dass außerhalb des Dashboards ein Schreib-Tool ausgeführt wird, sobald der Agent es aufruft. Lesen Sie [die Tool-Liste](/blog/hotelier-tools-mcp-tools-list), bevor Sie einem Agenten Schreibzugriff geben.

## 3. Die REST API

Die REST API ist für Code, der jedes Mal gleich laufen muss. Jeder Endpunkt hat einen festen Zweck, eine dokumentierte Berechtigung und einen vorhersehbaren Fehlercode. Sie eignet sich für Berichte, Exporte und Abgleiche. Beginnen Sie mit [Reservierungen auflisten](/blog/hotel-api-list-reservations-code) und behalten Sie [Ratenlimits und Wiederholungen](/blog/hotel-api-rate-limits-retries-errors) im Blick.

## 4. n8n

n8n gibt Ihnen Zeitpläne, Verzweigungen und Benachrichtigungen, ohne dass Sie einen Server schreiben. Eine tägliche E-Mail mit den Anreisen, eine wöchentliche Belegungsübersicht oder ein Slack-Alarm bei einer fehlgeschlagenen Zahlung sind typische Jobs. Verbinden Sie über den HTTP-Request-Knoten mit einer Header-Auth-Zugangsdaten-Ressource. Die Einrichtung lesen Sie in [n8n verbinden](/blog/n8n-little-hotelier-api-mcp-connect).

## 5. WebMCP

WebMCP ist eine Browser-API im Entwurfsstadium, mit der eine Webseite eigene Tools für einen Agenten im Browser des Besuchers veröffentlichen kann. Für ein Hotel könnte das "Verfügbarkeit prüfen" auf der Buchungsseite bedeuten. Es ist noch kein W3C-Standard, und die Browser-Unterstützung ist früh. Nutzen Sie es als Experiment, lassen Sie das normale Buchungsformular funktionsfähig und lassen Sie nie ein Tool eine Zahlung entgegennehmen oder eine Buchung stornieren, ohne dass ein Gast das bestätigt. Die vollständige Erklärung steht in [WebMCP erklärt](/blog/webmcp-explained-ai-agents-websites), die Entscheidungshilfe in [WebMCP, MCP oder REST: was Sie nutzen sollten](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).

## 6. Chrome-Erweiterungen

Die Hotelier-Tools-Chrome-Erweiterungen verändern, wie der Little-Hotelier-Bildschirm für Mitarbeitende aussieht und sich verhält: kompakte Kalender, bessere Tabellen, touchfreundliche Layouts und eine Provisionsansicht. Sie sind keine KI-Oberfläche. Nutzen Sie sie, wenn das Problem der Bildschirm selbst ist.

## Welche sollten Sie wählen?

- **"Wer checkt morgen ein?"** Fragen Sie den MCP-Server oder lesen Sie die Anreiseliste im Dashboard.
- **"Sende mir diese Liste jeden Morgen."** Nutzen Sie n8n.
- **"Exportiere die Reservierungen des letzten Quartals in eine Tabelle."** Nutzen Sie die REST API mit einem Skript.
- **"Gäste sollen auf meiner Website Daten prüfen können."** Bauen Sie WebMCP-Tools als Experiment und behalten Sie das normale Formular.
- **"Der Kalender ist auf einem Tablet schwer lesbar."** Nutzen Sie die Chrome-Erweiterung.

## Sicherheitsregeln, die für alle sechs gelten

1. Ein Schlüssel pro Tool, nach dem Tool benannt, damit Sie einen einzelnen widerrufen können.
2. Zuerst Leseberechtigungen. Fügen Sie Schreibrechte nur für eine bestimmte Aufgabe hinzu.
3. Halten Sie Schreib-Tools hinter der Freigabe einer Person oder innerhalb eines Workflows, den Sie getestet haben.
4. Committen Sie nie einen Schlüssel und fügen Sie ihn nie in einen geteilten Chat ein.

## Zusammenfassung

- Dashboard für Urteilsvermögen, MCP für Fragen, REST für zuverlässigen Code, n8n für Zeitpläne, WebMCP für Ihre Website, Erweiterungen für den Bildschirm.
- Nutzen Sie die kleinste Berechtigung, die die Aufgabe erledigt.
- Schreibzugriffe außerhalb des Dashboards laufen sofort; planen Sie das ein.

Als Nächstes: [die Liste der MCP-Tools](/blog/hotelier-tools-mcp-tools-list) und [Beispiel-Prompts für KI-Assistenten](/blog/ai-prompts-little-hotelier-recipes).
