---
title: "Gast fragt Termine an, die Sie noch nicht verkaufen? Führen Sie eine Warteliste"
seoTitle: "Verfügbarkeitsanfragen im Hotel: Keine mehr verlieren"
description: "Gäste fragen volle Termine oder Termine ohne Preis an – die Mail geht unter. Führen Sie eine Liste oder lassen Sie eine Warteliste prüfen und informieren."
date: 2026-11-05
updated: 2026-12-28
category: operations
tags: [Verfügbarkeit, Warteliste, Anfragen, Little Hotelier, Gruppenanfragen, Direktbuchung]
keywords: [Gast fragt nicht verfügbare Termine an Hotel, Hotel Verfügbarkeitsanfrage nachfassen, Hotel Anfragenliste Vorlage, Gast informieren wenn Zimmer frei, Hotel Preise noch nicht hinterlegt Buchungsmaschine, Gruppenanfrage Hotel ausgebucht, Hotel Warteliste für zukünftige Termine, Little Hotelier Warteliste, Zimmeranfragen im Hotel verwalten]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-requests.webp
coverAlt: "Seite Verfügbarkeits-Warteliste in Hotelier Tools: die Schaltfläche Zur Warteschlange hinzufügen, die Karte Öffentliche Wartelisten-Seite als geöffnet markiert mit ihrem Link und drei aktive Anfragen in der Warteschlange: Tom Walker (E-Mail und WhatsApp, 1 Zimmer beliebigen Typs, 27. bis 29. November), Lena Fischer (1 Doble Superior, 18. bis 21. Dezember) und Viajes Ejemplo (Agentur), die 3 Doble Estándar plus 1 Familiar 4 pax für den 26. bis 29. März 2027 anfragt"
featured: true
faq:
  - q: "Was soll ich tun, wenn ein Gast Termine anfragt, für die ich noch keine Preise habe?"
    a: "Notieren Sie die Anfrage mit den genauen Nächten, Zimmern und Kontaktdaten, sagen Sie dem Gast, dass Sie sich melden, sobald die Termine offen sind, und prüfen Sie die Liste jedes Mal, wenn Sie neue Preise hinterlegen. Ein Tool wie die Verfügbarkeits-Warteliste von Hotelier Tools übernimmt diese Prüfung für Sie – standardmäßig alle 3 Stunden – und schreibt dem Gast, sobald die Zimmer frei sind. Achtung: Diese Prüfung zählt Zimmer, keine Preise. Solange Sie die Termine noch nicht freigeben, markieren Sie sie in Little Hotelier in jeder Rate als für die Anreise gesperrt (CTA)."
  - q: "Reserviert eine Verfügbarkeitsanfrage dem Gast ein Zimmer?"
    a: "Nein. Es wird nichts reserviert oder blockiert. Werden die Zimmer frei, erhält der Gast eine Nachricht mit Buchungslink, und das Zimmer bekommt, wer zuerst bucht. Sagen Sie das in jeder Antwort klar dazu."
  - q: "Woher weiß die Warteliste, dass ein Aufenthalt wirklich frei ist?"
    a: "Sie liest das Inventar von Little Hotelier für jede Nacht des Aufenthalts aus und nimmt den niedrigsten Wert. Ein für die Anreise gesperrter Anreisetag, ein für die Abreise gesperrter Abreisetag oder eine Nacht, die im Inventar fehlt, zählt als null – so wird „keine Daten“ niemals als „frei“ gewertet. Mindestaufenthalt, Preis und die Option Close Channels spielen dabei keine Rolle."
  - q: "Was passiert, wenn nur ein Teil der Zimmer frei wird, die eine Agentur angefragt hat?"
    a: "Das ist ein Teiltreffer. Standardmäßig wird nur die Unterkunft informiert, und zwar einmal, damit Sie die Agentur anrufen und anbieten können, was frei ist. Die Anfrage bleibt in der Warteschlange, bis alle Zimmer frei sind."
  - q: "Kann ein Gast dieselbe Nachricht zweimal erhalten?"
    a: "Nein. Eine Anfrage meldet einmal, dass alles Angefragte frei ist, und schließt dann. Hotelier Tools verhindert außerdem, dass dieselbe Person zweimal für dieselben Termine eingetragen wird – egal ob die Anfrage über das Dashboard, einen Assistenten, die API oder die öffentliche Seite kommt."
  - q: "Gehört Hotelier Tools zu Little Hotelier?"
    a: "Nein. Hotelier Tools ist ein unabhängiges Tool, gehört nicht zu SiteMinder oder Little Hotelier und wird von ihnen nicht empfohlen. Es liest die Verfügbarkeit über den eigenen Little-Hotelier-Zugang Ihres Hotels aus und erstellt oder ändert niemals Buchungen aus der Warteliste heraus."
