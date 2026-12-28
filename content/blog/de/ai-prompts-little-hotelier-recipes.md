---
title: "Ein Tag an der Rezeption mit KI und Little Hotelier: 25 Prompts zum Kopieren"
seoTitle: "25 KI-Prompts für Little Hotelier im Hotelalltag (2027)"
description: "KI-Prompts für Little Hotelier zum Kopieren: Anreisen, Zahlungen, Rechnungen, Preise mit Claude oder ChatGPT – und was die KI ändern kann und was nicht."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ki, prompts, mcp, claude, chatgpt, little hotelier, rezeption, hotelbetrieb, umsatz]
keywords: [little hotelier prompts, ki prompts hotel rezeption, claude prompts hotelmanagement, chatgpt prompts hotel, hotel ki prompt beispiele, little hotelier ki assistent fragen, hotelbetrieb prompts mcp, little hotelier mit ki steuern, hotel revenue prompts ki]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Startbildschirm des KI-Assistenten in Hotelier Tools mit vorgeschlagenen Fragen: aktuelle Preise, heutige Reservierungen, Reservierungen dieser Woche, eine Reservierung suchen und Konversationen, die eine Antwort brauchen"
faq:
  - q: "Ändern diese Prompts etwas in Little Hotelier?"
    a: "Nein. Alle 25 fragen nur nach Informationen, einem Entwurf oder einem Vorschlag. Wenn Sie Ihrer KI allerdings Vollzugriff geben und sie um eine Änderung bitten, wird das Tool ausgeführt, sobald die KI es aufruft: Außerhalb des Hotelier-Tools-Dashboards zeigen wir keine Bestätigungskarte an. Verbinden Sie die KI mit Nur lesen, dann kann sie nichts ändern."
  - q: "Welche KI-App brauche ich?"
    a: "Jede App, in der Sie einen eigenen MCP-Server hinzufügen und mit Hotelier Tools verbinden können. Wir haben Schritt-für-Schritt-Anleitungen für Claude und ChatGPT sowie eine weitere für Codex, Grok und Antigravity auf Basis ihrer offiziellen Dokumentation. Was die jeweilige App kann, hängt von Ihrem Tarif beim Anbieter ab."
  - q: "Warum stimmt die Antwort nicht mit dem Dashboard überein?"
    a: "Fast immer wegen des Zeitraums oder der Filter. Bitten Sie die KI anzugeben, welchen Zeitraum und welche Filter sie verwendet hat, und vergleichen Sie genau dasselbe im Dashboard, bevor Sie der Zahl vertrauen."
  - q: "Kann die KI eine Rechnung versenden oder Geld erstatten?"
    a: "Nicht über eine externe KI wie Claude oder ChatGPT. Rechnungen ausstellen und erneut senden, Geld erstatten, Zahlungslinks erstellen, Gästen aus dem Posteingang antworten und den INE-Belegungsbericht einreichen (für Hotels in Spanien) sind standardmäßig gesperrt. Das erledigt ein Mensch im Dashboard oder in Little Hotelier."
  - q: "Kann meine Rezeption diese Prompts nutzen?"
    a: "Standardmäßig können nur Inhaber, Administrator und Manager eine externe KI verbinden. Die Rolle Rezeption hat keinen API-Zugriff. Die KI sieht und tut nie mehr als die Person, die sie verbunden hat."
---

Wenn Ihr Hotel, Ihre Pension oder Ihr B&B mit Little Hotelier arbeitet, können Sie Claude, ChatGPT oder eine andere KI fragen, wer heute anreist, wer noch etwas offen hat und welche Rechnung hängt – und sie antwortet direkt aus Ihren eigenen Little-Hotelier-Daten. Dafür verbinden Sie die KI mit Hotelier Tools, einem unabhängigen Dashboard für Little-Hotelier-Betriebe, und tippen Sätze wie die auf dieser Seite ein.

Hier finden Sie einen ganzen Tag an der Rezeption, 25 Prompts zum Kopieren und eine klare Übersicht darüber, was die KI ändern darf und was nicht. Ein „Prompt“ ist schlicht der Satz, den Sie ihr schreiben. Mehr steckt nicht dahinter.

