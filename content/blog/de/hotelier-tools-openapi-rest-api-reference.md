---
title: "Hotelier Tools REST-API: die OpenAPI-Spezifikation, alle Endpunktgruppen und wie Sie sie aufrufen"
seoTitle: "Hotelier Tools REST-API & OpenAPI-Spezifikation (Referenz 2026)"
description: "Hotelier Tools API-Spezifikation: 205 Pfade, 244 Operationen in 27 Gruppen, Bearer-Auth mit htk_-Schlüsseln, Fehlercodes, Rate Limits und curl-Beispiele."
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, entwickler, referenz]
keywords: [hotelier tools api, hotelier tools openapi, hotelier tools openapi json, little hotelier rest api dokumentation, little hotelier api endpunkte, little hotelier openapi, hotel api openapi spezifikation, little hotelier api authentifizierung, little hotelier api rate limit]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST-API-Referenzseite in Hotelier Tools mit den Endpunktgruppen samt Methoden und Pfaden sowie einem interaktiven Explorer-Bereich darunter"
faq:
  - q: "Wo finde ich die OpenAPI-Spezifikation von Hotelier Tools?"
    a: "Unter https://dashboard.hotelier.tools/api/v1/openapi.json. Es handelt sich um OpenAPI 3.0.3 mit dem Titel Hotelier Tools API, Version 1.0.0, und Sie können sie in Swagger UI, Postman, Insomnia oder jeden Code-Generator laden."
  - q: "Wie authentifiziere ich mich bei der Hotelier Tools API?"
    a: "Senden Sie Authorization: Bearer htk_YOUR_KEY. Erstellen Sie den Schlüssel unter Developer, API & MCP, API Keys. Ein Schlüssel handelt für eine Unterkunft, als die Person, die ihn erstellt hat, mit deren aktueller Rolle. Nur /health, /openapi.json und GET /methods sind öffentlich."
  - q: "Was bedeuten die Statuscodes?"
    a: "401 bedeutet, dass der Schlüssel fehlt oder ungültig ist. 403 bedeutet, dass Ihre Rolle die Operation nicht erlaubt (data.code ist permission_denied). 402 bedeutet, dass der Tarif die Funktion nicht enthält. 409 account_mismatch bedeutet, dass der Schlüssel zu einer anderen Unterkunft gehört. 429 ist das Rate Limit. Lesen Sie data.code statt der Meldung."
  - q: "Wie hoch ist das Rate Limit?"
    a: "100 Anfragen pro Minute pro IP-Adresse. Antworten enthalten X-RateLimit-Limit, X-RateLimit-Remaining und X-RateLimit-Reset. Eine 429 enthält außerdem Retry-After."
  - q: "Kann ich über die API Reservierungen anlegen?"
    a: "Ja, mit POST /reservations, wofür reservations.edit nötig ist. Lautet die Antwort 502 mit create_uncertain, existiert die Reservierung möglicherweise bereits. Prüfen Sie das also, bevor Sie die Anfrage erneut senden."
  - q: "Ist die API stabil?"
    a: "Sie befindet sich in der Beta. Die Spezifikation und die Liste der Methoden können sich ändern. Binden Sie Ihre Integration daher an ein Datum und prüfen Sie die Spezifikation vor jedem Release. Es gibt noch keinen öffentlichen Sandbox-Schlüssel und kein offizielles SDK."
---

Die Hotelier Tools REST-API bietet Ihrer Little-Hotelier-Unterkunft eine JSON-Schnittstelle über HTTPS. Ihre öffentliche OpenAPI-Beschreibung finden Sie unter **https://dashboard.hotelier.tools/api/v1/openapi.json**. Sie listet **205 Pfade und 244 Operationen** in **27 Gruppen** mit 84 benannten Datentypen auf. Diese Seite erklärt, wie die Spezifikation aufgebaut ist, wie Sie sich authentifizieren, was die Fehler bedeuten und wie Sie Ihren ersten Aufruf durchführen.

Wenn Sie nur die Kurzfassung möchten, lesen Sie zuerst [Hat Little Hotelier eine API?](/blog/little-hotelier-api). Zur KI-Seite lesen Sie [was ein MCP-Server ist](/blog/what-is-mcp-server-hotels) und [die MCP-Einrichtungsanleitung](/blog/little-hotelier-mcp-claude-code-cursor-vscode).

