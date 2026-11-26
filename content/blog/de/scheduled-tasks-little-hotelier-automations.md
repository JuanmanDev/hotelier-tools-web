---
title: "Geplante Aufgaben für Little Hotelier: wann jede Automatisierung läuft, wie Sie sie ändern und warum sie manchmal nichts tut"
seoTitle: "Geplante Aufgaben und Automatisierungen für Little Hotelier"
description: "Wann jede Little-Hotelier-Automatisierung läuft: Cron-Zeitplan festlegen, sofort ausführen, pausieren, Protokoll lesen und den häufigsten Fehlergrund beheben."
date: 2026-11-25
category: operations
tags: [geplante aufgaben, automatisierungen, cron, little hotelier, protokoll, betrieb]
keywords: [little hotelier automatisierung, geplante aufgaben hotel, cron hotelsoftware, hotel automatisierung läuft nicht, little hotelier geplante berichte, hotelsoftware hintergrundjobs, automatische rechnungen zeitplan hotel, hotel automatisierung protokoll]
feature: automations
demoPath: /automations
cover: /images/blog/demo/en/automated-checks-lifecycle.webp
coverAlt: "Ablauf der automatischen Prüfungen in Hotelier Tools: die geplanten Zeitpunkte eines Aufenthalts, von der Buchung bis zum Check-out, jeder mit seiner eigenen Aufgabe"
faq:
  - q: "Warum tut eine Automatisierung nichts?"
    a: "Der häufigste Grund ist, dass es keine geplante Aufgabe dafür gibt. Die Funktion kann richtig eingerichtet sein und trotzdem nie laufen, weil nichts sie nach Zeitplan aufruft. Prüfen Sie zuerst die Aufgabe, dann die Funktion."
  - q: "Wie lege ich den Zeitplan fest?"
    a: "Mit einem fünfteiligen Cron-Ausdruck. Zum Beispiel bedeutet 0 1 * * * jede Nacht um 01:00. Jede Funktion hat ein Mindestintervall, und ein kürzerer Zeitplan wird abgelehnt, statt stillschweigend geändert zu werden."
  - q: "Kann ich eine Automatisierung sofort ausführen?"
    a: "Ja. Run now führt die Aufgabe so aus, wie sie konfiguriert ist, mit allen ihren Auswirkungen. Sie kann Rechnungen ausstellen, Gästen E-Mails schicken oder Preise schreiben. Prüfen Sie also zuerst ihre Konfiguration und stellen Sie sicher, dass Sie die Berechtigung haben, sie auszuführen."
  - q: "Kann ich eine Aufgabe pausieren, ohne sie zu löschen?"
    a: "Ja. Sie können eine Aufgabe pausieren und fortsetzen. Der Zeitplan bleibt erhalten, sodass Sie sie zur selben Zeit fortsetzen können."
  - q: "Wo sehe ich, was gelaufen ist?"
    a: "Im Ausführungsprotokoll. Jeder Lauf wird erfasst, und ein Fehler erreicht Sie per E-Mail."
---

Automatisierungen sind die Aufgaben, die ohne Sie laufen: die automatischen Prüfungen, die Rechnungen beim Check-out, die Aktualisierung der Mitbewerberpreise und das Abrufen des Posteingangs. Jede davon ist eine geplante Aufgabe. Dieser Leitfaden erklärt, wo Sie sie sehen, wie Sie einen Zeitplan festlegen oder ändern, wie Sie eine Aufgabe von Hand ausführen und warum eine Automatisierung manchmal scheinbar nichts tut.

## Warum eine Automatisierung scheinbar nichts tut

Die meisten Meldungen „die Funktion tut nichts“ haben eine Ursache: Die Funktion ist richtig eingerichtet, aber keine geplante Aufgabe führt sie aus. Hotelier Tools prüft das zuerst. Für jede Funktion, die nach Zeitplan laufen kann, zeigt die Aufgabenseite, ob eine Aufgabe existiert und wann sie läuft. Schauen Sie dort nach, bevor Sie Einstellungen in der Funktion ändern.

Beispiele für geplante Funktionen sind die Verfügbarkeitsüberwachung, die Rechnungen beim Check-out, das Abrufen der Nachrichten und das Auslesen der Mitbewerberpreise.

