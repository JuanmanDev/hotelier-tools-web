---
title: "n8n und Little Hotelier: Anreisen von morgen täglich per E-Mail (mit Code)"
seoTitle: "n8n + Little Hotelier: tägliche Anreisen per E-Mail"
description: "Richten Sie einen n8n-Workflow ein, der die Anreisen von morgen aus Little Hotelier an die Rezeption mailt. Schritt für Schritt, mit Code zum Kopieren."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, automatisierung, workflow, little hotelier, api, anreisen, rezeption, no-code]
keywords: [n8n little hotelier, little hotelier automatisierung n8n, n8n hotel automatisierung, n8n hotel api workflow, tägliche anreisen e-mail hotel, n8n http request hotel api, hotel rezeption automatisierung n8n, hotelier tools n8n]
feature: automations
demoPath: /daily/arrivals
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Tageslisten in Hotelier Tools, Tab Anreisen für den 7. November 2026: zwei Demo-Gäste mit Zimmern, Ankunftszeiten, offenem Betrag und dem Hinweis Offener Betrag"
faq:
  - q: "Muss ich für n8n mit Little Hotelier Code schreiben?"
    a: "Schreiben nicht, nur kopieren. Der HTTP-Request-Node übernimmt den Abruf ohne Code, und der Code-Node in diesem Workflow besteht aus einem einzigen Block, den Sie unverändert einfügen. Wenn Sie die E-Mail anders formulieren möchten, ändern Sie einfach die Sätze in den Anführungszeichen."
  - q: "Welchen API-Endpunkt ruft der Workflow auf?"
    a: "GET /api/v1/daily/day mit dem Datum von morgen im Parameter date. Er liefert die Anreisen, Abreisen und anwesenden Gäste dieses Tages. Der Schlüssel benötigt die Berechtigung reservations.view; Nur lesen reicht dafür aus."
  - q: "Wo speichere ich den API-Schlüssel in n8n?"
    a: "In einem n8n-Credential vom Typ Header Auth mit dem Namen Authorization und dem Wert Bearer gefolgt von Ihrem htk_-Schlüssel. Tragen Sie ihn nicht direkt im Node ein, denn dort kann ihn jeder sehen, der den Workflow öffnet."
  - q: "Verschickt der Workflow Nachrichten an Gäste?"
    a: "Nein. Er liest nur die Anreisen aus und schickt eine E-Mail an Ihr Team. Mit einem Nur-lesen-Schlüssel kann er auch keine Buchung ändern."
  - q: "Was passiert, wenn der API-Aufruf um 7 Uhr morgens fehlschlägt?"
    a: "Aktivieren Sie Retry On Fail im HTTP-Request-Node und legen Sie einen zweiten Workflow mit einem Error Trigger an, der Sie benachrichtigt. Kommt gar keine E-Mail an – nicht einmal eine mit null Anreisen –, hat der Workflow nicht funktioniert."
---

