---
title: "Alle Little-Hotelier-Rechnungen auf einmal herunterladen – und einen ganzen Monat in einem Rutsch erstellen"
seoTitle: "Little Hotelier: Alle Rechnungen auf einmal herunterladen"
description: "Erstellen Sie einen Monat Little-Hotelier-Rechnungen auf einmal ohne Gäste-E-Mails, prüfen Sie Fehler und senden Sie das Quartal als ZIP ans Steuerbüro."
date: 2026-10-03
updated: 2026-12-28
category: invoicing
tags: [rechnungen, buchhaltung, little hotelier, quartalsabschluss, zip]
keywords: [alle rechnungen herunterladen little hotelier, little hotelier rechnungsbericht, little hotelier rechnungen exportieren, little hotelier rechnung, little hotelier abrechnung, alle hotelrechnungen für einen monat erstellen, quartalsrechnungen hotel steuerberater]
feature: invoicing
demoPath: /invoices
cover: /images/blog/demo/en/invoices-by-quarter.webp
coverAlt: "Seite Rechnungen in Hotelier Tools mit insgesamt 66 Rechnungen, Q4 und Q3 2026 jeweils mit den Schaltflächen CSV-Vorschau und ZIP sowie dem geöffneten September 2026 als Tabelle mit Rechnungsnummern, Gästen, Steuernummern, Abreisedaten und Gesamtbeträgen"
featured: true
faq:
  - q: "Kann Little Hotelier alle meine Rechnungen auf einmal als PDF herunterladen?"
    a: "Ja, alle bereits vorhandenen. Gehen Sie zu Front Desk > Reports > Invoices, filtern Sie die Daten, klicken Sie auf Download invoice PDFs und dann auf Download zip. Little Hotelier verlangt zuvor eine Bestätigung per Multi-Faktor-Authentifizierung."
  - q: "Erhalten die Gäste eine E-Mail, wenn ich Rechnungen für einen ganzen Monat erstelle?"
    a: "Nein. Das Erstellen nach Datum in Hotelier Tools erzeugt die Rechnungen und legt sie ab, verschickt aber nichts. Die Schaltfläche Rechnung ausstellen auf der Seite Fehler ist anders: Sie sendet die Rechnung tatsächlich per E-Mail an den Gast."
  - q: "Kann ich ein ZIP für nur einen einzelnen Monat herunterladen?"
    a: "In Hotelier Tools gibt es das ZIP pro Quartal, nach Abreisedatum. Für einen einzelnen Monat können Sie die Rechnungen einzeln aus diesem Monat herunterladen oder den Invoices-Bericht in Little Hotelier mit den genauen Daten nutzen – darin sind alle bereits erstellten Rechnungen enthalten."
  - q: "Ändert Hotelier Tools meine Rechnungsnummern oder meine Vorlage?"
    a: "Nein. Hotelier Tools weist Little Hotelier an, jede Rechnung zu erstellen. Es handelt sich also um das Originaldokument von Little Hotelier mit Ihrer Nummerierung, Ihrem Logo und Ihrem Layout aus Customize invoices."
  - q: "Was passiert mit stornierten Rechnungen in meinem Export?"
    a: "In Little Hotelier wandert eine stornierte endgültige Rechnung mit dem Status Cancelled in Older invoices, ihre Daten erscheinen aber weiterhin in Exporten. Geben Sie Ihrem Steuerberater Bescheid, damit die Einnahmen nicht doppelt gezählt werden."
  - q: "Kann ich Hotelier Tools kostenlos testen?"
    a: "Ja. Sie starten kostenlos, ohne Kreditkarte. Wenn Sie sich erst einmal umsehen möchten, funktioniert die offene Demo ohne Anmeldung und mit fiktiven Daten."
---

