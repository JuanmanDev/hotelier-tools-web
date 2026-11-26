---
title: "KI liest Ihre Lieferantenrechnungen: wie die API für empfangene Rechnungen hochlädt, extrahiert und exportiert"
seoTitle: "KI liest Lieferantenrechnungen im Hotel (API und Setup)"
description: "Wie Hotelier Tools Lieferantenrechnungen per KI liest, was die API für empfangene Rechnungen kann, wie Sie ein PDF per Code hochladen und was Sie prüfen müssen."
date: 2026-11-26
category: ai
tags: [ki, rechnungen, lieferantenrechnungen, buchhaltung, api, automatisierung, hotelbetrieb]
keywords: [ki lieferantenrechnung hotel, hotel lieferantenrechnungen ki, eingangsrechnungen api, rechnung mit ki auslesen hotel, hotel buchhaltung automatisieren ki, lieferantenrechnungen export steuerberater hotel, hotelier tools eingangsrechnungen]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/supplier-invoices-review-iban-warning.webp
coverAlt: "Prüfung einer Lieferantenrechnung in Hotelier Tools mit einer IBAN-Warnkarte, die ein im Vergleich zu früheren Rechnungen desselben Lieferanten geändertes Bankkonto meldet"
faq:
  - q: "Was liest die KI aus einer Lieferantenrechnung tatsächlich aus?"
    a: "Den Lieferantennamen, die Rechnungsnummer, Daten, Beträge und Steuerzeilen sowie die Bankverbindung, die mit früheren Rechnungen desselben Lieferanten abgeglichen wird. Die extrahierten Felder werden zur Prüfung angezeigt. Nichts ist endgültig, bis eine Person es bestätigt."
  - q: "Wie sende ich eine Rechnung per API an das System?"
    a: "Nutzen Sie POST /received-invoices/upload als Multipart-Formular mit einem Feld file. Dafür ist received_invoices.manage nötig. Lesen Sie danach das Ergebnis pro Datei und die extrahierten Felder. Der Upload ist ein Schreibzugriff, prüfen Sie also zuerst auf Duplikate."
  - q: "Kann ich Lieferantenrechnungen für meinen Steuerberater exportieren?"
    a: "Ja. POST /received-invoices/export erstellt den Export für einen Zeitraum. Die Spezifikation listet die Anfragefelder auf, prüfen Sie diese also, bevor Sie es skripten."
  - q: "Was passiert, wenn sich das Bankkonto auf einer Rechnung ändert?"
    a: "Hotelier Tools markiert es mit einer IBAN-Warnung. Das ist die wichtigste Prüfung: Ein geändertes Bankkonto auf einer Rechnung ist ein häufiges Anzeichen für Zahlungsbetrug."
  - q: "Ersetzt die KI den Steuerberater?"
    a: "Nein. Sie spart Tipparbeit und sortiert Dokumente. Der Steuerberater oder der Inhaber entscheidet weiterhin, was gebucht wird, und der Export ist nur so gut wie die Prüfung."
---

Lieferantenrechnungen sind der Papierkram, der nie endet: Hotelwäsche, Reinigung, Energie, Buchungsprovisionen und Software, alles kommt als PDF per E-Mail. Hotelier Tools kann diese Dateien nehmen, per KI lesen, Ihnen die gefundenen Felder zeigen, Auffälliges markieren und einen sauberen Satz für Ihren Steuerberater exportieren. Dieser Artikel erklärt, wie dieser Ablauf funktioniert, was die API für empfangene Rechnungen ergänzt und welche Prüfungen Sie weiterhin selbst machen sollten.

Zur E-Mail-Seite der Einrichtung lesen Sie [Lieferantenrechnungen per E-Mail](/blog/supplier-invoices-by-email) und [die Anleitung zur Hotel-E-Mail-Adresse](/blog/hotel-email-address).

## Der Ablauf in vier Schritten

1. **Rechnungen kommen an.** Lieferanten senden sie an die Rechnungsadresse des Hotels. Jede E-Mail wird aufbewahrt, damit die Originaldatei später geprüft werden kann.
2. **Die KI liest das PDF.** Sie extrahiert Lieferant, Rechnungsnummer, Daten, Netto- und Steuerbeträge, die Summe und die Bankverbindung.
3. **Sie prüfen.** Die Felder erscheinen neben dem Dokument. Sie können sie korrigieren, und die Korrektur ist das, was das System behält.
4. **Sie exportieren.** Ein Zeitraumexport, etwa für ein Quartal, liefert dem Steuerberater die PDFs und eine Liste mit den Feldern.

::screenshot{src="/images/blog/demo/en/supplier-invoices-review-iban-warning.webp" alt="Prüfansicht einer Lieferantenrechnung mit einer IBAN-Warnkarte, die angibt, dass das Bankkonto von früheren Rechnungen dieses Lieferanten abweicht" caption="Ein geändertes Bankkonto wird markiert, bevor etwas bezahlt wird. Diese Prüfung ist der Grund, die Kontrolle durch Menschen beizubehalten." path="/invoices"}
::

