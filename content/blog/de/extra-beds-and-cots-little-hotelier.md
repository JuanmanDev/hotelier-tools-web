---
title: "Zustellbetten und Babybetten in Little Hotelier: wissen, wer eines braucht, bevor die Gäste anreisen"
seoTitle: "Zustell- und Babybetten in Little Hotelier (automatisch, 2026)"
description: "Finden Sie jede Anreise mit Zustell- oder Babybett in Little Hotelier, erkennen Sie knappe Zimmertypen und informieren Sie Rezeption und Gast rechtzeitig."
date: 2026-11-25
category: operations
tags: [zustellbetten, babybetten, little hotelier, rezeption, zimmer, anreisen]
keywords: [little hotelier zustellbett, little hotelier babybett, zustellbett hotel verwalten, babybett anfrage hotel, zustellbett zimmerkapazität hotel, kinder im bett hotel zählen, zustellbett erinnerung hotel, little hotelier zimmerkapazität]
feature: automations
demoPath: /extra-beds/upcoming
cover: /images/blog/demo/en/extra-beds-upcoming.webp
coverAlt: "Kommende Anreisen in Hotelier Tools, die ein Zustellbett oder ein Babybett brauchen, nach Datum aufgelistet mit Zimmertyp und Anzahl der Zustellbetten"
faq:
  - q: "Wie entscheidet das System, dass ein Aufenthalt ein Zustellbett braucht?"
    a: "Es vergleicht die Gäste der Reservierung mit den Betten, die jeder Zimmertyp enthält. Kinder, die ein Bett teilen, und Kleinkinder, die ein Babybett brauchen, werden so gezählt, wie Sie es in den Zustellbett-Einstellungen festgelegt haben."
  - q: "Was, wenn die Bettenzahl des Zimmers nicht bekannt ist?"
    a: "Die Anreise wird separat als eine aufgeführt, deren Zimmerbetten nicht bekannt sind. Es wird nie geschätzt. Tragen Sie die Bettenzahl für diesen Zimmertyp ein, oder lassen Sie Hotelier Tools die Zimmertypen erneut aus Little Hotelier einlesen."
  - q: "Wer wird über Zustellbetten informiert?"
    a: "Die Personen, die Sie in den Einstellungen wählen, über die Kanäle, die Sie wählen, nach dem Zeitplan der Aufgabe notifyExtraBeds. Empfänger müssen Ihre eigenen Adressen sein, und eine WhatsApp-Nummer muss im internationalen Format angegeben sein."
  - q: "Ändert das etwas in Little Hotelier?"
    a: "Nein. Das Einlesen der Zimmertypen und der kommenden Anreisen ändert nichts in Little Hotelier, und die Hinweise gehen nur an Ihr Team oder Ihre eigenen Adressen."
  - q: "Was passiert, wenn die Anmeldung bei Little Hotelier pausiert ist?"
    a: "Das Einlesen der Zimmer wird mit einer klaren Meldung abgelehnt, und es wird nichts versucht. Beheben Sie die Anmeldung in Little Hotelier und lesen Sie dann die Zimmertypen erneut ein."
---

Zustellbetten und Babybetten gehören zu den häufigsten Überraschungen an der Rezeption. Eine Familie bucht ein normales Doppelzimmer, die Reservierung hat drei Gäste, und niemand hat ein Bett vorbereitet. Dieser Leitfaden zeigt, wie Hotelier Tools die Anreisen findet, die ein Zustellbett oder ein Babybett brauchen, wie es die Personen informiert, die das Zimmer vorbereiten, und was zu tun ist, wenn beim Zimmertyp nicht angegeben ist, wie viele Betten er hat.

## Was als Zustellbett oder Babybett zählt

Little Hotelier speichert die Gäste einer Reservierung, aber nicht immer die Betten, die ein Zimmertyp tatsächlich hat. Hotelier Tools ermittelt das mit zwei Regeln, die Sie festlegen:

- **Kinder im Bett.** Ein Kind, das ein Bett teilt, wird als Gast gezählt, der einen Platz braucht, sodass ein Zimmer mit zwei inbegriffenen Gästen und einem Kind zu einem Aufenthalt mit Zustellbett wird.
- **Kleinkinder im Babybett.** Ein Kleinkind, das ein Babybett braucht, wird separat aufgeführt, damit die Rezeption eines vorbereiten kann, auch wenn das Zimmer genug Betten hat.

Jeder Zimmertyp hat seine eigene Bettenzahl: die Gäste, die Little Hotelier als inbegriffen führt, und die Zahl, die Ihr Haus eingetragen hat, wenn sie davon abweicht. Die Einstellungsseite zeigt beides, sodass Sie sehen, woher die Zahl eines Zimmertyps stammt.

