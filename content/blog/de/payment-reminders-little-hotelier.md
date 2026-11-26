---
title: "Automatische Zahlungserinnerungen für Little Hotelier: offene Salden vor der Anreise einfordern"
seoTitle: "Zahlungserinnerungen für Little Hotelier (automatisch, 2026)"
description: "Automatische Zahlungserinnerungen für unbezahlte Little-Hotelier-Buchungen: Gäste vor dem Check-in erinnern, Teamübersicht, Vorschau und Protokoll."
date: 2026-11-25
category: operations
tags: [zahlungen, erinnerungen, little hotelier, saldo, automatisierung]
keywords: [little hotelier zahlungserinnerung, zahlungserinnerung hotel, offener saldo hotel erinnerung, zahlungserinnerung e-mail hotel, little hotelier unbezahlte buchungen, automatische zahlungserinnerung hotel, erinnerung vor check-in unbezahlt, anzahlung erinnerung hotel]
feature: automations
demoPath: /payments/reminders
cover: /images/blog/demo/en/payment-reminders-rule-editor.webp
coverAlt: "Editor für Zahlungserinnerungsregeln in Hotelier Tools mit einem Regelnamen, den Erinnerungsschritten für Gäste und das Team und dem Schalter zum Einschalten der Regel"
faq:
  - q: "Kann Little Hotelier selbst Zahlungserinnerungen verschicken?"
    a: "Nicht als Erinnerungsregel, die Sie selbst steuern. Hotelier Tools liest die unbezahlten Buchungen in Little Hotelier und verschickt die von Ihnen festgelegten Erinnerungen an den Tagen, die Sie wählen. Jede Regel ist ausgeschaltet, bis Sie sie einschalten."
  - q: "Mit welchen Erinnerungen beginnt eine neue Regel?"
    a: "Mit zwei Erinnerungen an Gäste, 7 und 2 Tage vor dem Check-in, plus einer Teamübersicht. Sie können die Tage ändern, Schritte hinzufügen oder entfernen und die Regel umbenennen."
  - q: "Kann ich sehen, was eine Regel verschicken würde, bevor sie live geht?"
    a: "Ja. Die Vorschau liest Little Hotelier und zeigt, was die Regel heute tun würde, einschließlich der Buchungen, die sie kontaktieren würde. Sie verschickt nichts und legt nichts an."
  - q: "Werden bezahlte oder stornierte Buchungen erinnert?"
    a: "Nein. Eine Erinnerung wird bei einer stornierten oder bezahlten Buchung abgelehnt, und eine Erinnerung, die an eine Buchung bereits verschickt wurde, wird nicht zweimal verschickt."
  - q: "Belastet eine Erinnerung den Gast?"
    a: "Nein. Eine Erinnerung bittet den Gast um Zahlung. Sie zieht kein Geld ein, und der mitgeschickte Zahlungslink ist derselbe, den Sie in Hotelier Tools erstellen."
---

Offene Salden sind der häufigste Grund, warum ein Hotel einen Gast am Tag vor der Anreise anruft. Automatische Zahlungserinnerungen verschicken diese Nachricht für Sie, nach einem Zeitplan, den Sie bestimmen, und protokollieren jeden Versand, damit Sie sehen, wer erinnert wurde und wer bezahlt hat. Dieser Leitfaden erklärt, wie die Regeln in Hotelier Tools für Little Hotelier funktionieren, wie Sie eine Regel gefahrlos testen und was das Protokoll zeigt.

## Warum die Erinnerung automatisieren

Die meisten offenen Salden sind keine Zahlungsverweigerung. Der Gast hat gebucht, wollte bezahlen und hat es vergessen. Eine Erinnerung eine Woche vor der Anreise und eine kürzere zwei Tage davor erledigen das meist. Von Hand heißt das: jede Buchung prüfen, jede Nachricht schreiben und daran denken aufzuhören, sobald der Gast bezahlt. Eine Regel erledigt alle drei Schritte, und zwar gleichzeitig für jeden Aufenthalt, der infrage kommt.

## Was eine Regel tut

Eine **Regel** legt fest, welche unbezahlten Buchungen sie verfolgt, und verschickt dann ihre Erinnerungen:

- **Erinnerungen an Gäste.** Jeder Schritt hat seinen eigenen Zeitpunkt, zum Beispiel 7 Tage und 2 Tage vor dem Check-in. Jede Erinnerung kann einen Zahlungslink enthalten, sodass der Gast mit einem Klick bezahlt.
- **Teamübersicht.** Eine Nachricht an Ihr eigenes Team, die auflistet, was noch offen ist, damit die Rezeption telefonisch nachfassen kann.
- **Ein Schalter.** Eine Regel wird **ausgeschaltet** gespeichert. Schalten Sie sie ein, wenn Sie damit zufrieden sind, dann schreibt sie Gästen nach ihrem Zeitplan.