---

Wenn Ihr Hotel oder Ihre Pension Little Hotelier nutzt und ein Gast nach Terminen fragt, die Sie heute noch nicht verkaufen können (ausgebucht, gesperrt oder noch nicht bepreist), notieren Sie die Anfrage mit den genauen Nächten, Zimmern und Kontaktdaten und sehen Sie jedes Mal in diese Liste, wenn sich etwas ändert. Schneller geht es mit einer Warteliste, die Little Hotelier für Sie prüft: Die **Verfügbarkeits-Warteliste** von Hotelier Tools kontrolliert jede Anfrage alle 3 Stunden und schickt dem Gast genau eine Nachricht mit Buchungslink, sobald jede angefragte Nacht frei ist.

## Warum gehen Verfügbarkeitsanfragen verloren?

Weil die Frage an einem Ort eingeht und die Antwort erst Wochen später ganz woanders auftaucht. Die typischen Fälle:

- **Die E-Mail oder WhatsApp geht unter.** „Haben Sie in der ersten Augustwoche ein Doppelzimmer?“ kommt im März herein. Bis Zimmer frei werden, liegt die Nachricht 400 E-Mails weiter unten, und niemand erinnert sich mehr, wer gefragt hatte.
- **Für die Termine gibt es noch keine Preise.** Sie haben die Preise für den nächsten Sommer noch nicht hinterlegt, also zeigt die Buchungsmaschine nichts an und der Gast schreibt Ihnen stattdessen. Sie sagen „Wir melden uns“, und dann hinterlegen Sie die Preise an einem hektischen Nachmittag.
- **Die Termine sind ausgebucht.** Am Dienstag um 10:00 Uhr wird durch eine Stornierung ein Zimmer frei. Der Gast, der im Januar gefragt hat, erfährt nichts davon, und eine OTA verkauft das Zimmer erneut.
- **Eine Agentur braucht mehrere Zimmer.** Drei Doppelzimmer und ein Familienzimmer fürs Osterwochenende. Sie haben zwei Doppelzimmer. Ist das eine Absage oder ein Anruf?
- **Ein Teil der Anfrage wird möglich.** Zwei der drei Nächte werden frei oder eines der beiden Zimmer. Niemand prüft jede Nacht jeder Anfrage von Hand.

Jeder dieser Fälle ist eine Direktbuchung, die Sie bereits im Posteingang hatten.

## Wie verwalten Sie Verfügbarkeitsanfragen von Hand?

Eine einfache Liste funktioniert, solange sie jemand pflegt. Eine Zeile pro Anfrage:

| Was Sie notieren | Warum |
|---|---|
| Datum der Anfrage und Kanal (E-Mail, WhatsApp, Telefon) | Damit Sie die ursprüngliche Nachricht wiederfinden |
| Name, E-Mail und Telefonnummer mit Landesvorwahl | Damit Sie auf demselben Weg antworten können |
| Erste Nacht und Abreisetag | Ein Aufenthalt braucht jede Nacht, nicht nur die erste |
| Zimmer und Zimmertypen, bei Gruppen pro Typ | „3 Doppelzimmer + 1 Familienzimmer“ sind nicht einfach „4 Zimmer“ |
| Warum Sie nicht verkaufen konnten | Ausgebucht, gesperrt oder keine Preise: jeder Grund zeigt, wann Sie wieder prüfen müssen |
| Status und Datum | Wartet, angeboten, gebucht, erledigt |

