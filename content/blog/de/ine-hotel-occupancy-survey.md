---
title: "Spaniens INE-Hotelbelegungserhebung: So füllen Sie sie aus Little Hotelier aus"
seoTitle: "INE-Hotelbelegungserhebung aus Little Hotelier (Spanien)"
description: "Spaniens INE-Hotelerhebung mit Little Hotelier: was gefragt wird, woher die Provinz kommt, warum eine einzelne Woche abgelehnt wird und wann Sie senden."
date: 2026-10-03
updated: 2026-12-28
category: compliance
tags: [ine, spanien, meldepflicht, berichte, little hotelier]
keywords: [ine hotelbelegungsumfrage, ine umfrage spanien hotel, encuesta ocupacion hotelera ine, iria ine umfrage, ist die ine umfrage pflicht, ine umfrage bussgeld, iria lehnt xml datei ab, little hotelier gast provinz]
feature: ine-reports
demoPath: /reports/guest-origins
cover: /images/blog/demo/en/ine-guest-origins-report.webp
coverAlt: "Statistik zur Gästeherkunft (der INE-Bericht) in Hotelier Tools für den 27. September bis 3. Oktober 2026: 8 Ankünfte, 24 Übernachtungen, 3,4 Gäste pro Tag und 3 mit fehlenden Daten, über den Tabs Tagesübersicht, Nach Gästeherkunft, Zimmer, ADR nach Kunde und Datenqualität"
faq:
  - q: "Ist die INE-Belegungserhebung für ein kleines Hostal (spanische Pension) oder B&B verpflichtend?"
    a: "Ja, wenn das INE, Spaniens Statistikamt, Ihren Betrieb ausgewählt hat. Die Erhebung gilt für alle hotelähnlichen Betriebe in Spanien, einschließlich Hostales und Pensiones, und im INE-Fragebogen steht, dass die Beantwortung verpflichtend ist. Wenn Sie einen Brief oder eine E-Mail vom INE mit einer Auftragsnummer und einem Passwort erhalten haben, müssen Sie antworten."
  - q: "Wie hoch ist das Bußgeld, wenn man die INE-Erhebung nicht beantwortet?"
    a: "Spaniens Gesetz über die öffentliche Statistik sieht 60,11 € bis 300,51 € für leichte Verstöße, 300,52 € bis 3.005,06 € für schwere Verstöße und 3.005,07 € bis 30.050,61 € für sehr schwere Verstöße vor. Verspätetes oder ausbleibendes Antworten ist ein leichter Verstoß, solange die Statistik dadurch nicht ernsthaft geschädigt wird. Falsche Angaben oder wiederholte Verweigerung gelten als sehr schwerer Verstoß."
  - q: "Verwendet die INE-Erhebung die Staatsangehörigkeit oder den Wohnort des Gastes?"
    a: "Den Wohnort. Sie benötigen das Wohnsitzland für jeden Gast und bei Gästen mit Wohnsitz in Spanien zusätzlich die Provinz. Ein deutscher Staatsbürger, der in Valencia wohnt, zählt als Einwohner von Valencia."
  - q: "Kann ich dem INE nur die angeforderte Woche senden?"
    a: "Im IRIA-Webformular ja: Dort tragen Sie nur diese Tage ein. In einer XML-Datei nein: Das INE erklärt, dass die XML-Datei die Tage des Monats enthält, und eine einzelne Woche allein wird abgelehnt. Hotelier Tools erstellt sie vom 1. des Monats bis zum letzten in der E-Mail angeforderten Tag. Für eine solche XML-Datei haben wir noch keine INE-Eingangsbestätigung; für das Webformular schon."
  - q: "Was mache ich mit einer Buchung für jemanden, der nie gekommen ist?"
    a: "Checken Sie die Person nicht ein. Stornieren Sie die Buchung gegebenenfalls in Little Hotelier oder klicken Sie im Bericht von Hotelier Tools daneben auf „Nicht angereist“. Dadurch kommen weder Reisende noch Übernachtungen hinzu, und der Bericht wird nicht mehr blockiert."
  - q: "Funktioniert es auch für Ferienwohnungen oder Landhäuser?"
    a: "Ferienwohnungen, Campingplätze, Landhäuser und Herbergen beantworten eigene INE-Fragebögen. Hotelier Tools erstellt die Hotelbelegungserhebung (EOH) für hotelähnliche Betriebe: Hotels, Hostales und Pensiones."
