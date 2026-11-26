---
title: "Mitbewerberpreise für Ihr Hotel: sehen, was Hotels in der Nähe pro Nacht verlangen und wo Ihre Kanäle stehen"
seoTitle: "Mitbewerberpreise im Hotel: Preise pro Nacht prüfen (2026)"
description: "Verfolgen Sie, was Hotels in der Nähe pro Nacht verlangen, sehen Sie, wie aktuell jeder Preis ist, gewichten Sie echte Mitbewerber und prüfen Sie Ihre Kanäle."
date: 2026-11-25
category: pricing
tags: [mitbewerberpreise, preisvergleich, preisgestaltung, kanalparität, umsatz]
keywords: [mitbewerberpreise hotel, konkurrenzpreise hotel, hotelpreise in der nähe vergleichen, preisüberwachung mitbewerber hotel, ratenparität hotel, booking.com parität prüfen hotel, hotel preisvergleich tool, little hotelier mitbewerberpreise]
feature: dynamic-pricing
demoPath: /competitor-prices
cover: /images/blog/demo/en/competitor-prices.webp
coverAlt: "Seite Competitor Prices in Hotelier Tools mit den Nachtpreisen von Hotels in der Nähe neben dem eigenen Preis des Hauses und dem Datum der letzten Abfrage für jede Nacht"
faq:
  - q: "Wie oft werden Mitbewerberpreise abgefragt?"
    a: "Jede Nacht hat ein Aktualitätsdatum, den Zeitpunkt der letzten Abfrage. Eine Aktualisierung reiht nur für Nächte, die älter sind als die Aktualitätseinstellung, einen Abruf ein, und ein Zeitraum ohne veraltete Nächte wird nicht erneut abgefragt, es sei denn, Sie erzwingen es."
  - q: "Kann ich sehen, was die Aktualisierung tun würde, bevor sie läuft?"
    a: "Ja. Ein Probelauf sagt nur, welche Nächte abgefragt würden, und startet keinen Abruf."
  - q: "Welche Mitbewerber zählen für den Preis?"
    a: "Die Stadt und die direkten Mitbewerber, die Sie anheften, bestimmen den Marktmedian. Jeder angeheftete Mitbewerber hat ein Gewicht von 0 bis 5: 0 zeigt das Hotel, zählt es aber nicht, 3 ist der Standard für ein angeheftetes Hotel, und andere vergleichbare Hotels zählen mit 1."
  - q: "Was ist Kanalparität?"
    a: "Die Parität vergleicht Ihren Preis auf jedem Kanal mit Ihrem Basispreis in Little Hotelier, Nacht für Nacht für bis zu 28 Nächte. Sie zeigt Parität, einen Rabatt wie ein Mobil- oder Mitgliederangebot oder einen Aufschlag."
  - q: "Ändern Mitbewerberpreise meine Preise von selbst?"
    a: "Nur, wenn Sie den Autopiloten einschalten. Empfehlungen werden erst in Little Hotelier geschrieben, nachdem Sie sie bestätigt haben."
---

Ein Preis ist nur gut, wenn Sie wissen, was der Markt für dieselbe Nacht verlangt. Mitbewerberpreise zeigen Ihnen, was die Hotels in Ihrer Umgebung verlangen, Nacht für Nacht, neben Ihrem eigenen Preis. Hotelier Tools speichert die Abfragen, zeigt, wie aktuell jede ist, und sagt Ihnen, wo jeder Vertriebskanal im Vergleich zu Ihrem Basispreis steht. Dieser Leitfaden erklärt, was die Seite zeigt, wie Sie die Mitbewerber wählen, die zählen, und wie Sie die Kanalparität lesen.

## Zuerst den Markt festlegen

Mitbewerberpreise sind nur für den richtigen Markt sinnvoll. Wählen Sie in den Preiseinstellungen Ihre Stadt und Ihre echten Mitbewerber: die Hotels, mit denen ein Gast Sie vergleichen würde, nicht das ganze Viertel. Angeheftete Mitbewerber sind die wichtigsten, weil sie ihr eigenes Gewicht im Median behalten.

## Die Seite lesen

**Competitor Prices** (`/competitor-prices`) zeigt den zuletzt abgerufenen Preis für jeden Kanal, jedes Hotel und jede Nacht eines Zeitraums Ihrer Wahl. Drei Dinge helfen beim Lesen:

- **Aktualität.** Jede Nacht zeigt, wann sie zuletzt abgefragt wurde. Ein Wert von letzter Woche ist nicht dasselbe wie einer von heute Morgen.
- **Abdeckung.** Die Seite zeigt, für welche Zeiträume überhaupt Daten vorliegen, sodass Sie eine Lücke sehen, bevor Sie dem Durchschnitt vertrauen.
- **Ihre eigenen öffentlichen Preise.** Ihre Preise aus Ihrem Buchungs-Widget erscheinen neben den anderen. Antwortet das Widget nicht rechtzeitig, sagt die Seite das, statt einen alten Wert anzuzeigen.

