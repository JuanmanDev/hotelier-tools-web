---
title: "Booking.com und Little Hotelier: Wo die Verbindung abreißt und wie Hotelier Tools sie für Sie prüft"
seoTitle: "Booking.com & Little Hotelier: Verbindungsprobleme (2026)"
description: "Buchungen, Restriktionen, Gästenachrichten und Zahlungen laufen zwischen Booking.com und Little Hotelier. Wo es hakt und wie Hotelier Tools jede Stelle prüft."
date: 2026-11-26
category: operations
tags: [booking.com, little hotelier, channel manager, synchronisierung, überbuchung, automated checks, betrieb]
keywords: [booking.com little hotelier verbindung, little hotelier booking.com synchronisierung, booking.com synchronisiert nicht little hotelier, booking.com channel manager probleme, little hotelier booking.com probleme, überbuchung booking.com little hotelier, booking.com verfügbarkeit synchronisieren hotel, hotel channel manager prüfen]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/ota-missing-calendar-double-booked.webp
coverAlt: "Kalender in Hotelier Tools mit einem doppelt belegten Zimmer, weil eine Booking.com-Reservierung nicht rechtzeitig im Little Hotelier-Kalender ankam"
faq:
  - q: "Was verbindet Booking.com mit Little Hotelier?"
    a: "Little Hotelier ist Ihr Channel Manager. Reservierungen kommen von Booking.com herein, Verfügbarkeiten, Preise und Restriktionen gehen dorthin hinaus. Gästenachrichten und Zahlungen laufen auf eigenen Wegen, weshalb eine Verbindung funktionieren kann, während eine andere ausfällt."
  - q: "Was ist der häufigste Verbindungsfehler?"
    a: "Eine Buchung, die verspätet oder gar nicht ankommt. Dann wird das Zimmer woanders weiterverkauft, und das erste Anzeichen ist eine Doppelbuchung oder ein Gast vor der Tür. Gleichen Sie die Reservierung noch am Buchungstag mit Booking.com ab."
  - q: "Kann Hotelier Tools mir melden, wenn eine Booking.com-Buchung fehlt?"
    a: "Ja. Die automated checks und der Alarm für fehlende Buchungen vergleichen, was die Kanäle anzeigen, mit dem, was in Little Hotelier steht. So wird eine Lücke gemeldet, statt erst beim Check-in aufzufallen. Der Alarm ist nur so gut wie das eingestellte Prüffenster, überprüfen Sie es daher wöchentlich."
  - q: "Ändert Hotelier Tools meine Booking.com-Verfügbarkeit?"
    a: "Restriktionen wie stop sell, CTA und CTD werden in Little Hotelier gesetzt und gelangen über diese Verbindung zu Booking.com. Hotelier Tools kann Ihnen die Restriktionsrichtlinie und den Stand jedes Kanals anzeigen, sodass Sie Abweichungen erkennen. Prüfen Sie jede automatische Änderung, bevor Sie sich darauf verlassen."
  - q: "Ist Hotelier Tools ein offizielles Produkt von Booking.com oder Little Hotelier?"
    a: "Nein. Hotelier Tools ist ein unabhängiges Tool, das Ihren eigenen Little Hotelier-Zugang nutzt. Es steht in keiner Verbindung zu Booking.com oder SiteMinder und wird von ihnen nicht empfohlen. Es ersetzt die Kanalverbindung nicht."
---

Die meisten Hotels sehen Booking.com als eine einzige Sache: eine Seite, auf der Buchungen erscheinen. In der Praxis ist es eine Kette. Little Hotelier sitzt als Channel Manager in der Mitte, und entlang dieser Kette laufen vier verschiedene Datenflüsse: eingehende Buchungen, ausgehende Verfügbarkeiten und Preise, Gästenachrichten in beide Richtungen und Geld, das nach eigenem Zeitplan fließt. Jedes Glied kann ohne Vorwarnung ausfallen, und der Fehler zeigt sich meist an der Rezeption. Dieser Artikel folgt der Kette, zeigt, wo sie reißt, und erklärt, was Hotelier Tools prüft, damit Sie die Lücke finden, bevor es ein Gast tut.

