---
title: "WebMCP erklärt: Wie Websites KI-Agenten eigene Tools geben (und was das für Hotels bedeutet)"
seoTitle: "WebMCP erklärt: Website-Tools für KI-Agenten (2026)"
description: "Mit WebMCP bietet eine Webseite KI-Agenten eigene Tools an. Was der Entwurf sagt, wie registerTool funktioniert, Browser-Support und was Hotels tun können."
date: 2026-11-25
category: ai
tags: [webmcp, mcp, ki-agenten, browser, hotel-website, seo]
keywords: [webmcp, was ist webmcp, webmcp erklärt, navigator.modelContext, document.modelContext, registerTool webmcp, webmcp vs mcp, ki agenten website tools, webmcp hotel website, webmcp chrome]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "MCP-Einrichtungsseite in Hotelier Tools mit einer Erklärung What is MCP und Tabs zur Client-Konfiguration, hier als Beispiel dafür, wie sich KI-Clients mit Tools verbinden"
faq:
  - q: "Was ist WebMCP in einem Satz?"
    a: "WebMCP ist eine Browser-API im Entwurfsstadium, mit der eine Webseite JavaScript-Tools mit Namen, Beschreibung und Eingabeschema registrieren kann, sodass ein KI-Agent im selben Browser sie aufrufen kann, während sich der Besucher auf dieser Seite befindet."
  - q: "Ist WebMCP dasselbe wie MCP?"
    a: "Nein. MCP verbindet einen KI-Client über das Netzwerk mit einem Server. WebMCP verbindet einen Agenten in der Seite mit Tools, die die Seite selbst im Browser bereitstellt. Beide nutzen die Idee eines benannten Tools mit Beschreibung und Eingabeschema, daher kann eine Website beides anbieten."
  - q: "Ist WebMCP ein W3C-Standard?"
    a: "Noch nicht. Das aktuelle Dokument ist ein Draft Community Group Report der Web Machine Learning Community Group vom 24. November 2026. Darin steht, dass es kein W3C Standard ist und sich nicht auf dem Standards Track befindet."
  - q: "Welche Browser unterstützen WebMCP?"
    a: "Chrome bietet eine frühe Vorschau und einen Origin Trial an, in Edge ist es hinter einem Flag verfügbar. In den von uns geprüften Quellen gab es keine festen Zusagen von Firefox oder Safari. Prüfen Sie die Versionshinweise des jeweiligen Browsers, bevor Sie etwas bauen, auf das sich Besucher verlassen."
  - q: "Sollte ein Hotel WebMCP jetzt auf seiner Buchungsseite einbauen?"
    a: "Nur als Experiment. Testen Sie damit, ob sich Verfügbarkeit und Preise über Tools abfragen lassen, behalten Sie das normale Buchungsformular als funktionierenden Weg bei und lassen Sie ein Tool niemals eine Zahlung ausführen oder eine Buchung stornieren, ohne dass der Gast dies bestätigt."
---

WebMCP ist eine vorgeschlagene Browser-API, mit der eine Webseite ihre eigenen Aktionen für einen KI-Agenten beschreiben kann. Statt dass ein Agent rät, auf welche Schaltfläche er in einem Buchungsformular klicken soll, registriert die Seite ein Tool wie `check_availability`, mit einer verständlichen Beschreibung und einem Schema für die Eingaben. Der Agent liest diese Liste, ruft das Tool auf und erhält strukturierte Daten zurück. Es handelt sich noch um einen Entwurf, betrachten Sie also alles Folgende als Momentaufnahme von Ende November 2026.

Dieser Artikel erklärt, was der Entwurf sagt, wie der Code aussieht, wie es um die Browser-Unterstützung steht und was das für eine Hotel-Website bedeuten könnte. Zum serverseitigen Standard, der Claude und ChatGPT mit Software wie einem Property-Management-System verbindet, lesen Sie zuerst [was ein MCP-Server ist](/blog/what-is-mcp-server-hotels).

## WebMCP in einem Absatz

Ein Browser-Tab kann bereits JavaScript ausführen, das mit der Seite kommuniziert. WebMCP fügt einen Standardort hinzu, an dem dieses JavaScript als **Tools** veröffentlicht wird. Ein Tool hat einen `name`, eine `description`, ein `inputSchema` (JSON Schema für seine Argumente) und eine `execute`-Funktion. Jeder Agent, dem der Browser Zugriff auf die Seite gewährt, kann diese Tools auflisten und aufrufen, in der Regel im Auftrag des Besuchers, der gerade vor dem Bildschirm sitzt.