::callout{type="note" title="Unabhängige API, keine offizielle von SiteMinder"}
Hotelier Tools ist weder mit SiteMinder oder Little Hotelier verbunden noch wird es von ihnen unterstützt. Die API nutzt den eigenen Little-Hotelier-Login Ihrer Unterkunft. Sie hat Beta-Status, und laut Spezifikation gehört `/api/v1` zur Funktion API & MCP des Pro-Tarifs. Prüfen Sie die Preise, bevor Sie darauf aufbauen.
::

## Wo Sie die Spezifikation finden

- **OpenAPI-JSON:** `https://dashboard.hotelier.tools/api/v1/openapi.json`. Version 3.0.3, Titel „Hotelier Tools API“, Version 1.0.0, Support-Kontakt support@hotelier.tools.
- **Server:** Die Spezifikation führt `https://dashboard.hotelier.tools/api/v1` als Produktion und `/api/v1` als relativen Server für den aktuellen Host auf.
- **Interaktiver Explorer:** die REST-API-Seite unter Developer, **REST API & Swagger** (`/developer/rest-api`), mit Code-Vorlagen.

Importieren Sie das JSON in Swagger UI, Postman, Insomnia oder einen Code-Generator Ihrer Wahl. Die Spezifikation ist auch die genaueste Liste der Parameter, denn dieser Artikel wiederholt nicht jedes Feld.

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="REST-API- und Swagger-Seite der Hotelier-Tools-Demo: Warnhinweis zur Demo-Instanz, Schnellautorisierung mit Bearer-Token, Base URL https://demo.hotelier.tools/api/v1 und Code-Vorlagen für cURL, JavaScript, Python und PowerShell" caption="Die REST-API-Seite im Demo: Einen Schlüssel unter Schnellautorisierung einfügen, um den Explorer zu testen, oder eine Code-Vorlage kopieren." path="/developer/rest-api" width="1568" height="744"}
::

## Authentifizierung

Jeder Endpunkt außer `GET /health`, `GET /openapi.json` und `GET /methods` benötigt ein Bearer-Token. Zwei Arten werden akzeptiert:

- **API-Schlüssel**, beginnend mit `htk_`, gesendet als `Authorization: Bearer htk_xxxxxxxx`. Erstellen Sie einen unter **Developer > API & MCP > API Keys**. Sie können bis zu 10 Schlüssel haben.
- **Supabase-JWT** aus einer Browsersitzung, das vom Hotelier Tools Dashboard selbst verwendet wird.

Ein Schlüssel ist an eine Unterkunft gebunden und handelt als die Person, die ihn erstellt hat, mit deren **aktueller** Rolle. Drei Folgen sind in der Praxis wichtig:

1. Ein Rezeptionsschlüssel kann das, was die Rezeption darf, und nicht mehr.
2. Wird jemand aus dem Team entfernt, funktionieren seine Schlüssel ab der nächsten Anfrage nicht mehr.
3. Sie senden keinen Unterkunfts-Header. Ein Schlüssel einer anderen Unterkunft liefert `409 account_mismatch`.

Jede Operation gibt an, was sie benötigt, sowohl in ihrer Beschreibung („Access“) als auch in einer `x-permission`-Erweiterung. Beispiele sind `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` und `invoice_links.manage`. Die Spezifikation verweist auf ein Berechtigungsdokument im Projekt, sodass Sie sehen, welche Rolle welche Berechtigung hat.

Speichern Sie den Schlüssel in einer Umgebungsvariable, nicht in einer Datei, die Sie committen:

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="API-Schlüssel-Seite der Hotelier-Tools-Demo: Vierschritt-Anleitung, Formular Neuen Schlüssel erstellen mit Namensfeld und Button, sowie die Liste der aktiven Schlüssel" caption="Benenne jeden Schlüssel nach dem Tool, das ihn nutzt. Der Schlüssel wird nur einmal angezeigt, bei der Erstellung, und lässt sich jederzeit widerrufen." path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Fehler

Fehler haben alle dieselbe Struktur:

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

Lesen Sie `data.code`, nicht den Satz, denn der Satz kann sich ändern. Die Statuscodes mit Bedeutung:

