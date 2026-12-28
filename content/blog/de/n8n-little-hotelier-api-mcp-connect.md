---
title: "n8n mit Little Hotelier verbinden: drei Rezepte für die Rezeption mit Nur-lesen-Schlüssel"
seoTitle: "n8n mit Little Hotelier: 3 Rezepte für die Rezeption"
description: "n8n über die Hotelier Tools API mit Little Hotelier verbinden: Schlüssel nur zum Lesen, Testabruf, drei Rezepte mit Code und Optionen ohne Programmieren."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, mcp, api, automatisierung, little hotelier, integrationen, rezeption, no-code]
keywords: [n8n little hotelier, n8n mit little hotelier verbinden, little hotelier n8n integration, n8n little hotelier api, n8n hotel pms, n8n hotel rezeption automatisieren, n8n mcp server hotel, n8n mcp client tool, api-schlüssel nur lesen hotel]
feature: automations
demoPath: /daily/departures
cover: /images/blog/demo/en/daily-lists-departures.webp
coverAlt: "Tageslisten in Hotelier Tools, Reiter Abreisen für den 7. November 2026: zwei Demo-Gäste, beide mit dem Hinweis Nicht abgerechnet, einer davon ohne zugewiesenes Zimmer"
faq:
  - q: "Kann sich n8n direkt mit Little Hotelier verbinden?"
    a: "Wir haben keine öffentliche API von Little Hotelier gefunden, die eine Unterkunft für ihre eigenen Buchungen nutzen kann. n8n verbindet sich mit Ihrem Schlüssel mit der API oder dem MCP-Server von Hotelier Tools, und Hotelier Tools liest die Daten Ihrer Unterkunft in Little Hotelier aus."
  - q: "Gibt es einen offiziellen Node von Little Hotelier oder Hotelier Tools für n8n?"
    a: "Für Hotelier Tools nicht. Sie nutzen den HTTP Request-Node, den n8n mitbringt, zusammen mit Zugangsdaten vom Typ Header Auth. Es handelt sich nicht um eine offizielle Integration von n8n oder Little Hotelier."
  - q: "Kann n8n etwas in meinem Little Hotelier ändern?"
    a: "Mit einem Schlüssel nur zum Lesen nicht: Jeder Änderungsversuch erhält den Fehler 403 mit dem Code key_read_only. Mit einem Schlüssel mit Vollzugriff wäre das möglich – wählen Sie für Berichte daher immer Nur lesen."
  - q: "Wo trage ich den API-Schlüssel in n8n ein?"
    a: "In Zugangsdaten vom Typ Header Auth mit dem Namen Authorization und dem Wert Bearer gefolgt von Ihrem htk_-Schlüssel. Alle Nodes nutzen diese Zugangsdaten – wechseln Sie den Schlüssel, aktualisieren Sie ihn an einer einzigen Stelle."
  - q: "Brauche ich künstliche Intelligenz für diese Rezepte?"
    a: "Nein. Die drei Rezepte lesen Daten aus, filtern eine Liste und schicken eine E-Mail. KI kommt erst ins Spiel, wenn Sie einen Agenten über MCP verbinden – und das ist optional."
  - q: "Was, wenn ich nicht programmieren kann?"
    a: "Schauen Sie sich zuerst die Tageslisten und die Automatischen Prüfungen in Hotelier Tools an – sie decken einen großen Teil davon ab, ohne dass Sie etwas bauen müssen. Wenn Sie dennoch n8n möchten, besteht der einzige Code aus einem Block zum Kopieren und Einfügen pro Rezept."
---

Wenn Ihr kleines Hotel, Ihre Pension oder Ihr B&B Little Hotelier nutzt, können Sie n8n damit verbinden – allerdings brauchen Sie einen Vermittler: Hotelier Tools liest Ihre Buchungen in Little Hotelier aus und gibt sie über eine API an n8n weiter. In dieser Anleitung richten Sie genau das mit einem Schlüssel ein, der nur lesen darf, plus drei Rezepte, die eine kleine Rezeption wirklich braucht: Anreisen ohne Zimmer, offene Beträge und Abreisen ohne Rechnung.