Die Idee ist dieselbe wie bei MCP: Aktionen benennen, beschreiben und das Modell wählen lassen. Der Unterschied liegt darin, wo die Tools leben. MCP-Tools liegen auf einem Server. WebMCP-Tools liegen in der Seite selbst und können daher die Sitzung des Besuchers, Cookies und das nutzen, was bereits auf dem Bildschirm zu sehen ist.

## Was der Spezifikationsentwurf heute sagt

Auf Grundlage des Draft Community Group Report sind dies die Teile, die für Entwickler am wichtigsten sein dürften:

- **Der Einstiegspunkt ist `document.modelContext`.** Frühe Chrome-Builds lieferten `navigator.modelContext`, und ältere Anleitungen verwenden es noch. Der aktuelle Entwurf definiert die API auf `Document`, daher sollte Code auf beides prüfen, solange der Name nicht feststeht.
- **`registerTool(tool, options)`** fügt ein Tool hinzu und gibt ein Promise zurück. Es gibt kein separates `unregisterTool`. Sie entfernen ein Tool, indem Sie das `AbortSignal` abbrechen, das Sie in `options.signal` übergeben.
- **`getTools()`** listet die Tools auf, die ein Aufrufer sehen darf. **`executeTool()`** ruft eines davon auf.
- **Tool-Namen** sind 1 bis 128 Zeichen lang: Buchstaben, Ziffern, `_`, `-` und `.`.
- **Annotations** sagen Agenten, wie vorsichtig sie sein sollen. `readOnlyHint` kennzeichnet ein Tool, das nichts verändert. `consequentialHint` kennzeichnet eines mit realen Auswirkungen, etwa einer Zahlung, damit ein Agent zuerst beim Nutzer nachfragen kann. Laut Spezifikation sind diese Hinweise nur empfehlend, und Agenten dürfen sich nicht allein darauf verlassen, was eine Website über ihre eigenen Tools behauptet.
- **`exposedTo`** erlaubt einer Website, einzuschränken, welche Origins ein Tool sehen können. Das ist wichtig, wenn Ihre Seite in andere Websites eingebettet wird.
- **Events** wie `ontoolchange` teilen der Seite mit, wenn sich die Tool-Liste ändert.
- **Berechtigungen.** Die Berechtigung `tools` kann mit `allow="tools"` an iframes delegiert oder mit einem `Permissions-Policy`-Header abgeschaltet werden.

Der Entwurf definiert keinen Zustimmungsdialog. Das bleibt dem Browser und dem Agenten überlassen. In der von uns gelesenen Version gibt es auch keine deklarativen HTML-Formularattribute, Tools werden also per JavaScript registriert.

## So sieht der Code aus

Dies ist eine Skizze der Entwurfsstruktur für eine Hotel-Buchungsseite. Prüfen Sie den Editor's Draft, bevor Sie sie veröffentlichen, denn Namen und Rückgabetypen können sich noch ändern.

```js [booking-page.js]
const controller = new AbortController();

await document.modelContext.registerTool({
  name: "check_availability",
  description: "Check whether rooms are free between two dates and return the lowest price per night.",
  inputSchema: {
    type: "object",
    properties: {
      checkIn:  { type: "string", format: "date", description: "Arrival date, YYYY-MM-DD" },
      checkOut: { type: "string", format: "date", description: "Departure date, YYYY-MM-DD" },
      guests:   { type: "integer", minimum: 1, default: 2 }
    },
    required: ["checkIn", "checkOut"]
  },
  annotations: { readOnlyHint: true },
  execute: async ({ checkIn, checkOut, guests = 2 }) => {
    const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
    return JSON.stringify(await res.json());
  }
}, { signal: controller.signal });

// Später, wenn das Widget entfernt wird:
controller.abort();
```

Beachten Sie, was das Tool nicht tut. Es bucht nichts. Ein Buchungs-Tool wäre ein separates Tool mit `consequentialHint: true`, und das normale Formular würde den Gast weiterhin um Bestätigung bitten.

## Stand der Browser-Unterstützung

- **Chrome** hat WebMCP als frühe Vorschau und in einem Origin Trial ausgeliefert. Hier können Sie experimentieren.
- **Edge** bietet es hinter einem Flag an.
- **Firefox und Safari** hatten sich in den von uns geprüften Quellen nicht dazu verpflichtet.
- **KI-Agenten.** Ein Audit vom Mai 2026 berichtete, dass keiner der großen gehosteten Agenten diese Tools in der Seite direkt aufgerufen hat. Die meisten Agenten erreichen Websites weiterhin über Screenshots, Klicks und MCP-Server. Ein WebMCP-Tool ist also noch kein Weg, von einem gängigen Assistenten gefunden zu werden.

