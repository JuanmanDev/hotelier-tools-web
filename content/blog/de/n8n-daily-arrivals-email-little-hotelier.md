---
title: "n8n-Workflow: Jeden Morgen die Anreisen von morgen aus Little Hotelier per E-Mail senden (mit Code)"
seoTitle: "n8n + Little Hotelier: Workflow für tägliche Anreise-E-Mail"
description: "Bauen Sie einen n8n-Workflow, der morgens die Hotelier Tools API aufruft, die Anreisen von morgen filtert und die Rezeption mailt. Mit Code."
date: 2026-11-26
category: api
tags: [n8n, automatisierung, workflow, little hotelier, api, anreisen, rezeption, no-code]
keywords: [n8n little hotelier, n8n hotel automatisierung, little hotelier automatisierung n8n, n8n hotel api workflow, tägliche anreisen e-mail hotel automatisierung, n8n http request hotel api, hotel rezeption automatisierung n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Tägliche Anreiseliste in Hotelier Tools mit den Gästen, die heute einchecken, samt Zimmerkategorien und Statusabzeichen"
faq:
  - q: "Muss ich Code schreiben, um n8n mit Little Hotelier zu nutzen?"
    a: "Nicht viel. Der HTTP-Request-Knoten erledigt den API-Aufruf ohne Code. Dieser Workflow nutzt für den Filter einen kurzen Code-Knoten, den Sie auch mit den eingebauten If- und Filter-Knoten von n8n umsetzen können."
  - q: "Welchen API-Endpunkt ruft der Workflow auf?"
    a: "GET /reservations mit startDate und endDate auf morgen gesetzt sowie status=confirmed. Der Schlüssel braucht die Berechtigung reservations.view."
  - q: "Wo speichere ich den API-Schlüssel in n8n?"
    a: "In einer n8n-Zugangsdaten-Ressource vom Typ Header Auth mit dem Namen Authorization und dem Wert Bearer, gefolgt von Ihrem htk_-Schlüssel. Tippen Sie den Schlüssel nicht in den Knoten selbst, denn der Knoten ist für jeden sichtbar, der den Workflow bearbeiten kann."
  - q: "Sendet der Workflow Nachrichten an Gäste?"
    a: "Nicht in dieser Version. Er liest nur Reservierungen und sendet E-Mails an Ihr Team. Eine Gästenachricht hinzuzufügen ist ein eigener Schritt, der eine eigene Freigabe braucht."
  - q: "Was, wenn der API-Aufruf um 7 Uhr morgens fehlschlägt?"
    a: "Schalten Sie für den HTTP-Request-Knoten Retry On Fail mit kurzer Wartezeit ein und fügen Sie einen Fehlerzweig hinzu, der Ihnen den Fehlercode per E-Mail sendet. Ein Workflow, der stillschweigend fehlschlägt, ist schlimmer als einer, der sich verspätet."
---

Die meisten Rezeptionen beginnen den Tag mit derselben Frage: Wer reist heute oder morgen an, und was braucht er? Dieses Tutorial baut einen Workflow in [n8n](https://n8n.io), der jeden Morgen die Hotelier Tools API fragt, die bestätigten Anreisen von morgen behält und die Liste an das Team mailt. Es dauert etwa 20 Minuten, nutzt nur den Reservierungs-Endpunkt und läuft, ohne dass Sie das Dashboard öffnen.

Sie brauchen eine n8n-Instanz (Cloud oder selbst gehostet), einen Hotelier-Tools-API-Schlüssel mit `reservations.view` und einen E-Mail-Knoten, den Sie bereits nutzen. Für den Schlüssel folgen Sie der [API-Authentifizierung](/blog/hotel-api-authentication-api-keys).

## Was der Workflow macht

1. **Schedule Trigger** startet jeden Tag um 07:00 Uhr.
2. **HTTP Request** ruft `GET /reservations` für morgen mit `status=confirmed` auf.
3. **Code** behält nur Zeilen, deren Check-in morgen ist, und formatiert eine kurze Liste.
4. **Send Email** mailt die Liste an die Rezeption.

## Schritt 1: den Schlüssel als Zugangsdaten speichern

1. Öffnen Sie in n8n **Credentials, Create credential** und wählen Sie **Header Auth**.
2. Name: `Hotelier Tools`.
3. Header-Name: `Authorization`.
4. Header-Wert: `Bearer htk_YOUR_KEY`.

Wenn Sie den Schlüssel als Zugangsdaten speichern, bleibt er aus dem Knoten, aus exportierten Workflows und aus den Protokollen heraus, die Personen beim Bearbeiten des Ablaufs sehen.

## Schritt 2: der Zeitplan

Fügen Sie einen **Schedule Trigger** mit der Regel "jeden Tag um 07:00 Uhr" in der Zeitzone Ihres Hotels hinzu. Stellen Sie auch in den Einstellungen des Workflows die Zeitzone ein, damit 07:00 Uhr Ortszeit bedeutet.

## Schritt 3: der HTTP-Request-Knoten

Fügen Sie nach dem Trigger einen **HTTP Request**-Knoten hinzu:

| Einstellung | Wert |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type, dann Header Auth, dann **Hotelier Tools** |
| Send Query Parameters | On |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

Schalten Sie unter **Settings** dieses Knotens **Retry On Fail** mit drei Versuchen und 60 Sekunden Wartezeit ein. Ein kurzer Aussetzer von Little Hotelier stoppt die Morgen-E-Mail dann nicht.

Führen Sie den Knoten einmal aus. Die Ausgabe hat die Felder `success`, `count` und `data`, und die Reservierungen stehen in `data`. Jede Reservierung hat `guestName`, `status`, `checkIn`, `checkOut`, `roomType` und `totalAmount`. Prüfen Sie Ihre eigene Ausgabe, denn laut Schema kann die Form variieren.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Tägliche Anreiseliste in Hotelier Tools mit Gästenamen, Zimmerkategorien und Statusabzeichen für die Gäste, die heute einchecken" caption="Dieselben Anreisen, die Sie aus n8n per E-Mail senden, hier im Dashboard, damit Sie die Zahlen für einen Tag vergleichen können." path="/daily-lists"}
::

## Schritt 4: im Code-Knoten filtern

Fügen Sie einen **Code**-Knoten im Modus "Run Once for All Items" hinzu und fügen Sie dies ein:

```js [Code node]
// Keep only reservations whose check-in is tomorrow, and build one text line per guest.
const tomorrow = $now.plus({ days: 1 }).toFormat('yyyy-MM-dd');
const rows = ($input.first().json.data ?? []).filter(r => r.checkIn === tomorrow);

const lines = rows
  .sort((a, b) => String(a.roomType ?? '').localeCompare(String(b.roomType ?? '')))
  .map(r => `- ${r.guestName ?? 'Guest'} | ${r.roomType ?? 'room type not set'} | ${r.status}`);

return [{
  json: {
    date: tomorrow,
    count: rows.length,
    subject: `Arrivals tomorrow (${tomorrow}): ${rows.length}`,
    body: rows.length
      ? `Confirmed arrivals for ${tomorrow}:\n\n${lines.join('\n')}`
      : `No confirmed arrivals for ${tomorrow}.`,
  },
}];
```

Zwei Details sind hier wichtig. Der Filter vergleicht `checkIn` als einfachen `YYYY-MM-DD`-String, es gibt also keine Zeitzonen-Überraschung. Und ein Tag ohne Anreisen sendet trotzdem eine E-Mail, die dem Team sagt, dass der Workflow gelaufen ist.

## Schritt 5: die E-Mail senden

Fügen Sie einen **Send Email**-Knoten hinzu (oder Gmail, Outlook oder Slack, je nachdem, was das Team liest). Ordnen Sie zu:

- **To:** die Adresse Ihrer Rezeption
- **Subject:** `{{ $json.subject }}`
- **Text:** `{{ $json.body }}`

Senden Sie einen Test an sich selbst und aktivieren Sie dann den Workflow.

## Fehler und worauf Sie achten sollten

- **401 Unauthorized.** Die Zugangsdaten sind falsch oder der Schlüssel wurde widerrufen. Erstellen Sie einen neuen Schlüssel und aktualisieren Sie die Zugangsdaten, nicht die Knoten.
- **403 mit `permission_denied`.** Dem Schlüssel fehlt `reservations.view`. Lesen Sie `data.permission` im Fehler-Body.
- **429.** Zu viele Aufrufe in einer Minute. Ein Workflow, der einmal täglich läuft, sollte das nie erreichen. Prüfen Sie daher, dass kein anderes Skript die IP teilt.
- **Null Zeilen an einem vollen Tag.** Prüfen Sie, dass der Reservierungsstatus `confirmed` ist und nichts anderes. Bestätigen Sie auch das Datumsfenster in der Ausgabe.

Fügen Sie einen **Error Trigger**-Workflow hinzu, der Ihnen eine E-Mail sendet, wenn dieser hier fehlschlägt. Eine Morgenliste, die nie ankommt, übersieht man leicht.

## Besser machen, ohne es riskant zu machen

- Fügen Sie eine zweite E-Mail für die Abreisen am nächsten Morgen hinzu, nach demselben Muster mit `checkOut`.
- Senden Sie die Liste mit derselben Ausgabe des Code-Knotens an Slack statt per E-Mail.
- Lassen Sie den Workflow nur lesend. Eine Nachricht an Gäste oder eine Änderung an einer Reservierung sollte ein eigener, bewusster Schritt mit Freigabe durch eine Person sein.

Zu den anderen Wegen, n8n zu verbinden, lesen Sie [n8n und Little Hotelier: API und MCP-Server verbinden](/blog/n8n-little-hotelier-api-mcp-connect). Zu den Details des Aufrufs siehe [Reservierungen mit Code auflisten](/blog/hotel-api-list-reservations-code).

## Zusammenfassung

- Schedule, HTTP Request, Code, E-Mail: vier Knoten.
- Der Schlüssel liegt in einer Header-Auth-Zugangsdaten-Ressource, nie in einem Knoten.
- Filtern Sie `checkIn` als Datums-String und senden Sie auch dann eine E-Mail, wenn die Liste leer ist.
- Schalten Sie Wiederholungen und einen Fehler-Workflow ein und lassen Sie ihn dann nur lesend.