## Was die API ergänzt

Die Gruppe für empfangene Rechnungen der [REST API](/blog/hotelier-tools-openapi-rest-api-reference) deckt dieselben Schritte für Code ab:

- **Upload.** `POST /received-invoices/upload` nimmt bis zu 10 Dateien pro Anfrage (PDF, PNG, JPEG, WebP oder XML), erfordert `received_invoices.manage` und liefert ein Ergebnis pro Datei. Jedes Ergebnis sagt, ob die Datei erstellt, bereits hinzugefügt, zuvor ignoriert oder abgelehnt wurde, mit einem Grundcode.
- **Lesen.** Status und extrahierte Felder kommen zurück, sodass Sie sehen, was die KI gefunden hat.
- **Export.** `POST /received-invoices/export` erstellt das Paket für einen Steuerberater aus dem gewählten Zeitraum.

Die Gruppe hat insgesamt 19 Operationen, darunter Statusänderungen, einen Massen-Statusaufruf und die Postfach-Routen. Prüfen Sie das OpenAPI-JSON auf exakte Feldnamen, bevor Sie einen Parser schreiben.

## Ein PDF aus Code hochladen

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/upload" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -F "file=@./supplier-invoice-march.pdf"
```

Nutzen Sie hier `-F`, weil Sie eine echte lokale Datei senden. Lesen Sie die Antwort, speichern Sie die ID und prüfen Sie den Status, bevor Sie annehmen, dass sie verarbeitet ist. Das Lesen einer Rechnung dauert einen Moment, fragen Sie also nicht öfter als alle paar Sekunden ab.

::callout{type="warning" title="Prüfen Sie, bevor Sie erneut hochladen"}
Ein Upload ist ein Schreibzugriff. Wenn dasselbe PDF zweimal hineingeht, entstehen zwei Datensätze. Bevor ein Skript hochlädt, vergleichen Sie den Datei-Hash oder die Rechnungsnummer mit dem, was Sie schon haben, und bestätigen Sie es über den Listen-Endpunkt.
::

## Was die KI falsch machen kann

Behandeln Sie die extrahierten Felder als ersten Entwurf:

- **Beträge mit mehreren Steuersätzen.** Zeilen mit unterschiedlichen MwSt.-Sätzen sind die Stelle, an der sich Fehler häufen. Prüfen Sie die Summen gegen das PDF.
- **Daten und Rechnungsnummern in ungewöhnlichen Formaten.** Ein Datum, das im Format eines Lieferanten als falscher Tag gelesen wird, ist leicht zu übersehen.
- **Handgeschriebene oder gescannte Seiten.** Schlechte Scans senken die Genauigkeit. Scannen Sie neu oder bitten Sie den Lieferanten um eine digitale Kopie.
- **Mehrseitige Rechnungen.** Bestätigen Sie, dass die Seitenzahl mit dem übereinstimmt, was Sie sehen.

## Bankverbindung und Betrug

Die wertvollste Prüfung betrifft nicht den Betrag, sondern das Bankkonto. Betrüger senden Rechnungen, die echt aussehen, aber eine neue IBAN nutzen, und Mitarbeitende zahlen sie. Hotelier Tools vergleicht das Konto jeder Rechnung mit früheren Rechnungen desselben Lieferanten und zeigt eine IBAN-Warnung, wenn es sich ändert.

Wenn diese Warnung erscheint:

1. Zahlen Sie noch nicht.
2. Rufen Sie den Lieferanten unter einer Nummer an, die Sie bereits hatten, nicht unter einer, die auf der neuen Rechnung steht.
3. Aktualisieren Sie das gespeicherte Bankkonto erst nach diesem Anruf.

Lesen Sie [die Anleitung zu Betrugsnachrichten](/blog/hotel-scam-messages) für weitere Muster, auf die Sie achten sollten.

## Wer macht was

| Aufgabe | KI | Person |
|---|---|---|
| Rechnungen aus dem Postfach sortieren | Ja | Den Lieferanten bestätigen, wenn er neu ist |
| Felder extrahieren | Ja | Summen und Steuern prüfen |
| Bankänderungen markieren | Ja | Telefonisch verifizieren |
| Entscheiden, was gebucht wird | Nein | Ja |
| Zahlung freigeben | Nein | Ja |

## Zusammenfassung

- Die KI liest Lieferanten-PDFs und zeigt die Felder zur Prüfung; sie bucht oder bezahlt nichts.
- Die API für empfangene Rechnungen lädt hoch, liest und exportiert; Uploads sind Schreibzugriffe, prüfen Sie also auf Duplikate.
- Prüfen Sie immer Summen, Steuerzeilen und vor allem jede IBAN-Warnung.
- Exportieren Sie für den Steuerberater jeweils einen Zeitraum.

Als Nächstes: [wie die KI die E-Mails Ihres Hotels prüft](/blog/ai-review-hotel-emails-api) und [die Anleitung zur API-Authentifizierung](/blog/hotel-api-authentication-api-keys).