## Das Problem: Die Antwort ist da, aber Sie müssen sie selbst heraussuchen

Es ist acht Uhr morgens, zwei Gäste stehen am Tresen und am Telefon fragt jemand, ob das Zimmer schon fertig ist. Alles steht in Little Hotelier. Von Hand öffnen Sie die heutigen Anreisen, klicken in jede einzelne Buchung und prüfen Zimmer, offenen Betrag und Rechnungsdaten. Bei drei Anreisen geht das. Bei vierzehn wird es hektisch.

Natürlich könnten Sie die Anreiseliste jeden Morgen in ChatGPT kopieren, aber dann spielen Sie selbst den Boten. Verbinden Sie die KI direkt, liest sie die Daten selbst aus – und Sie stellen einfach Ihre Frage.

## Starten Sie mit Nur lesen

Vor dem ersten Prompt müssen Sie Ihre KI verbinden. Folgen Sie der Anleitung für Ihr Programm:

- [Claude mit Little Hotelier verbinden](/blog/connect-claude-to-little-hotelier)
- [ChatGPT mit Little Hotelier verbinden](/blog/connect-chatgpt-to-little-hotelier)
- [Gemini, Grok oder Codex mit Little Hotelier verbinden](/blog/connect-gemini-grok-codex-to-little-hotelier)
- [Claude Code, Cursor und VS Code](/blog/little-hotelier-mcp-claude-code-cursor-vscode), falls Sie im Terminal zu Hause sind

Bei der Anmeldung landen alle auf derselben Seite in Hotelier Tools: **MCP-Zugriff autorisieren**. Dort legen Sie fest (bei einem API-Schlüssel treffen Sie beim Erstellen dieselbe Auswahl):

1. Setzen Sie unter **Was er darf** den Haken bei **Nur lesen**. Zu Beginn ist **Vollzugriff** ausgewählt.
2. Wählen Sie unter **Läuft ab nach** 30, 90, 180 oder 365 Tage.
3. Klicken Sie auf **Zugriff erlauben**.

Mit Nur lesen sieht die KI genau das, was Ihre Rolle sieht, und ändert nichts. Die 25 Prompts weiter unten sind genau dafür geschrieben. Wenn Sie die Antworten eine Weile geprüft haben, entscheiden Sie, ob Sie mehr brauchen. Diese Einstellung lässt sich nachträglich nicht ändern: Für Vollzugriff legen Sie eine neue Verbindung an und trennen die alte unter **API & MCP → API-Schlüssel** (`/developer/api-keys`) mit **Widerrufen**.

Die Anbindung einer externen KI ist noch in der Beta-Phase.

## Ein Tag an der Rezeption mit Ihrer KI

Die Namen und Beträge in den Beispielen sind erfunden.

### Morgens: die Anreisen

::prompt{label="8:00"}
Geh über Hotelier Tools die heutigen Anreisen durch. Nenne mir zuerst, wer noch kein Zimmer hat, wer noch Geld schuldet und bei wem eine Angabe für die Rechnung fehlt. Zum Schluss sag mir, bei wie vielen Anreisen alles vollständig ist.
::

Eine hilfreiche Antwort sieht in etwa so aus – hier für eine fiktive Pension mit acht Anreisen:

| Was fehlt | Wer | Was Sie tun |
|---|---|---|
| Zimmer | Chloé Martin, 2 Nächte | In Little Hotelier zuweisen |
| Zahlung über 94 € | Andrés Molina, 1 Nacht | Bei Anreise kassieren |
| Firmen-Steuernummer (NIF, in Spanien) | Lucía Ferrer, 3 Nächte | Beim Check-in erfragen |
| Nichts | Die anderen 5 Anreisen | Frühstücken gehen |

Drei Dinge zu klären, statt acht Buchungen zu öffnen. Vergleichen Sie das Ergebnis die ersten Male mit den **Tageslisten** (`/daily`).

### Mittags: Abreisen und Rechnungen

::prompt{label="12:00"}
Welche der heutigen Abreisen haben noch einen offenen Betrag? Und für welche kann noch keine Rechnung ausgestellt werden? Nenne mir für jede genau die Angabe, die fehlt.
::

