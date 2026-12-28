---
title: "Online-Check-in mit Little Hotelier: Link senden, Status prüfen und Polizeimeldung vorbereiten"
seoTitle: "Online-Check-in mit Little Hotelier: Links und Status"
description: "Senden Sie einen Online-Check-in-Link für Little-Hotelier-Buchungen, sehen Sie, wer noch fehlt, und bereiten Sie in Spanien die SES.Hospedajes-Meldung vor."
date: 2026-11-25
updated: 2026-12-28
category: guests
tags: [online-check-in, gästeregister, ses hospedajes, chekin, gäste, little hotelier]
keywords: [little hotelier online check in, hotel online check-in link, gästeregistrierung hotel online, ses hospedajes online check-in, chekin little hotelier, meldeschein hotel online, gäste check-in link hotel, online check-in formular pension]
feature: guest-inbox
demoPath: /guest-register
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Anreiseliste für den 7. November 2026 in Hotelier Tools mit der Spalte Online-Check-in: Bei Emma Berg und Onur Marino steht jeweils Eingeladen – sie haben ihren Link erhalten, ihn aber noch nicht ausgefüllt"
faq:
  - q: "Hat Little Hotelier einen eigenen Online-Check-in?"
    a: "Ja, im Modul Guest Engagement: Check-in-Formulare und eine Anbindung an SES.Hospedajes, das polizeiliche Gästemeldesystem Spaniens, laut Hilfecenter (Stand: November 2026). Fragen Sie nach, ob Ihr Tarif das enthält. Wenn Sie es bereits nutzen, brauchen Sie keinen zweiten Check-in – entscheiden Sie sich für einen Weg, damit die Meldung nicht doppelt gesendet wird."
  - q: "Was braucht ein Gast für den Online-Check-in?"
    a: "Seinen Link, sein Smartphone und den Ausweis jedes Reisenden. Er muss nichts installieren und kein Konto anlegen. Bevor sich das Formular öffnet, bestätigt er den Nachnamen oder die Buchungsnummer."
  - q: "Wird die Meldung an die Polizei gesendet, sobald der Gast fertig ist?"
    a: "Nein, standardmäßig nicht. In Spanien, wo die Meldung Pflicht ist, wartet der Check-in im Gästeregister, bis jemand ihn prüft und auf „An die Polizei übermitteln“ klickt. Es gibt einen automatischen Modus, der standardmäßig ausgeschaltet ist und erst greift, sobald Little Hotelier den Aufenthalt als eingecheckt markiert."
  - q: "Was ist, wenn der Gast den Link verloren hat?"
    a: "Klicken Sie auf „Neuen Link per E-Mail senden“. Er geht an die E-Mail-Adresse der Buchung, und der alte Link wird ungültig. Wenn die Buchung keine E-Mail-Adresse hat, erstellen Sie einen Link zum Kopieren und schicken ihn selbst."
  - q: "Wird das Foto vom Ausweis hochgeladen?"
    a: "Nein. Das Smartphone des Gastes liest das Foto aus und füllt die Felder aus; das Foto verlässt das Gerät nicht. Die einzige Ausnahme ist ein optionales, nicht angehaktes und separates Kontrollkästchen, um den Scanner zu verbessern. Es erscheint nur, wenn Ihre Unterkunft es anbietet, und Ihre Unterkunft erhält diese Fotos nie."
  - q: "Funktioniert das auch in Katalonien oder im Baskenland?"
    a: "Nicht für den Versand der Meldung: Beide Regionen haben eigene Meldesysteme, und diese Anbindung läuft über SES.Hospedajes des spanischen Innenministeriums. Der Check-in-Link und die Gästedaten funktionieren für Sie trotzdem, Sie müssen die Meldung aber wie gewohnt selbst übermitteln."
---

Mit dem Online-Check-in tragen Gäste Ihrer Little-Hotelier-Buchungen ihre Daten schon vor der Anreise auf dem Smartphone ein – statt mit dem Koffer in der Hand an der Rezeption. Mit Hotelier Tools senden Sie einen Link pro Buchung, sehen, welche Anreisen den Check-in noch nicht erledigt haben, und bereiten – falls Ihr Hotel oder Ihre Pension in Spanien liegt – mit diesen Daten den *parte de viajeros* (die polizeiliche Reisendenmeldung) vor.