Wenn Ihr kleines Hotel, Ihre Pension oder Ihr B&B Little Hotelier nutzt, können Sie alle **bereits vorhandenen** Rechnungen in einem einzigen ZIP herunterladen: Öffnen Sie **Front Desk > Reports > Invoices**, filtern Sie die Daten und klicken Sie auf **Download invoice PDFs**. Rechnungen, die niemand erstellt hat, fehlen in diesem ZIP. Genau dafür ist die zweite Hälfte dieser Anleitung gedacht: einen ganzen Monat Rechnungen in einem Rutsch erstellen, ohne einem einzigen Gast eine E-Mail zu senden, und das Quartal ans Steuerbüro schicken.

Das Problem zeigt sich meistens am 4. des Folgemonats. Die Rezeption hat alle Check-outs erledigt, aber eine Rechnung wurde nur erstellt, wenn ein Gast danach gefragt hat. Ihr Steuerberater will alle. Und vierzig Buchungen einzeln zu öffnen, um vierzig Rechnungen zu erstellen, macht niemandem Freude.

## So laden Sie vorhandene Rechnungen in Little Hotelier herunter

Mit Stand Dezember 2026 beschreibt das Hilfecenter von Little Hotelier drei Wege, Rechnungen zu exportieren. Welchen Sie brauchen, hängt davon ab, was Ihr Steuerberater verlangt.

| Methode | Was Sie erhalten | Der Haken |
|---|---|---|
| Invoice report | Ein ZIP aus Rechnungs-PDFs oder eine CSV-Liste | Nur Rechnungen, die bereits existieren |
| Accounting report | Eine CSV-Datei für den Import in Buchhaltungssoftware | Nur als endgültig markierte Rechnungen |
| Einzelne Buchung | Ein PDF (Print oder Save as PDF) | Langsam für einen ganzen Monat |

### Der Invoice report (PDFs in einem ZIP)

1. Gehen Sie zu **My Apps > Front Desk > Reports** und klicken Sie auf **Invoices**.
2. Wählen Sie den Zeitraum. Achten Sie darauf, welches Datum der Filter meint: Die Hilfeseite spricht von **Reservation date** für den Bericht und **Stay date** für den PDF-Download – beides ergibt nicht dieselbe Liste.
3. Filtern Sie bei Bedarf nach **Invoice status** und **Payment status** (Zahlungsstatus) und klicken Sie auf **Apply**.
4. Klicken Sie auf **Download invoice PDFs** (Rechnungs-PDFs herunterladen) und dann auf **Download zip**.
5. Bestätigen Sie die Abfrage zur Multi-Faktor-Authentifizierung. Das ZIP wird heruntergeladen.

