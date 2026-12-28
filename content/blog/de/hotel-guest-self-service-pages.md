---
title: "Wenn der Gast es selbst macht: Rechnungsdaten, Check-in und Warteliste vom Handy"
seoTitle: "Gästeportal für kleine Hotels: vier Self-Service-Seiten"
description: "Little Hotelier liefert die Buchungsseite. Diese vier Seiten ergänzen Warteliste, Rechnungsdaten, Online-Check-in und ein Gästeportal."
date: 2026-12-28
category: guests
tags: [self-service, gästeportal, online-check-in, rechnung, warteliste, little hotelier]
keywords: [gästeportal kleines hotel, hotel self service gäste, self service seite hotel, rechnungsdaten formular hotel, online check-in pension, hotel warteliste online, little hotelier gästeportal]
feature: waitlist
demoPath: /waitlist/hotel-demo-sol
cover: /images/blog/demo/en/guest-invoice-links-invite.webp
coverAlt: "Einstellungen für Gästelinks in Hotelier Tools: Die Einladung wird am Abreisetag um 11:00 Uhr per E-Mail gesendet, rechts zeigt die Vorschau das Rechnungsdaten-Formular von Hotel Demo Sol"
faq:
  - q: "Was ist ein Gästeportal für Hotels?"
    a: "Eine Seite Ihrer Unterkunft, auf der Gäste selbst anfordern, was sie brauchen. In Hotelier Tools bietet sie bis zu vier Funktionen: den Link für die Rechnung, den Link für den Check-in, die Warteliste und Ihre Buchungsseite. Sie zeigt die Buchung nicht an, und man kann darüber weder bezahlen noch stornieren."
  - q: "Kann Little Hotelier das nicht schon selbst?"
    a: "Little Hotelier bietet Ihnen die Buchungsseite und in Guest Engagement eigene Check-in-Formulare; fragen Sie nach, ob Ihr Tarif diese enthält. Wenn Sie diesen Check-in bereits nutzen, lassen Sie den von Hotelier Tools ausgeschaltet und aktivieren Sie nur die Seiten, die Ihnen fehlen."
  - q: "Müssen Gäste eine App installieren oder ein Konto anlegen?"
    a: "Nein. Es sind Webseiten, die sich auf dem Handy oder Computer öffnen. Auf einigen bestätigt der Gast seine Identität mit seinem Nachnamen oder der Buchungsnummer."
  - q: "Sind diese Seiten standardmäßig eingeschaltet?"
    a: "Nein, keine davon. Die Warteliste und das Rechnungsformular sind in der Beta-Phase, Online-Check-in und Gästeportal in der Alpha-Phase. Sie schalten jede Seite einzeln ein und können es auch bei einer einzigen belassen."
  - q: "In welchen Sprachen gibt es die Seiten?"
    a: "Spanisch, Englisch, Französisch, Deutsch, Italienisch, Portugiesisch, Indonesisch und Thailändisch. Selbst geschriebene Texte werden nicht automatisch übersetzt."
  - q: "Kann ich diese Seiten in meine Website einbinden?"
    a: "Nur die Warteliste lässt sich per kopiertem Code-Schnipsel in eine andere Website einbetten. Die übrigen öffnen sich über einen Link, den Sie auf einen Button, in eine E-Mail oder auf eine Karte setzen können."
---

Wenn Sie Little Hotelier nutzen, haben Sie bereits die Seite, auf der Gäste buchen. Hotelier Tools gibt ihnen vier weitere an die Hand, damit sie auf dem eigenen Handy erledigen, was sonst an der Rezeption landet: Rechnungsdaten, Check-in, die Warteliste und ein Portal, das alles zusammenführt.

Sie laufen auf Basis Ihres Little-Hotelier-Kontos und **sind alle standardmäßig ausgeschaltet**. Sie können eine einzige einschalten und den Rest für später aufheben.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools ist weder mit SiteMinder noch mit Little Hotelier verbunden noch von ihnen empfohlen. Es verbindet sich mit den eigenen Little-Hotelier-Zugangsdaten Ihres Hotels.
::