Die Funktion befindet sich in der **Alpha-Phase** und ist standardmäßig ausgeschaltet. Hier erfahren Sie, wie Sie sie aktivieren, was der Gast sieht, was die einzelnen Status bedeuten und was die Funktion noch nicht kann.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools ist weder mit SiteMinder noch mit Little Hotelier verbunden noch von ihnen empfohlen. Es verbindet sich mit dem eigenen Little-Hotelier-Login Ihres Hotels.
::

## Das Problem: vier Reisende, vier Ausweise und eine Warteschlange

Es ist 20:00 Uhr. Eine vierköpfige Familie kommt an, dahinter wartet ein Paar und das Telefon klingelt. In Spanien müssen Sie **jeden** Reisenden erfassen, Kinder eingeschlossen, und innerhalb von 24 Stunden nach der Anreise melden ([Leitfaden zum Gästeregister](/blog/ses-hospedajes-little-hotelier)). Vier Personen bedeuten vier Namen, vier Geburtsdaten und eine Adresse, die jemand im Trubel buchstabiert.

Kommen diese Angaben schon fertig von zu Hause, bleibt an der Rezeption nur noch eines: Ausweise vergleichen und den Schlüssel übergeben.

## Wie es heute meist läuft

Es gibt drei gängige Wege, und keiner davon ist schlecht:

- **Von Hand.** Sie bitten um den Ausweis, tippen alles ab und laden die Meldung auf der Website des Ministeriums hoch. Das funktioniert. Die Grenze ist die Warteschlange.
- **Mit Little Hotelier.** Das Modul Guest Engagement bietet Check-in-Formulare und kann die Daten an SES.Hospedajes übermitteln, das System des spanischen Innenministeriums. Stand November 2026 richten Sie das unter **Guest Engagement > Check-in > Settings** ein ([Hilfecenter](https://helpcentre.littlehotelier.com/en/articles/10303885-how-to-connect-automated-compliance-reporting-to-ses-hospedajes-platform)). Fragen Sie nach, ob Ihr Tarif das enthält.
- **Mit einem separaten Dienst**, etwa Chekin, der sich [mit Little Hotelier verbinden lässt](https://helpcentre.littlehotelier.com/en/articles/8674162-connecting-to-chekin).

::callout{type="warning" title="Ein Weg für die Meldung"}
Wenn Sie Meldungen bereits über Guest Engagement oder Chekin versenden, schalten Sie kein zweites Tool ein, das sie ebenfalls übermittelt. Legen Sie fest, welches System meldet, und nutzen Sie die anderen nur zum Nachschauen.
::

## So schalten Sie es in Hotelier Tools ein

1. Öffnen Sie im Menü **Gästeregister > Registereinstellungen** (`/guest-register/settings`).
2. Schalten Sie **Online-Check-in** ein.
3. Wenn Sie in Spanien sind und die Meldung von hier aus senden möchten, füllen Sie **Verbindung zu SES.Hospedajes** aus: Vermietercode, Betriebscode sowie Benutzername und Passwort für den Webservice. Lassen Sie **Umgebung** auf **Test (pruebas)** stehen und klicken Sie auf **Verbindung testen**.
4. Speichern Sie Ihre Änderungen.

Schritt 3 hat Zeit. Auch ohne diese Zugangsdaten können Gäste einchecken und Sie sehen ihre Angaben; Sie können die Meldung nur noch nicht direkt aus der App senden.

## Den Link versenden

### Einzeln oder für alle Anreisen auf einmal

Öffnen Sie das **Gästeregister** (`/guest-register`). Oben wählen Sie den Zeitraum: **Heute**, **Morgen**, **Nächste 7 Tage** oder **Letzte 7 Tage**. Bei jeder Anreise ohne Link gibt es die Schaltfläche **Einladen**, die den Link an die E-Mail-Adresse der Buchung schickt. Für mehrere gleichzeitig setzen Sie die Häkchen und klicken zum Beispiel auf **Einladen (6)**.

Keine E-Mail-Adresse in der Buchung, oder Sie möchten den Link lieber anders verschicken? Nutzen Sie **Link zum Kopieren erstellen**. Er wird nur einmal angezeigt – kopieren Sie ihn also sofort.

### Automatisch versenden lassen

In den Einstellungen können Sie unter **E-Mails an Gäste** Folgendes aktivieren:

- **Check-in-Link automatisch per E-Mail senden.** Standardmäßig 3 Tage vor Anreise ab 9:00 Uhr. Sie können zwischen 1 und 14 Tagen wählen. Jede Buchung erhält nur eine Einladung.
- **Eine Erinnerung am Tag vor der Anreise.** Nur für Gäste, die noch nicht eingecheckt haben. Sie enthält einen neuen Link, der den alten ersetzt.
- **Nachricht für den Gast.** Bis zu 600 Zeichen. Zum Beispiel: „Die Rezeption schließt um 22:00 Uhr. Wenn Sie später anreisen, schreiben Sie uns kurz.“

Die Sprache der E-Mail richtet sich **Nach dem Land des Gastes**, oder Sie legen selbst eine Sprache fest. Ihre persönliche Nachricht wird nicht automatisch übersetzt: Sie schreiben sie in jeder gewünschten Sprache selbst.

Zwei Details, die unnötiges Rätselraten ersparen: Automatische Einladungen gehen immer an die E-Mail-Adresse der Buchung. Fehlt eine E-Mail-Adresse, wird nichts gesendet, und die Anreise zeigt eine gelbe Warnung an.

## Was der Gast auf dem Smartphone sieht

1. Er öffnet den Link und **bestätigt seine Identität** mit dem Nachnamen oder der Buchungsnummer. Diese Abfrage ist standardmäßig aktiv und sollte es auch bleiben. Fünf falsche Antworten sperren den Link; Sie können ihn wieder entsperren.
2. Er tippt auf **Dokument scannen** oder gibt die Daten von Hand ein. Das Smartphone liest das Foto aus und füllt die Felder aus. Das Foto wird nicht hochgeladen.
3. Er ergänzt, was noch fehlt: Ausweis, Vor- und Nachnamen, Geburtsdatum, Geschlecht, Staatsangehörigkeit, Adresse sowie eine Telefonnummer oder E-Mail-Adresse. Bei Kindern zusätzlich das Verwandtschaftsverhältnis.
4. Über **Weiteren Gast hinzufügen** wiederholt er das für jede Begleitperson.
5. Er tippt auf **Check-in senden** und sieht „Check-in erhalten, vielen Dank!“.

Ein Buchstabe falsch getippt? Der Gast kann den Link erneut öffnen und seine Angaben korrigieren, bis die Meldung versendet wurde. Wenn jeder Link stattdessen nur einmal gültig sein soll – was die App selbst empfiehlt –, ändern Sie das unter **Sicherheit des Links**.

Die Seite steht in acht Sprachen zur Verfügung. Der Link bleibt bis zum Ende des Tages nach der Abreise gültig, mindestens aber 48 Stunden.

::demo-cta{path="/guest-register"}
::

## Die Status und was jeweils zu tun ist

Unter **Anreisen** hat jede Buchung einen Status:

| Status | Bedeutung | Was Sie tun |
|---|---|---|
| **Noch kein Link** | Es wurde noch nichts gesendet | Klicken Sie auf **Einladen** |
| **Eingeladen** | Ein Link existiert, wurde aber noch nicht geöffnet | Abwarten oder einen neuen senden. Steht dort, dass keine E-Mail-Adresse hinterlegt ist, senden Sie ihn auf anderem Weg |
| **Link geöffnet** | Der Gast hat den Link geöffnet, aber nichts abgeschickt | Meist reicht eine kurze Nachricht |
| **Check-in erhalten** | Die Daten sind da | Bei Anreise mit dem Ausweis abgleichen |
| **Wird übermittelt** | Die Meldung ist unterwegs | Nichts |
| **An die Polizei übermittelt** | Das Ministerium hat die Annahme bestätigt | Nichts |
| **Abgelehnt** | Das Ministerium hat die Meldung abgelehnt oder sie konnte nicht gesendet werden | Grund lesen, korrigieren und erneut übermitteln |
| **Prüfen nötig** | Die Meldung blieb unbestätigt, oder sie ist fehlgeschlagen und der Check-in muss wiederholt werden | Hiermit zuerst anfangen |

Der Tab **Check-in-Links** erzählt eine andere Geschichte: die jedes einzelnen Links, nicht der Buchung. Dort lauten die Status **Nicht gesendet**, **Gesendet**, **Geöffnet**, **Check-in erhalten**, **An die Polizei übermittelt**, **Abgelaufen**, **Gesperrt** und **Widerrufen**. Genau dort schauen Sie nach, wenn ein Gast schwört, nichts bekommen zu haben: Sie sehen, wann der Link rausging und auf welchem Weg.

Wenn Sie morgens mit der Tagesliste arbeiten, zeigt **Tageslisten > Anreisen** (`/daily/arrivals`) eine Spalte **Online-Check-in** mit derselben Info in Kurzform: **Nicht gesendet**, **Eingeladen**, **Erhalten** oder **Gemeldet**.

### Beispiel: ein Freitag mit sechs Anreisen

Hostal Ejemplo, eine erfundene Pension mit 12 Zimmern, hat am Freitag sechs Anreisen. Die Einladungen gingen am Dienstag automatisch raus. Am Freitag um 10:00 Uhr öffnet Marta an der Rezeption **Heute** und sieht Folgendes:

- **Drei stehen auf „Check-in erhalten“.** Die Daten von sieben Reisenden liegen ihr schon vor. Sie prüft die Ausweise an der Rezeption.
- **Eine steht auf „Link geöffnet“.** Paul Martin hat den Link geöffnet, aber nichts abgeschickt. Marta schreibt ihm: „Paul, wir sehen, dass Sie den Check-in geöffnet haben, er ist aber noch nicht bei uns angekommen. Kann ich Ihnen weiterhelfen?“
- **Eine steht auf „Eingeladen“.** Der Gast hat die Erinnerung am Donnerstag bekommen und ignoriert. Marta erfasst die Daten bei Anreise über **An der Rezeption erfassen**.
- **Noch eine steht auf „Eingeladen“, mit einer gelben Warnung:** „Die Buchung hat keine E-Mail-Adresse des Gastes: Senden Sie den Link auf anderem Weg.“ Es war eine telefonische Buchung: zwei Nächte, 156,00 €. Marta klickt auf **Neuer Link zum Kopieren** und schickt ihn selbst.

Von sechs Anreisen muss Marta nur bei zweien nachhaken. Die Namen sind erfunden. Die Schlange am Freitag eher weniger.

## In Spanien: die Meldung für SES.Hospedajes vorbereiten

Sobald der Check-in eingegangen ist, klicken Sie auf **Prüfen und übermitteln**. Die App prüft, ob alle Angaben vollständig sind, und zeigt Ihnen die Reisenden. Standardmäßig wird nichts gesendet, bis Sie auf **An die Polizei übermitteln** klicken.

Unter **Gesendete Partes** (`/guest-register/communications`) sehen Sie, was aus jeder Meldung geworden ist: **In Bearbeitung**, **Angenommen**, **Abgelehnt**, **Fehlgeschlagen**, **Unklar**, **Wird storniert** oder **Storniert**. Besonders im Blick behalten sollten Sie **Unklar**: Die Verbindung ist abgebrochen, und niemand weiß, ob die Meldung angekommen ist. Die App sendet sie nicht von selbst erneut. Prüfen Sie erst auf der Website des Ministeriums, bevor Sie sie noch einmal abschicken.

Um eine bereits angenommene Meldung zu korrigieren, müssen Sie sie zuerst **stornieren** und danach eine neue senden.

::callout{type="warning" title="Im Testmodus starten"}
Die Anbindung an SES.Hospedajes ist neu, und **damit wurde noch keine echte Meldung versendet**. Nutzen Sie die Testumgebung und prüfen Sie nach dem Wechsel in den Produktivbetrieb die ersten Meldungen auf der Website des Ministeriums. Behalten Sie in der Zwischenzeit Ihren gewohnten Ablauf bei.
::

Es gibt den Modus **Automatisch übermitteln, sobald der Gast eingecheckt ist**. Er ist standardmäßig ausgeschaltet und sendet erst, wenn Little Hotelier den Aufenthalt als eingecheckt markiert. Unser Rat: Schalten Sie ihn erst ein, wenn Sie einige Wochen lang von Hand geprüft haben.

## Wenn Sie bereits Chekin nutzen

Sie können Ihr Konto unter **Zugangsdaten** (`/credentials`) auf der Chekin-Karte verbinden. Hotelier Tools liest dort nur aus und ändert nichts. Im Gegenzug sehen Sie bei jeder Buchung, ob die Gäste bei Chekin eingecheckt haben und ob Chekin die Meldung versendet hat – ohne einen weiteren Tab zu öffnen. Konnte etwas nicht ausgelesen werden, steht das ausdrücklich dort, statt einfach anzunehmen, dass es fehlt.

## Wer die Dokumente sehen kann

Die Listen zeigen immer nur den Status, niemals eine Dokumentennummer. Die Fotos erreichen Ihr Hotel nicht: Sie werden direkt auf dem Smartphone des Gastes ausgelesen. Sie verlassen das Gerät nur dann, wenn Sie das optionale Kontrollkästchen zur Verbesserung des Scanners anbieten (standardmäßig aus) und der Gast es anhakt. Dann erhält Hotelier Tools diese Fotos, nicht Sie. Die Daten der Reisenden kann nur öffnen, wer die Berechtigung zum Verwalten des Registers hat. Vergeben Sie diese Berechtigung mit Bedacht – hier lesen Sie, wie [Teamrollen und Berechtigungen](/blog/team-roles-permissions-little-hotelier) funktionieren.

Die Daten werden 3 Jahre nach der Abreise aufbewahrt, wie es die spanischen Vorschriften für das Register verlangen, und danach gelöscht. Den Zeitraum können Sie unter **Datenschutz und Benachrichtigungen** ändern.

## Was es noch nicht kann

- **Es meldet nicht die Buchung selbst.** In Spanien gibt es zwei Meldungen: die der Reisenden und die der Buchung innerhalb von 24 Stunden nach Buchungseingang. Hier wird nur die erste abgedeckt.
- **Es erfasst keine Unterschrift des Gastes** im Formular.
- **Es sendet nicht an andere Register.** Katalonien und das Baskenland nutzen eigene Systeme.
- **Es ersetzt nicht den Blick in den Ausweis.** Der Gast gibt die Daten ein, Sie prüfen, ob sie zu ihm passen.
- **Es garantiert keine Rechtskonformität.** Das Tool bereitet Daten auf und übermittelt sie. Verantwortlich für das Register bleiben Sie.

Wenn Ihre Unterkunft außerhalb Spaniens liegt, schauen Sie zuerst nach, [was in welchem Land verlangt wird](/blog/guest-registration-rules-by-country).

## Zusammenfassung

- Einschalten unter **Gästeregister > Registereinstellungen**. Die Funktion ist in der Alpha-Phase und standardmäßig aus.
- Ein Link pro Buchung, per E-Mail an die Buchungsadresse oder zum Kopieren. Ein neuer Link macht den alten ungültig.
- Der Gast füllt alles auf dem Smartphone aus, für jeden Reisenden. Das Ausweisfoto wird nicht hochgeladen.
- Unter **Anreisen** sehen Sie, wer noch einchecken muss. Beginnen Sie bei „Prüfen nötig“ und den gelben Warnungen.
- In Spanien wird standardmäßig nichts gemeldet, bis Sie auf **An die Polizei übermitteln** klicken. Starten Sie in der Testumgebung.
- Wenn Sie bereits über Little Hotelier oder Chekin melden, bleiben Sie bei einem Weg.

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder schauen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) ganz ohne Anmeldung an.

Verwandte Leitfäden: [Self-Service-Seiten für Hotelgäste](/blog/hotel-guest-self-service-pages), [Tageslisten in Little Hotelier](/blog/little-hotelier-daily-lists) und [das SES.Hospedajes-Gästeregister](/blog/ses-hospedajes-little-hotelier).
