---
title: "Expedia jeden Tag automatisch zur Zahlung auffordern: keine Reservierungs-IDs mehr in Partner Central kopieren"
seoTitle: "Expedia-Collect-Zahlungen jeden Tag automatisch anfordern"
description: "Keine Reservierungs-IDs mehr in Partner Central einfügen. Hotelier Tools fordert jeden Morgen für jeden Aufenthalt die Zahlung bei Expedia an."
date: 2026-12-03
category: invoicing
tags: [expedia, expedia collect, zahlungen, partner central, automatisierung, hostel, geplante aufgaben]
keywords: [expedia zahlungsanforderung automatisieren, expedia collect automatisch anfordern, reservierungs ids partner central kopieren, expedia zahlung jeden tag anfordern, geld von expedia automatisch bekommen, expedia collect hostel zahlungen, expedia zahlungen nicht mehr von hand anfordern, expedia partner central zahlung automatisierung]
feature: automated-checks
demoPath: /credentials/expedia-extranet/automatic-requests
cover: /images/blog/demo/en/expedia-collect-preview-run.webp
coverAlt: "Laufdetails der Aufgabe Request Expedia Collect payments in Hotelier Tools, Status Success: in der Vorschau würde 1 Aufenthalt bei Expedia angefordert (54,08 EUR) und 2 zuvor von Expedia abgelehnte Aufenthalte bleiben für eine Person liegen"
faq:
  - q: "Zahlt Expedia mir jeden Tag, wenn ich die Anforderungen automatisiere?"
    a: "Nein. Was jeden Tag läuft, ist die Anforderung. Expedia überweist jede Anforderung dann gemäß Ihren Zahlungsbedingungen, üblicherweise 30 Tage später, plus 2 bis 8 Banktage. Jeden Morgen anzufragen bedeutet, dass kein Aufenthalt wochenlang auf die Anforderung wartet und keiner vergessen wird."
  - q: "Muss ich immer noch Reservierungs-IDs in Partner Central kopieren?"
    a: "Nicht für Expedia-Collect-Aufenthalte, die über Hotelier Tools angefordert werden. Die geplante Aufgabe findet die abgereisten Aufenthalte, sendet dieselbe Create Invoice-Anforderung wie Partner Central und speichert für jeden die Queue-ID von Expedia."
  - q: "Kann sie Expedia zweimal für denselben Aufenthalt fragen?"
    a: "Nein. Jeder Aufenthalt wird vor dem Senden reserviert, egal ob eine Person, die tägliche Aufgabe oder die Abreiseprüfung ihn anfordert. Aufenthalte, die Expedia abgelehnt oder nicht beantwortet hat, bleiben zur Prüfung durch eine Person liegen."
  - q: "Läuft das komplett ohne Zutun?"
    a: "Fast. Es meldet sich nie von selbst bei Partner Central an: Eine Person meldet sich einmal an, und die Aufgabe Keep Expedia signed in hält diese Sitzung aktiv. Beendet Expedia die Sitzung, meldet sich jemand erneut an. Abgelehnte Aufenthalte brauchen ebenfalls eine Person."
  - q: "Belastet es virtuelle Karten von Expedia?"
    a: "Nein. Aufenthalte, die per virtueller Karte bezahlt werden, erscheinen als Virtual card und werden übersprungen. Belasten Sie diese ab dem Anreisedatum am eigenen Kartenterminal."
  - q: "Gehört Hotelier Tools zu Expedia oder Little Hotelier?"
    a: "Nein. Hotelier Tools ist unabhängig, steht in keiner Verbindung zu Expedia Group, SiteMinder oder Little Hotelier und wird von ihnen weder unterstützt noch empfohlen. Es arbeitet mit Ihrem eigenen Little-Hotelier-Login und Ihrem eigenen Partner-Central-Login."
---

Bei Expedia Collect hält Expedia das Geld des Gastes zurück, bis Sie es anfordern. Für die meisten kleinen Hotels und Hostels bedeutet das Routinearbeit: Partner Central öffnen, Datumsbereich suchen, Reservierungs-IDs kopieren, Aufenthalte anhaken, Rechnung erstellen, Queue-ID notieren. Machen Sie es spät, kommt das Geld spät. Vergessen Sie einen Aufenthalt, zahlt Expedia ihn nie. Hotelier Tools (Beta) erledigt diese Runde jeden Morgen für Sie: Es findet die abgereisten Aufenthalte, bittet Expedia um Zahlung und protokolliert jede Antwort. Sie hören auf, Expedia hinterherzulaufen, und widmen sich wieder Ihren Gästen.

