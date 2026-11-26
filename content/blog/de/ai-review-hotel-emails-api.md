---
title: "KI-Prüfung der E-Mails, die Ihr Hotel erhält: Hotel-Postfach, API und was Sie selbst prüfen sollten"
seoTitle: "KI-Prüfung von Hotel-E-Mails: Postfach und API-Leitfaden"
description: "Wie das Hotel-Postfach in Hotelier Tools funktioniert, wie die KI Post sortiert, wie Sie Nachrichten per API lesen und was Menschen weiterhin entscheiden."
date: 2026-11-26
category: ai
tags: [ki, e-mail, hotel-postfach, betrieb, api, automatisierung, hotelbetrieb]
keywords: [hotel e-mail ki prüfung, hotel postfach api, ki e-mail triage hotel, hotel posteingang automatisieren, hotel e-mails api auflisten, hotel e-mail-adresse rechnungen ki, hotelier tools e-mails die sie erhalten]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Liste der Hotel-E-Mail-Adressen in Hotelier Tools mit den Adressen, die Lieferanten- und Team-Mails empfangen, jeweils mit Status und Aktionsmenü"
faq:
  - q: "Was ist das Hotel-Postfach in Hotelier Tools?"
    a: "Eine eigene Adresse für Ihre Unterkunft, die Lieferantenrechnungen und andere E-Mails empfängt. Hotelier Tools listet die Nachrichten über die API und das Dashboard auf, und jede Nachricht erhält ein Ergebnis wie importiert, Duplikat oder zurückgehalten."
  - q: "Was macht die KI-Prüfung einer E-Mail?"
    a: "Sie liest die Nachricht und liefert eine Zusammenfassung und eine vorgeschlagene Kategorie, damit das Team die wichtige Post zuerst sieht. Eine Person entscheidet weiterhin, was damit geschieht."
  - q: "Kann ich Hotel-E-Mails per Code lesen?"
    a: "Ja. GET /received-invoices/hotel-mail/messages listet die empfangenen Nachrichten auf, mit Blättern über nextCursor. Der Schlüssel braucht received_invoices.view."
  - q: "Kann ich die Hotel-E-Mail-Adresse ändern?"
    a: "Ja, mit POST /received-invoices/hotel-mail/rotate. Das ist ein Schreibzugriff, und Lieferanten, die noch die alte Adresse nutzen, erreichen Ihr Postfach nicht mehr. Informieren Sie daher zuerst Ihr Team und Ihre Lieferanten."
  - q: "Antwortet die KI automatisch auf diese E-Mails?"
    a: "Nein. Prüfung und Vorschläge sind keine Antworten. Das Senden von E-Mails an Lieferanten oder Gäste ist eine eigene Aktion, die eine Person freigibt."
---

Ein Hotel erhält mehr Post, als irgendjemand lesen möchte: Lieferantenrechnungen, Buchungsbenachrichtigungen, Anfragen von Firmen, die Ihnen etwas verkaufen wollen, und gelegentlich einen echten Notfall. Hotelier Tools gibt jeder Unterkunft eine eigene Empfangsadresse, liest mit KI, was ankommt, und stellt das Postfach über das Dashboard und die API bereit. Diese Anleitung erklärt, wie die Teile zusammenpassen, wie Sie Post aus Code lesen und wo weiterhin eine Person entscheiden muss.

Verwandte Einrichtung: [die Anleitung zur Hotel-E-Mail-Adresse](/blog/hotel-email-address) und [Lieferantenrechnungen per E-Mail](/blog/supplier-invoices-by-email).

## Drei Teile

1. **Die Adresse.** Eine unterkunftsspezifische Adresse, die Sie Lieferanten und Rechnungsversendern geben. Es ist eine Empfangsadresse, Sie nutzen sie also für eingehende Post.
2. **Das Postfach.** Eine Liste der eingegangenen Nachrichten mit Status und dem Lieferanten oder Absender, von dem sie kamen.
3. **Die KI-Prüfung.** Bei Team-E-Mails liest das System jede Nachricht und liefert eine kurze Zusammenfassung und eine vorgeschlagene Kategorie. Die Kategorie hilft beim Sortieren; sie handelt nicht.

## Das Postfach aus Code lesen

Die Routen des Hotel-Postfachs liegen in der Spezifikation unter `received-invoices/hotel-mail` und erfordern `received_invoices.view`.