Kurz gesagt: Es lohnt sich, WebMCP jetzt zu verstehen und Prototypen zu bauen, aber als Buchungskanal können Sie noch nicht darauf zählen.

## Was es für eine Hotel-Website bedeuten könnte

Eine Hotel-Website hat bereits die Daten, die ein Agent bräuchte: Zimmer, Preise, Daten und Richtlinien. Drei Experimente sind sinnvoll:

1. **Verfügbarkeit nur lesend.** Stellen Sie `check_availability` mit `readOnlyHint: true` bereit, gestützt auf dieselbe Engine, die auch das Buchungsformular nutzt, damit die Antwort mit dem übereinstimmt, was ein Gast sehen würde.
2. **Fragen zu Richtlinien.** Ein Tool `get_cancellation_policy`, das den Text aus Ihrem Ratenplan zurückgibt, zusammen mit dem Datum der letzten Aktualisierung.
3. **Übergabe an einen Menschen.** Ein Tool `request_callback`, das Ihr Kontaktformular mit bereits ausgefüllten Daten öffnet.

Belassen Sie Zahlung und Stornierung auf Ihren normalen Checkout-Seiten, wo der Gast den Preis sieht und per Klick bestätigt.

## WebMCP und der Rest Ihres KI-Setups

WebMCP ersetzt nicht den MCP-Server, über den Claude oder ChatGPT Ihre Hoteldaten lesen. Die beiden lösen unterschiedliche Probleme:

| | MCP-Server | WebMCP-Tools |
|---|---|---|
| Wo die Tools liegen | Auf einem Server, den Sie betreiben oder anbinden | Im Browser-Tab des Besuchers |
| Wer sie aufruft | Ein KI-Client wie Claude, ChatGPT, Cursor | Ein Agent, der in dieser Seite läuft |
| Besucher muss auf Ihrer Seite sein | Nein | Ja |
| Typische Nutzung im Hotel | „Welche Buchungen reisen diese Woche an?“ | „Sind nächsten Freitag Zimmer frei?“ auf der Buchungsseite |
| Status (Ende 2026) | In vielen Clients verfügbar | Entwurf, frühe Browser-Vorschau |

Um Little-Hotelier-Daten schon heute mit einem KI-Assistenten zu verbinden, nutzen Sie den MCP-Server aus [den MCP-Einrichtungsanleitungen](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Für die REST-Seite lesen Sie die [Hotelier Tools API-Referenz](/blog/hotelier-tools-openapi-rest-api-reference).

::callout{type="note" title="Prüfen Sie den Entwurf, bevor Sie bauen"}
Die WebMCP-API ändert sich noch. Das von uns gelesene Dokument war auf den 24. November 2026 datiert, und zwischen den Entwürfen werden Dinge umbenannt. Prüfen Sie per Feature-Detection auf `document.modelContext` und `navigator.modelContext`, halten Sie den Fallback-Weg ohne Tools funktionsfähig und lesen Sie die Spezifikation vor jedem Release erneut.
::

## Checkliste für Sicherheit und Datenschutz

- Kennzeichnen Sie alles, was nur Daten liest, mit `readOnlyHint: true`, und alles, was Geld ausgibt oder eine Buchung ändert, mit `consequentialHint: true`.
- Validieren Sie jede Eingabe auf dem Server, nicht nur im Schema. Ein Agent kann jeden beliebigen Wert senden.
- Geben Sie nur zurück, was ein Gast sehen darf. Geben Sie keine Namen, Telefonnummern oder Zahlungsdaten anderer Gäste zurück.
- Verwenden Sie `exposedTo`, wenn Ihre Seite nicht von anderen Websites aus aufrufbar sein soll.
- Protokollieren Sie Tool-Aufrufe, damit Sie sehen, was ein Agent angefragt hat.

## Zusammenfassung

- WebMCP ist eine Browser-API im Entwurfsstadium für KI-Tools auf Seitenebene, noch kein W3C Standard.
- Der aktuelle Entwurf verwendet `document.modelContext.registerTool()`; ältere Builds nutzten `navigator.modelContext`.
- Chrome bietet eine frühe Vorschau, der Rest des Browsermarkts hat sich nicht festgelegt.
- Hotels sollten mit Tools für Verfügbarkeit (nur lesend) und Richtlinien auf einer Testseite beginnen und Buchungen sowie Zahlungen im normalen, vom Menschen bestätigten Ablauf belassen.
- Für den KI-Zugriff auf Ihre Hoteldaten nutzen Sie heute einen MCP-Server, für eigene Software die REST-API.