## Die Anreisen sehen, die eines brauchen

**Upcoming** (`/extra-beds/upcoming`) listet die Anreisen auf, die ein Zustellbett oder ein Babybett brauchen, von heute bis zu einem Datum Ihrer Wahl. Standard sind die nächsten 14 Tage, das Maximum sind 31. Jede Zeile zeigt das Anreisedatum, das Zimmer, die Gäste und was benötigt wird. Eine separate Liste zeigt Anreisen, deren Zimmerbetten nicht bekannt sind, damit nichts geschätzt wird.

::callout{type="tip" title="Zuerst die unbekannten prüfen"}
Eine Anreise mit unbekannten Zimmerbetten ist kein Fehler. Es bedeutet, dass für den Zimmertyp noch keine Bettenzahl hinterlegt ist. Tragen Sie sie für diesen Zimmertyp einmal ein, und jede künftige Anreise in diesem Zimmer wird automatisch entschieden.
::

## Das Team rechtzeitig informieren

Die Aufgabe **notifyExtraBeds** schickt den Hinweis an die Personen, die Sie wählen, nach dem Zeitplan, den Sie festlegen. Sie hält außerdem fest, wann sie zuletzt gelaufen ist, sodass Sie sehen, dass das Team informiert wurde. Sie wählen:

- wer den Hinweis erhält, ausschließlich aus Ihren eigenen Adressen,
- die Kanäle, etwa E-Mail oder WhatsApp; eine WhatsApp-Nummer muss im internationalen Format angegeben sein.

Vergleichen Sie den Hinweis in den ersten Läufen mit der Seite Upcoming, damit Sie wissen, dass beide für Ihr Haus übereinstimmen.

## Zimmertypen korrekt halten

Die Seite der Zimmertypen in Little Hotelier enthält für jedes Zimmer eine Gästezahl und ein Maximum. Hotelier Tools liest diese Seite, wenn Sie es darum bitten, und die Aufgabe notifyExtraBeds tut das bei jedem Lauf ebenfalls. Wenn Sie ein Zimmer in Little Hotelier ändern, lesen Sie die Zimmertypen erneut ein, damit die Entscheidung die neuen Zahlen verwendet. Wenn Sie für Ihre eigenen Hausregeln eine andere Zahl brauchen, tragen Sie sie beim Zimmertyp ein. Sie können auch ein explizites `null` senden, um zur Zahl von Little Hotelier zurückzukehren.

Manche Einstellungen werden abgelehnt statt stillschweigend korrigiert: eine Zahl außerhalb des zulässigen Bereichs, eine Adresse, die nicht Ihre eigene ist, oder eine WhatsApp-Nummer ohne internationale Vorwahl. Die Meldung sagt, was zu ändern ist, sodass Sie nie unbemerkt mit einem falschen Wert dastehen.

## Wenn die Anmeldung bei Little Hotelier pausiert ist

Wenn Little Hotelier die Anmeldung nach fehlgeschlagenen Logins pausiert, meldet Hotelier Tools das und versucht das Einlesen gar nicht erst. Beheben Sie zuerst die Anmeldung in Little Hotelier und lesen Sie dann die Zimmertypen erneut ein.

## Praktische Checkliste

- Legen Sie die Bettenzahl für jeden Zimmertyp einmal fest, und prüfen Sie sie, nachdem ein Zimmer renoviert wurde.
- Entscheiden Sie, wer den Hinweis erhält und wie weit er vorausschaut.
- Halten Sie die Liste Upcoming in der ersten Woche während der Frühschicht geöffnet.
- Bestätigen Sie bei einer Familie mit Baby das Babybett mit dem Gast; der Hinweis ist eine Erinnerung, keine Buchung.

## Zusammenfassung

- Die Liste Upcoming zeigt jede Anreise, die ein Zustellbett oder ein Babybett braucht, mit einer separaten Liste für unbekannte Zimmerbetten.
- Kinder, die ein Bett teilen, und Kleinkinder, die ein Babybett brauchen, werden nach den Regeln gezählt, die Sie festlegen.
- Die Aufgabe notifyExtraBeds informiert Ihr Team nach Zeitplan über die Kanäle, die Sie wählen.
- In Little Hotelier ändert sich nichts; die Hinweise gehen an Ihre eigenen Adressen.
- Eine pausierte Anmeldung stoppt das Einlesen der Zimmer mit einer klaren Meldung. Beheben Sie die Anmeldung und lesen Sie dann die Zimmertypen erneut ein.