Wenn Sie eine Regel anlegen, sind die zwei Erinnerungen an Gäste und die Teamübersicht bereits eingerichtet. Sie können die Regel umbenennen, die Tage ändern, ihre Einstellungen als Ganzes ersetzen oder sie löschen. Wenn Sie eine Regel löschen, werden sie und ihr Zeitplan entfernt, die bereits verschickten Nachrichten bleiben aber im Protokoll.

## Vor dem Start testen

Nutzen Sie bei jeder Regel die **Vorschau**, bevor Sie sie einschalten. Die Vorschau liest Little Hotelier und zeigt, was die Regel heute tun würde: welche Buchungen sie kontaktieren würde, in welchen Erinnerungsschritt jede fällt und wie viel offen ist. Sie verschickt nichts und legt nichts an. Sie können auch ungespeicherte Einstellungen in der Vorschau ansehen und so eine Änderung ausprobieren, bevor Sie sie übernehmen.

::prompt{label="Claude"}
Welche Anreisen dieser Woche haben noch offene Beträge, und was würde eine Erinnerungsregel ihnen heute schicken?
::

Wenn die Vorschau eine Buchung zeigt, die Sie nicht erwartet haben, korrigieren Sie sie in Little Hotelier, bevor Sie die Regel einschalten. Sobald eine Regel eingeschaltet ist, schreibt sie Gästen selbstständig.

## Was eine Erinnerung verhindert

Erinnerungen achten genau darauf, was sie verschicken:

- Eine **stornierte** Buchung wird nie erinnert.
- Eine **bezahlte** Buchung wird nicht erinnert.
- Eine Erinnerung, die für eine Buchung **bereits verschickt** wurde, wird nicht erneut verschickt.
- Eine **einzelne Erinnerung** lässt sich außerdem sofort, außerhalb des Zeitplans, für eine Buchung verschicken. Das wird bei einer stornierten, bezahlten oder bereits erinnerten Buchung abgelehnt.

Diese Prüfungen laufen auf der aktuellen Buchung, nicht auf einer Kopie, sodass ein Gast, der nach der Vorschau bezahlt, nicht versehentlich erinnert wird.

## Das Protokoll lesen

Das Protokoll listet jede Erinnerung auf, die neueste zuerst. Zu jeder sehen Sie:

- die Buchung und ob die Nachricht an den Gast oder an das Team ging,
- ob sie verschickt wurde, fehlgeschlagen ist oder übersprungen wurde, und den Grund, wenn sie nicht verschickt wurde,
- den Betrag, der zum Zeitpunkt des Schreibens noch offen war,
- ob der mitgeschickte Zahlungslink bezahlt wurde.

Prüfen Sie das Protokoll nach den ersten Tagen. Eine Reihe von Fehlschlägen deutet meist auf eine Gastadresse hin, die nicht zustellbar ist, und Sie können sie vor dem nächsten Schritt in Little Hotelier korrigieren.

## Erinnerungen und der Rest Ihrer Einrichtung

Zahlungserinnerungen arbeiten mit den anderen Werkzeugen zusammen, die Ihre Buchungen bereits lesen:

- Die **automatischen Prüfungen** markieren einen offenen Saldo bei der Anreise, sodass die Rezeption ihn sieht, auch wenn die Erinnerung den Gast nicht erreicht hat. Siehe [automatische Reservierungsprüfungen](/blog/hotel-front-desk-checklist-automation).
- **Zahlungslinks** sind der Link, den eine Erinnerung enthalten kann. Wie Sie einen für eine einzelne Reservierung erstellen, steht in [Zahlungslinks für Little Hotelier](/blog/little-hotelier-payment-links).
- Geplante Läufe nutzen dasselbe Aufgabensystem wie die anderen Automatisierungen, mit einem Protokoll und einer E-Mail bei Fehlern.

## Bewährte Praxis

- Beginnen Sie mit einer Regel für einen Zimmertyp oder einen Kanal, und prüfen Sie das Protokoll eine Woche lang, bevor Sie weitere hinzufügen.
- Setzen Sie die erste Erinnerung früh genug, damit der Gast noch vor der Anreise bezahlen kann.
- Nutzen Sie keine Erinnerung, um einem Streitfall nachzugehen. Solche Fälle gehören in die Hände eines Menschen.
- Sehen Sie sich die Teamübersicht jeden Morgen an; so erkennen Sie am einfachsten, worauf der Gast nicht reagiert hat.

## Zusammenfassung

- Eine Erinnerungsregel liest unbezahlte Little-Hotelier-Buchungen und verschickt die Erinnerungen, die Sie festlegen, an Ihren Tagen.
- Neue Regeln beginnen mit zwei Erinnerungen an Gäste (7 und 2 Tage vor dem Check-in) und einer Teamübersicht, und sie sind zunächst ausgeschaltet.
- Die Vorschau zeigt, was eine Regel tun würde, ohne etwas zu verschicken oder anzulegen.
- Stornierte, bezahlte und bereits erinnerte Buchungen werden übersprungen.
- Das Protokoll zeigt jeden Versand, jeden Fehlschlag und jedes Überspringen, mit dem offenen Betrag.