## Das Problem: Fragen, die nur der Gast beantworten kann

Manche Daten haben Sie nicht und bekommen sie erst, wenn jemand sie Ihnen nennt: die Steuernummer der Firma (in Spanien die CIF), die Passnummer, welche Termine passen würden. Am Empfang nachzufragen bedeutet eine Warteschlange. Per E-Mail nachzufragen bedeutet drei Nachrichten hin und her.

Heute läuft das meist mit einem bunten Mix:

- Ein Zettel an der Rezeption für Rechnungsdaten, in Arztschrift.
- Eine E-Mail-Vorlage, die jemand kopiert, einfügt und manchmal vergisst abzuschicken.
- Ein Notizbuch mit Leuten, die nach August gefragt haben.
- Das Check-in-Formular von Little Hotelier (Guest Engagement), falls Ihr Tarif es enthält und Sie es aktiviert haben.

All das funktioniert. Das Problem ist, dass jeder einzelne Schritt über Ihren Tisch geht.

## Die vier Seiten

| Seite | Wofür sie da ist | Wie der Gast hinkommt | Status |
|---|---|---|---|
| **Rechnungsformular** | Firma, Steuer- oder Ausweisnummer (in Spanien CIF oder DNI) und Adresse eintragen | Ein persönlicher Link, per E-Mail gesendet oder kopiert | Beta |
| **Online-Check-in** | Die Daten jedes Reisenden vor der Anreise erfassen | Ein persönlicher Link, per E-Mail gesendet oder kopiert | Alpha |
| **Warteliste** | Sich benachrichtigen lassen, wenn ein Zimmer frei wird | Eine öffentliche Adresse oder direkt auf Ihrer Website | Beta |
| **Gästeportal** | Die anderen drei Seiten und Ihre Buchungsseite an einem Ort | Eine feste, öffentliche Adresse | Alpha |

Im Menü von Hotelier Tools liegen sie gemeinsam unter **Gäste-Selfservice**. Keine davon braucht künstliche Intelligenz. Und sie teilen sich Design, Kontaktdaten und Sprachen: Sie richten das einmal ein.

## Rechnungsformular: Die Steuernummer tippt ein, wer sie kennt

**Wo:** **Rechnung bei Abreise > Einstellungen für Gästelinks** (`/invoice-on-leave/links/settings`).

1. Schalten Sie **Gästelinks** ein.
2. Für eine einzelne Buchung gehen Sie zu **Gästelinks** (`/invoice-on-leave/links`), klicken auf **Neuer Link** und wählen **Erstellen und an den Gast senden** oder **Link erstellen und kopieren**.
3. Damit Sie das nicht mehr von Hand tun müssen, schalten Sie unter **Alle Gäste einladen** die Option **Einladung automatisch senden** ein. Standardmäßig geht sie am Abreisetag um 11:00 Uhr per E-Mail raus, einmal pro Aufenthalt.

Der Gast sieht ein kurzes Formular: Firma, Ausweisdokument, Adresse und Rechnungssprache. Seine E-Mail-Adresse oder Telefonnummer kann er nicht ändern.

Was passiert mit seinen Eingaben? Standardmäßig landen sie direkt in Little Hotelier, wenn sie nur **Lücken füllen**. Wenn sie **etwas ändern, das schon eingetragen war**, warten sie auf Ihre Freigabe. Sie können auch **Alles prüfen** wählen.

::callout{type="note" title="Gespeicherte Daten sind noch keine ausgestellte Rechnung"}
Das Formular sammelt die Daten. Damit die Rechnung am Abreisetag von selbst rausgeht, brauchen Sie zusätzlich die Aufgabe **Rechnung bei Abreise**. Und niemand prüft die Steuernummer beim Finanzamt (in Spanien Hacienda): Vertippt sich der Gast bei einer Ziffer, steht sie falsch drin.
::

Die vollständige Anleitung finden Sie unter [Rechnungen auf einen Firmennamen](/blog/invoice-in-company-name).

## Online-Check-in: Die Daten kommen vor dem Koffer an