---

Wenn Ihr kleines Hotel oder Ihre Pension in Spanien Little Hotelier nutzt und das INE (Spaniens Nationales Statistikinstitut) Sie für seine Belegungserhebung ausgewählt hat, müssen Sie antworten – und fast alle Zahlen stecken bereits in Ihren Buchungen. Sie können sie von Hand in **IRIA**, das Webportal des INE, eintippen oder eine XML-Datei senden, die Hotelier Tools aus diesen Buchungen erstellt und prüft.

Dieser Leitfaden für Hotels in Spanien erklärt, was das INE abfragt, und widmet sich vor allem den drei Stellen, an denen man leicht hängen bleibt: der Provinz, die niemand notiert hat, der Datei, die nur die angeforderte Woche enthält, und der Buchung für jemanden, der nie gekommen ist.

::callout{type="info" title="Zuletzt geprüft"}
Wir haben die rechtlichen Angaben, den Fragebogen und das Verhalten der XML-Datei im Dezember 2026 anhand des BOE (Spaniens Amtsblatt), der [Methodik zur Hotelerhebung 2025](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf) des INE und seines [Hotelfragebogens](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) (beide auf Spanisch) geprüft. Für Termine und Fristen hat immer der Brief oder die E-Mail des INE das letzte Wort.
::

## Was ist die INE-Hotelbelegungserhebung?

Ihr offizieller Name lautet **Encuesta de Ocupación en Alojamientos Turísticos** (Erhebung zur Belegung von Touristenunterkünften). Der Hotelteil heißt **Encuesta de Ocupación Hotelera (EOH)**. Das INE veröffentlicht damit monatliche Zahlen zu Reisenden, Übernachtungen, Auslastung und Arbeitsplätzen im spanischen Hotelgewerbe.