| Status | Bedeutung |
|---|---|
| 400 | Fehlerhafte Anfrage oder fehlender Parameter |
| 401 | Die Anmeldedaten fehlen oder sind ungültig. Nur dieser Status bedeutet das. |
| 402 | Der Tarif enthält dies nicht (`plan_blocked`), oder alle Plätze sind belegt (`seat_limit`). Nur dort, wo der Server Tarife durchsetzt. |
| 403 | Ihrer Rolle fehlt die Berechtigung (`permission_denied`, mit `data.permission`), oder die Aktion ist allein dem Inhaber vorbehalten |
| 404 | Nicht gefunden. Ein Datensatz einer anderen Unterkunft erhält dieselbe Antwort. |
| 409 | Der aktuelle Zustand lässt es nicht zu, zum Beispiel `already_member` oder `link_closed`, oder `account_mismatch` bei einem Schlüssel einer anderen Unterkunft |
| 422 | Ungültige Abfrageparameter |
| 423 | Die Little-Hotelier-Anmeldung ist für diese Unterkunft nach fehlgeschlagenen Logins pausiert (`lh_frozen`). Es wurde nichts versucht. |
| 429 | Rate Limit erreicht. Beachten Sie `Retry-After`. |
| 500 | Unerwarteter serverseitiger Fehler |
| 502 | Little Hotelier hat nicht geantwortet (`lh_unavailable`), oder eine E-Mail ist fehlgeschlagen (`email_failed`, nichts wurde geändert). Bei `POST /reservations` bedeutet `create_uncertain`, dass die Reservierung möglicherweise existiert. Prüfen Sie das also, bevor Sie erneut senden. |
| 503 | Der Server kann dies gerade nicht ausführen, zum Beispiel weil der E-Mail-Dienst ausgefallen ist (`invite_email_failed`) |

Die Spezifikation definiert diese als gemeinsame Antworten: BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway und ServiceUnavailable.

## Rate Limit

Das Limit liegt bei **100 Anfragen pro Minute pro IP-Adresse**. Jede Antwort enthält:

- `X-RateLimit-Limit`: Ihre Obergrenze
- `X-RateLimit-Remaining`: verbleibende Aufrufe im Zeitfenster
- `X-RateLimit-Reset`: wann das Zeitfenster zurückgesetzt wird

Wenn Sie es erreichen, erhalten Sie `429` mit `Retry-After`. Bündeln Sie Ihre Lesezugriffe, zum Beispiel ein `GET /reservations` pro Datumsfenster statt eines Aufrufs pro Buchung.

## Die Endpunktgruppen

Die Tabelle listet jede Gruppe der Spezifikation, die Anzahl ihrer Operationen und was sie abdeckt. Gezählt werden Operationen, nicht Pfade.

| Gruppe | Ops | Was sie abdeckt |
|---|---|---|
| Reservations | 24 | Reservierungen auflisten, anlegen, lesen und ändern, Rechnungen und der Tagesablauf an der Rezeption |
| Methods | 26 | Automatisch erkannte Little-Hotelier-Methoden, die per Name ausgeführt werden |
| Received invoices | 19 | Lieferantenrechnungen: hochladen, mit KI auslesen, Status, Export für die Steuerberatung |
| Guest invoice links | 23 | Links, über die Gäste ihre Rechnungsdaten eingeben, und Prüfung der eingesendeten Daten |
| Team | 12 | Mitglieder, Einladungen, eigene Rollen und das Team-Audit-Log |
| Property | 13 | Unterkunftsdetails, Namen, Gästeprofil und KI-Übersetzungen, veröffentlicht in Little Hotelier |
| INE survey | 13 | Betriebsdatensatz, gespeicherte Belegungsberichte, Validierung und Übermittlung an das INE |
| Invoice on leave | 8 | Automatische Rechnungsstellung: Aktivierung, die tägliche Aufgabe und ihre Zusammenfassung |
| Payment reminders | 8 | Erinnerungsregeln, Vorschauen, Versand und ein Protokoll |
| Promo codes | 11 | Promo-Codes für die Website, Vorschauen, Schreibvorgänge mit Protokoll, Pausieren und Fortsetzen |
| Invoice issuers | 11 | Rechnungssteller, Logos und Rechnungsstellung eines Aufenthalts auf den Namen eines anderen Unternehmens |
| Guest register | 10 | Anreisen, Status der Gästemeldung bei der Polizei und Check-in-Links |
| Emails you receive | 5 | Team-E-Mails, deren KI-Prüfung und Abonnements |
| Guest messaging | 6 | Gästeposteingang, Reservierungsunterhaltungen und Antworten |
| Availability queue | 6 | Warten auf ausgebuchte Daten: Warteschlange, jetzt ausführen und Einstellungen |
| Automated checks | 5 | Von den Prüfungen gefundene Probleme, beheben, erneut prüfen und löschen |
| Do-not-rebook list | 5 | Gäste-Beobachtungsliste und Abgleich mit einer Reservierung |
| Hotel mailbox | 6 | Die Rechnungsadresse, die Lieferantenpost empfängt |
| Payments | 7 | Zahlungslinks, OTA-Vorauszahlungseinstellungen |
| Expedia payments | 5 | Expedia-Collect-Aufenthalte und Zahlungsanforderungen |
| Price recommendations | 4 | Preisempfehlungen, neu berechnen, anwenden und das Preisprotokoll |
| Competitor prices | 4 | Preise der Mitbewerber, Kanalparität und Scrape-Anfragen |
| Pricing | 3 | Preisregeln und Preise mit Inventar |
| Extra beds | 4 | Zustellbett-Einstellungen und Anreisen, die ein Bett oder Kinderbett benötigen |
| Scheduled tasks | 3 | Hintergrundaufgaben: prüfen, planen, pausieren und jetzt ausführen |
| Guests | 1 | Gäste nach Name, Telefon, E-Mail oder Buchungsreferenz suchen |
| Account | 1 | Als wer und wo der Schlüssel handelt |
| System | 1 | Health Check (öffentlich) |

