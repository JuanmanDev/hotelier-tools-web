---
title: "Ihr Gast schläft, aber laut Little Hotelier ist er nie angekommen: Was passiert, wenn Sie den Check-in vergessen"
seoTitle: "Check-in in Little Hotelier vergessen? Das ist zu tun"
description: "Was schiefgeht, wenn der Check-in in Little Hotelier fehlt, wie Sie diese Buchungen abends oder morgen finden, und eine kurze Routine zum Schichtende."
date: 2026-12-28
category: operations
tags: [check-in, rezeption, anreisen, no-show, tageslisten, little hotelier]
keywords: [gast einchecken vergessen little hotelier, little hotelier gast einchecken, gast nicht eingecheckt, buchungsstatus ändern little hotelier, buchung nach anreise noch bestätigt, little hotelier no-show, anreisen nicht eingecheckt]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Tageslisten in Hotelier Tools auf dem Tab Anreisen für Samstag, den 7. November 2026: Emma Berg in Zimmer 201 und Onur Marino in Zimmer 104, bei beiden fehlt „Eingecheckt“ in der Spalte Notizen"
faq:
  - q: "Wie checke ich einen Gast in Little Hotelier ein?"
    a: "In der klassischen Version öffnen Sie die Buchung über Front Desk unter Reservations oder Calendar, wechseln zum Tab Details und ändern den Status unten rechts im Auswahlmenü von Confirmed auf Checked-in. Das geht immer nur für eine Buchung nach der anderen."
  - q: "Kann ich einen Gast erst am nächsten Tag einchecken?"
    a: "Ja, wenn der Gast wirklich angereist ist. Der INE-Bericht in Hotelier Tools (Spaniens Hotelbelegungserhebung) zählt die Anreise nach dem Anreisedatum der Buchung, nicht nach dem Zeitpunkt Ihres Klicks. Ein späteres Nachholen verschiebt die Anreise also nicht auf einen anderen Tag."
  - q: "Warnt mich Hotelier Tools noch am selben Abend, wenn ein Check-in fehlt?"
    a: "Nein. Für die heutigen Anreisen gibt es keine Warnung. Sie müssen die Tageslisten öffnen, zum Tab Anreisen wechseln und nach Namen ohne „Eingecheckt“ suchen. Am nächsten Tag zeigt der Block „Braucht jemanden“ alle Gäste an, die noch im Haus sind und nicht eingecheckt wurden."
  - q: "Hat Little Hotelier einen No-Show-Status?"
    a: "Im Hilfecenter haben wir keinen gefunden. Der Reservierungsfilter der neuen Plattform bietet Confirmed, Checked in, Checked out und Cancelled. Ist der Gast nicht gekommen, bleibt die Buchung auf Confirmed, bis jemand sie storniert oder ändert."
  - q: "Was ist, wenn der Gast schon abgereist ist und ich ihn nie eingecheckt habe?"
    a: "Vergewissern Sie sich, dass der Gast wirklich dort übernachtet hat, markieren Sie zuerst den Check-in und dann den Check-out, genau in dieser Reihenfolge. Prüfen Sie danach von Hand, ob noch eine Rechnung fehlt."
  - q: "Wird Hotelier Tools von Little Hotelier entwickelt?"
    a: "Nein. Hotelier Tools ist unabhängig und weder mit SiteMinder noch mit Little Hotelier verbunden oder von ihnen empfohlen. Das Programm liest und ändert Ihre Buchungen über den eigenen Little-Hotelier-Zugang Ihres Hauses."
---

Wenn Ihr kleines Hotel, Ihre Pension oder Ihr B&B Little Hotelier nutzt und Sie vergessen, den Check-in zu markieren, bleibt die Buchung auf **Confirmed** – selbst dann, wenn der Gast schon seit sechs Stunden schläft. Sie beheben das, indem Sie den Status auf **Checked-in** ändern, und das geht auch noch am nächsten Tag. Das Korrigieren ist einfach. Es überhaupt zu bemerken, ist der schwierige Teil.