Für die vollständigen Abläufe (virtuelle Karte, Zahlungsanforderung, automatische Auszahlungen und die 365-Tage-Frist) lesen Sie [Expedia Collect: So kommen Sie per virtueller Karte oder Zahlungsanforderung an Ihr Geld](/blog/expedia-collect-payment-requests).

## Die lästige Pflicht, die Sie abgeben können

Eine Expedia-Collect-Zahlung von Hand anzufordern sieht jedes Mal so aus:

1. Melden Sie sich bei Partner Central an und öffnen Sie **Payments > Request a payment from Expedia Group**.
2. Suchen Sie **By Date Range** (höchstens 31 Tage) oder fügen Sie bis zu 200 IDs unter **By Reservation ID** ein.
3. Suchen Sie heraus, welche Aufenthalte noch unbezahlt und noch nicht angefordert sind, meist durch Abgleich mit Ihrer Little-Hotelier-Liste.
4. Haken Sie sie an, prüfen Sie die Beträge und drücken Sie **Create Invoice**.
5. Kopieren Sie die **Transmission Queue ID** irgendwohin, damit Sie die Zahlung später nachverfolgen können.

Nichts davon ist schwer. Es wird einfach leicht aufgeschoben, und jede Woche Aufschub bedeutet, dass Expedia seine Zahlungsfrist eine Woche später startet. In einem vollen Monat übersieht man unter Dutzenden Buchungen außerdem leicht eine einzelne.

## Vorher und nachher

| | Von Hand in Partner Central | Mit Hotelier Tools |
|---|---|---|
| Anzufordernde Aufenthalte finden | Daten suchen, mit dem PMS abgleichen | Jeder Expedia-Aufenthalt zeigt bereits seinen Zahlungsstatus |
| Reservierungs-IDs | Kopiert und eingefügt, 31 Tage auf einmal | Nie kopiert: Die Aufgabe sammelt sie ein |
| Wann es passiert | Wenn jemand daran denkt | Jeden Tag, standardmäßig um 09:30 Uhr |
| Aus Versehen doppelt anfordern | Möglich | Blockiert: Jeder Aufenthalt wird nur einmal reserviert |
| Queue-IDs und Antworten | Im Notizbuch oder einer Tabelle | Bei jedem Aufenthalt gespeichert, samt Anforderer |
| Vergessene Aufenthalte | Nach 365 Tagen verloren | Bleiben als **To request** sichtbar, bis sich jemand darum kümmert |

Das Geld kommt nicht schneller an, als Expedias Bedingungen es vorsehen, üblicherweise 30 Tage nach jeder Anforderung. Was sich ändert: Jede Anforderung geht am Tag nach der Abreise raus statt dann, wenn gerade jemand Zeit findet.

## So funktioniert es in Hotelier Tools

### 1. Partner Central einmalig verbinden

Unter **Credentials > Expedia Partner Central** (`/credentials/expedia-extranet`) melden Sie sich mit Ihrem Partner-Central-Login an, oder besser mit einem eigenen Partner-Central-Nutzer, den Sie für Hotelier Tools einladen. Beim ersten Mal schickt Expedia eventuell einen Code per E-Mail; den tippen Sie ein. Danach hält die Aufgabe **Keep Expedia signed in** die Sitzung alle 20 Minuten aktiv.

Dieselbe Seite listet jeden Expedia-Aufenthalt mit Abreise im gewählten Zeitraum und zeigt, wo das Geld steht: **To request**, **Requested**, **Refused by Expedia**, **Reconciled by Expedia**, **Paid by Expedia**, **Virtual card** und mehr.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-states.webp" alt="Karte Expedia Collect payments in Hotelier Tools: die Chips All 7, To request 2 (224,08 €), Refused by Expedia 1, Check in Partner Central 1, Requested 1, Reconciled by Expedia 1 und Cancelled 1 sowie sieben Demo-Aufenthalte mit Betrag, Status, wer angefordert hat und Expedia-Queue-IDs" caption="Jeder Expedia-Aufenthalt mit seinem Zahlungsstatus. Keine Reservierungs-ID zu kopieren: Die anzufordernden Aufenthalte sind bereits markiert." path="/credentials/expedia-extranet"}
::

