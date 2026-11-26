---
title: "Hotelrechnungen über die API: Zusammenfassung lesen, Rechnung erstellen und das PDF herunterladen (mit Code)"
seoTitle: "Hotelrechnungen per API erstellen und als PDF laden (Code)"
description: "Rechnungsübersicht einer Reservierung lesen, eine Rechnung sicher erstellen und das PDF mit der Hotelier Tools API herunterladen. Mit curl- und Node.js-Code."
date: 2026-11-26
category: api
tags: [api, rechnungen, pdf, reservierungen, code, little hotelier, buchhaltung]
keywords: [hotel rechnung api, little hotelier rechnung api, hotelrechnung pdf herunterladen api, rechnung erstellen api hotel, hotel rechnungsstellung automatisieren, reservierung rechnung pdf endpunkt, hotelier tools rechnungen api]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "Rechnung beim Check-out in Hotelier Tools mit dem Schritt zur Rechnungsstellung für eine Reservierung, den Gästedaten und der Option zum Herunterladen der Rechnung"
faq:
  - q: "Welcher Endpunkt zeigt die Rechnungen einer Reservierung?"
    a: "GET /reservations/{id}/invoices liefert die Rechnungsübersicht für diese Reservierung. Lesen Sie sie, bevor Sie etwas erstellen."
  - q: "Wie erstelle ich eine Rechnung über die API?"
    a: "POST /reservations/{id}/invoices. Dafür ist die Berechtigung invoicing.issue nötig. Jeder Aufruf kann eine weitere Rechnung erzeugen, lesen Sie daher zuerst die Übersicht."
  - q: "Wie lade ich das PDF herunter?"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download liefert das PDF einer Rechnung. Senden Sie Ihren Authorization-Header und speichern Sie die Antwort-Bytes in einer Datei."
  - q: "Was bewirkt das Flag send?"
    a: "Es sendet die Rechnung per E-Mail an den Gast. Lassen Sie es in Tests und Skripten aus, es sei denn, der Gast soll das Dokument sofort erhalten."
  - q: "Wofür ist das Flag force da?"
    a: "Es übergeht eine Warnung des Servers, etwa ein mögliches Duplikat. Nutzen Sie es nur, nachdem eine Person die Warnung gelesen hat."
---

Bei Rechnungen kostet ein API-Fehler am meisten. Ein wiederholter Aufruf kann ein zweites Dokument erzeugen, und ein `send`-Flag sendet einem Gast eine E-Mail. Diese Anleitung zeigt, wie Sie eine Rechnungsübersicht lesen, eine Rechnung erstellen und das PDF herunterladen, mit den Prüfungen, die den Ablauf sicher halten. Die Beispiele nutzen curl und Node.js 22+.

Beginnen Sie mit einem Schlüssel, der zum Erstellen die Berechtigung `invoicing.issue` und zum Lesen `reservations.view` hat. Siehe [API-Authentifizierung](/blog/hotel-api-authentication-api-keys).

## Schritt 1: zuerst die Übersicht lesen

Lesen Sie immer, bevor Sie schreiben. Die Übersicht zeigt, was für die Reservierung bereits existiert.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Wenn die Reservierung bereits eine Rechnung hat, hören Sie hier auf, es sei denn, Sie haben einen Grund, eine weitere zu erstellen. Der Schreib-Endpunkt prüft das nicht für Sie.

## Schritt 2: eine Rechnung erstellen, ohne sie zu senden

