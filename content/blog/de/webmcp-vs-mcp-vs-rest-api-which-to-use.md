---
title: "WebMCP, MCP oder REST API: was sollte ein Hotel nutzen? Ein Entscheidungsleitfaden mit Beispielen"
seoTitle: "WebMCP, MCP oder REST API im Hotel: Entscheidungshilfe"
description: "Entscheidungshilfe für Hotels: wann WebMCP auf Ihrer Website, der MCP-Server für KI-Assistenten oder die REST API für Code passt, mit Beispielen und Checkliste."
date: 2026-11-26
category: ai
tags: [webmcp, mcp, rest api, ki-agenten, hotel-website, entscheidungshilfe, little hotelier]
keywords: [webmcp vs mcp, mcp vs rest api, webmcp oder mcp, welche api für hotel, hotel ki integration optionen, webmcp hotel buchung, mcp server hotel vs api, ki-agenten hotel website tools]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST-API-Referenzseite in Hotelier Tools mit den Endpunktgruppen, hier als Veranschaulichung der codebasierten Option für Hotel-Integrationen"
faq:
  - q: "Ist WebMCP ein Ersatz für MCP?"
    a: "Nein. MCP verbindet einen KI-Client mit einem Server. WebMCP verbindet einen Agenten im Browser eines Besuchers mit Tools, die eine Webseite deklariert. Sie lösen unterschiedliche Probleme und lassen sich gemeinsam nutzen."
  - q: "Was sollte ein Hotel nutzen, um Fragen zu den eigenen Buchungen zu beantworten?"
    a: "Den MCP-Server. Verbinden Sie Claude, ChatGPT oder Cursor mit Ihrem Schlüssel und stellen Sie Fragen wie, welche Anreisen morgen anstehen."
  - q: "Was sollte ein Hotel auf seiner Buchungswebsite nutzen?"
    a: "WebMCP, nur als Experiment und nur für schreibgeschützte Tools wie die Prüfung der Verfügbarkeit. Behalten Sie das normale Buchungsformular als funktionierenden Weg."
  - q: "Wann ist die REST API die richtige Wahl?"
    a: "Für geplante Jobs, Exporte, Abgleiche und alles, was jedes Mal gleich laufen muss. Es ist Code, der Ihnen gehört, mit festen Endpunkten und vorhersehbaren Fehlern."
  - q: "Lassen sich alle drei gleichzeitig nutzen?"
    a: "Ja. Eine typische Einrichtung nutzt die REST API für Berichte, MCP für Fragen des Personals und WebMCP für ein schreibgeschütztes Tool auf der Website, jeweils mit eigenem Schlüssel oder ganz ohne Schlüssel für die öffentliche Seite."
---

Ein Hotel, das KI bei seiner Software helfen lassen möchte, hat heute drei Optionen, die ähnlich klingen und es nicht sind. WebMCP lässt die eigene Website einem Agenten Tools anbieten. MCP lässt einen KI-Assistenten wie Claude oder ChatGPT Tools auf einem Server nutzen. Die REST API lässt Code dieselben Daten abrufen. Diese Anleitung vergleicht sie für die Hotelarbeit, gibt einen Entscheidungsweg vor und listet auf, was Sie prüfen sollten, bevor Sie eine davon bauen.

Hintergrundlektüre: [WebMCP erklärt](/blog/webmcp-explained-ai-agents-websites), [was ein MCP-Server ist](/blog/what-is-mcp-server-hotels) und [die REST-API-Referenz](/blog/hotelier-tools-openapi-rest-api-reference).

## Der Ein-Minuten-Vergleich

| | WebMCP | MCP-Server | REST API |
|---|---|---|---|
| Wo die Tools laufen | Im Browser des Besuchers, auf Ihrer Seite | Auf einem Server, aufgerufen von einem KI-Client | Auf einem Server, aufgerufen von Ihrem Code |
| Wer sie aufruft | Ein Agent in der Seite | Claude, ChatGPT, Cursor, VS Code | Skripte, n8n, Tabellen, Dashboards |
| Muss die Person auf Ihrer Website sein? | Ja | Nein | Nein |
| Braucht es einen Schlüssel? | Nein für öffentliche Lese-Tools, wenn Sie es so entwerfen | Ja | Ja |
| Standardstatus (Ende 2026) | Entwurf eines Community-Berichts, frühe Browser-Vorschau | Weit verbreitet bei KI-Clients | Dokumentierte OpenAPI-Spezifikation |
| Bester Einsatz im Hotel | "Sind nächstes Wochenende Zimmer frei?" auf der Buchungsseite | "Welche Anreisen haben noch kein Zimmer?" | "Exportiere die Reservierungen des letzten Monats" |