### 2. Die tägliche Anforderung einschalten

Drücken Sie unter **Automatic Expedia payment requests** (`/credentials/expedia-extranet/automatic-requests`) auf **Every day at 09:30**. Damit wird die geplante Aufgabe **Request Expedia Collect payments** erstellt. Sie startet im Modus **Preview**: Jeder Lauf schreibt auf, welche Aufenthalte er anfordern würde, und sendet nichts, damit Sie erst ein paar Morgen prüfen können. Wenn die Liste stimmt, stellen Sie **What a run does** auf **Request: ask Expedia to pay**.

Die Standardwerte passen für die meisten Häuser: anfordern, sobald die Abreise 1 Tag zurückliegt, 30 Tage zurückschauen und höchstens 20 Aufenthalte pro Lauf senden. Sie können auch den Betrag pro Aufenthalt deckeln, damit ein ungewöhnlich hoher Betrag auf eine Person wartet.

::screenshot{src="/images/blog/demo/en/expedia-collect-preview-run.webp" alt="Laufdetails der Aufgabe Request Expedia Collect payments, Status Success: Preview, nothing sent: 1 stay would be requested from Expedia (54.08 EUR). 2 stays Expedia refused or did not answer before are left for a person" caption="In der Vorschau listet jeder Morgenlauf auf, was er anfordern würde. Schalten Sie auf Request um, sobald Sie der Liste vertrauen." path="/credentials/expedia-extranet/automatic-requests"}
::

### 3. Oder bei der Abreise des Gastes anfordern

Wenn Sie die Prüfungen **When they leave** bereits nutzen, kann deren Prüfung **Expedia Collect payment** die Anforderung beim Check-out senden. Beides kann gleichzeitig aktiv sein: Ein Aufenthalt wird immer nur einmal reserviert.

::screenshot{src="/images/blog/demo/en/expedia-collect-checkout-check.webp" alt="Seite der Prüfungen When they leave mit der Prüfung Expedia Collect payment, die vor einem noch nicht angeforderten Betrag warnt und mit eingeschalteter Korrektur Expedia einmal pro Aufenthalt bittet" caption="Die Check-out-Prüfung kann Expedia für jeden Aufenthalt bitten, sobald der Gast abreist." path="/automated-checks/moment/at_checkout"}
::

### 4. Nur auf die Ausnahmen schauen

**Expedia payments** (`/automated-checks/expedia-payments`) speichert jede Anforderung: wer gefragt hat (eine Person, die tägliche Aufgabe, die Check-out-Prüfung, der Assistent oder die API), die Queue-ID und was Expedia geantwortet hat. An den meisten Tagen gibt es nichts zu tun. Lehnt Expedia einen Aufenthalt ab, etwa weil der Betrag nicht stimmt, erscheint er hier mit dem Grund und einer Schaltfläche **Ask again**.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-history.webp" alt="Verlaufsseite Expedia payments mit Filtern, den Chips Requested 12, Refused by Expedia 1 und Check in Partner Central 1, einer Schaltfläche Ask again und der Liste der Anforderungen samt Anforderer und Expedias Antwort" caption="Das Register jeder Anforderung. Sie öffnen es nur für die wenigen Aufenthalte, die Expedia abgelehnt oder nicht beantwortet hat." path="/automated-checks/expedia-payments"}
::

## Was Sie zurückbekommen

- **Zeit.** Keine wöchentliche Partner-Central-Sitzung, keine kopierten IDs, keine Tabelle mit Queue-IDs.
- **Geld, das Ihnen entgangen wäre.** Ein Aufenthalt, den niemand angefordert hat, bleibt als **To request** sichtbar, statt nach 365 Tagen still zu verfallen.
- **Gleichmäßigerer Cashflow.** Anforderungen gehen jeden Tag raus, sodass Expedias Zahlungen über den Monat verteilt ankommen statt in einem späten Schwung.
- **Sicherheit.** Jede Anforderung hat einen Verantwortlichen, eine Queue-ID und eine Antwort, die Sie Ihrer Buchhaltung zeigen können.
- **Aufmerksamkeit für Gäste.** Die Rezeption verbringt ihre Zeit mit Ankünften und Nachrichten, nicht in einem Extranet.