Das passiert jedem. Drei Paare kommen gleichzeitig an, das Telefon klingelt, Sie übergeben Schlüssel, erklären das Frühstück und heben sich den Klick für später auf. Um elf Uhr abends schnarcht der Gast in Zimmer 12 und ist laut Computer noch gar nicht da.

Dieser Leitfaden erklärt, was dabei schiefgeht, wie Sie solche Buchungen von Hand und mit Hotelier Tools finden und was Sie tun, wenn jemand wirklich nicht gekommen ist. Die Schritte in Little Hotelier haben wir im Dezember 2026 im Hilfecenter geprüft. Die Menünamen geben wir auf Englisch an, wie im Hilfecenter; auf Ihrem Bildschirm erscheinen sie möglicherweise übersetzt.

## Was passiert, wenn Sie den Check-in in Little Hotelier nicht markieren?

In dieser Nacht fast nichts. Der Gast schläft genauso gut. Der Ärger kommt später, weil viele Aufgaben anhand des Buchungsstatus entscheiden, was sie tun sollen.

In der Hilfe von Little Hotelier steht, dass **Confirmed** bedeutet, dass der Gast noch nicht eingecheckt hat, und dass die Status dafür da sind, damit Ihre Berichte stimmen und Sie wissen, wann ein Zimmer gereinigt werden kann ([Status einer Reservierung ändern](https://helpcentre.littlehotelier.com/en/articles/8674163-change-the-status-of-a-reservation)).

| Was schiefgeht | Warum |
|---|---|
| **Ihre Gästezahlen** | Little Hotelier warnt, dass ein Gast, der übernachtet hat und noch auf Confirmed steht, nicht mitgezählt wird ([Hilfe zum Exportieren von Reservierungen](https://helpcentre.littlehotelier.com/en/articles/8673668-run-and-export-reservations-information)) |
| **Die Anreisemeldung an die Behörden**, falls Sie Guest Engagement von Little Hotelier nutzen | Laut Hilfe wird die Meldung [nach dem Check-in](https://helpcentre.littlehotelier.com/en/articles/10066500-automated-compliance-reporting) versendet |
| **Automatischer Check-out** in Hotelier Tools, falls Sie ihn eingeschaltet haben | Er schließt nur Aufenthalte ab, die eingecheckt sind. Den Rest lässt er unverändert |
| **Rechnung bei Abreise** in Hotelier Tools (`/invoice-on-leave`, Beta) | Sie geht nur für ausgecheckte Aufenthalte raus. Steht die Buchung noch auf Confirmed, gibt es keine Rechnung |
| **Der INE-Bericht** in Hotelier Tools (die Belegungserhebung des spanischen Statistikamts; nur für Hotels in Spanien) | Für eine Buchung ohne Check-in kommen weder Anreisen noch Nächte hinzu, und der Bericht ist nicht fertig, solange eine vergangene Anreise ungeklärt bleibt |
| **Die Prüfung auf fehlende Angaben** in Hotelier Tools (Beta) | Die Länder- und Provinzprüfung betrachtet nur Buchungen mit markiertem Check-in oder Check-out. Niemand fragt einen Gast nach Daten, der „nicht angekommen“ ist |

Sechs Dinge, die an einem einzigen Klick hängen.

## Wie finden Sie die heutigen Gäste, die noch nicht eingecheckt sind?

Machen Sie es abends, wenn Sie kaum noch jemanden erwarten. Die Liste ist kurz und Sie erinnern sich noch an die Gesichter.

### In Little Hotelier

In der klassischen Version:

1. Gehen Sie zu **My Apps > Front Desk > Reservations**.
2. Wählen Sie **Check-in** als Datumstyp und stellen Sie das heutige Datum ein.
3. Wählen Sie den Status **Confirmed** und klicken Sie auf **Search**.

Auf der neuen Plattform ist es der Tab **Reservations**: Datumstyp **Check-in**, Status **Confirmed**, heute sowohl als ersten als auch als letzten Tag, dann **Search** ([Plattform-Hilfe](https://help-platform.littlehotelier.com/en/articles/10748772-managing-reservations-in-little-hotelier)).

Sie erhalten alle heutigen Anreisen, die niemand markiert hat. Auch der Kalender hilft: Eine bestätigte Buchung ist orange oder gelb, eine eingecheckte grün. Mehr zu den Farben finden Sie im [Leitfaden zum Reservierungskalender](/blog/little-hotelier-reservation-calendar).

Um eine Buchung in der klassischen Version zu korrigieren, öffnen Sie sie, gehen zum Tab **Details** und ändern den Status unten rechts im Auswahlmenü. Immer eine Buchung nach der anderen.

### In Hotelier Tools: Tageslisten, Tab Anreisen

1. Öffnen Sie **Tageslisten** und wechseln Sie zum Tab **Anreisen** (`/daily/arrivals`).
2. Klicken Sie auf **Aktualisieren**. Die Seite behält die gelesenen Daten einige Minuten lang im Speicher, und abends brauchen Sie den aktuellen Stand.
3. Schauen Sie in die Spalte **Notizen**. Bei allen bereits eingecheckten Gästen steht „Eingecheckt“. Alle anderen müssen Sie prüfen.
4. Klicken Sie auf den Namen des Gastes. Die Buchung öffnet sich in einer Seitenleiste, ohne dass Sie die Liste verlassen.
5. Ist der Gast im Haus, klicken Sie auf **Einchecken** und bestätigen. Die Änderung wird in Little Hotelier geschrieben.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Tab Anreisen der Tageslisten für Samstag, den 7. November 2026 in der Demo von Hotelier Tools: Emma Berg in Zimmer 201 mit 342,78 € offenem Betrag und dem Hinweis Offener Betrag sowie Onur Marino in Zimmer 104; bei beiden fehlt der Hinweis Eingecheckt" caption="Zwei Anreisen, und bei keiner steht „Eingecheckt“ unter Notizen. Wenn beide schon auf ihren Zimmern sind, fehlt jeweils ein Klick." path="/daily/arrivals"}
::

Verwechseln Sie zwei Spalten nicht. **Online-Check-in** zeigt an, ob der Gast das Online-Formular vor der Anreise ausgefüllt hat. „Eingecheckt“ unter **Notizen** zeigt an, dass seine Anreise markiert wurde. Jemand kann ein tadelloses Formular abgegeben haben und trotzdem noch auf Confirmed stehen.

Wenn Sie den falschen Gast erwischen, finden Sie in derselben Seitenleiste **Check-in rückgängig machen**. Sie brauchen einen Zugang mit der Berechtigung, Buchungen zu ändern.

### Eine gespeicherte Ansicht, damit Sie die Filter nicht jeden Abend neu setzen

Die Tabelle **Reservierungen** (`/reservations`) leistet mit Filtern dasselbe. Wählen Sie bei den Daten **Heute**, stellen Sie „Daten von“ auf **Anreise** und **Status** auf **Bestätigt**. Übrig bleiben die heutigen Anreisen ohne Check-in.

Speichern Sie das über **Als neue Ansicht speichern…** und geben Sie der Ansicht einen klaren Namen, zum Beispiel „Heute nicht eingecheckt“. Mit **Mit dem Team teilen** sieht die ganze Schicht sie. Morgen zeigt sie automatisch die Anreisen von morgen.

::callout{type="warning" title="Keine Warnung am selben Tag"}
Keine dieser Listen schlägt um elf Uhr abends Alarm. Hotelier Tools verschickt keine Warnung für heutige Anreisen ohne Check-in: Sie müssen die Liste selbst öffnen. Als feste Gewohnheit zum Schichtende funktioniert das deutlich besser, als wenn es beim guten Vorsatz bleibt.
::

## Und die von gestern? Der Block „Braucht jemanden“

Öffnen Sie am nächsten Morgen **Tageslisten** (`/daily`) auf dem Tab **Übersicht**. Der Block **Braucht jemanden** zeigt für jeden Gast, der an einem früheren Tag angereist ist, noch im Haus bleibt und nicht eingecheckt wurde, eine Zeile wie „Nuria Campos ist noch nicht eingecheckt“. Auf dem Tab **Im Haus** trägt dieselbe Buchung die Notiz „Nicht eingecheckt“.

Es gibt eine Lücke, die Sie kennen sollten: **Aufenthalte von einer Nacht erscheinen dort nicht**. Wer gestern ankam und heute abreist, zählt nicht mehr als Gast, der noch bleibt. Um diese Gäste zu sehen, klicken Sie auf den Pfeil **Vorheriger Tag** und öffnen **Anreisen**. Jeder Name in der gestrigen Liste ohne „Eingecheckt“ ist nicht markiert, egal ob der Aufenthalt eine Nacht dauert oder zehn.

| Wann Sie schauen | Wo | Was Sie finden | Was fehlt |
|---|---|---|---|
| Heute Abend | Heutige **Anreisen** | Alle heutigen unmarkierten Anreisen | Nichts, aber Sie müssen sie selbst öffnen |
| Morgen | **Übersicht**, „Braucht jemanden“ | Gäste, die noch im Haus sind und keinen Check-in haben | Aufenthalte von einer Nacht |
| Morgen | **Vorheriger Tag** und **Anreisen** | Alle gestrigen unmarkierten Anreisen | Die von früheren Tagen |
| Bei aktivierter Check-out-Aufgabe | Deren Berichts-E-Mail | Bestätigte Buchungen der letzten 30 Tage, deren Anreisedatum vorbei ist | Heutige Anreisen |

Zu dieser letzten Zeile: Die Aufgabe **Gäste auschecken** unter **Automatische Prüfungen** (`/automated-checks`) listet diese Buchungen als mögliche No-Shows auf und fasst sie nicht an. Ihre Hauptaufgabe ist aber eine andere: Sie checkt in Little Hotelier die Aufenthalte aus, die abgeschlossen werden können. Sie ist standardmäßig ausgeschaltet. Schalten Sie sie ein, wenn Sie beides möchten, nicht nur die Liste. Die Funktion ist in der Beta-Phase, und wir erklären sie in der [Checkliste für die Rezeption](/blog/hotel-front-desk-checklist-automation).

## Beispiel: drei unmarkierte Buchungen, drei verschiedene Antworten

Das Hostal Mirador (ein Hostal ist eine kleine spanische Pension) ist frei erfunden und hat zwölf Zimmer. Am Donnerstag, den 14. Januar 2027, erwartete es fünf Anreisen. Um elf Uhr abends steht unter **Anreisen** bei zweien „Eingecheckt“ und bei dreien nicht:

| Gast | Zimmer | Aufenthalt | Betrag | Was wirklich passiert ist |
|---|---|---|---|---|
| Nuria Campos, 2 Personen | 12 | 14. bis 16. Januar | 138,00 € | Kam um 18 Uhr an |
| Paul Weber, 1 Person | 7 | 14. bis 15. Januar | 62,00 € | Kam um 21 Uhr an und bat um eine Rechnung |
| Tomás Rivas, 2 Personen | 3 | 14. bis 17. Januar | 207,00 € | Ist nicht gekommen |

Öffnet jemand die Liste noch am selben Abend, sind es zwei Klicks und ein Anruf bei Tomás.

Öffnet niemand sie, sieht der Freitag so aus:

- **„Braucht jemanden“ zeigt Nuria und Tomás.** Beide scheinen noch im Haus zu sein, weil ihre Nächte noch laufen. Die Software weiß nicht, dass die eine gerade frühstückt und der andere nie aufgetaucht ist. Das wissen nur Sie.
- **Paul steht nicht in der Liste.** Er reist noch am selben Freitag ab. Sie müssen ihn in den **Anreisen** vom Donnerstag suchen.
- **Pauls Rechnung wird nicht erstellt.** Die Rechnungsaufgabe sucht nach ausgecheckten Aufenthalten, und seiner steht noch auf Confirmed.
- **Korrigiert niemand das Ganze und nimmt das Hostal an der INE-Erhebung teil, fehlen im Bericht 3 Anreisen und 5 Übernachtungen.** Nuria sind 2 Personen für 2 Nächte, also 4. Paul ist 1 Person für 1 Nacht, also 1.

Die Korrektur am Freitag: Nuria einchecken; Paul zuerst ein- und dann auschecken und seine Rechnung prüfen; und bei Tomás gar keinen Check-in setzen.

## Und wenn der Gast nicht gekommen ist? Umgang mit einem No-Show in Little Hotelier

Bevor Sie irgendetwas markieren, fragen Sie sich, ob diese Person wirklich dort übernachtet hat. **Checken Sie niemals jemanden ein, der nicht angereist ist**, nur um die Liste aufzuräumen. Damit erzeugen Sie einen erfundenen Aufenthalt: Er würde im INE-Bericht gezählt und könnte am Ende sogar ausgecheckt und abgerechnet werden.

In der Hilfe von Little Hotelier haben wir keinen No-Show-Status gefunden. Ein Gast, der nicht gekommen ist, und einer, den niemand markiert hat, sehen gleich aus. Es lohnt sich also, früh zu entscheiden, solange sich jemand aus der Schicht noch erinnert.

Je nach Fall:

1. **Booking.com-Buchung:** Melden Sie den No-Show fristgerecht bei Booking.com. Die Schritte und Fristen stehen unter [ungültige Karte oder No-Show bei Booking.com](/blog/booking-com-invalid-card-no-show).
2. **Direkt- oder Telefonbuchung:** Rufen Sie zuerst an. Wenden Sie dann Ihre Bedingungen an und stornieren Sie die Buchung gegebenenfalls in Little Hotelier. Im Dashboard von Hotelier Tools gibt es keinen Button zum Stornieren einer Buchung.
3. **Wenn Sie an der INE-Erhebung teilnehmen (Spanien):** Im Bericht von Hotelier Tools können Sie neben der Buchung auf **Nicht angereist** klicken, damit sie den Bericht nicht länger blockiert. Wir gehen das Schritt für Schritt im [Leitfaden zur INE-Hotelbelegungserhebung](/blog/ine-hotel-occupancy-survey) durch.

## Eine kurze Routine vor dem Schichtende

Kleben Sie sich das neben den Monitor:

1. Öffnen Sie die heutigen **Anreisen** und klicken Sie auf **Aktualisieren**.
2. Fragen Sie bei jedem Namen ohne „Eingecheckt“: Ist der Gast im Haus?
3. **Wenn ja:** Vervollständigen Sie zuerst die Gästedaten, dann markieren Sie den Check-in.
4. **Wenn nein, aber er könnte noch kommen:** Schauen Sie auf die erwartete Ankunftszeit und hinterlassen Sie eine Notiz für die nächste Schicht.
5. **Wenn nein und Sie rechnen nicht mehr mit ihm:** Rufen Sie an und behandeln Sie den Fall als No-Show.
6. Klicken Sie morgens auf **Vorheriger Tag** und gehen Sie die gestrigen **Anreisen** durch. So erwischen Sie auch alle, die mitten in der Nacht angekommen sind.

Die Reihenfolge in Schritt 3 ist wichtig, wenn Sie Guest Engagement nutzen. Little Hotelier verlangt, dass Sie das Check-in-Formular ausfüllen, **bevor** Sie die Buchung auf Checked-in setzen, sonst geht die Meldung womöglich mit fehlenden Angaben raus.

In Spanien müssen die Daten der Reisenden außerdem innerhalb von 24 Stunden nach Beginn des Aufenthalts gemeldet werden, unabhängig davon, ob der Check-in markiert ist. Die Einzelheiten stehen unter [SES.Hospedajes mit Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes ist das Gästeregister des spanischen Innenministeriums).

::demo-cta{path="/daily"}
::

## Sie können auch Ihre KI fragen

Wenn Sie Ihren eigenen Assistenten mit Hotelier Tools verbunden haben, kann er die Tagesliste lesen. Die Verbindung ist in der Beta-Phase, und es gibt eine Anleitung für [Claude](/blog/connect-claude-to-little-hotelier), eine für [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) und eine für [Gemini, Grok und Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Kopieren Sie diesen Text:

::prompt{label="Claude"}
Wer reist heute an und ist noch nicht eingecheckt? Nenne mir Name, Zimmer, Buchungsnummer und voraussichtliche Ankunftszeit. Prüfe auch die Anreisen von gestern. Ändere nichts, gib mir nur die Liste.
::

Die KI antwortet, wenn Sie fragen. Sie steht nicht an der Tür Wache. Und lassen Sie das „Ändere nichts“ stehen: Der Assistent kann auch einen Check-in markieren, wenn Sie ihn darum bitten – und nur Sie wissen, ob der Gast wirklich im Zimmer ist.

## Grenzen, damit es keine Überraschungen gibt

- **Es gibt keine Warnung am selben Tag**, weder per E-Mail noch aufs Handy.
- **Hotelier Tools weiß nicht, wer durch die Tür gekommen ist.** Es zeigt Ihnen, welche Buchungen nicht markiert sind. Zu entscheiden, ob der Gast da war, bleibt Ihre Aufgabe.
- **Status folgen einer festen Reihenfolge.** In Hotelier Tools geht eine bestätigte Buchung erst auf eingecheckt und dann auf ausgecheckt, ohne Überspringen.
- **Ein nachträglicher Klick korrigiert den Status, nicht alles andere.** Ist der Gast schon abgereist, prüfen Sie Rechnung und Daten von Hand. Hilfe dazu finden Sie unter [So senden Sie dem Gast die Rechnung beim Check-out](/blog/send-invoice-to-guest-at-checkout).
- **Das Dashboard von Hotelier Tools ist als Beta gekennzeichnet.** Sein Gästeregister ist in der Alpha-Phase, und der automatische Versand erfasst nur eingecheckte Buchungen.

Hotelier Tools ist ein unabhängiges Werkzeug. Es ist weder mit SiteMinder noch mit Little Hotelier verbunden oder von ihnen empfohlen. Es nutzt den eigenen Little-Hotelier-Zugang Ihres Hauses.

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder schauen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) an, ganz ohne Anmeldung.

## Zusammenfassung

- Ohne Check-in bleibt die Buchung auf Confirmed, und davon hängen Ihre Zahlen, der Check-out, die Rechnung und in Spanien der INE-Bericht ab.
- Heute Abend: **Tageslisten > Anreisen** (`/daily/arrivals`) öffnen und schauen, bei wem „Eingecheckt“ fehlt. In Little Hotelier unter Reservations nach Check-in-Datum und Status Confirmed suchen.
- Morgen: „Braucht jemanden“ für alle, die noch im Haus sind, und **Vorheriger Tag** mit **Anreisen** für Aufenthalte von einer Nacht.
- Zuerst sicherstellen, dass der Gast da war. Wer jemanden eincheckt, der nicht kam, erzeugt einen erfundenen Aufenthalt.
- Ist der Gast schon abgereist: erst einchecken, dann auschecken und die Rechnung prüfen.

Wenn Sie alle Morgenlisten auch auf Papier haben möchten, lesen Sie weiter unter [druckbare Anreise-, Abreise- und Housekeeping-Listen](/blog/little-hotelier-daily-lists).
