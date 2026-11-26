---
title: "Automatische Prüfungen für Little-Hotelier-Reservierungen: fehlende Zimmer, Ausweise und Salden in jeder Phase des Aufenthalts erkennen"
seoTitle: "Automatische Reservierungsprüfungen für Little Hotelier (2026)"
description: "Automatische Prüfungen lesen Little Hotelier in fünf Phasen des Aufenthalts und melden fehlende Zimmer, Ausweise, Anschriften, Salden und Gäste der Sperrliste."
date: 2026-11-25
category: operations
tags: [automatische prüfungen, reservierungen, little hotelier, rezeption, compliance]
keywords: [little hotelier automatische prüfungen, reservierungen prüfen hotel, hotel fehlendes zimmer prüfen, ausweis prüfen hotel gast, checkliste check-in hotel automatisieren, offener saldo hotel warnung, sperrliste gäste hotel, little hotelier reservierungsprobleme]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/automated-checks-issues.webp
coverAlt: "Seite Issues der Automated Checks in Hotelier Tools mit Reservierungsproblemen wie einem fehlenden Zimmer, einem fehlenden Ausweis oder einem offenen Saldo, nach Buchung gruppiert mit einer Schaltfläche Verify"
faq:
  - q: "Worauf achten automatische Prüfungen in Little Hotelier?"
    a: "Auf ein nicht zugewiesenes Zimmer, ein fehlendes Ausweisdokument oder eine fehlende Anschrift, einen offenen Saldo und einen Gast auf Ihrer Sperrliste. Welche Prüfungen laufen, hängt vom Zeitpunkt des Aufenthalts ab."
  - q: "Ändern die Prüfungen meine Buchungen?"
    a: "Nein. Sie warnen nur. Keine Prüfung bearbeitet, storniert oder belastet eine Buchung. Die einzige Ausnahme ist der optionale automatische Check-out, der in Little Hotelier schreibt und standardmäßig ausgeschaltet ist."
  - q: "Wie schließe ich ein Problem?"
    a: "Beheben Sie die Buchung in Little Hotelier und klicken Sie dann beim Problem auf Verify. Die Prüfungen laufen für genau diese Reservierung erneut, und das Problem schließt sich, sobald es behoben ist."
  - q: "Wie oft laufen die Prüfungen?"
    a: "Höchstens einmal pro Stunde je Aufgabe, weil sich jeder Lauf in Little Hotelier anmeldet."
  - q: "Welche Prüfungen muss ich weiterhin von Hand erledigen?"
    a: "Ungültige Booking.com-Karten, Personenzahlen und Ankunftszeiten. Dafür muss ein Mensch die Buchung lesen und entscheiden."
---

Die meisten Probleme an der Rezeption sind in Little Hotelier schon Tage vor der Anreise des Gastes sichtbar: ein Aufenthalt ohne Zimmer, ein fehlender Ausweis, eine leere Anschrift, ein Saldo, um den sich niemand gekümmert hat. Automatische Prüfungen lesen Ihre Reservierungen nach Zeitplan und fassen diese Probleme in einer Liste zusammen, nach Buchung gruppiert, damit sie behoben sind, bevor der Gast an der Rezeption steht. Dieser Leitfaden erklärt die fünf Zeitpunkte eines Aufenthalts, wie Sie sie einschalten und wie sich ein Problem schließt.

## Fünf Zeitpunkte eines Aufenthalts

Jeder Zeitpunkt ist eine eigene geplante Aufgabe und prüft andere Dinge:

| Zeitpunkt | Welche Reservierungen | Was geprüft wird |
|---|---|---|
| Nach einer Buchung | Gestern und heute gebucht | Zimmer, Ausweis, Anschrift und die Sperrliste |
| Vor der Anreise | Check-in von heute bis 7 Tage im Voraus (1 bis 60 Tage, anpassbar) | Zimmer, Zahlung und die Sperrliste |
| Bei der Anreise | Check-in heute | Ausweis, Anschrift und Zimmer |
| Während des Aufenthalts | Check-in in den letzten 7 Tagen (anpassbar) | Ausweis und Anschrift |
| Bei der Abreise | Check-out heute | Ausweis, Anschrift und Saldo |

Der Zeitpunkt „Vor der Anreise“ ist der beste Einstieg. Er erkennt einen Aufenthalt ohne Zimmer, solange noch Zeit bleibt, eines zuzuweisen.

## Einen Zeitpunkt einschalten