Die KI sagt Ihnen, was fehlt. Ausstellen kann sie die Rechnung nicht: Das erledigen Sie in Little Hotelier oder unter **Rechnungsdownload** (`/invoices`).

Wenn Lucía Ihnen ihre Firmendaten gibt, lassen Sie sie mit dem vergleichen, was bereits hinterlegt ist:

::prompt{label="Firmendaten"}
Vergleiche bei Buchung BDC-1234567890 die aktuellen Rechnungsdaten mit diesen Angaben: Reformas Arce, S. L., NIF B00000000, calle del Ejemplo 5, 28000 Madrid. Schreibe hier jeweils den aktuellen und den neuen Wert auf. Ändere nichts.
::

Mit Nur lesen schreibt die KI alles im Chat auf und Sie tragen die Daten in der Buchung ein. Mit Vollzugriff kann sie die Daten auf Ihren Wunsch hin selbst eintragen.

### Nachmittags: Nachrichten und Preise

::prompt{label="17:00"}
Welche Gästekonversationen sind ungelesen? Stelle die von Gästen, die heute oder morgen anreisen, nach oben. Fasse jede in einer Zeile zusammen und entwirf eine kurze Antwort in der Sprache des Gastes. Sende nichts ab.
::

Dafür muss Ihr Postfach mit dem **Posteingang** (`/messaging`) verbunden sein, der sich in der Alpha-Phase befindet. Sie prüfen den Entwurf und senden ihn von dort selbst ab.

::prompt{label="Am Telefon"}
Was kostet ein Doppelzimmer für 2 Personen auf unserer Website vom 12. bis 14. Februar 2027?
::

Das ist der Preis, den ein Gast auf Ihrer Little-Hotelier-Direktbuchungsseite zahlen würde – diese muss also aktiviert sein. Kann die KI ihn nicht auslesen, sollte sie das klar sagen: Geben Sie sich nicht mit einem „ungefähr“ zufrieden.

### Abends: die Übergabe

::prompt{label="22:00"}
Schreib mir die Übergabe in unter 150 Wörtern: Wer sollte heute anreisen und ist noch nicht eingecheckt, welche Zimmer werden morgen frei und wer reist morgen mit offenen Punkten an? Nenne mir auch, welche Tage du geprüft hast.
::

Der erste Punkt ist der wichtigste. Ein Gast, der längst in Zimmer 12 schläft, laut Little Hotelier aber nie angekommen ist, sorgt am nächsten Tag für Probleme. Mehr dazu lesen Sie in [Was passiert, wenn Sie vergessen, einen Gast einzuchecken](/blog/forgotten-check-in-little-hotelier).

::screenshot{src="/images/blog/demo/en/ai-chat-arrivals-this-week.webp" alt="KI-Assistent im Hotelier-Tools-Dashboard mit der Frage Welche Buchungen haben diese Woche Anreise? und einer Reservierungsliste mit Gastname, Reisedaten, Status und ob die Buchung bezahlt oder offen ist" caption="Das ist der KI-Chat im Dashboard, mit einer vorbereiteten Antwort und erfundenen Demodaten. Ihre externe KI zeigt die Antwort in ihrem eigenen Stil." path="/chat"}
::

## Was die KI ändern kann und was nicht

Das gilt für jede externe KI: Claude, ChatGPT, Codex, Grok oder welches Tool Sie nutzen.

| | Mit Nur lesen | Mit Vollzugriff |
|---|---|---|
| Buchungen, offene Beträge, Rechnungen, Preise und Probleme auslesen | Ja | Ja |
| Im Chat auflisten, was an einer Buchung geändert würde – mit altem und neuem Wert | Ja, als Text | Ja |
| Interne Notizen zu einer Buchung hinzufügen | Nein | Ja |
| Bestätigen, einchecken oder auschecken | Nein | Ja |
| Firma, Steuernummer oder Adresse in einer Buchung eintragen | Nein | Ja |
| Eine Buchung anlegen | Nein | Ja |
| Preise nach Little Hotelier schreiben | Nein | Ja |
| Verkauf auf einem Kanal sperren, bei verbundenem Channel Manager | Nein | Ja |