Wenn Ihr Hotel, Ihre Pension oder Ihr B&B Little Hotelier nutzt, schickt Ihnen dieser [n8n](https://n8n.io)-Workflow jeden Tag die Anreisen von morgen per E-Mail: Name, Zimmer, Ankunftszeit und noch offener Betrag. Er liest die Daten über die API von Hotelier Tools aus, braucht vier Nodes und ändert nichts an Ihren Buchungen.

An den meisten Rezeptionen wird diese Liste von Hand erstellt. Jemand öffnet Little Hotelier, filtert die Anreisen, notiert späte Ankünfte und prüft offene Zahlungen. Das klappt fast jeden Tag gut. Der Tag, an dem es schiefgeht, ist meistens der, an dem die Familie um elf Uhr nachts ankommt und niemand ihr ein Zimmer zugewiesen hat.

Bevor Sie etwas einrichten, eine Alternative: Wenn Sie die Liste nur ansehen oder ausdrucken möchten, haben Sie sie schon in den **Tageslisten** (`/daily`) – ganz ohne n8n. Wie das funktioniert, steht in [Die Tageslisten von Little Hotelier](/blog/little-hotelier-daily-lists). Dieser Workflow ist für den Fall gedacht, dass die Liste automatisch zu Ihnen kommen soll.

## Was Sie brauchen

- Little Hotelier in Hotelier Tools unter **Zugangsdaten** verbunden.
- Ein n8n-Konto, in der n8n-Cloud oder auf Ihrem eigenen Server.
- Einen bereits funktionierenden E-Mail-Node: Send Email, Gmail oder Outlook.
- Einen Schlüssel von Hotelier Tools. Wählen Sie unter **API & MCP > API-Schlüssel** (`/developer/api-keys`) bei **Was er darf** die Option **Nur lesen** und bei **Läuft ab nach** **365 Tage**. Klicken Sie auf **Schlüssel erzeugen** und kopieren Sie ihn sofort, denn er wird nicht noch einmal angezeigt.

## Was der Workflow macht

1. **Schedule Trigger** startet um 07:00 Uhr.
2. **HTTP Request** fragt bei Hotelier Tools die Anreisen von morgen ab.
3. **Code** erstellt die E-Mail mit den Anreisen.
4. **Send Email** schickt sie an die Rezeption.

## Schritt 1: Schlüssel als Credential speichern

1. Legen Sie in n8n ein neues Credential vom Typ **Header Auth** an.
2. Nennen Sie es `Hotelier Tools`.
3. Header-Name: `Authorization`.
4. Header-Wert: `Bearer htk_IHR_SCHLÜSSEL`, mit einem Leerzeichen nach `Bearer`.

So steht der Schlüssel nicht direkt im Node, wo ihn jeder sehen könnte, der den Workflow öffnet.

## Schritt 2: Uhrzeit und Zeitzone festlegen

Fügen Sie einen **Schedule Trigger** hinzu, der jeden Tag um 07:00 Uhr läuft.

Öffnen Sie danach die Workflow-Einstellungen und wählen Sie unter **Timezone** die Zeitzone Ihres Hotels, zum Beispiel `Europe/London`. Das wird leicht vergessen. Ohne diese Einstellung kann 07:00 Uhr die Uhrzeit in New York sein – und „morgen“ ebenfalls.

## Schritt 3: Anreisen von morgen abrufen

Fügen Sie nach dem Trigger einen **HTTP Request**-Node hinzu:

| Einstellung | Wert |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/daily/day` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |
| Send Query Parameters | On |
| Parameter-Name | `date` |
| Parameter-Wert, als Expression | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |

Aktivieren Sie unter **Settings** die Option **Retry On Fail** mit 3 Versuchen. Die längste Wartezeit zwischen zwei Versuchen beträgt in n8n 5 Sekunden: genug für einen kurzen Verbindungsaussetzer, nicht für einen längeren Ausfall.

Führen Sie den Node aus. In der Antwort stehen die Anreisen unter `data.arrivals`, und jeder Eintrag hat diese Felder:

| Feld | Bedeutung | Hinweis |
|---|---|---|
| `guestName` | Nachname und Vorname | |
| `rooms` | Zugewiesene Zimmer | Leer, wenn noch kein Zimmer zugewiesen ist |
| `roomTypes` | Zimmertypen | |
| `nights` | Übernachtungen | |
| `adults`, `children`, `infants` | Personen | `null`, wenn der Wert nicht gelesen werden konnte |
| `eta` | Ankunftszeit, wie Little Hotelier sie liefert | `null`, wenn der Gast nichts angegeben hat |
| `balanceDue` | Noch offener Betrag | `null` bedeutet „nicht gelesen“, nicht 0 |
| `flags` | Hinweise, etwa `no_room` oder `unpaid` | |

Stornierte Buchungen erscheinen nicht in der Liste.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Tageslisten in Hotelier Tools, Tab Anreisen für den 7. November 2026, mit den Spalten Gast, Zimmer, Gäste, Aufenthalt, Kanal, Ankunftszeit, Offener Betrag, Online-Check-in und Notizen" caption="Dieselben Anreisen in Hotelier Tools. Öffnen Sie das Datum von morgen und vergleichen Sie es mit dem, was n8n empfängt." path="/daily/arrivals"}
::

## Schritt 4: Die E-Mail erstellen

Fügen Sie einen **Code**-Node im Modus **Run Once for All Items** hinzu und kopieren Sie diesen Code hinein:

```js [Code: Anreisen von morgen]
const day = $input.first().json.data;
const [year, month, number] = day.date.split('-');
const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const date = `${Number(number)}. ${months[Number(month) - 1]} ${year}`;

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const money = n => (n === null
  ? 'nicht gelesen, in Little Hotelier prüfen'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const people = r => {
  if (r.adults === null) return 'Gästezahl nicht gelesen';
  const parts = [count(r.adults, 'Erwachsener', 'Erwachsene')];
  if (r.children) parts.push(count(r.children, 'Kind', 'Kinder'));
  if (r.infants) parts.push(count(r.infants, 'Kleinkind', 'Kleinkinder'));
  return parts.join(', ');
};

const room = r => {
  const parts = [...r.rooms];
  if (r.flags.includes('no_room')) parts.push('NOCH ZUZUWEISEN');
  return parts.join(' + ') || 'nicht gelesen';
};

const cards = day.arrivals.map(r => [
  r.guestName || 'Gast ohne Namen',
  `  Zimmer: ${room(r)} (${r.roomTypes.join(', ') || 'Typ nicht gelesen'})`,
  `  Aufenthalt: ${r.nights === null ? 'Nächte nicht gelesen' : count(r.nights, 'Nacht', 'Nächte')}, ${people(r)}`,
  `  Ankunftszeit: ${r.eta ?? 'nicht angegeben'}`,
  `  Noch offen: ${money(r.balanceDue)}`,
  `  Buchung: ${r.bookingReference}`,
].join('\n'));

const total = day.arrivals.length;

return [{ json: {
  subject: `Anreisen morgen (${date}): ${total}`,
  text: total
    ? `Guten Morgen,\n\nmorgen, am ${date}, haben wir ${count(total, 'Anreise', 'Anreisen')}.\n\n${cards.join('\n\n')}`
    : `Guten Morgen,\n\nmorgen, am ${date}, gibt es keine Anreisen.`,
} }];
```

Dieser Code rät nichts. Fehlt eine Angabe, sagt er es. Und wenn niemand anreist, schickt er trotzdem eine E-Mail, damit Sie wissen, dass der Workflow gelaufen ist.

## Schritt 5: An die Rezeption mailen

Fügen Sie einen **Send Email**-Node (oder Gmail oder Outlook) hinzu und füllen Sie diese Felder aus:

- **To Email:** die E-Mail-Adresse der Rezeption
- **Subject:** `{{ $json.subject }}`
- **Email Format:** Text, nicht HTML, damit die Zeilenumbrüche erhalten bleiben
- **Text:** `{{ $json.text }}`

### So sieht die E-Mail aus

Die Gäste sind erfunden.

**Betreff:** Anreisen morgen (15. Januar 2027): 3

```text [Beispiel-E-Mail]
Guten Morgen,

morgen, am 15. Januar 2027, haben wir 3 Anreisen.

Berg, Emma
  Zimmer: 201 (Standard-Doppelzimmer)
  Aufenthalt: 5 Nächte, 1 Erwachsener
  Ankunftszeit: 17:00
  Noch offen: 342.78 EUR
  Buchung: EXAMPLE-1031

Marino, Onur
  Zimmer: 104 (Einzelzimmer)
  Aufenthalt: 2 Nächte, 1 Erwachsener
  Ankunftszeit: nicht angegeben
  Noch offen: 0.00 EUR
  Buchung: EXAMPLE-1036

Vidal, Clara
  Zimmer: NOCH ZUZUWEISEN (Familienzimmer)
  Aufenthalt: 3 Nächte, 2 Erwachsene, 1 Kind
  Ankunftszeit: 23:00
  Noch offen: 96.00 EUR
  Buchung: EXAMPLE-1042
```

Mit dieser Liste wissen Sie um fünf nach sieben drei Dinge: Clara braucht ein Zimmer, bei Onur muss jemand anrufen, um die Ankunftszeit zu klären, und um elf Uhr abends muss jemand da sein.

## So testen Sie den Workflow vor dem Veröffentlichen

1. Tragen Sie Ihre eigene Adresse bei **To Email** ein.
2. Klicken Sie auf **Execute workflow**.
3. Öffnen Sie **Tageslisten > Anreisen** für das Datum von morgen und vergleichen Sie: gleiche Anzahl Anreisen, gleiche Zimmer, gleiche Beträge.
4. Testen Sie einen Tag ohne Anreisen: Tragen Sie dazu ein festes Datum in den Parameter `date` ein.
5. Setzen Sie die Expression wieder ein, ändern Sie die Adresse auf die der Rezeption und veröffentlichen Sie den Workflow. In älteren Versionen von n8n heißt dieser Schalter **Active**.

Wir haben den Workflow anhand der API- und n8n-Dokumentation geschrieben, ihn aber nicht auf einer echten n8n-Installation ausgeführt. Überspringen Sie diesen Test nicht.

## Fehler und worauf Sie achten sollten

- **401.** Der Schlüssel wurde falsch kopiert, ist abgelaufen oder wurde widerrufen. Erstellen Sie einen neuen und aktualisieren Sie das Credential.
- **403 mit `permission_denied`.** Dem Schlüssel fehlt `reservations.view`. Prüfen Sie die Rolle der Person, die ihn erstellt hat.
- **409 mit `lh_not_connected`.** Little Hotelier muss noch unter **Zugangsdaten** verbunden werden.
- **423 mit `lh_frozen`.** Der Zugriff auf Little Hotelier ist nach fehlgeschlagenen Anmeldungen pausiert. Beheben Sie das in Hotelier Tools, bevor Sie den Workflow erneut starten.
- **502 mit `lh_unavailable`.** Little Hotelier hat nicht geantwortet. Das gibt sich meistens wieder: Führen Sie den Workflow etwas später erneut aus.
- **Null Anreisen an einem vollen Tag.** Prüfen Sie, welches Datum in `date` gesendet wurde und welche Zeitzone der Workflow nutzt.

Legen Sie einen zweiten Workflow an, der mit **Error Trigger** startet und Ihnen eine E-Mail schickt, und wählen Sie ihn in den Einstellungen des ersten Workflows als Fehler-Workflow aus.

## Einfache Verbesserungen ohne Risiko

- **Ein zweiter Lauf später am Tag.** Eine Buchung, die mittags für morgen eingeht, war in der E-Mail um sieben noch nicht drin. Fügen Sie dem Schedule Trigger eine zweite Uhrzeit hinzu, zum Beispiel 20:00 Uhr.
- **Abreisen.** Sie stehen in derselben Antwort unter `data.departures`. In [Die drei n8n-Rezepte für die Rezeption](/blog/n8n-little-hotelier-api-mcp-connect) finden Sie den Code für offene Beträge und Abreisen ohne Rechnung.
- **Ein anderer Kanal.** Tauschen Sie Send Email gegen den Node der Messaging-App, die Ihr Team nutzt. Der Text bleibt derselbe.

Belassen Sie den Workflow bei Nur lesen. Einem Gast zu schreiben oder eine Buchung zu ändern ist eine Entscheidung für Menschen. Und weil die E-Mail Namen und Beträge enthält, schicken Sie sie nur an Hoteladressen.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools ist weder mit SiteMinder, Little Hotelier oder n8n verbunden noch von ihnen empfohlen. Es gibt keinen offiziellen n8n-Node: Dieser Workflow nutzt den normalen HTTP-Request-Node. Das Entwicklerportal befindet sich im Alpha-Stadium und kann sich noch ändern.
::

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder sehen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) an, die ohne Anmeldung funktioniert.

## Zusammenfassung

- Vier Nodes: Schedule Trigger, HTTP Request, Code und Send Email.
- Der Aufruf lautet `GET /api/v1/daily/day` mit dem Datum von morgen, und die Anreisen stehen in `data.arrivals`.
- Verwenden Sie einen Nur-lesen-Schlüssel, gespeichert in einem Header-Auth-Credential.
- Stellen Sie die Zeitzone des Workflows ein. Ohne sie kann „morgen“ ein anderer Tag sein.
- Verschicken Sie die E-Mail auch bei null Anreisen und richten Sie einen Fehler-Workflow ein, der Sie benachrichtigt.
- Vergleichen Sie die erste E-Mail vor dem Veröffentlichen mit den **Tageslisten**.