Öffnen Sie den Zeitpunkt unter **Automated Checks** (`/automated-checks`), schalten Sie seine Prüfungen ein oder aus und klicken Sie auf **Save and activate task**. Hotelier Tools erstellt die Aufgabe mit einem Zeitplan. Bevor Sie sich darauf verlassen, prüfen Sie den Zeitplan auf der Seite der geplanten Aufgaben, damit Sie wissen, wann sie läuft.

Little Hotelier muss unter **Credentials** verbunden sein, und Berichtsempfänger müssen unter **Settings > Notifications** festgelegt sein. Jeder Lauf schickt eine Berichts-E-Mail an diese Empfänger.

::callout{type="note" title="Beta, und es wird nur gewarnt"}
Automatische Prüfungen sind in der Beta-Phase. Sie lesen Little Hotelier und melden Probleme, aber sie ändern, stornieren oder belasten keine Buchung. Prüfen Sie die Problemliste, bevor Sie danach handeln, und behalten Sie Ihren eigenen Ablauf für den Kontakt mit Gästen bei.
::

## Die Probleme abarbeiten

Probleme erscheinen unter **Issues** (`/automated-checks/issues`), nach Reservierung gruppiert, sodass eine Buchung mit zwei Problemen als ein Eintrag erscheint. Für jeden Eintrag:

1. Öffnen Sie die Buchung und beheben Sie das Problem in Little Hotelier: Weisen Sie das Zimmer zu, ergänzen Sie den Ausweis, vervollständigen Sie die Anschrift oder erfassen Sie die Zahlung.
2. Klicken Sie anschließend beim Problem auf **Verify**. Die Prüfungen laufen für genau diese Reservierung erneut, und das Problem schließt sich, wenn es behoben ist.

Wenn Sie ein Problem nicht selbst beheben können, etwa weil ein Gast noch keinen Ausweis geschickt hat, lassen Sie es offen und notieren Sie den nächsten Schritt in der Buchung. Der Bericht zeigt es weiter an, bis es gelöst ist.

## Die Sperrliste

Die **Do-not-rebook list** (`/automated-checks/watchlist`) enthält die Gäste, die Sie markiert haben. Jede Nacht vergleichen die Prüfungen neue Buchungen und kommende Anreisen mit dieser Liste. Ein Treffer wird zu einem Problem und zu einer Zeile im Bericht.

Ein Treffer weist nie einen Gast ab. Er sagt Ihrem Team, dass über eine Buchung entschieden werden muss. Wie Sie eine solche Liste rechtmäßig führen und was darauf gehört, erklärt [der Leitfaden zur Sperrliste](/blog/hotel-do-not-rent-list).

## Was die Prüfungen nicht tun

Manche Probleme brauchen einen Menschen, und die Prüfungen tun nicht so, als wäre es anders:

- **Ungültige Booking.com-Karten** erfordern eine Entscheidung, wie mit dem Gast umzugehen ist.
- **Personenzahlen und Ankunftszeiten** werden nicht automatisch geprüft; sie bleiben eine manuelle Prüfung.
- **Zahlungen** werden als offener Saldo markiert, aber die Erinnerung und das Gespräch bleiben bei Ihnen. Zu Erinnerungen siehe [automatische Zahlungserinnerungen](/blog/payment-reminders-little-hotelier).

Die Routine hinter den Prüfungen beschreibt [die Checkliste für die Rezeption](/blog/hotel-front-desk-checklist-automation).

## Grenzen, die Sie kennen sollten

- **Häufigkeit.** Höchstens einmal pro Stunde je Aufgabe, weil sich jeder Lauf in Little Hotelier anmeldet.
- **Anmeldung.** Läuft Ihr Passwort für Little Hotelier ab, pausieren die Aufgaben, statt es erneut zu versuchen, bis Sie das neue speichern.
- **Nur Warnungen.** In Little Hotelier wird nichts bearbeitet, es sei denn, Sie schalten den optionalen automatischen Check-out ein, der standardmäßig ausgeschaltet ist.

## Zusammenfassung

- Die Prüfungen laufen zu fünf Zeitpunkten eines Aufenthalts, jeder mit eigener Aufgabe und eigener Liste von Prüfungen.
- Probleme sind nach Reservierung gruppiert, sodass eine Buchung mit mehreren Problemen ein Eintrag ist.
- Beheben Sie die Buchung in Little Hotelier und klicken Sie dann auf Verify, um das Problem zu schließen.
- Die Sperrliste wird jede Nacht abgeglichen, und ein Treffer ist eine Entscheidung für Ihr Team, keine automatische Abweisung.
- Die Prüfungen warnen nur, und drei Fälle bleiben manuell: ungültige Booking.com-Karten, Personenzahlen und Ankunftszeiten.