Sie kennen die Szene. Es ist acht Uhr morgens, zwei Gäste stehen am Tresen, das Telefon klingelt, und der Buchung für elf Uhr ist kein Zimmer zugewiesen. Diese Information lag seit gestern in Little Hotelier. Niemand hat nachgesehen, weil es niemandes Aufgabe ist, auf Verdacht auf den Bildschirm zu starren. Genau das ist ein Job für n8n: ein Programm, das zu einer festen Uhrzeit eine Aufgabe erledigt und Ihnen das Ergebnis schickt.

Möchten Sie lieber nichts Technisches anfassen? Weiter unten gibt es einen Abschnitt für Sie: Den Großteil davon lösen Sie auch ohne n8n.

## Was Sie vorab brauchen

- **Little Hotelier verbunden mit Hotelier Tools**, unter **Zugangsdaten**.
- **Ein n8n-Konto**, in der Cloud von n8n oder auf Ihrem eigenen Server.
- **Berechtigung zum Erstellen von Schlüsseln** in Hotelier Tools. Der Inhaber hat sie.
- **Einen E-Mail-Node** in n8n, den Sie bereits nutzen können, etwa Send Email, Gmail oder Outlook.

Von Hand läuft es so: Sie öffnen Little Hotelier, filtern die Anreisen, klicken die fraglichen Buchungen an und prüfen jeden offenen Betrag. Das funktioniert. Die Schwachstelle ist nicht Little Hotelier, sondern dass jemand daran denken muss. Und Stand Dezember 2026 haben wir keine öffentliche API gefunden, die ein Hotel für seine eigenen Buchungen nutzen kann; mehr dazu erklären wir in [Hat Little Hotelier eine API?](/blog/little-hotelier-api).

## Schritt 1: Einen Schlüssel nur zum Lesen erstellen

1. Öffnen Sie in Hotelier Tools **API & MCP > API-Schlüssel** (`/developer/api-keys`).
2. Geben Sie unter **Neuen Schlüssel erzeugen** einen Namen ein, den Sie auch in einem Jahr noch zuordnen können: `n8n Rezeption`.
3. Wählen Sie unter **Was er darf** die Option **Nur lesen**.
4. Wählen Sie unter **Läuft ab nach** **365 Tagen**, wenn der Workflow täglich laufen soll. Tragen Sie das Datum in Ihren Kalender ein: Der Schlüssel verlängert sich nicht selbst.
5. Klicken Sie auf **Schlüssel erzeugen** und kopieren Sie ihn. Er wird kein zweites Mal angezeigt.

Warum nur lesend? Weil ein Bericht keine Berechtigung braucht, etwas zu ändern. Falls jemand den Schlüssel kopiert oder Sie eines Tages einen irgendwo gefundenen Workflow in n8n einfügen, endet jeder Änderungsversuch mit dem Fehler 403 (`key_read_only`).

Noch zwei Dinge zu diesem Schlüssel. Er gilt für **genau eine Unterkunft**: Wenn Sie zwei führen, erstellen Sie zwei Schlüssel. Und er sieht genau das, was die Person sieht, die ihn erstellt hat – er bleibt also sensibel, denn er gewährt Zugriff auf Gästenamen und Beträge. Schicken Sie ihn nicht per WhatsApp und kleben Sie ihn nicht in eine Notiz.

## Schritt 2: Schlüssel in n8n speichern und Verbindung testen

1. Erstellen Sie in n8n Zugangsdaten vom Typ **Header Auth** und nennen Sie sie `Hotelier Tools`.
2. Tragen Sie als Header-Name `Authorization` ein.
3. Tragen Sie als Wert `Bearer htk_IHR_SCHLUESSEL` ein, mit einem Leerzeichen nach `Bearer`.
4. Fügen Sie in einem neuen Workflow einen **HTTP Request**-Node mit diesen Einstellungen hinzu:

| Einstellung | Wert |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/account/context` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |

Führen Sie ihn aus. Kommt eine Antwort zurück, sprechen die beiden miteinander. Erhalten Sie einen **401**-Fehler, prüfen Sie den Header: Suchen Sie zuerst nach einem fehlenden `Bearer` oder einem fehlenden Leerzeichen.

## Der eine Abruf hinter allen drei Rezepten

Alle drei Rezepte nutzen dieselbe Adresse und ändern nur den Tag:

`GET https://dashboard.hotelier.tools/api/v1/daily/day?date=2027-01-15`

Er liefert den gesamten Tag innerhalb von `data`: `arrivals` (Anreisen), `departures` (Abreisen), `inHouse` (Gäste im Haus) und `housekeeping`. Es sind dieselben Daten wie in den **Tageslisten** (`/daily`) – Sie können die E-Mail also direkt mit der Bildschirmanzeige vergleichen. Stornierte Buchungen tauchen nicht auf.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Tageslisten in Hotelier Tools, Reiter Anreisen für den 7. November 2026, mit zwei Demo-Gästen, ihren Zimmern, Anreisezeiten, offenem Betrag und dem Hinweis Offener Betrag bei einem davon" caption="Das erhält n8n, nur ohne Bildschirm. Vergleichen Sie beim ersten Mal beides." path="/daily/arrivals"}
::

Jedes Rezept hat vier Nodes, immer in dieser Reihenfolge:

1. **Schedule Trigger**, eingestellt auf die Uhrzeit, zu der die E-Mail kommen soll.
2. **HTTP Request**, mit den Zugangsdaten `Hotelier Tools`, der Adresse von oben ohne den Teil `?date=` und unter **Send Query Parameters** einem Parameter namens `date`. Sein Wert wird als Ausdruck (Expression) eingetragen, nicht als fester Text.
3. **Code**, im Modus **Run Once for All Items**, mit dem Block des jeweiligen Rezepts.
4. **Send Email**, mit `{{ $json.subject }}` als Betreff und `{{ $json.text }}` als Text.

Öffnen Sie vorher die Workflow-Einstellungen und stellen Sie unter **Timezone** die Zeitzone Ihres Hotels ein. Sonst meint „morgen“ am Ende den Tag einer ganz anderen Stadt.

## Drei nützliche Rezepte für die Rezeption

### Rezept 1: Morgige Anreisen ohne zugewiesenes Zimmer

**Wann:** jeden Abend um 18:00 Uhr. **Wert für `date`:** `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: Anreisen ohne Zimmer]
const day = $input.first().json.data;
const rows = day.arrivals.filter(r => r.flags.includes('no_room'));

const lines = rows.map(r =>
  `- ${r.guestName} | ${r.roomTypes.join(', ') || 'Typ nicht gelesen'} | ${r.bookingReference}`);

return [{ json: {
  subject: `Anreisen ohne Zimmer (${day.date}): ${rows.length}`,
  text: rows.length
    ? `Weisen Sie diese Zimmer in Little Hotelier zu:\n\n${lines.join('\n')}`
    : `Alle Anreisen am ${day.date} haben ein Zimmer.`,
} }];
```

Mit erfundenen Gästen sieht die E-Mail so aus:

> **Anreisen ohne Zimmer (2027-01-15): 2**
>
> Weisen Sie diese Zimmer in Little Hotelier zu:
>
> - Marino, Onur | Standard-Doppelzimmer | EXAMPLE-1042
> - Vidal, Clara | Einzelzimmer | EXAMPLE-1057

Eine Buchung über drei Zimmer, bei der nur ein einziges noch nicht zugewiesen ist, erscheint ebenfalls. Das ist gewollt.

### Rezept 2: Heutige Abreisen mit offenem Betrag

**Wann:** jeden Morgen um 07:30 Uhr. **Wert für `date`:** `{{ $now.toFormat('yyyy-MM-dd') }}`