Für den Einzelfall einer Buchung, die nie ankam, lesen Sie [Booking.com- oder Expedia-Reservierung erscheint nicht in Little Hotelier](/blog/ota-bookings-missing-little-hotelier). Für die Restriktionsregeln lesen Sie [CTA, CTD, Mindestaufenthalt und stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## Die vier Datenflüsse

| Fluss | Richtung | Was schiefgeht | Was es Sie kostet |
|---|---|---|---|
| Buchungen | Booking.com an Little Hotelier | Verspätete, fehlende oder doppelte Reservierung | Überbuchung, ein Gast ohne Zimmer oder ein doppelt verkauftes Zimmer |
| Verfügbarkeit, Preise, Restriktionen | Little Hotelier an Booking.com | stop sell oder gesperrtes Datum nicht aktualisiert, oder abweichender Preis | Ein ungewollter Verkauf oder ein entgangener Verkauf |
| Gästenachrichten | In beide Richtungen, oft über das Extranet | Eine Nachricht wird spät gesehen oder am falschen Ort beantwortet | Unzufriedene Gäste, verpasste Fragen zum Check-in |
| Geld | Booking.com an das Hotel, nach eigenem Zeitplan | Eine abgelehnte Karte oder eine nicht eingezogene No-Show-Gebühr | Unbezahlte Nächte, Zeit für Nachfassen |

Jede Zeile hat ihre eigenen Warnzeichen. Die Tabelle ist das Erste, was Sie prüfen, wenn sich etwas falsch anfühlt.

## Wo die Kette in der Praxis reißt

**Eine Buchung kommt verspätet an.** Das Zimmer steht noch einige Minuten zum Verkauf, nachdem der Gast bezahlt hat. Bucht in diesem Zeitfenster ein anderer Kanal, haben Sie eine Doppelbuchung. Die Lösung: Neue Buchungen noch am selben Tag mit dem Kalender abgleichen, nicht erst am Ende der Woche.

**Eine Restriktion erreicht den Kanal nicht.** Sie sperren ein Datum in Little Hotelier, aber Booking.com verkauft es weiter. Oder umgekehrt: Sie haben eine Nacht wieder geöffnet, und der Kanal hat es nie erhalten. In beiden Fällen sind Kalender und Kanal uneins, und nur ein Gast bemerkt es.

**Zwei Systeme bearbeiten dasselbe Zimmer.** Ein Preis wird im Booking.com-Extranet geändert und dann erneut in Little Hotelier. Der zuletzt geschriebene Wert gewinnt, und er ist vielleicht nicht der gewünschte. Wählen Sie einen Ort für Preise und Restriktionen und behandeln Sie den anderen nur als Ansicht.

**Nachrichten bleiben im Extranet.** Ein Gast schreibt auf Booking.com wegen eines späten Check-ins. An der Rezeption sieht es niemand, denn die Nachricht liegt in einem Bildschirm, den die Rezeption nicht öffnet. Eine Nachricht, die einen Tag wartet, wird zur Beschwerde.

**Die Karte schlägt fehl, oder der Gast erscheint nicht.** Eine Booking.com-Buchung mit ungültiger Karte oder ein No-Show braucht eine andere Reaktion als ein normaler Aufenthalt: eine Abbuchung, einen Vermerk oder eine Stornierung, je nach Richtlinie. [Booking.com ungültige Karte oder No-Show: Was tun](/blog/booking-com-invalid-card-no-show) beschreibt die Schritte.

## Warum das immer wieder passiert

Die Kette hat vier Beteiligte: Booking.com, SiteMinder (das die Kanalverbindung hinter Little Hotelier betreibt), Little Hotelier und Sie. Keiner von ihnen sieht das ganze Bild, also beobachtet niemand die Lücke. Die Verbindung funktioniert außerdem am besten mit einem regelmäßigen Rhythmus. Wenn ein Passwort geändert, eine Verbindung neu autorisiert oder ein Tarif pausiert wird, stehen die Datenflüsse leise still.

::screenshot{src="/images/blog/demo/en/ota-missing-checks-issues.webp" alt="Liste der Automated checks-Probleme in Hotelier Tools, die eine Buchung meldet, die auf einem Kanal vorhanden ist, in Little Hotelier aber fehlt" caption="Eine Lücke zwischen Kanal und Little Hotelier erscheint als Problem mit Reservierung und Kanal, sodass sie nicht erst beim Check-in auffällt." path="/automated-checks/issues"}
::

## Was Hotelier Tools für Sie prüft

Hotelier Tools ersetzt die Verbindung nicht. Es beobachtet die Ergebnisse der Verbindung von einem zweiten Ort aus:

- **Fehlende Buchungen.** Die OTA-Prüfung vergleicht, was Booking.com anzeigt, mit dem, was in Little Hotelier steht, und schlägt bei einer Lücke Alarm. Siehe [den Leitfaden zu den automated checks](/blog/automated-checks-little-hotelier-reservations).
- **Doppelbuchungen.** Die Kalenderprüfung zeigt, wo sich zwei Aufenthalte in einem Zimmer überschneiden, sodass Sie den Konflikt noch am selben Tag sehen.
- **Restriktionen.** Die Restriktionsrichtlinien zeigen Ihnen, worauf stop sell, CTA und CTD gesetzt sind, sodass Sie sie mit dem vergleichen können, was jeder Kanal hält. Lesen Sie [den Restriktions-Leitfaden](/blog/little-hotelier-cta-ctd-stop-sell), wie jede einzelne funktioniert.
- **Nachrichten.** Booking.com-Nachrichten werden im selben Posteingang gelesen wie WhatsApp und E-Mail, sodass die Rezeption sie sieht, ohne das Extranet zu öffnen. Siehe [Booking.com-Gästenachrichten verwalten](/blog/booking-com-guest-messages).
- **Geld.** Die Provisionsansicht zeigt, was Booking.com einbehält, damit das erwartete Netto dem erhaltenen Netto entspricht. Siehe [wie viel Provision Booking.com nimmt](/blog/booking-com-commission).

::screenshot{src="/images/blog/demo/en/ota-missing-calendar-double-booked.webp" alt="Reservierungskalender in Hotelier Tools mit einem Zimmer, das in derselben Nacht doppelt erscheint und als Doppelbuchung markiert ist" caption="Eine Doppelbuchung ist noch am Tag ihres Entstehens im Kalender sichtbar, nicht erst beim Check-in." path="/reservations/calendar"}
::

## Eine tägliche Fünf-Minuten-Routine

1. **Öffnen Sie die Problemliste.** Erledigen Sie jedes OTA- oder Kalenderproblem der letzten 24 Stunden.
2. **Prüfen Sie neue Buchungen.** Bestätigen Sie, dass jede Buchung von Booking.com in Little Hotelier mit denselben Daten und demselben Zimmer existiert.
3. **Werfen Sie einen Blick in den Kalender.** Suchen Sie nach Zimmern mit zwei Buchungen in derselben Nacht.
4. **Lesen Sie die Booking.com-Nachrichten.** Antworten Sie, oder stellen Sie die Rezeption so ein, dass sie sie vor dem nächsten Check-in übernimmt.
5. **Notieren Sie jeden Verbindungsfehler.** Eine fehlgeschlagene Anmeldung oder eine pausierte Verbindung geht noch am selben Tag an die Person, der das Konto gehört.

## Was Sie nicht tun sollten

- Bearbeiten Sie nicht denselben Preis oder dieselbe Restriktion an zwei Orten.
- Gehen Sie nicht davon aus, dass der Kanal recht hat, nur weil er selbstsicher aussieht; prüfen Sie den Kalender.
- Stornieren Sie keine Booking.com-Buchung, um ein Synchronisationsproblem zu beheben, bevor Sie bestätigt haben, dass sie ein Duplikat ist.
- Teilen Sie keinen Zugang, um die Behebung der Verbindung zu erleichtern. Nutzen Sie die Team-Zugänge und Rollen, die in [Teamrollen und Berechtigungen](/blog/team-roles-permissions-little-hotelier) beschrieben sind.

## Zusammenfassung

- Die Booking.com-Verbindung besteht aus vier Datenflüssen, nicht aus einem: Buchungen, Restriktionen, Nachrichten und Geld.
- Jeder Fluss kann leise ausfallen, und das erste Anzeichen zeigt sich meist an der Rezeption.
- Little Hotelier bleibt der Channel Manager; Hotelier Tools prüft die Ergebnisse von einem zweiten Ort aus.
- Eine tägliche Fünf-Minuten-Routine fängt die meisten Lücken ab, bevor ein Gast ankommt.

Verwandte Leitfäden: [fehlende OTA-Buchungen](/blog/ota-bookings-missing-little-hotelier), [Restriktionen und stop sell](/blog/little-hotelier-cta-ctd-stop-sell) und [automated checks](/blog/automated-checks-little-hotelier-reservations).