## Die Aufgaben ansehen

Jede Funktion legt ihre eigene Aufgabe an, wenn Sie sie speichern. Zum Beispiel:

- **Automated checks**: Wenn Sie einen Zeitpunkt speichern und aktivieren, wird der empfohlene Zeitplan gesetzt, etwa jede Nacht um 23:30 für neue Buchungen.
- **Invoice at check-out**: Die tägliche Aufgabe wird für 16:00 angelegt, nach dem Check-out.
- **Automatic check-out**: Die tägliche Aufgabe wird für 15:05 angelegt.

Die Seite **Automations** (`/automations`) listet die Aufgaben, ihre Zeitpläne, ob sie pausiert sind, und die letzten Läufe auf.

## Einen Zeitplan festlegen oder ändern

Ein Zeitplan ist ein fünfteiliger Cron-Ausdruck, gelesen als Minute, Stunde, Tag des Monats, Monat und Wochentag. Zum Beispiel:

- `0 1 * * *` läuft jede Nacht um 01:00.
- `30 23 * * *` läuft jede Nacht um 23:30.

Jede Funktion hat ihre eigene Untergrenze. Eine Aufgabe, die sich bei Little Hotelier anmeldet, kann nicht jede Minute laufen, daher wird ein Zeitplan unterhalb der Untergrenze abgelehnt. Er wird nicht stillschweigend geändert, sodass Sie immer wissen, was laufen wird.

## Pausieren und fortsetzen

Sie können eine Aufgabe pausieren und später fortsetzen. Der Zeitplan bleibt gleich, sodass Sie beim Fortsetzen die Uhrzeit nicht neu wählen müssen.

Pausieren Sie eine Aufgabe, während Sie eine Einstellung ändern, von der sie abhängt, etwa die Preise oder die Rechnungsdaten. Setzen Sie sie fort, wenn die Änderung gespeichert und geprüft ist.

## Run now

**Run now** startet eine Aufgabe so, wie sie konfiguriert ist, mit ihrer ganzen Reichweite. Seien Sie sicher, was sie tut, bevor Sie darauf drücken. Eine Aufgabe kann Rechnungen ausstellen, Gästen E-Mails schicken oder Preise in Little Hotelier schreiben. Zum Ausführen brauchen Sie die Berechtigung für diese Funktion, und Ihr Tarif muss die zugehörige Funktion enthalten.

Für einen Test sehen Sie sich zuerst auf der eigenen Seite der Funktion an, was die Aufgabe tun wird, und führen Sie sie dann für eine Reservierung oder einen kurzen Zeitraum aus, falls die Funktion das anbietet.

## Das Protokoll lesen

Jeder Lauf wird im Protokoll erfasst, mit Start, Ergebnis und einem eventuellen Fehler. Schlägt ein Lauf fehl, bekommen Sie eine E-Mail, damit eine defekte Automatisierung nicht eine Woche lang unbemerkt bleibt.

Prüfen Sie das Protokoll nach einer Änderung am Zeitplan und nach dem ersten Lauf einer neuen Funktion. Fehlt ein Lauf im Protokoll, ist die Aufgabe gar nicht gelaufen, und das verweist zurück auf den Zeitplan.

## Bewährte Praxis

- Prüfen Sie, ob eine Aufgabe existiert, bevor Sie irgendetwas anderes ändern.
- Verwenden Sie den Zeitplan, den die Funktion empfiehlt, und ändern Sie ihn nur, wenn Sie wissen, warum.
- Pausieren statt löschen, während Sie eine Änderung testen.
- Lesen Sie das Protokoll nach jeder Änderung, nicht erst, wenn etwas kaputtgeht.

## Zusammenfassung

- Die meisten Meldungen „tut nichts“ gehen auf eine fehlende geplante Aufgabe zurück. Prüfen Sie zuerst die Aufgabe.
- Zeitpläne sind fünfteilige Cron-Ausdrücke, und jede Funktion hat ein Mindestintervall.
- Pausieren und Fortsetzen behalten den Zeitplan bei. Run now führt die Aufgabe so aus, wie sie konfiguriert ist, mit allen ihren Auswirkungen.
- Das Protokoll erfasst jeden Lauf, und bei einem Fehler bekommen Sie eine E-Mail.