```js [Code: Offene Beträge]
const day = $input.first().json.data;
const amount = n => (n === null
  ? 'Betrag nicht gelesen'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const rows = day.departures.filter(r => r.flags.includes('unpaid'));
const unread = day.departures.filter(
  r => r.balanceDue === null && !r.flags.includes('unpaid'));

const lines = rows.map(r =>
  `- Zimmer ${r.rooms.join(', ') || 'nicht zugewiesen'} | ${r.guestName} | ${amount(r.balanceDue)}`);
const warning = unread.length
  ? `\n\nOffener Betrag bei ${unread.length} Abreise(n) nicht gelesen: bitte manuell prüfen.` : '';

return [{ json: {
  subject: `Vor dem Check-out zu kassieren (${day.date}): ${rows.length}`,
  text: (rows.length
    ? lines.join('\n')
    : 'Heute keine Abreisen mit offenem Betrag.') + warning,
} }];
```

Achten Sie auf `unread`. Konnte die API einen offenen Betrag nicht auslesen, liefert sie `null`. Das bedeutet „ich weiß es nicht“, nicht „null Euro“. Ein Bericht, der beides verwechselt, ist schlimmer als gar kein Bericht.

Hätten Sie die Liste lieber für die Anreisen? Tauschen Sie in den beiden Zeilen `day.departures` gegen `day.arrivals` aus und passen Sie den Betreff an.

### Rezept 3: Gestrige Abreisen ohne Rechnung

**Wann:** jeden Morgen um 09:00 Uhr. **Wert für `date`:** `{{ $now.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: Abreisen ohne Rechnung]
const day = $input.first().json.data;
const notInvoiced = day.departures.filter(r => r.invoiceStatus === 'not_invoiced');
const noData = day.departures.filter(r => r.invoiceStatus === 'unknown');

const line = r => `- ${r.guestName} | ${r.bookingReference}`;
const parts = [];
if (notInvoiced.length) parts.push(`Nicht abgerechnet:\n${notInvoiced.map(line).join('\n')}`);
if (noData.length) parts.push(`Keine Daten, manuell prüfen:\n${noData.map(line).join('\n')}`);

return [{ json: {
  subject: `Gestrige Abreisen ohne Rechnung (${day.date}): ${notInvoiced.length}`,
  text: parts.join('\n\n') || 'Alle gestrigen Abreisen haben eine Rechnung.',
} }];
```

Das Rezept warnt Sie, stellt aber keine Rechnungen aus. Mit einem Schlüssel nur zum Lesen könnte es das auch gar nicht – und das ist gut so: Eine Rechnung mit falschen Angaben zu korrigieren kostet mehr Mühe, als sie gleich richtig auszustellen. Wie Sie die fehlenden nachholen, lesen Sie in [wie Sie einen ganzen Monat Rechnungen auf einmal erstellen](/blog/download-all-little-hotelier-invoices).

Die Seite **Fehler** in Hotelier Tools, die erklärt, warum eine Rechnung nicht ausgestellt werden konnte, lässt sich über die API v1 derzeit nicht abrufen. Die prüfen Sie am Bildschirm.

### Warum die E-Mail auch bei „0“ rausgehen sollte

Alle drei Rezepte schreiben Ihnen auch dann, wenn es nichts zu tun gibt. Eine E-Mail mit „0“ bestätigt, dass der Workflow läuft. Schreibt er nur bei Problemen, kann Funkstille zwei Dinge bedeuten – und eines davon ist, dass er seit einer Woche kaputt ist.

## Wenn Sie nicht programmieren können

Sie haben drei Wege, geordnet vom geringsten zum größten Aufwand.

**1. Nutzen Sie, was schon eingebaut ist.** In Hotelier Tools zeigen die **Tageslisten** (`/daily`) Anreisen, Abreisen, Gäste im Haus und Housekeeping für jeden beliebigen Tag und drucken alles auf einmal aus. Die Funktion **Automatische Prüfungen** geht kommende Buchungen durch und mailt Ihnen, was fehlt – etwa ein nicht zugewiesenes Zimmer oder eine offene Zahlung. Sie ist in der Beta. Für viele Rezeptionen reicht das völlig aus: siehe [die Tageslisten](/blog/little-hotelier-daily-lists) und [die Checkliste für die Rezeption](/blog/hotel-front-desk-checklist-automation).