## Was es nicht tut

Ehrlich über die Grenzen zu sein zählt mehr als das Versprechen:

- **Beta.** Expedia-Zahlungsanforderungen kamen im November 2026 heraus.
- **Es meldet sich nie von selbst an.** Beendet Expedia die Sitzung, meldet sich eine Person erneut an, bevor die nächste Anforderung rausgehen kann.
- **Es belastet nie virtuelle Karten.** Diese Aufenthalte sind als **Virtual card** markiert; belasten Sie sie an Ihrem Terminal.
- **Es fragt nie von allein noch einmal** bei einem Aufenthalt, den Expedia abgelehnt oder nicht beantwortet hat. Eine Person prüft zuerst Partner Central, denn doppelt anzufragen könnte bedeuten, doppelt bezahlt zu werden.
- **Es nutzt Ihren eigenen Partner-Central-Nutzer.** Expedias Partnerbedingungen schränken automatisierten Zugriff auf Partner Central ein; Hotelier Tools handelt daher nur als der Nutzer, mit dem Sie sich anmelden, und zwischen Häusern wird nichts geteilt.

## Expedia ist nur ein Teil davon

Zahlungsanforderungen sind eine von vielen Aufgaben, die Hotelier Tools einem kleinen Hotel oder Hostel mit Little Hotelier vom Schreibtisch nimmt. Dasselbe Dashboard erledigt auch:

- **Überwacht Expedia- und Booking.com-Buchungen** und warnt, wenn eine in Little Hotelier fehlt. Siehe [OTA-Buchungen fehlen in Little Hotelier](/blog/ota-bookings-missing-little-hotelier).
- **Bringt Expedia-Gästenachrichten** mit WhatsApp, Booking.com und E-Mail in einen Posteingang. Siehe [Expedia-Gästenachrichten](/blog/expedia-guest-messages).
- **Prüft jede Reservierung** zu fünf Zeitpunkten des Aufenthalts: Zimmer, Zahlung, Ausweis und Adresse. Siehe [automatisierte Prüfungen](/blog/automated-checks-little-hotelier-reservations).
- **Erstellt Rechnungen beim Check-out** und hält sie für Ihre Buchhaltung bereit. Siehe die [Seite Invoicing](/tools/bot/invoicing).
- **Entwirft Gästeantworten mit KI**, die Sie vor dem Versand freigeben. Siehe die [Seite Guest inbox](/tools/bot/guest-inbox).

Die vollständige Liste steht unter [was Hotelier Tools kann](/what-hotelier-tools-can-do). Das Dashboard ist für jedes Hotel kostenlos, bis die Abrechnung am 10. Januar 2027 beginnt.

::demo-cta{path="/credentials/expedia-extranet/automatic-requests"}
::

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools steht in keiner Verbindung zu Expedia Group, SiteMinder oder Little Hotelier und wird von ihnen weder unterstützt noch empfohlen. Es verbindet sich mit dem eigenen Little-Hotelier-Login Ihres Hotels und Ihrem eigenen Expedia-Partner-Central-Login.
::

## Zusammenfassung

- Expedia-Collect-Geld wird erst gezahlt, wenn Sie es anfordern, Aufenthalt für Aufenthalt.
- Hotelier Tools bittet Expedia jeden Morgen für die abgereisten Aufenthalte um Zahlung, ohne Reservierungs-IDs zu kopieren.
- Es startet in der Vorschau, fragt nie doppelt, belastet nie virtuelle Karten und meldet sich nie von selbst an.
- Expedia zahlt weiterhin zu seinen eigenen Bedingungen, üblicherweise 30 Tage nach jeder Anforderung; der Unterschied ist, dass keine Anforderung zu spät kommt oder vergessen wird.
- Sie schauen nur auf die wenigen Aufenthalte, die Expedia ablehnt, und verbringen den Rest der Zeit mit Ihren Gästen.