Über **Export** im selben Bericht erhalten Sie stattdessen eine CSV-Datei. Quelle: [How to run an Invoice report](https://helpcentre.littlehotelier.com/en/articles/14390555-how-to-run-an-invoice-report).

Wenn alle Ihre Rechnungen bereits erstellt wurden, brauchen Sie nichts weiter. Wirklich: Das ist der kurze Weg.

### Der Accounting report und einzelne Buchungen

Unter **My Apps > Front Desk > Reports > Accounting** wählen Sie die Daten – hier ist das Erstellungsdatum der Rechnungen gemeint – und klicken auf **Export**. Sie erhalten eine CSV-Datei mit Kontakt, Rechnungsnummer, Daten, Beträgen und Steuercodes. Enthalten sind nur Rechnungen, die **als endgültig markiert** sind, und Sie importieren die Datei selbst von Hand ([Hilfecenter](https://helpcentre.littlehotelier.com/en/articles/8672956-accounting-export-invoices-marked-as-final)).

Für eine einzelne Rechnung öffnen Sie die Buchung, klicken auf **Print** (Drucken), wählen **Invoice** und dann **Save as PDF** ([Hilfecenter](https://helpcentre.littlehotelier.com/en/articles/8673812-generate-print-and-email-a-guest-invoice)). Wenn Sie das häufig tun, ergänzt das kostenlose Skript [Extra Invoice Print Button](/tools/ui/extra-invoice-print-button) einen direkten Drucklink in der Buchung.

### Was der Export nicht leistet

- **Er erstellt keine fehlenden Rechnungen.** Das Hilfecenter beschreibt das einzelne Erstellen (Reiter **Invoices** > **Generate invoice**). Ein Aufenthalt, den niemand angeklickt hat, ist nicht im ZIP – und das ZIP weist Sie nicht darauf hin.
- **Er verhindert keine Duplikate.** Jede Erstellungsanfrage erzeugt ein neues Dokument in Little Hotelier. Stellen zwei Personen denselben Aufenthalt in Rechnung, erhält Ihr Steuerberater zwei Rechnungen statt einer.
- **Er verhindert keine zu frühen Rechnungen.** Eine vor dem Check-out ausgestellte Rechnung ist veraltet, sobald ein Extra hinzukommt. Das zu korrigieren erfordert ein weiteres Dokument: in Spanien eine *factura rectificativa* (eine Korrekturrechnung).

## So erstellen Sie einen ganzen Monat Rechnungen in einem Rutsch

Hotelier Tools ist ein Dashboard, das sich mit Ihren eigenen Zugangsdaten mit Little Hotelier verbindet. Die Seite **Rechnungsdownload** (`/invoices`) liest die Buchungen für einen Zeitraum ein und fordert bei Little Hotelier für jeden Aufenthalt, der die Bedingungen erfüllt, die Rechnung an. Bereits fakturierte Aufenthalte werden nicht neu ausgestellt: Ihr PDF wird einfach abgelegt.

Wenn Sie noch kein Konto haben, registrieren Sie sich zuerst und verbinden Sie Little Hotelier unter **Zugangsdaten**. Folgen Sie danach diesen Schritten.

### 1. Zeitraum wählen

1. Öffnen Sie **Rechnungsdownload** im Menü und klicken Sie auf **Rechnungen erstellen**.
2. Klicken Sie unter **Daten** auf **Letzter Monat**. Wenn Sie nichts ändern, schlägt das Formular den laufenden Monat bis heute vor.
3. Belassen Sie unter **Datumsart** die Einstellung **Abreisedatum**. Ein Aufenthalt vom 30. Dezember bis 2. Januar zählt dann zum Januar.
4. Prüfen Sie unter **Rechnungssprache**, in welcher Sprache die Rechnungen erstellt werden. Die Optionen werden weiter unten erklärt.

### 2. Bedingungen prüfen

Nehmen Sie sich hier kurz Zeit, denn einige dieser Kästchen schreiben Daten nach Little Hotelier zurück. Das ist kein reiner Lesebericht.

| Kontrollkästchen | Standardeinstellung | Was das für Sie bedeutet |
|---|---|---|
| **Offene Reservierungen automatisch auschecken** | Aktiviert | Ist ein Gast noch „eingecheckt“ und sein Abreisedatum erreicht, checkt die App ihn in Little Hotelier aus |
| **Vorausbezahlte Expedia/OTA-Buchungen als bezahlt markieren** | Aktiviert | Verbucht die Zahlung bei Buchungen, die das Buchungsportal (OTA) bereits eingezogen hat |
| **Cent-Rundungsdifferenzen korrigieren** | Folgt Ihren Einstellungen | Gleicht einen Restbetrag von wenigen Cent aus, der durch Rundung entstanden ist |
| **Ausweisnummer erforderlich (NIF/Reisepass)** | Aktiviert | Ein Aufenthalt ohne Ausweisnummer wird nicht fakturiert und landet unter **Fehler**. NIF ist die spanische Steuernummer |
| **Vorhandene Rechnungen neu erstellen** | Deaktiviert | So lassen: Ist es aktiviert, entstehen neue Rechnungen mit neuen Nummern |
| **NUR EXPORT: Reservierungs-CSV herunterladen** | Deaktiviert | So lassen: Ist es aktiviert, wird überhaupt keine Rechnung erstellt |

Wenn Sie Check-outs oder Zahlungen von Buchungsportalen lieber selbst verbuchen, deaktivieren Sie diese beiden Kästchen vor dem Start. Alle Kästchen, die nicht in dieser Tabelle stehen, können unverändert bleiben.

Das Kästchen für die Ausweisnummer sorgt am ehesten für Überraschungen. Die Rechnung eines Privatgasts kann auch ohne Ausweisnummer auf seinen Namen ausgestellt werden, das Formular startet aber im strengen Modus. Wenn bei vielen Ihrer Privatgäste weder ein DNI (spanischer Personalausweis) noch eine andere Ausweisnummer hinterlegt ist und Ihr Steuerberater einverstanden ist, deaktivieren Sie es. Eine Firmenrechnung ohne CIF (Steuernummer eines spanischen Unternehmens) oder ohne eingetragene Steueradresse wird nie ausgestellt.

### 3. Erstellung starten

Sie können das Fenster schließen: Der Vorgang läuft weiter, und die Seite zeigt den Fortschritt an. Pro Konto kann immer nur ein Lauf gleichzeitig aktiv sein; ein ungeduldiger zweiter Klick bewirkt nichts.

Nach Abschluss sehen Sie die Karte **Letzter Erstellungslauf** mit den erstellten Rechnungen und dem Link **Alle Fehler anzeigen**.

### Was dieser Lauf nicht tut

- **Er sendet keine E-Mails an Gäste.** Nicht eine. Er erstellt die Rechnung und legt sie ab. Wenn jeder Gast seine Rechnung erhalten soll, lesen Sie [wie Sie die Rechnung beim Check-out senden](/blog/send-invoice-to-guest-at-checkout). Für eine einzelne Rechnung öffnen Sie die Buchung und nutzen **Erneut senden**: So wird dieselbe Rechnung ohne neue Nummer verschickt.
- **Er fakturiert keine Aufenthalte, die niemand eingecheckt hat.** Hat ein Gast bei Ihnen übernachtet, die Buchung steht aber noch auf „bestätigt“, erscheint sie als „Nicht ausgecheckt“. Damit das nicht wieder passiert, lesen Sie [was zu tun ist, wenn ein Check-in vergessen wurde](/blog/forgotten-check-in-little-hotelier).
- **Er fakturiert keine zukünftigen Abreisen, Stornierungen oder No-Shows.**
- **Er prüft keine Steuernummern beim spanischen Finanzamt.** Er prüft nur, ob das Format plausibel ist.
- **Er ändert Ihre Vorlage nicht.** Nummerierung, Logo und das Layout aus **Customize invoices** stammen von Little Hotelier.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools gehört nicht zu SiteMinder oder Little Hotelier und wird von ihnen nicht empfohlen. Die Verbindung erfolgt über die eigenen Little-Hotelier-Zugangsdaten Ihres Hotels.
::

## Die Fehlerliste: was fehlgeschlagen ist und was zu tun ist

Alles, was nicht fakturiert werden konnte, landet unter **Fehler** (`/invoices/errors`) – eine Zeile pro Buchung mit dem ausgeschriebenen Grund. Die Seite öffnet das laufende Quartal. In den ersten Wochen eines neuen Quartals zeigt sie das vorherige, also das, das Sie gerade abschließen.

::screenshot{src="/images/blog/demo/en/invoice-failures.webp" alt="Seite Fehler & Probleme für den Zeitraum 1. Juli bis 30. September 2026 mit CSV kopieren, Filtern nach Fehlerart wie DNI fehlt, Offene Zahlung, Nicht ausgecheckt und Download fehlgeschlagen sowie einer Tabelle mit Buchungen samt Rechnungs-ID, Aufenthaltsdaten, Gesamtbetrag, Fehlerkennzeichnung, Grund (in diesen Demodaten auf Spanisch) und Aktionen" caption="Jede Buchung mit einem Problem, inklusive Grund und Aktionen. Die Gründe in dieser Demo sind auf Spanisch." path="/invoices/errors"}
::

### Ein Beispiel: Dezember im Hostal Los Tilos

Die Pension ist erfunden, die Gäste ebenso. Am 4. Januar startet Clara den Lauf für **Letzter Monat**. Hier sind fünf der Aufenthalte:

| Aufenthalt | Was Clara sieht | Was sie tut |
|---|---|---|
| Marta Ruiz, abgereist am 3., 142,00 € | Rechnung erstellt | Nichts |
| Noah Nilsson, abgereist am 9., 96,00 € | **DNI fehlt** (keine Ausweisnummer) | Fragt den Gast nach seinem Ausweis und trägt ihn in der Buchung nach |
| Talleres Ficticios, S.L., abgereist am 15., 310,00 € | **DNI fehlt** | Fragt das Unternehmen nach seiner CIF und der Steueradresse |
| Camila Berg, abgereist am 20., 188,00 € | **Nicht ausgecheckt** | Niemand hat ihre Anreise erfasst: korrigiert die Buchung in Little Hotelier |
| Onur Marino, abgereist am 28., 254,00 € | **Offene Zahlung** über 68,00 € | Klärt, ob bar bezahlt und nicht eingetragen wurde |

Der letzte Fall hat eine Besonderheit. Ein ausgecheckter Aufenthalt mit offenem Restbetrag kann unter **Fehler** erscheinen und trotzdem bereits eine Rechnung haben. Versuchen Sie also nicht, „erstellte Rechnungen plus Fehler“ auf die Gesamtzahl der Aufenthalte aufzuaddieren. Das geht nicht immer auf, und Sie haben sich nicht verzählt.

### Die Reihenfolge, die funktioniert

1. **Korrigieren Sie die Angabe in Little Hotelier**: den Ausweis, die Zahlung oder den Check-out.
2. **Klicken Sie erneut auf Rechnungen erstellen mit denselben Daten.** Bereits fakturierte Aufenthalte werden nicht doppelt erstellt.
3. **Gehen Sie Fehler noch einmal durch** und lassen Sie nur das stehen, was wirklich keine Rechnung bekommt – etwa eine Stornierung.

Die Schaltflächen auf der Seite helfen dabei, jede hat aber ihre eigene Aufgabe.

- **Prüfen, ob behoben** liest die Buchung neu ein und schließt die Zeile, wenn die Angabe inzwischen vorhanden ist. Machen Sie diesen Klick nicht zu Ihrem letzten Schritt: Das Korrigieren der Angabe erstellt noch keine Rechnung. Bei einer Zeile „Nicht ausgecheckt“, deren Datum verstrichen ist, kann die Schaltfläche den Gast auch in Little Hotelier auschecken.
- **Als erledigt markieren** ist nur Ihr eigener Haken. Es erstellt ebenfalls nichts.
- **Cents korrigieren** gleicht eine Rundungsdifferenz aus.
- **CSV kopieren** liefert die Liste zum Weitergeben an Kolleginnen oder Kollegen.

::callout{type="warning" title="Rechnung ausstellen sendet eine E-Mail an den Gast"}
Die Blitz-Schaltfläche **Rechnung ausstellen** erstellt die Rechnung für diese Buchung und sendet sie per E-Mail an den Gast. Nutzen Sie sie nur, wenn Sie genau das wollen. Um den Monat still abzuschließen, gehen Sie zurück zu **Rechnungen erstellen**.
::

## So laden Sie das Quartal als ein ZIP mit CSV-Übersicht herunter

Ihre Rechnungen sind nach Quartal und Monat gruppiert. Die Schaltfläche **ZIP** befindet sich beim Quartal, nicht beim Monat.

1. Klicken Sie auf **CSV-Vorschau** und prüfen Sie die Übersicht: Rechnungsnummer, Abreisedatum, Gesamtbetrag, NIF, Buchung und Name.
2. Achten Sie auf Lücken und doppelte Nummern.
3. Klicken Sie auf **ZIP**. Darin liegen die PDFs und dieselbe Übersicht als CSV-Datei. Wenn Excel alles in einer Spalte öffnet, importieren Sie die Datei und wählen Tabulator als Trennzeichen.
4. Zählen Sie nach: Die Anzahl der PDFs sollte mit den Zeilen in der CSV übereinstimmen. Konnte ein PDF nicht gelesen werden, fehlt es ohne Warnung im ZIP. Laden Sie diese Rechnung über **Rechnung herunterladen** direkt aus dem jeweiligen Monat herunter.

::screenshot{src="/images/blog/demo/en/invoices-quarter-zip-downloaded.webp" alt="Seite Rechnungen nach Quartalen gruppiert, mit den Schaltflächen CSV-Vorschau und ZIP bei Q4 und Q3 2026, der geöffneten Rechnungstabelle für September 2026 und einer Meldung, dass das Rechnungspaket für Q3 2026 heruntergeladen wurde" caption="Jedes Quartal hat ein eigenes ZIP aus PDFs und einer CSV-Übersicht. Ein Klick auf ZIP lädt das gesamte Quartal herunter." path="/invoices"}
::

Zwei Details, die Rückfragen ersparen:

- **Das Abreisedatum bestimmt das Quartal**, nicht das Ausstellungsdatum. Wenn Sie die Dezember-Rechnungen im Januar erstellen, liegen sie in Q4 2026. Fragen Sie Ihren Steuerberater, ob für ihn das Rechnungsdatum maßgeblich ist.
- **Nur in Hotelier Tools abgelegte Rechnungen sind enthalten.** Wurde ein Aufenthalt manuell in Little Hotelier fakturiert und lief nie durch einen Erstellungslauf, fehlt er. Wenn Sie den ganzen Monat erstellen, werden auch diese Rechnungen mit abgelegt – außer denen, die wegen fehlender Ausweisnummer in **Fehler** landen.

Und ein einzelner Monat? Öffnen Sie ihn innerhalb des Quartals und laden Sie jedes PDF mit **Rechnung herunterladen** herunter. Sind es viele, nutzen Sie den **Invoices**-Bericht in Little Hotelier: Sobald die Rechnungen erstellt sind, sind sie in diesem ZIP enthalten.

::demo-cta{path="/invoices"}
::

## Was Sie Ihrem Steuerberater jedes Quartal schicken sollten

Keine Schaltfläche sendet die Rechnungen direkt an Ihren Steuerberater. Sie laden das ZIP herunter und verschicken es selbst – so können Sie es vorher noch einmal prüfen. Diese Routine beugt Rückfragen vor:

1. **Erstellen Sie jeden Monat Anfang des Folgemonats**, wenn alle Check-outs abgeschlossen sind. Drei kurze Prüfungen sind einfacher als eine lange.
2. **Leeren Sie Fehler**, bis nur noch die Aufenthalte übrig sind, die keine Rechnung erhalten.
3. **Laden Sie das ZIP herunter** und vergleichen Sie die PDFs mit der CSV.
4. **Erwähnen Sie stornierte Rechnungen.** In Little Hotelier wandert eine stornierte endgültige Rechnung mit dem Status Cancelled in **Older invoices**, ihre Daten bleiben aber in den Exporten ([Hilfecenter](https://helpcentre.littlehotelier.com/en/articles/8672961-mark-reservation-invoices-as-final)).
5. **Schreiben Sie drei Zeilen** zu dem, was die Dateien nicht zeigen.

Clara aus unserer erfundenen Pension schreibt:

> Hallo Andrés, im Anhang findest du die ausgestellten Rechnungen für Q4, gruppiert nach Abreisedatum, zusammen mit der CSV-Übersicht. Es gibt eine stornierte und ersetzte Rechnung für die Abreise am 12. November. Talleres Ficticios steht noch aus, da sie uns ihre CIF noch nicht geschickt haben.

Für Hotels in Spanien bildet das die Grundlage für die vierteljährliche IVA-Meldung (spanische Umsatzsteuer), [modelo 303](https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml). Die CSV enthält Gesamtbeträge ohne Umsatzsteueraufschlüsselung, ist also ein Verzeichnis und kein Umsatzsteuerbuch. Wenn Sie VeriFactu nutzen (Spaniens System für geprüfte Rechnungsstellung), markiert Little Hotelier Rechnungen als endgültig, indem es sie an die AEAT, die spanische Steuerbehörde, übermittelt ([Hilfecenter](https://helpcentre.littlehotelier.com/en/articles/15220249-mark-an-invoice-as-final-spain-with-verifactu)). Hotelier Tools hat keine eigene VeriFactu-Funktion, dieser Schritt bleibt also in Little Hotelier. In anderen Ländern mit E-Rechnungspflicht behandeln Sie das ZIP als Kopien für Ihre Unterlagen und klären die Vorschriften mit Ihrem Steuerberater.

Ihr Steuerberater braucht auch die andere Hälfte: Wäscherei, Strom, Provisionen der Buchungsportale. Dafür gibt es [die Seite für Eingangsrechnungen](/blog/supplier-invoices-by-email). Und wenn er die Buchungsdaten möchte, lesen Sie [wie Sie Reservierungen nach Excel exportieren](/blog/export-little-hotelier-reservations-excel).

## In welcher Sprache werden die Rechnungen erstellt?

Ihre Einstellung wird unter **Einstellungen > Rechnungen** (`/settings/invoices`) gespeichert:

- **Nach dem Land des Gastes**: Jede Rechnung nutzt die Sprache des Landes aus der Adresse des Gastes. Fehlt das Land oder wird es nicht erkannt, greift Ihre Ersatzsprache.
- **Immer dieselbe Sprache**: Jede Rechnung erscheint in derselben Sprache, unabhängig vom Gast.

Wählen Sie die **Ersatzsprache** und klicken Sie auf **Änderungen speichern**. Die Obergrenze für die Cent-Korrektur finden Sie auf derselben Seite.

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder schauen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) an, für die keine Anmeldung nötig ist.

## Zusammenfassung

- Der **Invoice report** von Little Hotelier packt alle bereits vorhandenen Rechnungen in ein ZIP. Wenn Sie bereits alle haben, ist das der kurze Weg.
- Um die fehlenden Rechnungen für einen Monat zu erstellen, öffnen Sie **Rechnungsdownload**, klicken auf **Rechnungen erstellen**, wählen **Letzter Monat** und prüfen die Bedingungen.
- Der Lauf sendet keine E-Mail an Gäste. **Rechnung ausstellen** auf der Seite Fehler hingegen schon.
- Korrigieren Sie die Angabe, starten Sie die Erstellung erneut für dieselben Daten und gehen Sie **Fehler** noch einmal durch. Bereits fakturierte Aufenthalte werden nicht doppelt erstellt.
- Das ZIP gilt pro Quartal, nach Abreisedatum. Vergleichen Sie die PDFs vor dem Versand mit der CSV.
- Damit sich nichts anstaut, [senden Sie jede Rechnung direkt beim Check-out](/blog/send-invoice-to-guest-at-checkout) oder lesen Sie, [wie Sie den Papierkram in einem kleinen Hotel reduzieren](/blog/less-paperwork-small-hotel-guide). Alles, was die Funktion kann, finden Sie auf der [Rechnungsseite](/tools/bot/invoicing).