**Wo:** **Gästeregister > Registereinstellungen** (`/guest-register/settings`), der Schalter **Online-Check-in**.

Der Gast erhält seinen Link, bestätigt seine Identität, scannt seinen Ausweis mit der Kamera oder tippt die Daten ein, fügt Mitreisende hinzu und schickt alles ab. Das Foto wird direkt auf dem eigenen Handy ausgelesen und nicht hochgeladen – es sei denn, Sie bieten ein optionales Kästchen zur Verbesserung des Scanners an und der Gast kreuzt es an. Sie sehen eine Liste, wer fertig ist und wer noch fehlt.

Für Hotels in Spanien dienen diese Daten dazu, den *parte de viajeros* (die Reisendenmeldung) für SES.Hospedajes, das System des Innenministeriums, vorzubereiten. Standardmäßig geht keine Meldung raus, bevor nicht ein Mensch auf den Button drückt. Dies ist der neueste Bereich: Er startet in der Testumgebung, weil damit noch keine echte Meldung versendet wurde.

Wenn Sie den Check-in bereits mit Little Hotelier oder Chekin erledigen, brauchen Sie keinen zweiten. Zwei Formulare für denselben Gast sind eins zu viel. Mehr dazu unter [Online-Check-in mit Little Hotelier](/blog/online-check-in-links-little-hotelier).

## Warteliste: Für die Termine, die heute ausgebucht sind

**Wo:** **Verfügbarkeits-Warteliste > Öffentliche Seite** (`/availability-watch/public`).

1. Schalten Sie **Seite geöffnet** ein.
2. Wählen Sie **Jeder künftige Aufenthalt** oder **Nur Aufenthalte innerhalb dieser Daten**. Die zweite Option ist besonders praktisch für August oder Ostern.
3. Speichern Sie und klicken Sie auf **Link kopieren**.

Hotelier Tools muss Ihre Little-Hotelier-Buchungsseite kennen: Daher kommen die Adresse der Seite und der Preis, den der Gast sieht. Zeigt die Seite an, dass sie noch keine Adresse hat, prüfen Sie Ihre Little-Hotelier-Anmeldung unter **Zugangsdaten**.

Der Gast wählt Termine und hinterlässt seine E-Mail-Adresse. Sind diese Nächte **bereits buchbar**, setzt die Seite ihn nicht auf die Liste: Sie zeigt den Preis Ihrer Website und den Button **Jetzt buchen**. Sind die Nächte voll, bestätigt der Gast seine E-Mail-Adresse und kommt auf die Liste.

Standardmäßig prüft die App die Verfügbarkeit alle 3 Stunden. Sobald jede angefragte Nacht frei ist, schreibt sie ihm einmal und schickt den Buchungslink mit. **Sie reserviert das Zimmer nicht und hält keine Reihenfolge ein**: Sie benachrichtigt alle, auf deren Anfrage das Zimmer passt, und wer zuerst bucht, bekommt es.

Sie ist die einzige der vier Seiten, die sich direkt in Ihre Website einbinden lässt: Unter **Teilen und einbetten** (`/availability-watch/embed`) erhalten Sie den Link und den Code.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="Die Seite Teilen und einbetten der Warteliste: optionale Felder zum Vorbelegen des Links (Nächte, Zimmer, Erwachsene, Kinder, Zimmertyp, Sprache und Aktionscode) und darunter der öffentliche Demo-Link mit dem Button Link kopieren" caption="Der Link kann bereits den Zeitraum des langen Wochenendes enthalten, das Sie füllen möchten." path="/availability-watch/embed"}
::

::demo-cta{path="/waitlist/hotel-demo-sol"}
::

Mehr Details finden Sie unter [Die Warteliste für August, Ostern und lange Wochenenden](/blog/hotel-waitlist-august-easter-long-weekends).

## Gästeportal: Eine Adresse für alles

**Wo:** **Gästeportal** (`/settings/guest-portal`).