**Wann Sie nachsehen sollten:**

- **Jedes Mal, wenn Sie Preise hinterlegen oder Termine öffnen.** In Little Hotelier legen Sie Preise fest und sperren oder öffnen Termine unter **Front Desk > Inventory** – einzeln oder über **Bulk Update** ([Little Hotelier Hilfecenter](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid), Stand November 2026). Filtern Sie Ihre Liste nach den Terminen, die Sie gerade geöffnet haben.
- **Jedes Mal, wenn eine Stornierung eingeht** für Termine aus Ihrer Liste.
- **Einmal pro Woche**, um Anfragen zu schließen, deren Termine verstrichen sind.

**Wie Sie antworten:** Schicken Sie dem Gast einen direkten Buchungslink für seine genauen Termine, sagen Sie klar, dass nichts reserviert ist, und setzen Sie eine Frist, wenn Sie das Zimmer mehreren Personen anbieten. Wenn Sie mit Gmail arbeiten, hält ein Label wie „Verfügbarkeitsanfragen“ die ursprünglichen E-Mails zusammen ([Gmail-Hilfe](https://support.google.com/mail/answer/118708)).

Die Schwachstelle bleibt der Mensch: Jemand muss jede Nacht jeder Zeile mit dem Inventar abgleichen – und daran denken.

## Der schnelle Weg: die Verfügbarkeits-Warteliste von Hotelier Tools

Die **Verfügbarkeits-Warteliste** (`/availability-watch`, Beta) führt die Liste und übernimmt die Prüfung. Sie tragen einen Aufenthalt einmal ein. Eine geplante Aufgabe liest Little Hotelier für die gesamte Warteschlange aus, und sobald die Zimmer in jeder Nacht frei sind, erhalten der Gast, Sie oder beide eine Nachricht per E-Mail oder WhatsApp. Es wird nichts reserviert oder blockiert, und das steht auch so in der Nachricht.

1. Öffnen Sie **Verfügbarkeits-Warteliste** und füllen Sie **Aufenthalt zur Beobachtung hinzufügen** aus: die Nächte, **Benötigte Zimmer** und **Zimmertypen**. Für eine Agentur aktivieren Sie **Unterschiedliche Anzahl je Zimmertyp**. Sind diese Termine noch nicht im Verkauf? Sperren Sie sie vorher in Little Hotelier für die Anreise (**CTA**): den Grund finden Sie weiter unten.
2. Wählen Sie unter **Gast informieren** und **Unterkunft informieren** die Kanäle und wann jeweils informiert wird.
3. Klicken Sie auf **Zur Warteschlange hinzufügen**.
4. Prüfen Sie die Karte **Prüfungen der Warteschlange**. Bei Konten mit hinterlegtem Little-Hotelier-Zugang ist die Aufgabe automatisch eingerichtet – alle 3 Stunden, rund um die Uhr. Steht dort **Noch nicht eingerichtet**, klicken Sie auf **Alle 3 Stunden prüfen**. Für einen anderen Rhythmus klicken Sie auf **Ändern** (oder **Wählen**, wenn noch keine Aufgabe existiert); das kürzeste mögliche Intervall ist alle 20 Minuten. Wenn jemand die Aufgabe pausiert oder löscht, wird nichts geprüft.

Die Schritt-für-Schritt-Anleitung für ausgebuchte Termine und Stornierungen finden Sie im ergänzenden Leitfaden [So führen Sie eine Warteliste für ausgebuchte Termine](/blog/hotel-waitlist-sold-out-dates). Für die gefragtesten Termine mit fertigen Antwortvorlagen lesen Sie [August, Ostern und lange Wochenenden](/blog/hotel-waitlist-august-easter-long-weekends). Dieser Leitfaden erklärt, wie die Warteliste entscheidet und wie Anfragen in sie gelangen.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Seite Verfügbarkeits-Warteliste: die Schaltfläche Zur Warteschlange hinzufügen, die Karte Öffentliche Wartelisten-Seite als geöffnet markiert mit ihrer Adresse sowie drei aktive Einträge in der Warteschlange: Tom Walker per E-Mail und WhatsApp für 1 Zimmer beliebigen Typs vom 27. bis 29. November 2026 und Lena Fischer für 1 Doble Superior vom 18. bis 21. Dezember 2026, beide mit dem Status noch nicht geprüft; sowie Viajes Ejemplo (Agentur) für 3 Doble Estándar plus 1 Familiar 4 pax vom 26. bis 29. März 2027" caption="Eine Liste für jede Anfrage: ein Einzelgast, eine WhatsApp-Anfrage und eine Agenturgruppe Monate im Voraus." path="/availability-watch"}
::

### Wie entscheidet die Warteliste, ob ein Aufenthalt frei ist?

- **Die Nacht mit den wenigsten Zimmern entscheidet.** Ein Zimmertyp mit vier freien Zimmern am Freitag und keinem am Samstag reicht nicht für einen Aufenthalt von Freitag bis Sonntag. Die Warteliste nimmt den niedrigsten Wert über alle Nächte – also das, was Sie tatsächlich verkaufen können.
- **Für Anreise oder Abreise gesperrt zählt als ausgebucht.** Ein für die Anreise gesperrter Anreisetag, ein für die Abreise gesperrter Abreisetag oder eine im Inventar fehlende Nacht zählt als null, selbst wenn die Zimmeranzahl etwas anderes zeigt. „Keine Daten“ wird nie als „frei“ gewertet.
- **Der Mindestaufenthalt zählt nicht.** Für den exakten Aufenthalt prüft die Warteliste die Zimmer sowie Anreise- und Abreisetag, nicht aber die Mindestanzahl an Nächten. Fragt jemand nach einer Nacht, während Ihre Rate zwei Nächte verlangt, erhält der Gast womöglich die Nachricht und kann dann auf Ihrer Website trotzdem nicht buchen. Tragen Sie den Aufenthalt mit den Nächten ein, die Sie wirklich verkaufen.
- **Preis und Close Channels zählen ebenfalls nicht.** Die Warteliste prüft weder, ob für die Nacht ein Preis hinterlegt ist, noch das Feld **Close Channels** in Little Hotelier. Eine Nacht, die Sie nur darüber geschlossen haben, während noch Zimmer unverkauft sind, kann als frei gelten.
- **Für Termine ohne Preis nutzen Sie CTA.** Markieren Sie die Nächte der nächsten Saison in jeder Rate jedes Zimmers als für die Anreise gesperrt (**CTA**), bis Ihre Preise stehen – so bleibt jeder, der eine Anreise im August anfragt, in der Warteschlange. Sobald Sie die Preise hinterlegen und diese Sperre aufheben, findet die nächste Prüfung die Zimmer frei und der Gast wird informiert, ohne dass Sie etwas nachsehen müssen.
- **Eine Prüfung für die gesamte Warteschlange.** Bei jedem Durchlauf wird jede wartende Anfrage geprüft. Zwei Gäste, die auf dieselbe Nacht warten, erfahren also gleichzeitig von derselben Stornierung. Little Hotelier wird einmal pro Anreisedatum ausgelesen, nicht einmal pro Anfrage.
- **Es wird nur einmal informiert.** Sobald eine Anfrage als verfügbar gemeldet wurde, schließt sie. Verfügbarkeiten schwanken, und ein Gast soll nicht bei jeder Prüfung erneut eine Nachricht zu demselben Zimmer erhalten.
- **Ein bereits begonnener Aufenthalt wird aus der Warteschlange entfernt**, und es wird nichts versendet.

### Wer erfährt was: verfügbar, teilweise frei oder kurz vor Ablauf

Unter **Informieren, wenn** (für den Gast) und **Uns informieren, wenn** (für Sie) legen Sie fest, bei welchen Situationen jeweils informiert werden soll:

| Situation | Bezeichnung im Formular | Wer standardmäßig informiert wird |
|---|---|---|
| **Verfügbar**: Jedes angefragte Zimmer ist in jeder Nacht buchbar | **Alles Angefragte ist frei** | Der Gast und die Unterkunft. Die Anfrage wird geschlossen. |
| **Teilweise**: Etwas ist frei geworden, aber weniger Zimmer als angefragt | **Einige Zimmer sind frei geworden, aber nicht alle** | Nur die Unterkunft. Das ist ein Fall für einen Anruf, nicht für eine automatische E-Mail. |
| **Läuft bald ab**: Der Aufenthalt beginnt in weniger als 48 Stunden und es wurde nichts gefunden | **Läuft bald ab, nichts gefunden** | Nur die Unterkunft. Ihre letzte Chance, eine Alternative anzubieten. |
| **Ähnliche Daten**: Das Angefragte ist weiter voll, aber ein anderer Aufenthalt mit mindestens einer gemeinsamen Nacht ist frei | **Ähnliche Daten sind frei** | Die Unterkunft, und nur, wenn Sie diese Option einschalten. Der Gast, falls er es ebenfalls gewünscht hat. |
| **Anderes Zimmer**: Der gewünschte Typ ist voll, aber ein anderer Zimmertyp ist in denselben Nächten frei | **Ein anderer Zimmertyp ist frei** | Wie oben. |

Nur die erste Situation schließt die Anfrage. Die letzten beiden sind ausgeschaltet, bis Sie sie unter **Ähnliche Daten und Zimmer** (`/availability-watch/settings`) aktivieren, und jeder Vorschlag wird nur einmal gesendet.

Ein unveränderter Teiltreffer wird einmal gemeldet, nicht bei jedem Durchlauf, und die Anfrage wartet weiter, bis alle Zimmer frei sind. Das ist der typische Agenturfall.

Ein Beispiel mit erfundenen Zahlen: Viajes Ejemplo fragt drei Doppelzimmer zu 90 € und ein Familienzimmer zu 140 € vom 26. bis 29. März 2027 an. Das sind 410 € pro Nacht und 1.230 € für die drei Nächte. An einem Dienstag werden zwei Doppelzimmer frei. Die Agentur bekommt keine E-Mail, mit der sie nichts anfangen kann – Sie aber schon: **Teilweise Verfügbarkeit**. Sie rufen an, bieten die zwei Doppelzimmer an (540 € für die drei Nächte), und die Anfrage bleibt in der Warteschlange, falls der Rest noch frei wird. Denken Sie aber daran: Nimmt die Agentur die zwei Doppelzimmer, passen Sie den Eintrag auf das noch Fehlende an. Sonst warten Sie weiter auf vier Zimmer für jemanden, der nur noch zwei braucht.

### E-Mail oder WhatsApp – für den Gast und für Sie

Der Gast kann per E-Mail, WhatsApp oder über beide Kanäle informiert werden, und die Unterkunft über ihre eigenen Kanäle. WhatsApp-Nachrichten gehen über Ihre verbundene Nummer raus ([WhatsApp mit Little Hotelier](/blog/whatsapp-little-hotelier)); die Telefonnummer muss eine Landesvorwahl enthalten, denn Hotelier Tools erfindet keine. Lassen Sie **E-Mail der Unterkunft** leer, um die Benachrichtigungsadresse Ihres Kontos zu verwenden. Die E-Mail an den Gast wird in der Sprache verfasst, die Sie unter **Sprache des Gastes** wählen, und enthält – wenn alles Angefragte frei ist – einen direkten Buchungslink mit vorausgefüllten Terminen und Zimmeranzahl (dafür benötigen Sie eine Buchungsseite). Sie enthält außerdem einen festen Satz, dass die Prüfung alle 3 Stunden läuft und die Liste neu ist; dieser ändert sich auch dann nicht, wenn Sie häufiger prüfen lassen. **Verlauf** (`/availability-watch/history`) speichert die genaue Nachricht, die zu jeder Anfrage versendet wurde.

::screenshot{src="/images/blog/demo/en/availability-queue-history.webp" alt="Seite Verlauf der Warteliste: Zähler für 1 erfüllt, 1 abgelaufen, 1 storniert und 3 mit Nachricht, darunter geschlossene Einträge: Pierre Dubois, erfüllt, ein Zimmer wurde frei und gemeldet (AVAILABLE Doble Superior ×3, Gast per E-Mail und Hotel per E-Mail informiert) mit einer Schaltfläche zum Anzeigen der gesendeten Nachricht; Lucas Moreau, abgelaufen, weil der Aufenthalt begann, bevor etwas frei wurde; Sean Murphy, von der Unterkunft storniert, weil der Gast telefonisch andere Termine gebucht hat" caption="Jede geschlossene Anfrage bleibt protokolliert, inklusive der genauen Nachricht an den Gast." path="/availability-watch/history"}
::

### Anfragen, die im Posteingang ankommen

Die KI-Assistenten ([KI-Chat](/blog/ai-assistant-hotel-front-desk), Beta, und der Posteingangs-Assistent, Alpha) wissen, wann Ihre Unterkunft die Warteliste nutzt. Fragt ein Gast nach Terminen und die Buchungsmaschine findet nichts zum Verkaufen, bietet der Assistent direkt in derselben Antwort die Warteliste an, statt bei „keine Verfügbarkeit“ stehen zu bleiben. Zuerst prüft er per E-Mail oder Telefonnummer, ob diese Person bereits wartet, und trägt sie niemals doppelt für dieselben Termine ein. Die Anfrage erscheint als Karte, die Sie bestätigen – mit Gast, Aufenthalt, Zimmern und wer informiert wird. Sind nur einige Zimmer buchbar, bietet er diese samt Preis an und schlägt für den Rest die Warteliste vor. Mehr dazu unter [KI-Antworten auf Gästenachrichten](/blog/ai-replies-guest-messages).

## Gäste selbst auf Ihrer Website anfragen lassen: die öffentliche Wartelisten-Seite

Über die Seite, die im Programm **Öffentliche Wartelisten-Seite** heißt (`/availability-watch/public`), können sich Gäste selbst eintragen. Sie ist ausgeschaltet, bis Sie **Seite geöffnet** aktivieren, und **Gäste ihre E-Mail bestätigen lassen (Double-Opt-in)** ist standardmäßig an: Eine Anfrage landet erst in der Warteschlange, wenn der Gast sie per E-Mail bestätigt hat. Sie können die Seite für **Jeder künftige Aufenthalt** oder **Nur Aufenthalte innerhalb dieser Daten** freigeben.

**Sofort buchbar: buchen statt warten.** Wählt ein Gast einen Aufenthalt aus, prüft das Formular Ihre öffentliche Buchungsseite (es greift nicht auf Ihr Little-Hotelier-Konto zu) für diese Termine und diese Personenzahl. Sind Zimmer frei, zeigt es die Preise mit angewendetem Direktbuchungs-Aktionscode sowie eine Schaltfläche **Jetzt buchen** an und setzt den Aufenthalt nicht auf die Warteliste. Sind nur andere Zimmertypen oder weniger Zimmer frei, zeigt es diese an und lässt den Gast sich für den Rest eintragen. Lassen sich diese Preise nicht abrufen, weist die Seite darauf hin und der Gast kann sich trotzdem eintragen.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Öffentliches Wartelisten-Formular für den 18. bis 21. Dezember 2026, 1 Zimmer für 2 Erwachsene: ein grünes Feld mit dem Hinweis, dass diese Termine jetzt buchbar sind, mit Dormitorio 6 camas mixto, Doble Estándar, Doble Superior und Familiar 4 pax, den verbleibenden Zimmern, durchgestrichenen Preisen und rabattierten Gesamtpreisen pro Rate, dem Hinweis auf den Direktbuchungs-Rabattcode DEMOSOL und einer Schaltfläche Jetzt buchen" caption="Sind die Termine buchbar, sieht der Gast Ihren Direktpreis und bucht statt zu warten." path="/waitlist"}
::

Diese Prüfung schalten Sie unter **Wenn jetzt ein Zimmer frei ist** aus. Auf derselben Karte können Sie auch den Link **Auf unserer Website buchen** entfernen. Die übrigen Einstellungen steuern, was Gäste sehen:

- **Aussehen Ihrer Buchungsseite:** Fügen Sie Ihre Adresse von direct-book.com ein und klicken Sie auf **Importieren**. Hier wählen Sie auch aus, ob Zimmerfotos und -beschreibungen angezeigt werden.
- **Hinweise zu Anreise und Abreise:** Die Seite warnt – lehnt aber nie ab –, wenn ein Gast einen Tag wählt, den Sie üblicherweise für Anreisen oder Abreisen sperren, und schlägt passende Daten vor.
- **Öffentlicher Status & Auslastung:** Standardmäßig erscheint nur ein Statushinweis für die kommenden Tage, etwa **Ausgebucht** oder **Begrenzte Verfügbarkeit**. Konkrete Zahlen und Prozentwerte sind aus. Überlegen Sie gut, bevor Sie sie einschalten: Jeder kann sie sehen, auch Wettbewerber.

Design, Farben, Banner, Name, Adresse, Kontaktdaten und Kartenlinks liegen an anderer Stelle, unter **Einstellungen der öffentlichen Seiten** (`/settings/guest-profile`), weil sie für alle Ihre Gästeseiten gelten. Jede Angabe kann **Aus der Unterkunftskarte** stammen, einen **Eigener Wert für diese Seite** erhalten oder auf **Nicht anzeigen** stehen. Login-Adressen werden Gästen niemals angezeigt.

::screenshot{src="/images/blog/demo/en/availability-queue-public-settings.webp" alt="Einstellungen der öffentlichen Wartelisten-Seite: die Karte Wenn jetzt ein Zimmer frei ist mit aktivierter Verfügbarkeitsprüfung auf der Buchungsmaschine und dem Link Auf unserer Website buchen sowie dem Direkt-Aktionscode DEMOSOL samt Buchungslink; darunter die Karte Aussehen Ihrer Buchungsseite mit Eingabefeld für die direct-book.com-Adresse und der Schaltfläche Importieren, bisher nichts importiert" caption="Zuerst wird die Buchungsmaschine geprüft; weiter unten übernimmt die Seite das Erscheinungsbild Ihrer Buchungsseite." path="/availability-watch/public"}
::

### Vorausgefüllten Link teilen oder das Formular einbetten

**Teilen und einbetten** (`/availability-watch/embed`) erstellt zwei Dinge zum Kopieren. Einen **Link**, der das Formular mit denselben Parameternamen wie Ihre Buchungsseite vorausfüllt (`checkInDate`, `checkOutDate`, `items[0][adults]`, `promocode`, `locale`) – so antworten Sie auf eine Anfrage mit einem Link, in dem die Termine des Gastes bereits stehen. Und einen **Rahmen für Ihre Website**: ein `<iframe>` in voller Breite oder mit 480, 640 oder 800 px samt Vorschau. Nur diese öffentliche Seite lässt sich in andere Websites einbetten; der Rest des Dashboards nicht.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="Seite Teilen und einbetten: Einstellungen dazu, was der Link vorausfüllt, mit Nächten, Zimmern, Erwachsenen, Kindern, optionalem Zimmertyp, Sprache auf der Sprache des Gastes und dem Aktionscode DEMOSOL sowie der Karte Link mit der Wartelisten-Adresse und Schaltflächen zum Kopieren und Öffnen" caption="Antworten Sie auf eine Anfrage mit einem Link, der die Termine des Gastes bereits enthält." path="/availability-watch/embed"}
::

## Die Warteliste fließt in Ihre Preise ein

Menschen, die auf eine Nacht warten, sind Nachfrage. In der dynamischen Preisgestaltung von Hotelier Tools (Alpha) hebt jede wartende Partei die Preisempfehlung dieser Nacht um 3 % an – bis maximal 12 % pro Nacht, nur für die angefragten Zimmertypen, und derselbe Gast zählt nur einmal. Sie können das in den Preisregeln (`/pricing/settings/rules`) anpassen oder abschalten: **Pro Gast auf der Warteliste erhöhen** und **Für die Warteliste nie mehr erhöhen als**. Siehe [Dynamische Preisgestaltung für kleine Hotels](/blog/dynamic-pricing-little-hotelier).

## Für Entwickler: MCP und REST

Die MCP-Tools (`availability_watch_list`, `_add`, `_update`, `_cancel`, `_check_now`, `_schedule`, `_set_schedule` sowie `list_room_types`) und die REST-API (`/api/v1/availability-watch`) bieten denselben Funktionsumfang mit derselben Duplikatsprüfung. Da eine Prüfung der Warteschlange echte Nachrichten versendet, fragt der KI-Chat vorher nach Ihrer Bestätigung. Siehe [Leitfaden zur Little-Hotelier-API](/blog/little-hotelier-api) und [So verbinden Sie Claude mit Little Hotelier](/blog/connect-claude-to-little-hotelier).

## Was die Warteliste nicht tut

- **Sie blockiert oder reserviert nichts.** Das Zimmer bekommt, wer zuerst bucht – über welchen Kanal auch immer.
- **Sie legt keine Buchungen an** und ändert nichts in Little Hotelier.
- **Sie ist nur so schnell wie ihr Zeitplan.** Bei der Standardprüfung kann eine Nachricht Stunden dauern. Gehen Sie in der Hochsaison auf alle 20 oder 30 Minuten herunter.
- **Sie arbeitet nicht nach dem Prinzip „Wer zuerst kommt, mahlt zuerst“.** Sie informiert alle passenden Einträge im selben Prüfdurchlauf. Wenn Sie eine feste Reihenfolge möchten, lassen Sie nur sich selbst informieren und rufen Sie selbst an.
- **Sie sieht nur, was Little Hotelier anzeigt.** Liefert der Inventarabruf zwar Preise, aber keine Zimmeranzahlen, zeigt die Seite **Little Hotelier liefert keine Zimmeranzahl** an, statt die Termine als ausgebucht zu werten.
- **Sie prüft weder Preise noch Mindestaufenthalt.** Bevor Sie Termine in die Warteschlange aufnehmen, die Sie noch nicht verkaufen, schauen Sie sich den **CTA**-Trick weiter oben noch einmal an.

::demo-cta{path="/availability-watch"}
::

Alles, was die Warteliste kann, finden Sie auf der [Wartelisten-Seite](/tools/bot/waitlist). Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) oder zuerst die [offene Demo](https://demo.hotelier.tools) ansehen, ganz ohne Anmeldung.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools gehört nicht zu SiteMinder oder Little Hotelier und wird von ihnen nicht empfohlen. Es liest die Verfügbarkeit über den eigenen Little-Hotelier-Zugang Ihres Hotels aus und erstellt oder ändert niemals Buchungen aus der Warteliste heraus.
::

Siehe auch: [Was Sie im August, zu Ostern und an langen Wochenenden antworten](/blog/hotel-waitlist-august-easter-long-weekends), [CTA, CTD, Mindestaufenthalt und Stop-Sell](/blog/little-hotelier-cta-ctd-stop-sell), [Eine Hotel-E-Mail-Adresse für Lieferantenrechnungen](/blog/hotel-email-address), [Aktionscodes in Little Hotelier](/blog/little-hotelier-promo-codes).

## Zusammenfassung

- Anfragen gehen verloren, weil die Frage lange vor der Antwort eintrifft: untergegangene Nachrichten, Termine ohne Preis, ausgebuchte Nächte, Gruppenanfragen, Teiltreffer.
- Von Hand: Nächte, Zimmer nach Typ, Kontakt und Grund der Nichtverfügbarkeit notieren – und die Liste jedes Mal prüfen, wenn Sie Preise hinterlegen oder eine Stornierung erhalten.
- Die **Verfügbarkeits-Warteliste** (Beta) von Hotelier Tools prüft jede Anfrage nach einem gemeinsamen Zeitplan – standardmäßig alle 3 Stunden –, wertet Nächte ohne Daten und gesperrte Anreisen als ausgebucht und informiert den Gast einmal mit Buchungslink.
- Standardmäßig gehen Teiltreffer und bald ablaufende Anfragen nur an die Unterkunft; ist alles frei, werden beide informiert.
- Gäste können sich über eine öffentliche Seite selbst eintragen, die – falls die Termine bereits buchbar sind – zuerst die direkte Buchung anbietet. Es wird niemals etwas blockiert.