| Aufruf | Was er tut |
|---|---|
| `GET /received-invoices/hotel-mail` | Liefert die Adresse der Unterkunft, ob sie eingerichtet ist und ob eine alte stillgelegt wurde |
| `POST /received-invoices/hotel-mail/address` | Erstellt die Adresse für die Unterkunft |
| `GET /received-invoices/hotel-mail/messages` | Listet empfangene Nachrichten auf, neueste zuerst, mit `limit` (bis 100), den Filtern `before` und `held` und einem `nextCursor` zum Blättern |
| `POST /received-invoices/hotel-mail/rotate` | Ersetzt die Adresse (siehe unten) |

Jede Nachricht hat die Felder `receivedAt`, `source`, `purpose` (`inv`, `lh`, `bk` oder `ex`), `fromAddress`, `fromName`, `subject`, `kind`, `outcome` (`imported`, `duplicate`, `held`, `failed`, `accepted`, `read` oder `forwarded`) und einen `reason`, wenn einer zutrifft.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=30"   -H "Authorization: Bearer $HT_API_KEY"
```

Das Feld `fromAddress` ist, in den Worten der Spezifikation, "a claim, never proof of who sent it" (eine Behauptung, nie ein Beweis, wer gesendet hat). Eine Nachricht kann den Namen eines Lieferanten zeigen und trotzdem von irgendjemandem stammen. Nutzen Sie den Absender nur zum Sortieren der Post, nie, um zu entscheiden, dass eine Zahlung oder eine Bankänderung echt ist.

Ein kleines Triage-Skript kann die letzte Seite der Nachrichten nach Absender gruppieren, sodass das Team die größten Quellen zuerst sieht:

```js [triage.mjs]
const res = await fetch(
  "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=100",
  { headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` } }
);
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const bySender = new Map();
for (const m of body.items) {
  const key = m.fromAddress ?? "unknown";
  bySender.set(key, (bySender.get(key) ?? 0) + 1);
}
console.log([...bySender].sort((a, b) => b[1] - a[1]).slice(0, 10));
if (body.nextCursor) console.log("More pages: pass before=" + body.nextCursor);
```

## Wofür die KI-Prüfung taugt

- **Sortieren.** Rechnungen, Buchungsbenachrichtigungen und Spam landen auf verschiedenen Stapeln.
- **Zusammenfassungen.** Eine lange Lieferanten-E-Mail wird zu zwei Zeilen.
- **Dringlichkeit erkennen.** Eine Nachricht über eine fehlgeschlagene Zahlung oder eine gesperrte Straße kann nach oben rücken.

Wofür sie nicht taugt: für Sie zu entscheiden. Eine Zusammenfassung kann falsch sein, und eine vorgeschlagene Kategorie ist eine Vermutung. Halten Sie die Originalnachricht einen Klick entfernt.

::callout{type="note" title="Prüfung ist keine Antwort"}
Die KI-Prüfung sendet nie eine Nachricht. Das Antworten an einen Lieferanten oder Gast ist eine eigene Aktion, die eine Person startet und kontrolliert.
::

## Die Adresse ändern

Der Rotate-Endpunkt erzeugt eine neue Adresse. Jeder Lieferant, der noch die alte nutzt, erreicht Ihr Postfach nicht mehr. Behandeln Sie es daher wie eine Änderung Ihrer Postanschrift:

1. Informieren Sie zuerst das Team.
2. Geben Sie die neue Adresse Ihren wichtigsten Lieferanten und Rechnungsversendern.
3. Führen Sie die Rotation erst durch, wenn Schritt 2 im Gange ist, und behalten Sie die alte Adresse nach Möglichkeit eine Weile.

## Wer macht was

| Aufgabe | KI | Person |
|---|---|---|
| Eingehende Post sammeln | Ja | Die Adresse weitergeben |
| Zusammenfassen und kategorisieren | Ja | Alles Wichtige prüfen |
| Entscheiden, was zu tun ist | Nein | Ja |
| Einem Lieferanten oder Gast antworten | Nein | Ja |
| Die Adresse ändern | Nein | Ja |

## Zusammenfassung

- Jede Unterkunft hat eine Empfangsadresse; die Post landet in einem Postfach.
- Die API listet Adressen und Nachrichten auf; prüfen Sie die Spezifikation auf die genauen Pfade und Berechtigungen.
- Die KI liefert Zusammenfassungen und Kategorien nur als Vorschläge.
- Antworten und Adressänderungen sind Entscheidungen von Menschen.

Als Nächstes: [wie die KI Lieferantenrechnungen liest](/blog/ai-read-supplier-invoices-api) oder [API-Authentifizierung](/blog/hotel-api-authentication-api-keys), um Ihren Schlüssel einzurichten.