**2. Fragen Sie eine KI.** Der **KI-Chat** in Hotelier Tools (Beta) versteht „Wer reist morgen ohne Zimmer an?“. Sie können auch [Gemini, Grok oder Codex verbinden](/blog/connect-gemini-grok-codex-to-little-hotelier). Praktisch für einzelne Fragen – Sie müssen aber selbst daran denken zu fragen.

**3. Lassen Sie es sich bauen.** Kopieren Sie diese kurze Beschreibung und geben Sie sie Ihrem IT-Dienstleister, Ihrer Nichte oder Ihrem KI-Assistenten:

::prompt{label="Auftrag für die Person, die es einrichtet"}
Ich brauche einen n8n-Workflow mit vier Nodes: Schedule Trigger jeden Tag um 18:00 Uhr (Zeitzone meines Hotels), HTTP Request GET auf https://dashboard.hotelier.tools/api/v1/daily/day mit dem Parameter date auf dem morgigen Datum (YYYY-MM-DD), Code und Send Email. Der Schlüssel kommt in Zugangsdaten vom Typ Header Auth, niemals direkt in den Node, und er hat nur Leserechte. Der Code-Node liest data.arrivals aus, behält die Buchungen, deren Feld flags „no_room“ enthält, und schreibt eine E-Mail auf Deutsch mit Name, Zimmertyp und Buchungsnummer. Die E-Mail muss auch bei null Treffern geschickt werden. Schlägt der Workflow fehl, möchte ich benachrichtigt werden.
::

Schreiben Sie den Schlüssel nicht mit in den Auftrag. Erstellen Sie ihn selbst und tragen Sie ihn selbst in die Zugangsdaten von n8n ein. Geht das nicht, erstellen Sie einen eigenen Schlüssel für diese Person und klicken Sie auf **Widerrufen**, sobald sie fertig ist.

## So verbinden Sie einen n8n-Agenten über MCP

Die Rezepte oben tun immer dasselbe. Wenn Sie einen Agenten möchten, der je nach Frage selbst entscheidet, was er nachschlägt, bietet n8n den Node **MCP Client Tool**. MCP ist ein Standard, um einer KI Werkzeuge bereitzustellen.

| | API mit HTTP Request | MCP mit einem Agenten |
|---|---|---|
| Geeignet für | Berichte zu einer festen Uhrzeit | Fragen, die sich jedes Mal ändern |
| Wer bestimmt den Abruf | Sie | Der Agent |
| Ergebnis | Immer dieselbe Liste | Kann variieren |
| Braucht KI | Nein | Ja, mit Ihrem eigenen Modell in n8n |

Das sind die Einstellungen:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Server Transport:** HTTP Streamable
- **Authentication:** Bearer Auth, mit Ihrem `htk_`-Schlüssel
- **Tools to Include:** wählen Sie **Selected** (nur ausgewählte Tools) und haken Sie nur die an, die lesen

::callout{type="warning" title="Über MCP gibt es keine Freigabekarte"}
Im Dashboard von Hotelier Tools wartet eine Änderung, bis ein Mensch sie freigibt. Über MCP wird ein schreibendes Tool sofort ausgeführt, sobald der Agent es aufruft. Nutzen Sie auch hier den Schlüssel nur zum Lesen: Dann kann der Agent selbst dann nichts ändern, wenn er sich irrt.
::

Die MCP-Verbindung ist in der Beta. [Die Liste der MCP-Tools](/blog/hotelier-tools-mcp-tools-list) zeigt, was jedes einzelne tut.

## Wiederholungen, Fehler und die Daten Ihrer Gäste

Öffnen Sie im HTTP-Request-Node die **Settings**:

- **Retry On Fail:** aktivieren Sie die Option mit 3 Versuchen. n8n wartet höchstens 5 Sekunden zwischen zwei Versuchen – das fängt einen kurzen Schluckauf ab, keinen längeren Ausfall.
- **On Error:** lassen Sie **Stop Workflow** stehen. Ein Workflow, der ohne Daten weiterläuft, schickt am Ende ein falsches „Alles in Ordnung“.