Sie gilt für jedes *establecimiento hotelero* (hotelähnlicher Betrieb): Hotel, Aparthotel, Motel, **Hostal**, **Pensión**, Fonda und Casa de huéspedes. Ferienwohnungen, Campingplätze, ländlicher Tourismus und Herbergen (*albergues*) haben eigene Fragebögen ([INE: Statistik zu Gastgewerbe und Tourismus](https://www.ine.es/dyngs/INEbase/en/categoria.htm?c=Estadistica_P&cid=1254735576863)).

### Wer muss sie beantworten?

Nicht jedes Hotel. Das INE zieht eine Zufallsstichprobe nach Provinz, Kategorie und Größe. Fünf-Sterne-Hotels und die größten Häuser jeder Gruppe sind immer dabei. Ein ausgewähltes Hotel bleibt in der Regel vier Jahre in der Stichprobe ([Methodik, Abschnitt 6](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)).

Wenn Sie ausgewählt werden, schreibt Ihnen das INE und schickt eine **Auftragsnummer** (die „NOrden“) sowie ein Passwort für sein Portal. Diese Nachricht ist das Zeichen dafür, dass die Erhebung nun für Sie gilt.

## Ist die INE-Erhebung verpflichtend? Wie hoch ist das Bußgeld?

Ja, ab dem Moment, in dem Sie ausgewählt wurden. Spaniens Gesetz über die öffentliche Statistik (Ley 12/1989, LFEP) schreibt vor, dass Auskunftspflichtige „wahrheitsgemäß, genau, vollständig und fristgerecht“ antworten müssen (Artikel 10.4; im INE-Fragebogen steht noch 10.2, die alte Nummer). Das sind die Bußgelder nach Artikel 51:

| Verstoß | Beispiel aus dem Gesetz | Bußgeld |
|---|---|---|
| Leicht | Daten verspätet, fehlend oder unvollständig, ohne schweren Schaden | 60,11 € bis 300,51 € |
| Schwer | Dasselbe, mit schwerem Schaden für die Statistik | 300,52 € bis 3.005,06 € |
| Sehr schwer | Falsche Angaben oder wiederholte Verweigerung | 3.005,07 € bis 30.050,61 € |

Die Beispiele stammen aus Artikel 50. Sie können sie in der [Ley 12/1989 (BOE, auf Spanisch)](https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767) nachlesen. Ihre Angaben unterliegen der statistischen Geheimhaltung (Artikel 13).

## Welche Daten fragt die INE-Erhebung ab?

| Was das INE abfragt (spanischer Begriff) | Was Sie melden | Wo Sie es finden |
|---|---|---|
| *Viajeros entrados* | Anreisende Gäste nach Wohnort | Buchungen und Gästeadressen |
| *Pernoctaciones* | Übernachtungen nach Wohnort | Aufenthaltsdaten und Gästezahl |
| *Habitaciones ocupadas* | Belegte Zimmer (Doppel- oder Einzelnutzung) | Zimmerzuweisungen |
| *Camas supletorias* | Genutzte Zustell- und Kinderbetten | Ihre eigenen Aufzeichnungen |
| *Personal ocupado* | Unbezahltes, bezahltes unbefristetes und bezahltes befristetes Personal | Lohnabrechnung, nicht Little Hotelier |
| *ADR por tipo de cliente* | Durchschnittlicher Tagespreis und Zimmeranteil nach Kundentyp | Raten und Buchungskanal |

Zwei Details, die man leicht falsch macht:

- **Für den ADR (durchschnittlicher Tagespreis) gelten strenge Regeln.** Das INE verlangt den Preis für ein Doppelzimmer, nur Übernachtung, inklusive Provisionen und ohne IVA (spanische Mehrwertsteuer).
- **Kinderbetten zählen als Zustellbetten.** Melden Sie sie mit, sonst können Ihre Übernachtungen Ihre Bettenzahl überschreiten.

Die Erhebung fragt weder Namen noch Ausweisnummern ab. Die Gästemeldungen an die Polizei sind in Spanien eine eigene Pflicht: siehe [SES.Hospedajes mit Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes ist das Gästeregister des spanischen Innenministeriums).

## Welche Tage deckt sie ab, und wie senden Sie sie?

Der Basisfragebogen umfasst **sieben aufeinanderfolgende, zufällig gewählte Tage jedes Monats**. Drei-, Vier- und Fünf-Sterne-Hotels müssen zusätzlich Gesamtzahlen für den ganzen Monat melden ([Methodik, Abschnitte 7 und 8](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)). Ihre Frist ist die aus Ihrer Aufforderung. Für Personal und ADR nennt der [INE-Fragebogen](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) die fünf Kalendertage nach Monatsende.

Es gibt zwei Wege zu antworten, und sie gehen unterschiedlich mit den Zeiträumen um:

1. **IRIA-Webformular.** Melden Sie sich unter [iria.ine.es](https://iria.ine.es/iriaPortal/contents/index.jsf) mit der Auftragsnummer und dem Passwort aus der Nachricht an und tippen Sie die Zahlen **nur für die angeforderten Tage** ein. Nach dem Absenden stellt IRIA eine Eingangsbestätigung mit einer eindeutigen Nummer aus ([IRIA-Hilfe](https://iria.ine.es/iriaPortal/contents/static/varios/ayuda.jsf), auf Spanisch).
2. **XML-Datei.** Die Verwaltungssoftware erstellt sie, und niemand muss Zahlen abtippen. Die Datei enthält **die Tage des Monats ab dem 1.**, selbst wenn die E-Mail nur eine Woche anfordert.

Von Hand bedeutet das, jede einzelne Buchung durchzugehen und Gäste sowie Nächte nach Land und Provinz zu zählen.

## Land und Provinz: Woher die Herkunft jedes Gastes kommt

Das INE gruppiert Reisende nach ihrem Wohnort, nicht nach ihrer Staatsangehörigkeit. Sie brauchen zwei Angaben:

- **Das Land – für jeden Gast.**
- **Die Provinz – nur für Gäste mit Wohnsitz in Spanien.**

Bei einem Gast aus Lyon reicht das Land, Frankreich. Ein Gast aus Gijón braucht Spanien und Asturien. Ein französischer Staatsbürger, der in Málaga lebt, zählt als Málaga.

### In Little Hotelier

Öffnen Sie die Buchung, gehen Sie auf den Tab **Guests** und füllen Sie **Country** und **Province/Region** aus. Die Länderliste ist auf Englisch („Spain“, „France“). Buchungen von Booking.com und anderen Kanälen kommen meist ohne Adresse an, sodass diese Felder leer bleiben. Der beste Moment ist der Check-in, wenn der Gast vor Ihnen steht. Zwei Wochen später müssten Sie ihn anrufen und fragen, wo er wohnt – das wirkt seltsam.

Tragen Sie die Provinz ein, nicht den Ort. Ein Ortsname oder eine falsch geschriebene Provinz landet unter **Fehlend/Unbekannt**. Zweisprachige Namen werden erkannt: Vizcaya oder Bizkaia, Gerona oder Girona.

Das kostenlose Skript [Easy Save Province and Country](/tools/ui/easy-save-province-country) fügt diesem Feld eine Liste der Provinzen hinzu. Wenn Sie eine auswählen, setzt es automatisch Spanien als Land. Es wird im Browser Ihres Computers installiert, und auf **Save** müssen Sie trotzdem selbst klicken.

::screenshot{src="/images/scripts/easy-save-province-country/to.webp" alt="Tab Guests einer Little-Hotelier-Buchung auf Spanisch mit geöffneter Liste der spanischen Provinzen des Userscripts Easy Save Province and Country unter dem Feld Provincia/Región" caption="Das kostenlose Skript macht das Provinzfeld zur Auswahlliste und setzt das Land (hier Little Hotelier auf Spanisch)."}
::

### In Chekin, falls Sie es bereits nutzen

Wenn sich Ihre Gäste über Chekin registrieren, haben sie ihren Wohnort womöglich schon eingetragen. Verbinden Sie Ihr eigenes Konto unter `/credentials/chekin`. Dann auf dem Tab **Datenqualität** des Berichts:

1. Klicken Sie auf **In Chekin suchen**.
2. Prüfen Sie jeden Vorschlag. „Bitte prüfen: stammt von einem anderen Gast der Buchung“ fordert Sie auf, vor dem Übernehmen genau hinzusehen.
3. Klicken Sie auf **In Little Hotelier speichern** oder auf **Speichern** in einer einzelnen Zeile.

Es werden nur leere Felder ausgefüllt. Wenn Chekin etwas anderes angibt als Little Hotelier, wird es Ihnen angezeigt und nichts verändert.

### Was Hotelier Tools ausfüllt und was bei Ihnen bleibt

| Punkt | Wer ihn liefert |
|---|---|
| Ankünfte und Nächte nach Herkunft | Hotelier Tools, aus Ihren Buchungen |
| Belegte Zimmer | Hotelier Tools, aus den zugewiesenen Zimmern |
| Zustellbetten | Hotelier Tools zählt die Personen über der in der Rate enthaltenen Zahl. Bitte prüfen |
| ADR nach Kundentyp | Hotelier Tools, aus Raten und Kanal |
| Land und Provinz | Sie, in Little Hotelier. Standardmäßig werden sie nicht für Sie ausgefüllt |
| Personal für den Zeitraum | Sie, im Bericht |
| IRIA-Zugang und Betriebsdaten | Sie |

Eine Einschränkung: Alle Reisenden einer Buchung werden unter der Herkunft des Hauptgastes gezählt. Reisen jemand aus Bordeaux und jemand aus Bilbao zusammen, ordnet der Bericht beide demselben Ort zu.

Die [automatischen Prüfungen](/tools/bot/automated-checks) (Beta) suchen ebenfalls nach Gästen ohne Land oder Provinz. Sie müssen sie unter **Bei der Anreise**, **Während des Aufenthalts** oder **Bei der Abreise** einschalten, und sie prüfen nur Buchungen, die bereits eingecheckt oder ausgecheckt sind.

## So erledigen Sie die INE-Erhebung mit Hotelier Tools – Schritt für Schritt

Stand Dezember 2026 haben wir im Hilfecenter von Little Hotelier keinen Export für diese Erhebung gefunden. Hotelier Tools liest Ihre Buchungen mit Ihrem eigenen Login aus und erstellt den Bericht. Die Funktion ist als stabil gekennzeichnet.

### 1. Ihren Betrieb einrichten

Öffnen Sie **INE-Einrichtung** (`/ine-setup`). Geben Sie die **NOrden** und das Passwort ein, klicken Sie auf **IRIA-Verbindung testen** und tragen Sie Adresse, Kapazität, Betriebstyp und Kategorie ein. Die Betriebsdaten geben Sie einmalig ein. Das Passwort ändert sich: Verwenden Sie das aus der neuesten INE-Nachricht. Es wird verschlüsselt gespeichert.

::screenshot{src="/images/blog/demo/en/ine-establishment-setup.webp" alt="INE-Einrichtung, Seite Betrieb in Hotelier Tools: Hinweis auf Schreibschutz in der Demo, Karte IRIA-Zugang mit Feld NOrden, verdecktem verschlüsselt gespeichertem IRIA-Passwort und Schaltfläche IRIA-Verbindung testen, darunter die Betriebsdaten mit Firmennamen und Adresse" caption="IRIA-Zugang und Betriebsdaten." path="/ine-setup"}
::

### 2. Den Bericht ab dem 1. des Monats erstellen

Öffnen Sie **Gästeherkunft** (`/reports/guest-origins`). Wählen Sie den Zeitraum vom **1. des Monats bis zum letzten vom INE angeforderten Tag** und klicken Sie auf **Bericht erstellen**. Fordert die E-Mail den 18. bis 24. Januar an, läuft der Bericht vom 1. bis zum 24. **Referenzwoche (aus der INE-E-Mail)** übernimmt die Tage aus der E-Mail, also den 18. bis 24.

Ist das Postfach, in dem die INE-E-Mails ankommen, mit dem Posteingang von Hotelier Tools (Alpha) verbunden, sehen Sie die Aufforderung mit einer Schaltfläche **Bericht erstellen**, die bereits den richtigen Zeitraum einstellt.

::screenshot{src="/images/blog/demo/en/ine-guest-origins-by-origin.webp" alt="Tab Nach Gästeherkunft des Berichts Gästeherkunft: Ankünfte und Übernachtungen für jede Nacht vom 27.9. bis 3.10., gruppiert unter Andere Länder (Irlanda, Países Bajos und Reino Unido, auf Spanisch benannt) und Fehlend/Unbekannt für Gäste ohne spanische Provinz, über dem Beginn der Karte für die INE-Übermittlung" caption="Ankünfte und Nächte nach Herkunft in der Demo, mit separat aufgeführten Gästen ohne Provinz. Das ist eine Beispielwoche: Für die Meldung an das INE beginnt der Bericht am 1. des Monats." path="/reports/guest-origins"}
::

### 3. Gäste ohne Herkunft korrigieren

Der Tab **Datenqualität** listet Buchungen ohne Land oder Provinz auf. Korrigieren Sie sie in Little Hotelier und klicken Sie in der jeweiligen Zeile auf **Aktualisieren**. Sie müssen nicht den ganzen Bericht neu erstellen.

### 4. Validieren, prüfen und senden

Füllen Sie unter **Beschäftigtes Personal im Zeitraum** die Felder **Unbezahlt (Inhaber)**, **Bezahlt, unbefristet (Vollzeitäquivalent)** und **Bezahlt, befristet** aus. Klicken Sie auf **Für das INE validieren** und dann auf **XML-Vorschau**, um zu sehen, was gesendet wird. **An das INE senden** übermittelt den Bericht an IRIA. Es gibt kein Zurück: Ein gesendeter Bericht ist gesperrt.

### 5. Die Eingangsbestätigung aufbewahren

Die Eingangsbestätigung des INE (*justificante*) wird beim Bericht gespeichert. **Gespeicherte Berichte** (`/reports/list`) zeigt jeden Bericht mit Zeitraum und Status an.

::demo-cta{path="/reports/guest-origins"}
::

Die Demo ist ein erfundenes Hotel, und von dort wird nichts an das INE gesendet. Geben Sie dort nicht Ihr IRIA-Passwort ein.

## Warum lehnt das INE eine XML-Datei mit nur einer Woche ab?

Weil es den Monat von Anfang an erwartet. Das INE erklärt, dass der Fragebogen sieben Tage erfasst, und fügt hinzu: „Die XML-Datei erfasst Informationen über jeden Tag des Monats“. Außerdem heißt es, die XML-Datei werde beim Senden validiert und bei Fehlern nicht geladen ([INE-Methodikbericht, Abschnitt 18](https://www.ine.es/dynt3/metadatos/en/RespuestaPrint.htm?oper=238)).

Eine dieser Prüfungen ist einfache Rezeptionsarithmetik: Die Übernachtungen von heute Nacht sind die von gestern Nacht plus Ankünfte minus Abreisen. Am Beispiel des erfundenen Hostal Mirador:

| Tag | Anreisen | Abreisen | Übernachtungen |
|---|---|---|---|
| 17. Januar | 2 | 1 | 10 |
| 18. Januar | 4 | 3 | 11 |
| 19. Januar | 1 | 5 | 7 |

Der 18. geht auf: 10 + 4 − 3 = 11. Beginnt die Datei erst am 18., fehlt der 17. und zählt als null: 0 + 4 − 3 = 1, während Sie 11 melden. Abgelehnt, obwohl Ihre Zahlen stimmen.

Deshalb erstellt Hotelier Tools die Datei vom 1. des Monats bis zum letzten angeforderten Tag. Alles nach diesem Tag bleibt außen vor. Ist Ihr Bericht kürzer, bietet das Programm **Bericht vom 1. des Monats bis zum Ende dieser Daten erstellen** an.

Und noch etwas, das Sie wissen sollten: Das INE hat bereits einen Wochenfragebogen angenommen, der mit Hotelier Tools über das IRIA-Webformular gesendet wurde. Für eine XML-Datei, die am letzten angeforderten Tag endet, haben wir noch keine Eingangsbestätigung. Diese Datei besteht die obige Summenprüfung, aber falls IRIA sie ablehnt, tragen Sie die Zahlen für die angeforderten Tage im Webformular ein.

Weitere Ablehnungsgründe, zusammengetragen von den Entwicklern eines Open-Source-Hotelsystems ([commitsun/pms, Pull Request 233](https://github.com/commitsun/pms/pull/233)): die Verwendung des Hotelfragebogens für Ferienwohnungen, Zeiträume über zwei Monate hinweg, nicht gemeldete Zustell- oder Kinderbetten und ein Gast aus einem Land ohne Standardcode.

## Wann ist der Bericht bereit zum Senden?

Wenn der Zeitraum vorbei ist und jede Buchung geklärt ist. Oben im Bericht sehen Sie **Bereit zum Senden an das INE** oder **Noch nicht bereit zum Senden**, samt Begründung. All das muss erfüllt sein:

- Der letzte angeforderte Tag ist vorbei. Bei einer Aufforderung für den 18. bis 24. Januar also ab dem 25.
- Die Daten wurden nach diesem Tag ausgelesen. Falls nicht, klicken Sie auf **Bericht aktualisieren**.
- Keine vergangene Anreise ist noch ohne Check-in, und keine vergangene Abreise ohne Check-out.
- Keine Buchung ist noch vorläufig (unbestätigt).
- Jeder Aufenthalt hat ein Zimmer, ein Land und, wo nötig, eine Provinz.

Solange noch etwas fehlt, ist **An das INE senden** gesperrt. **Trotzdem senden** erscheint nur, wenn die Frist bald abläuft oder nicht bekannt ist. Nutzen Sie es nur, wenn Sie sich bei den Zahlen sicher sind, denn was gesendet ist, lässt sich nicht mehr korrigieren.

### Und der Gast, der nie gekommen ist?

Seine Buchung bleibt in Little Hotelier auf „Confirmed“, genau wie die von jemandem, der da war und nie eingecheckt wurde. Der Bericht kann beides nicht unterscheiden und fragt Sie deshalb.

- **Er ist nicht gekommen:** Klicken Sie neben der Buchung auf **Nicht angereist** und bestätigen Sie mit **Gast nicht angereist**. Die Zahlen ändern sich nicht, weil er nicht mitgezählt wurde. Das wird mit Ihrem Namen protokolliert und lässt sich rückgängig machen. Sie können die Buchung gegebenenfalls auch in Little Hotelier stornieren.
- **Er war da:** Markieren Sie Check-in und Check-out in Little Hotelier und aktualisieren Sie den Bericht. Er zählt am Tag seiner Anreise, auch wenn Sie es erst nachträglich eintragen.

Damit sich solche Fälle nicht ansammeln, gehen Sie jeden Abend die Anreisen durch: [Was passiert, wenn Sie vergessen, den Check-in zu markieren](/blog/forgotten-check-in-little-hotelier).

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) oder zuerst die [offene Demo](https://demo.hotelier.tools) ansehen, für die keine Anmeldung nötig ist.

## Zusammenfassung

- Die INE-Erhebung ist verpflichtend, sobald das INE Ihren Betrieb auswählt, und Bußgelder reichen bis 30.050,61 € bei falschen Angaben.
- Land für jeden Gast; Provinz für Gäste mit Wohnsitz in Spanien. Tragen Sie beides in Little Hotelier ein, idealerweise beim Check-in, mit dem kostenlosen [Provinz-Skript](/tools/ui/easy-save-province-country).
- Im IRIA-Formular tippen Sie die angeforderten Tage ein. Die XML-Datei läuft ab dem 1. des Monats.
- Senden Sie den Bericht, wenn der Zeitraum vorbei ist und jede Buchung geklärt ist – auch die des Gastes, der nie gekommen ist.
- [Die INE-Berichte von Hotelier Tools](/tools/bot/ine-reports) erstellen und validieren den Bericht, senden ihn auf Ihren Wunsch über IRIA und bewahren die Eingangsbestätigungen auf. Hotelier Tools ist unabhängig: Es ist weder mit SiteMinder, Little Hotelier oder dem INE verbunden noch von ihnen empfohlen.

Informationen zu polizeilichen Gästemeldungen und den Vorschriften anderer Länder finden Sie unter [Regeln zur Gästeregistrierung nach Land](/blog/guest-registration-rules-by-country).