Rechnungs- und Check-in-Links sind persönlich: einer pro Buchung. Man kann sie nicht auf eine Karte drucken. Genau dafür gibt es das Portal mit einer festen Adresse wie `…/p/example-hotel`.

1. Geben Sie die **Adresse der Seite** ein: 3 bis 40 Buchstaben, Ziffern und Bindestriche.
2. Haken Sie unter **Was die Seite anbietet** an, was Sie möchten: **Meine Rechnung**, **Online-Check-in**, **Auf die Warteliste** und **Direkt buchen**.
3. Schalten Sie **Seite ist an** ein, speichern Sie und klicken Sie auf **Adresse kopieren**.

Ein Button erscheint nur, wenn die jeweilige Funktion bereits aktiv ist. Haben Sie den Check-in nicht eingeschaltet, taucht er dort auch nicht auf.

Für Rechnung und Check-in gibt der Gast seine **Buchungsnummer** und seinen **Nachnamen** ein. Niemals seine E-Mail-Adresse. Passen die Angaben, geht der Link an die Adresse, die bereits in der Buchung steht. Die Seite gibt immer dieselbe Antwort, egal ob die Buchung existiert oder nicht: „Prüfen Sie Ihre E-Mail. Finden wir diese Buchung, senden wir den Link an die darin hinterlegte Adresse.“ So kann niemand darüber herausfinden, wer in Ihrem Hotel übernachtet.

### Was das Portal nicht tut

- **Es zeigt die Buchung nicht an** und erlaubt niemandem, sie zu ändern, zu stornieren oder zu bezahlen.
- **Es sendet keinen zweiten Link.** Hat dieser Aufenthalt bereits einen bekommen, geht kein weiterer raus, und der Gast sieht dieselbe Meldung wie immer. In Ihrer Liste **Anfragen** steht er als **Schon gesendet**, und es liegt bei Ihnen, einen neuen Link zu schicken. Das passiert zum Beispiel bei jemandem, der am Abreisetag schon die automatische Einladung bekommen hat.
- **Ohne E-Mail-Adresse in der Buchung kommt nichts an.** Auch das sehen Sie unter **Anfragen**.
- **Es erstellt keinen QR-Code.** Es liefert Ihnen die Adresse, und den Code können Sie mit jedem beliebigen Generator erzeugen. Ändern Sie die Adresse später, funktioniert der gedruckte Code nicht mehr.

## Ihre Farben und Ihre Daten auf allen vier Seiten

Eine Seite, die nicht nach Ihrem Hotel aussieht, macht Gäste misstrauisch – und zwar zu Recht. In **Einstellungen der öffentlichen Seiten** (`/settings/guest-profile`) legen Sie einmal fest:

- **Das Design.** Sieben Designs: Klassisch, Nordisch, Küste, Historisch, Plaza, Mitternacht und **Wie meine Buchungsseite**, das nach dem Import die Farben Ihrer Buchungsseite übernimmt.
- **Die Kontaktdaten.** Name, Adresse, Telefon und E-Mail – genau so, wie der Gast sie sieht.
- **Öffnungszeiten und Karte.**

Unter **Vorschau für Gäste** (`/settings/guest-profile/preview`) können Sie Rechnungsformular, Check-in und Warteliste in Ihrem Design in Handy- und Computergröße öffnen. Schauen Sie es sich an, bevor Sie den ersten Link verschicken.

Die Seiten gibt es in acht Sprachen. Alles, was Sie selbst schreiben – etwa eine Begrüßung –, wird nicht automatisch für Sie übersetzt.

## Was Sie abfragen und wie der Link geschützt ist

Ein persönlicher Link ist ein Schlüssel. Das sind die Schutzmechanismen – und was bei Ihnen liegt:

| | Rechnungsformular | Online-Check-in |
|---|---|---|
| Fragt er nach der Identität? | Ja, bei mehrfach nutzbaren Links; bei Einmal-Links, wenn Sie es einschalten | Ja, standardmäßig |
| Falsche Antworten | Bei der fünften wird der Link gesperrt | Bei der fünften wird der Link gesperrt |
| Funktionieren zwei Links gleichzeitig für eine Buchung? | Nein: Der neue macht den alten ungültig | Nein: Der neue macht den alten ungültig |