## Entscheidungsweg

Beantworten Sie der Reihe nach drei Fragen.

1. **Ist der Nutzer ein Gast auf Ihrer Website?** Wenn ja, ziehen Sie WebMCP in Betracht, aber nur für schreibgeschützte Tools, und lassen Sie den normalen Buchungsablauf intakt.
2. **Ist der Nutzer ein Mitarbeitender, der eine Frage stellt?** Wenn ja, nutzen Sie den MCP-Server mit einem Schlüssel, der die richtigen Berechtigungen hat.
3. **Muss ein Programm jeden Tag dieselbe Aufgabe ausführen?** Wenn ja, nutzen Sie die REST API oder n8n darauf aufbauend.

Wenn nichts davon zutrifft, brauchen Sie wahrscheinlich noch keine Integration.

## Beispiel: Verfügbarkeit auf einer Buchungsseite

Angenommen, ein Gast fragt einen Agenten auf Ihrer Website: "Haben Sie vom 3. bis 5. März ein Doppelzimmer?" Es gibt zwei Wege zu antworten:

- **WebMCP:** Die Seite stellt ein Tool `check_availability` bereit, das Ihr eigenes Backend aufruft. Der Agent ruft das Tool auf und liest das Ergebnis. Das funktioniert nur, solange der Gast auf Ihrer Seite ist.
- **REST API:** Ihr Backend ruft `GET /prices` und `GET /room-types` auf und gibt die Antwort an die Seite zurück. Das funktioniert für jeden Kanal, nicht nur für Browser, die WebMCP unterstützen.

Für die meisten Hotels ist die zweite Option die bessere Grundlage, und WebMCP ist die dünne Schicht darüber. Bauen Sie zuerst den Backend-Aufruf und entscheiden Sie dann, ob ein Browser-Tool etwas hinzufügt.

## Beispiel: Frage des Personals

"Welche Gäste reisen morgen an und haben noch einen offenen Betrag?" ist eine Frage für den MCP-Server. Das Personal stellt sie in Claude oder ChatGPT, liest die Antwort und handelt im Dashboard. Es ist kein Code nötig. Mehr dazu in den [Beispiel-Prompts](/blog/ai-prompts-little-hotelier-recipes).

## Beispiel: ein Tagesbericht

"Sende der Rezeption jeden Morgen eine E-Mail mit den Anreisen von morgen" ist ein Job für n8n auf der REST API. Er läuft ohne Person, muss also schreibgeschützt sein, und er braucht Wiederholungen. Siehe [den n8n-Anreise-Workflow](/blog/n8n-daily-arrivals-email-little-hotelier).

## Risiken, die Sie bei jeder Option prüfen sollten

- **WebMCP:** Die API ist ein Entwurf und benennt zwischen Versionen Dinge um. Prüfen Sie sie per Feature-Detection, halten Sie den Ausweichweg funktionsfähig und verlassen Sie sich nicht auf sie für Zahlungen oder Stornierungen.
- **MCP:** Schreib-Tools laufen außerhalb des Dashboards, sobald sie aufgerufen werden. Nutzen Sie für Assistenten schreibgeschützte Schlüssel, es sei denn, Sie haben einen klaren Freigabeschritt.
- **REST:** Fehler und Ratenlimits liegen in Ihrer Hand. Lesen Sie [die Anleitung zu Wiederholungen](/blog/hotel-api-rate-limits-retries-errors).

## Eine Checkliste, bevor Sie bauen

1. Schreiben Sie die Frage oder Aufgabe in einem Satz auf.
2. Wählen Sie die Option aus dem Entscheidungsweg.
3. Legen Sie fest, welche Berechtigungen das Tool braucht, und nutzen Sie nicht mehr als das.
4. Benennen Sie den Schlüssel nach dem Tool, damit Sie ihn einzeln widerrufen können.
5. Testen Sie mit einer Unterkunft, die Sie sich kaputt gehen lassen können, oder mit reinen Lese-Aufrufen.
6. Halten Sie einen Weg ohne KI funktionsfähig, etwa das normale Formular oder das Dashboard.

## Zusammenfassung

- WebMCP ist für einen Besucher auf Ihrer Seite; MCP ist für einen Assistenten; REST ist für Code.
- Beginnen Sie mit der REST API, denn WebMCP und MCP hängen beide von denselben Daten ab.
- Zuerst nur lesen, Schreibzugriffe nur mit einer Person im Prozess.
- Halten Sie den einfachen Weg für alle funktionsfähig.

Als Nächstes: [die Liste der MCP-Tools](/blog/hotelier-tools-mcp-tools-list) oder [die sechs Wege, Little Hotelier zu steuern](/blog/ways-to-control-little-hotelier-with-ai-and-code).