```js [generate-invoice.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = {
  Authorization: `Bearer ${process.env.HT_API_KEY}`,
  "Content-Type": "application/json",
};
const reservationId = process.argv[2];
if (!reservationId) throw new Error("Usage: node generate-invoice.mjs <reservationId>");

// 1. Read the summary.
const summaryRes = await fetch(`${BASE}/reservations/${reservationId}/invoices`, { headers: H });
const summary = await summaryRes.json();
if (!summaryRes.ok) throw new Error(`summary ${summaryRes.status} ${summary.data?.code ?? ""}`);
console.log("Existing invoices:", JSON.stringify(summary).slice(0, 500));

// 2. Generate, without sending the guest an email.
const res = await fetch(`${BASE}/reservations/${reservationId}/invoices`, {
  method: "POST",
  headers: H,
  body: JSON.stringify({ send: false }),
});
const body = await res.json();
if (res.status === 402) throw new Error(`Plan does not include invoicing: ${body.data?.code}`);
if (res.status === 403) throw new Error(`Role lacks ${body.data?.permission}`);
if (!res.ok) throw new Error(`generate ${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`);
console.log("Created:", JSON.stringify(body).slice(0, 500));
```

Der Body akzeptiert die Flags `force` und `send`. Lassen Sie beide in Skripten aus. Nutzen Sie `send: true` nur, wenn der Gast die Rechnung jetzt erhalten muss, und erst, nachdem eine Person diesem Ablauf zugestimmt hat.

## Schritt 3: das PDF herunterladen

Der Download erfordert `invoicing.view`. Nutzen Sie die Rechnungs-ID aus der Übersicht oder aus der Antwort auf das Erstellen. Speichern Sie die Bytes in einer Datei, statt sie auszugeben.

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

Wenn die Datei JSON enthält, ist der Aufruf fehlgeschlagen. Öffnen Sie sie in einem Texteditor und lesen Sie `data.code`.

## Stapelexport für den Steuerberater

Für einen Monat an Rechnungen gehen Sie die Reservierungen durch, die Sie schon kennen, nicht jede Buchung der Unterkunft. Machen Sie zwischen den Aufrufen Pausen und führen Sie ein Protokoll dessen, was Sie erstellt haben, damit ein erneuter Lauf keine Dokumente dupliziert.

```js [batch-download.mjs]
import { writeFile } from "node:fs/promises";

const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = { Authorization: `Bearer ${process.env.HT_API_KEY}` };

async function downloadInvoice(reservationId, invoiceId) {
  const res = await fetch(`${BASE}/reservations/${reservationId}/invoices/${invoiceId}/download`, { headers: H });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`${reservationId}/${invoiceId}: ${res.status} ${body.data?.code ?? ""}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  await writeFile(`invoices/${reservationId}-${invoiceId}.pdf`, bytes);
}

// Example pairs; in practice load them from the summary calls above.
const pairs = [["123", "456"]];
for (const [r, i] of pairs) {
  await downloadInvoice(r, i);
  await new Promise((resolve) => setTimeout(resolve, 700)); // stay well under 100 requests per minute
}
```

Legen Sie zuerst den Ordner `invoices` an, sonst schlägt das Schreiben fehl.

## Was schiefgehen kann

- **Doppelte Rechnungen.** Zwei Skripte oder ein Skript und eine Person haben für denselben Aufenthalt erstellt. Lesen Sie vor jedem Erstellen die Übersicht.
- **Versehentliche Gäste-E-Mails.** `send` wurde in einem Test eingeschaltet gelassen. Testen Sie mit einer Reservierung, die Ihnen gehört, und `send` auf false.
- **Falscher Aussteller.** Wenn Sie Rechnungsaussteller für ein anderes Unternehmen nutzen, prüfen Sie zuerst den Aussteller der Reservierung. Die Endpunkte für Rechnungsaussteller sind von diesem Pfad getrennt.
- **Tarif- und Rollenfehler.** 402 heißt, der Tarif enthält die Funktion nicht. 403 heißt, Ihrer Rolle fehlt `invoicing.issue`. Beides ist kein Fehler in Ihrem Code.

## Zusammenfassung

- Lesen Sie die Übersicht vor jedem Schreibzugriff.
- `POST /reservations/{id}/invoices` erzeugt jedes Mal ein Dokument; lassen Sie `send` und `force` in Skripten aus.
- `GET .../download` liefert das PDF; prüfen Sie nach dem Speichern den Dateityp.
- Verarbeiten Sie im Stapel mit Pausen und Protokoll, damit Wiederholungen nichts duplizieren.

Verwandt: [Ratenlimits und Wiederholungen](/blog/hotel-api-rate-limits-retries-errors) sowie die [Anleitung zur Rechnung beim Check-out](/blog/send-invoice-to-guest-at-checkout) für den Ablauf im Dashboard.