**Für jede externe KI standardmäßig gesperrt:** Geld erstatten, Rechnungen ausstellen oder erneut senden, Zahlungslinks erstellen, Gästen aus dem Posteingang antworten, den INE-Bericht einreichen (die amtliche Belegungserhebung für Hotels in Spanien) und jemanden ins Team einladen.

**Erledigen Sie diese Aufgaben immer direkt in Little Hotelier, weil es dafür kein eigenes Tool gibt:** stornieren, als No-Show markieren, Reisedaten ändern, einer bestehenden Buchung ein Zimmer zuweisen sowie E-Mail-Adresse oder Telefonnummer des Gastes ändern. Verlassen Sie sich darauf aber nicht wie auf eine Sperre: Mit Vollzugriff sieht Ihre KI auch technische Tools, die nicht prüfen, was Sie übergeben. Die eigentliche Sperre ist Nur lesen.

::callout{type="warning" title="Mit Vollzugriff fragen wir kein zweites Mal nach"}
Im **KI-Chat** des Dashboards (Beta) erscheint jede Änderung auf einer Karte **Bestätigung erforderlich** und wartet, bis Sie auf **Bestätigen und ausführen** klicken. Außerhalb des Dashboards gibt es diese Karte nicht: Ruft Ihre KI ein Schreib-Tool auf, wird es sofort ausgeführt. Lassen Sie die Bestätigung in Ihrer eigenen App eingeschaltet. Und denken Sie daran, dass manche Änderungen später eine E-Mail an den Gast auslösen – etwa wenn der Gast auf die Warteliste gesetzt oder für die [Rechnung beim Check-out](/blog/send-invoice-to-guest-at-checkout) vorgemerkt wird.
::

Möchten Sie Einstellungen, Preise oder Texte von der KI ändern lassen? Das verdient eine eigene Anleitung: [Little Hotelier mit Ihrer KI einrichten](/blog/configure-little-hotelier-with-ai).

## Die 25 Prompts, nach Themen sortiert

Ein guter Prompt enthält drei Dinge: den Zeitraum, was Sie sehen möchten und was die KI nicht tun darf. Unter jedem Prompt steht, was Sie kurz gegenprüfen sollten. Manche Fragen liefern nur dann eine Antwort, wenn Sie den jeweiligen Bereich von Hotelier Tools nutzen: Wettbewerberpreise, Eingangsrechnungen, automatische Prüfungen, Berichte, Zahlungslinks oder Kanalsperren.

### Rezeption

1. **Anreisen mit offenen Punkten.** „Liste die morgigen Anreisen auf. Sag mir zu jeder, ob ein Zimmer zugewiesen ist und ob noch ein Betrag offen ist. Stelle die Problemfälle nach oben.“
   *Prüfen: Das Datum in der Antwort ist wirklich das morgige.*

2. **Check-in vorbereiten.** „Welche Anreisen in den nächsten 3 Tagen haben noch kein Zimmer oder noch kein Ausweisdokument hinterlegt? Name und Datum.“
   *Prüfen: Die KI kennt nur das, was in der Buchung eingetragen ist.*

3. **Spätanreisen.** „Wer reist heute laut angegebener Ankunftszeit nach 20:00 Uhr an? Eine Zeile pro Buchung.“
   *Prüfen: Hat ein Gast keine Uhrzeit angegeben, steht er nicht auf der Liste.*

4. **Offene Beträge.** „Welche Buchungen mit Abreise in den nächsten 7 Tagen haben noch einen offenen Betrag? Rechne die Gesamtsumme zusammen.“
   *Prüfen: Es geht um den offenen Betrag in Little Hotelier, nicht um Ihr Bankkonto.*

5. **Zahlungserinnerung als Entwurf.** „Entwirf für die drei Buchungen mit dem höchsten offenen Betrag eine freundliche Erinnerung in der jeweiligen Sprache des Gastes. Sende nichts ab.“
   *Prüfen: Betrag und Name, bevor Sie den Text kopieren.*

### Verfügbarkeit und Verkauf

6. **Freie Termine.** „Zeig mir, wie viele Zimmer pro Kategorie vom 3. bis 7. März 2027 noch frei sind. Zimmerkategorien als Zeilen, Nächte als Spalten.“
   *Prüfen: Mit dem Kalender in Little Hotelier abgleichen.*