Erstellen Sie außerdem einen Workflow, der mit **Error Trigger** startet und Ihnen eine Nachricht schickt, und wählen Sie ihn in den Einstellungen jedes Rezepts als Error-Workflow aus.

| Fehler | Was meist dahintersteckt | Was zu tun ist |
|---|---|---|
| 401 | Schlüssel falsch kopiert, abgelaufen oder widerrufen | Neuen erstellen und die Zugangsdaten aktualisieren |
| 403 `permission_denied` | Dem Schlüssel fehlt eine Berechtigung | Rolle der Person prüfen, die ihn erstellt hat |
| 409 `lh_not_connected` | Little Hotelier ist nicht verbunden | Unter **Zugangsdaten** verbinden |
| 423 `lh_frozen` | Anmeldung nach fehlgeschlagenen Logins pausiert | Anmeldung unter **Zugangsdaten** prüfen, bevor Sie es erneut versuchen |
| 429 | Mehr als 100 Abrufe pro Minute von Ihrer IP | Workflows zeitlich verteilen |
| 502 `lh_unavailable` | Little Hotelier hat nicht geantwortet | Nach einer Weile erneut versuchen |

Der genaue Code steht in `data.code` innerhalb der Antwort. Mehr Details finden Sie [im Leitfaden zu Limits und Wiederholungen](/blog/hotel-api-rate-limits-retries-errors).

Und zu den Daten: n8n speichert, was durch jeden Workflow läuft – und hier sind das Namen und Beträge. Stellen Sie in den Workflow-Einstellungen **Save successful production executions** auf **Do not save**. Schicken Sie die E-Mails ausschließlich an Hoteladressen.

## Grenzen, die Sie kennen sollten

- **n8n fragt aktiv nach – es wird nicht benachrichtigt.** Hotelier Tools informiert andere Programme noch nicht automatisch, wenn eine Buchung eingeht. Deshalb laufen die Rezepte nach Zeitplan.
- **Die Rezepte nutzen die dokumentierten API-Felder, wir haben sie aber nicht auf einem echten n8n ausgeführt.** Klicken Sie auf **Execute workflow** und vergleichen Sie das Ergebnis mit den **Tageslisten**, bevor Sie sie aktivieren. Bezeichnungen einzelner Einstellungen ändern sich zwischen n8n-Versionen leicht.
- **Die Daten können ein paar Minuten alt sein.** Der Tag wird kurz zwischengespeichert, damit Little Hotelier nicht bei jedem Abruf neu gefragt wird.
- **Das Entwicklerportal ist in der Alpha.** Es kann sich noch ändern.
- **Es gibt keinen offiziellen Node und keine Vorlage** im n8n-Katalog.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools ist ein unabhängiges Produkt. Es gehört nicht zu SiteMinder, Little Hotelier oder n8n und wird von ihnen nicht empfohlen.
::

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) oder zuerst einen Blick in die [offene Demo](https://demo.hotelier.tools) werfen – ganz ohne Registrierung.

## Zusammenfassung

- Erstellen Sie unter **API & MCP > API-Schlüssel** einen Schlüssel mit **Nur lesen** und legen Sie ihn in n8n in Zugangsdaten vom Typ Header Auth ab.
- Ein einziger Abruf, `GET /daily/day`, liefert Anreisen, Abreisen und offene Beträge eines Tages.
- Drei Rezepte: Anreisen ohne Zimmer, heutige offene Beträge und gestrige Abreisen ohne Rechnung.
- `null` und `unknown` bedeuten „ich weiß es nicht“. Behandeln Sie diese Fälle getrennt.
- Wenn Sie nicht programmieren können, starten Sie mit den **Tageslisten** und den **Automatischen Prüfungen**.
- Nutzen Sie auch über MCP einen Schlüssel nur zum Lesen und wählen Sie die Tools von Hand aus.

Nächster Schritt: [die tägliche E-Mail mit den morgigen Anreisen](/blog/n8n-daily-arrivals-email-little-hotelier), Node für Node erklärt.