## Nur Veraltetes aktualisieren

Eine Aktualisierung reiht den Abruf der Nächte in die Warteschlange ein, die älter sind als Ihre Aktualitätseinstellung. Sie antwortet sofort und läuft im Hintergrund; verfolgen Sie den Auftrag auf derselben Seite. Ein Zeitraum, in dem jede Nacht aktuell ist, wird nicht erneut eingereiht, es sei denn, Sie erzwingen es. Wenn Sie nicht sicher sind, wie viel Zeit eine Aktualisierung kostet, starten Sie zuerst einen **Probelauf** (dry run). Er sagt Ihnen, welche Nächte abgefragt würden, und sendet nichts.

::prompt{label="ChatGPT"}
Wo liege ich in den nächsten 14 Nächten mehr als 10 % über dem Median meiner direkten Mitbewerber?
::

## Die Mitbewerber wählen, die zählen

Jeder direkte Mitbewerber lässt sich einzeln einstellen:

- **Gewicht** (Weight) von 0 bis 5 bestimmt, wie stark das Hotel im Marktmedian zählt. Ein angeheftetes Hotel beginnt bei 3, jedes andere vergleichbare Hotel bei 1. Ein Gewicht von 0 lässt das Hotel auf der Seite, ohne dass es Ihren Preis beeinflusst.
- **Unterbieten** (Undercut) erlaubt Ihnen, einen festen Betrag unter dem OTA-Preis eines Mitbewerbers anzusetzen. Das Ergebnis liegt nach dem Runden immer knapp darunter und nie unter Ihrem Mindestpreis.
- **Lösen** (Unpin) entfernt ein Hotel und verwirft dabei seine Einstellungen.

Beginnen Sie mit drei bis fünf echten Mitbewerbern. Eine lange Liste nur grob vergleichbarer Hotels ergibt einen Durchschnitt, der präzise aussieht, aber Ihre Gäste nicht beschreibt.

## Kanalparität lesen

Gäste sehen Ihren Preis auf mehreren Kanälen, und jeder Kanal kann einen anderen Preis zeigen. **Channel parity** (`/competitor-prices/parity`) vergleicht Ihren Preis auf jedem Kanal mit Ihrem Basispreis in Little Hotelier, Nacht für Nacht für bis zu 28 Nächte ab heute. Jede Nacht fällt in eine von drei Gruppen:

- **Parität.** Der Kanal zeigt denselben Preis wie Ihr Basispreis.
- **Rabatt.** Der Kanal zeigt weniger, zum Beispiel ein Mobil- oder Mitgliederangebot.
- **Aufschlag.** Der Kanal zeigt mehr.

Ein Rabatt ist nicht immer ein Fehler. Er ist einer, wenn er größer ist als geplant oder wenn ein Kanal Ihren Direktpreis für dasselbe Zimmer stillschweigend unterbietet. Die Parität zeigt Ihnen, welcher Fall vorliegt.

## Was in Ihrer Hand bleibt

Mitbewerberdaten liefern die Grundlage für Ihre Entscheidungen. Empfehlungen kommen mit der Begründung hinter jeder Zahl, und nichts wird in Little Hotelier geschrieben, bis Sie es bestätigen, es sei denn, Sie haben den Autopiloten selbst eingeschaltet. Lesen Sie zuerst die Begründungen, besonders nach einer großen Veränderung am Markt.

## Bewährte Praxis

- Aktualisieren Sie vor einer Preisüberprüfung, nicht jede Stunde.
- Prüfen Sie die Aktualität, bevor Sie auf eine Lücke in den Daten reagieren.
- Prüfen Sie die Parität wöchentlich, denn ein Kanal kann sich von Ihrem Basispreis entfernen, ohne dass Sie etwas geändert haben.
- Halten Sie Ihren Mindestpreis realistisch, damit Unterbieten nie unter den Kosten verkauft.

## Zusammenfassung

- Competitor Prices zeigt Nachtpreise der Mitbewerber, die Sie wählen, mit einem Aktualitätsdatum für jede Nacht.
- Eine Aktualisierung reiht nur veraltete Nächte ein, und ein Probelauf zeigt, was sie tun würde.
- Gewichte von 0 bis 5 bestimmen, wie stark jeder Mitbewerber den Median bewegt, und 0 zeigt ein Hotel, ohne es zu zählen.
- Die Kanalparität vergleicht jeden Kanal mit Ihrem Basispreis: Parität, Rabatt oder Aufschlag, für bis zu 28 Nächte.
- In Little Hotelier ändert sich nichts, bis Sie eine Empfehlung bestätigen.