7. **Lückennächte.** „Welche einzelnen Nächte sind in den nächsten 30 Tagen zwischen zwei ausgebuchten Nächten frei? Nach Zimmerkategorie.“
   *Prüfen: Schauen Sie auf den Mindestaufenthalt, bevor Sie diese Nächte öffnen.*

8. **Gesperrte Kanäle.** „Auf welchen Kanälen ist der Verkauf in den nächsten 14 Tagen gesperrt? Zimmerkategorie, Kanal und Nächte.“
   *Prüfen: Dafür muss der Zugriff auf den Channel Manager verbunden sein.*

### Preise und Umsatz

9. **Vergleich mit Wettbewerbern.** „Vergleiche unsere Preise für die nächsten 14 Nächte mit den gespeicherten Wettbewerberpreisen. Sag mir auch, wann jeder Preis zuletzt ausgelesen wurde.“
   *Prüfen: Das sind keine Live-Preise, sondern nur der letzte Stand.*

10. **Empfehlungen prüfen.** „Zeig mir die empfohlenen Preise für die nächsten 14 Nächte inklusive Begründung für jede Änderung. Wende nichts an.“
    *Prüfen: Die Empfehlungen müssen vorher im Dashboard berechnet worden sein.*

11. **Die Woche im Überblick.** „Fasse die Aufenthalte der letzten Woche nach Zimmerkategorie zusammen: Nächte, Zimmerumsatz und Durchschnitt pro Nacht.“
    *Prüfen: Sie müssen zuerst unter **Reporting** (`/reporting`) auf **Aufbau starten** klicken. Die Zahlen wurden noch nicht gegen die Berichte von Little Hotelier verifiziert – vergleichen Sie daher eine Zimmerkategorie mit Ihrer Buchhaltung.*

### Buchungen

12. **Änderung vorbereiten.** „Lies die Notizen zu Buchung BDC-1234567890 aus und zeig mir, wie sie aussehen würden, wenn ich ergänze: reist mit kleinem Hund an. Zeig mir Vorher und Nachher und ändere nichts.“
    *Prüfen: Dass es die richtige Buchung ist.*

13. **Einen Gast finden.** „Finde die Buchung von Ana Pérez mit Anreise im Februar. Falls es mehrere gibt, zeig mir alle mit ihren Reisedaten.“
    *Prüfen: Anhand der Reisedaten eindeutig zuordnen, nicht nur über den Namen.*

14. **Stornierungsbedingungen.** „Wie lauten laut den gespeicherten Angaben unserer Unterkunft unsere Stornierungsbedingungen? Zitiere sie wörtlich und sag mir, falls das Feld leer ist.“
    *Prüfen: Das sind die allgemeinen Bedingungen; eine einzelne Rate kann andere haben.*

### Rechnungen und Buchhaltung

15. **Aufenthalte ohne Rechnung.** „Welche Aufenthalte sind letzte Woche zu Ende gegangen und haben noch keine Rechnung? Was fehlt bei jedem, damit die Rechnung erstellt werden kann?“
    *Prüfen: OTA-Buchungen erscheinen auch dann auf der Liste, wenn sie bereits eine Rechnung haben – ebenso Buchungen, die in Little Hotelier von Hand abgerechnet wurden. Prüfen Sie jede einzelne, bevor Sie eine Rechnung ausstellen.*

16. **Übersicht für die Steuerberatung.** „Gib mir Anzahl und Gesamtsumme der Rechnungen des letzten Quartals, Monat für Monat.“
    *Prüfen: Gezählt werden die mit Hotelier Tools erstellten Rechnungen nach Abreisedatum. Wie Sie das ZIP-Archiv bekommen, steht in [Alle Rechnungen eines Quartals aus Little Hotelier herunterladen](/blog/download-all-little-hotelier-invoices).*

17. **Lieferantenrechnungen.** „Welche Lieferantenrechnungen dieses Monats warten noch auf Prüfung? Lieferant, Betrag und Datum.“
    *Prüfen: Zuerst alle mit einer Warnung wegen geänderter IBAN.*

### E-Mail und Verwaltung