### Einige Aufrufe für den Einstieg

- `GET /reservations?startDate=&endDate=&status=&limit=`: Check-in-Zeitraum, bis zu 100 pro Aufruf (Standard 50). Benötigt `reservations.view`.
- `GET /reservations/{id}`: eine Reservierung per numerischer ID oder UUID.
- `GET /reservations/{id}/invoices` und `POST /reservations/{id}/invoices`: die Rechnungsübersicht lesen oder eine Rechnung erzeugen. Das Erzeugen benötigt `invoicing.issue`, und der Body akzeptiert die Flags `force` und `send`. `send` schickt dem Gast eine E-Mail, verwenden Sie es also mit Bedacht.
- `GET /reservations/{id}/invoices/{invoiceId}/download`: das PDF einer Rechnung.
- `GET /prices?startDate=&endDate=`: Preise und Inventar für einen Datumsbereich (beide Pflicht).
- `GET /guests?query=`: Suche über Name, Telefon, E-Mail und Buchungsreferenz, mit Paginierung.
- `GET /room-types?startDate=`: Zimmertypen und ihr Inventar ab einem Startdatum.
- `GET /methods` und `POST /methods/{methodName}`: die Little-Hotelier-Methoden ermitteln und ausführen. `GET /methods` ist öffentlich, sodass ein KI-Client sie ohne Schlüssel auflisten kann.

Das Schema `Reservation` ist als „shape may vary“ beschrieben und enthält `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` oder `no_show`), `checkIn`, `checkOut`, `roomType` und `totalAmount`. Prüfen Sie die Live-Antwort auf jedes Feld, das Sie benötigen.

## Schreibvorgänge und worauf Sie achten sollten

Leseaufrufe ändern nichts. Schreibaufrufe ändern echte Daten in Little Hotelier:

- Das Erstellen einer Rechnung ist wiederholbar: Jedes `POST /reservations/{id}/invoices` kann eine weitere erzeugen. Lesen Sie zuerst die Übersicht.
- E-Mails an Gäste und an das Team sind echt. Die Operationen `send`, `email` und `submit-ine` versenden Nachrichten oder Meldungen.
- Preisänderungen, etwa `POST /price-recommendations/apply`, ändern, was Gäste bezahlen.
- Zahlungslinks und Erinnerungen können Gäste erreichen.

Nutzen Sie `preview`-Endpunkte, wo es sie gibt (Zahlungserinnerungen, Promo-Codes, Angebote für Rechnungslinks), und verwenden Sie das Flag `force` nur, wenn ein Mensch die Warnung gelesen hat.

## Schnelle Prüfungen im Code

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## Zusammenfassung

- Die Spezifikation liegt unter `https://dashboard.hotelier.tools/api/v1/openapi.json`: OpenAPI 3.0.3, 205 Pfade, 244 Operationen, 27 Gruppen.
- Authentifizieren Sie sich mit `Authorization: Bearer htk_...`. Der Schlüssel handelt als sein Ersteller, mit dessen aktueller Rolle.
- Lesen Sie bei Fehlern `data.code`. 401 betrifft die Authentifizierung, 403 die Berechtigung, 402 den Tarif.
- Das Limit liegt bei 100 Anfragen pro Minute pro IP, mit `Retry-After` bei 429.
- Schreibvorgänge ändern echte Daten, nutzen Sie daher die Vorschau- und Bestätigungsschritte.
- Die API befindet sich in der Beta. Binden Sie Ihren Code an ein Datum und prüfen Sie die Spezifikation vor jedem Release erneut.