Fragen Sie nur ab, was Sie wirklich brauchen. Für eine Rechnung benötigen Sie nicht die Reisepässe der Kinder. Und prüfen Sie die Datenschutzhinweise auf jeder Seite: Ihre Unterkunft ist für diese Daten verantwortlich. Es gibt nur eine Ausnahme: Für die Fotos, die über das optionale Scanner-Kästchen eingehen, ist Hotelier Tools verantwortlich.

## Beispiel: ein Freitag mit allen vier Seiten aktiv

Das Beispielhotel hat 14 Zimmer und eine Person an der Rezeption.

- **11:00 Uhr.** Nuria Prat ist gerade abgereist: drei Nächte, 267,00 €. Sie bekommt die Einladung und tippt noch im Taxi Firmennamen und CIF (spanische Steuernummer) ein. Diese Felder waren leer, also landen die Angaben direkt in der Buchung.
- **12:30 Uhr.** Tom Becker reist am Montag an und hat den Online-Check-in für seine vierköpfige Gruppe schon erledigt. Im **Gästeregister** steht **Check-in erhalten**.
- **16:00 Uhr.** Ein Paar möchte an Ostern kommen, aber das Hotel ist ausgebucht. Die beiden tragen sich über die Hotel-Website auf die Warteliste ein. Am Samstag wird ein Zimmer für alle diese Nächte frei, und bei der nächsten Prüfung erhalten sie die Benachrichtigung mit dem Buchungslink.
- **19:00 Uhr.** Iván Soto bleibt bis Sonntag und sieht im Zimmer die Karte mit der Adresse des Portals. Er möchte die Rechnung schon geklärt haben. Er gibt seine Buchungsnummer und seinen Nachnamen ein und bekommt den Link an die E-Mail-Adresse aus der Buchung.

An der Rezeption gibt es immer noch zu tun: Toms Ausweisdaten prüfen und schauen, ob Nurias CIF plausibel aussieht. Was sie nicht mehr tut, ist alles abzutippen.

## Womit anfangen?

Eins nach dem anderen. Diese Reihenfolge ist meistens sinnvoll:

1. **Wenn Sie Rechnungen an Firmen ausstellen**, das Rechnungsformular. Es hilft ab dem ersten Check-out.
2. **Wenn Sie in der Saison ausgebucht sind**, die Warteliste. Pflegen Sie zuerst die Preise und Verfügbarkeiten für diese Termine in Little Hotelier ein.
3. **Wenn sich bei der Anreise Schlangen bilden**, den Online-Check-in. Er ist in der Alpha-Phase: Testen Sie ihn zuerst mit einigen wenigen Buchungen.
4. **Das Portal ganz zum Schluss.** Ohne die anderen aktivierten Seiten hat es kaum etwas anzubieten.

Testen Sie jede Seite so, als wären Sie der Gast. Wenn Sie sie auf dem Handy nicht auf Anhieb verstehen, verstehen Ihre Gäste sie auch nicht.

## Zusammenfassung

- Little Hotelier liefert die Buchungsseite. Hotelier Tools ergänzt Rechnungsdaten, Check-in, eine Warteliste und ein Portal, das alles zusammenführt.
- Alle Seiten sind standardmäßig ausgeschaltet. Warteliste und Rechnungsformular sind in der Beta-Phase, Check-in und Portal in der Alpha-Phase.
- Das Portal fragt nie nach einer E-Mail-Adresse und verrät nicht, ob eine Buchung existiert. Der Link geht an die E-Mail-Adresse aus der Buchung.
- Die Warteliste benachrichtigt Gäste, sie bucht nicht. Das Formular speichert Daten, es stellt keine Rechnung aus.
- Wenn Sie bereits den Check-in von Little Hotelier oder Chekin nutzen, schalten Sie keinen weiteren ein.

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder schauen Sie sich zuerst ohne Anmeldung die [offene Demo](https://demo.hotelier.tools) an.