18. **Hotel-Postfach.** „Zeig mir die Nachrichten, die in den letzten 3 Tagen an unsere Rechnungsadresse in Hotelier Tools eingegangen sind, nach Absender. Warne mich, falls im Betreff eine Änderung der Bankverbindung erwähnt wird.“
    *Prüfen: Rufen Sie den Lieferanten unter der gewohnten Nummer an.*

19. **Offene Probleme.** „Welche Probleme aus den automatischen Prüfungen sind noch offen? Beginne mit den neuesten und sag mir jeweils, was fehlt.“
    *Prüfen: Es erscheinen nur die Prüfungen, die Sie eingeschaltet haben.*

20. **Zahlungslinks.** „Welche der morgigen Anreisen mit offenem Betrag haben bereits einen Zahlungslink und welche nicht?“
    *Prüfen: Das Tool prüft Buchung für Buchung – fragen Sie also nur nach wenigen Tagen. Den Link erstellen Sie selbst; eine externe KI kann das nicht.*

### Team und Planung

21. **Schichtübergabe.** „Schreib mir eine Übergabe für heute Abend: Anreisen, Abreisen, offene Probleme und offene Beträge. Höchstens 150 Wörter.“
    *Prüfen: Ein kurzer Blick ins Dashboard, bevor Sie gehen.*

22. **Housekeeping-Liste.** „Zwei Spalten: Zimmer mit heutiger Abreise und Zimmer mit morgiger Anreise.“
    *Prüfen: Zimmer werden im Laufe des Tages oft noch umgelegt.*

23. **Zustellbetten.** „Welche Anreisen in den nächsten 7 Tagen brauchen ein Zustellbett oder ein Babybett?“
    *Prüfen: Vor dem Aufstellen kurz mit dem Gast abstimmen.*

### Damit Sie der Antwort vertrauen können

24. **Nach der Methode fragen.** „Sag mir, welche Tools, welchen Zeitraum und welche Filter du verwendet hast. Gib mir danach die Antwort.“
    *Nutzen Sie das immer, wenn Geld im Spiel ist.*

25. **Nach Unsicherheiten fragen.** „Welcher Teil dieser Antwort ist nicht sicher? Welche Information konntest du nicht finden?“
    *Nutzen Sie das, wenn eine Zahl verdächtig glatt wirkt.*

## Grenzen, die Sie kennen sollten

- **Die KI kann sich irren.** Prüfen Sie alles, was Sie kassieren, in Rechnung stellen oder als Antwort versenden wollen.
- **Sie liest nur, was hinterlegt ist.** Fehlt eine Information in Little Hotelier, kennt die KI sie nicht.
- **Ihre Daten gehen an Ihre KI.** Namen, Reisedaten und Beträge gehen an den Anbieter der KI, die Sie nutzen – verantwortlich dafür bleibt Ihr Hotel. Fragen Sie nur ab, was Sie wirklich brauchen.
- **Ihr KI-Tarif spielt eine Rolle.** Bei ChatGPT hängt zum Beispiel von Ihrem Tarif ab, was möglich ist.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools ist weder mit Little Hotelier, SiteMinder oder einem der genannten KI-Anbieter verbunden noch von ihnen empfohlen. Die Verbindung erfolgt über die Little-Hotelier-Zugangsdaten Ihrer eigenen Unterkunft.
::

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder schauen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) ganz ohne Anmeldung an.

## Zusammenfassung

- Verbinden Sie Ihre KI mit Hotelier Tools und wählen Sie **Nur lesen**. Die 25 Prompts sind genau dafür geschrieben.
- Starten Sie mit vier Fragen pro Tag: Anreisen, Abreisen, Nachrichten und Übergabe.
- Geben Sie immer den Zeitraum an und lassen Sie sich nennen, welchen Zeitraum die KI geprüft hat.
- Mit **Vollzugriff** wird eine Änderung ausgeführt, sobald die KI sie anfordert. Geld, Rechnungen und Gästenachrichten bleiben Ihre Aufgabe.
- Sie sind unsicher, ob MCP, die API oder das Dashboard besser zu Ihnen passt? Schauen Sie in [Alle Wege, Little Hotelier mit KI und Code zu steuern](/blog/ways-to-control-little-hotelier-with-ai-and-code).
