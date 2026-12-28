---
title: "Little Hotelier mit Ihrer KI einrichten: Was sie ändern kann und was Sie selbst tun"
seoTitle: "Little Hotelier mit KI einrichten: Was sie ändern kann"
description: "Welche Einstellungen in Little Hotelier eine KI wie Claude oder ChatGPT ändern kann, was sie nie anfasst und wie Sie sicher fragen – Schritt für Schritt."
date: 2026-12-28
category: ai
tags: [ki, little hotelier, einrichtung, mcp, preisgestaltung, kanäle]
keywords: [little hotelier mit ki einrichten, little hotelier chatgpt einrichtung, little hotelier claude, little hotelier preise mit ki ändern, anreisen auf booking.com sperren little hotelier, little hotelier einstellungen, little hotelier automatisieren]
feature: api-mcp
demoPath: /price-recommendations
cover: /images/blog/demo/en/price-recommendations-apply-dialog.webp
coverAlt: "Das Fenster „In Little Hotelier übernehmen“ in der Demo von Hotelier Tools: drei Nächte des Zimmers Doble Estándar mit aktuellem und neuem Preis sowie der Warnung, dass es kein automatisches Rückgängigmachen gibt"
faq:
  - q: "Kann ChatGPT Little Hotelier einrichten?"
    a: "Teilweise. Über Hotelier Tools verbunden, kann ChatGPT Ihre Preise, Einschränkungen und Beschreibungen lesen und einige davon ändern, wenn Sie ihm Vollzugriff geben. Je nach Ihrem OpenAI-Tarif lässt es Sie womöglich nur lesen. Zimmer, Raten oder Steuern legen Sie weiterhin selbst in Little Hotelier an."
  - q: "Kann die KI etwas ändern, ohne mich zu fragen?"
    a: "Das hängt davon ab, wo Sie sie nutzen. Im KI-Chat von Hotelier Tools wartet jede Änderung, bis Sie auf „Bestätigen und ausführen“ klicken. Bei Ihrer eigenen KI gibt es keine solche Karte: Ruft sie ein Tool auf, das schreibt, wird die Änderung ausgeführt. Deshalb ist es sinnvoll, sie mit „Nur lesen“ zu verbinden."
  - q: "Kann sie neue Zimmerkategorien oder Raten anlegen?"
    a: "Nein. Sie fasst auch keine Steuern, Betten, Fotos, Benutzer oder Kanalverbindungen an. All das erledigen Sie in Little Hotelier."
  - q: "Lässt sich eine Preisänderung rückgängig machen?"
    a: "Es gibt kein automatisches Rückgängigmachen. Notieren Sie sich den alten Preis oder bitten Sie die KI, ihn Ihnen vorher anzuzeigen, und tragen Sie ihn bei Bedarf wieder ein. Jeder übernommene Preis steht unter „Verlauf & Ergebnisse“."
  - q: "Erscheinen von der KI geänderte Beschreibungen auf meiner Buchungsseite?"
    a: "Standardmäßig nicht. Sie werden in Hotelier Tools gespeichert. Damit Gäste sie beim Buchen lesen können, kopieren Sie sie in Little Hotelier hinein."
  - q: "Ist das eine offizielle Funktion von Little Hotelier?"
    a: "Nein. Hotelier Tools ist ein eigenständiges Produkt, das sich mit den Zugangsdaten Ihres Hotels verbindet. Es gehört nicht zu SiteMinder oder Little Hotelier und wird von ihnen nicht empfohlen."
---

Wenn Ihr Hotel oder Ihre Pension Little Hotelier nutzt, können Sie einen Teil der Einrichtung über eine KI wie Claude oder ChatGPT ändern, indem Sie sie über Hotelier Tools verbinden. Preise sowie Anreise- und Abreisesperren landen sofort in Little Hotelier, Sperren für einzelne Kanäle gehen an den Channel Manager, und Beschreibungen bleiben in Hotelier Tools, bis Sie sie einfügen.

Den Rest erledigen Sie selbst: Zimmer, Raten und Steuern anlegen oder Kanäle verbinden. Dieser Leitfaden trennt beides sauber voneinander, damit Sie nicht davon ausgehen, eine Änderung sei live, obwohl sie Ihren Bildschirm nie verlassen hat.

## Die kurze Antwort

- **Geht sofort durch:** der Preis für bestimmte Nächte sowie das Öffnen oder Sperren von Anreisen und Abreisen.
- **Geht an den Channel Manager (SiteMinder):** Verkaufs-, Anreise- oder Abreisesperren auf einem einzelnen Kanal, etwa Booking.com.
- **Bleibt in Hotelier Tools:** Preisregeln, Beschreibungen, Übersetzungen und Zimmerdetails.
- **Macht die KI nicht:** Zimmer, Raten, Steuern, Fotos, Benutzer und Kanalverbindungen.

## Das Problem: drei Entscheidungen und mehrere Menüs

Das Stadtfest steht vor der Tür. Sie möchten den Preis für das Doppelzimmer am Freitag und Samstag anheben, verhindern, dass am Samstag jemand für eine einzelne Nacht anreist, und am Sonntag die Anreise nur auf Booking.com sperren. Drei Entscheidungen, die Sie in einer Minute beim Kaffee treffen.

Danach müssen Sie die passenden Menüs suchen. Preise und Anreisen für alle Kanäle stehen an einer Stelle, die Sperre für Booking.com an einer anderen.

Für eine einzelne Nacht geht das von Hand schnell genug. Die KI lohnt sich dann, wenn die Änderung mehrere Nächte, mehrere Zimmer und einen Kanal mit Sonderbehandlung betrifft.

## Wo Sie jede Einstellung von Hand in Little Hotelier ändern

Hier die Übersicht – samt weiterer Einstellungen, nach denen Sie eine KI vielleicht fragen:

| Was Sie ändern möchten | Wo es in Little Hotelier steht |
|---|---|
| Preise, Mindestaufenthalt, Anreisen und Abreisen | **Front Desk > Inventory**, Nacht für Nacht oder per **Bulk Update** ([Anleitung](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid)) |
| Verkauf nur auf einem Kanal stoppen | **Channel Manager > Inventory**, die Schaltfläche **Channels** der Rate und **Stop Sell** ([Anleitung](https://helpcentre.littlehotelier.com/en/articles/8673615-add-or-remove-stop-sells-for-specific-channels)) |
| Anreisen nur auf einem Kanal sperren | **Channel Manager > Inventory**, sofern Ihr Konto das Bearbeiten zulässt. Die Anleitung in der Zeile darüber deckt nur Verkaufsstopps ab |
| Zimmer und ihre Details | **Front Desk > Setup > Property & Room Settings > Rooms & Rates** ([Anleitung](https://helpcentre.littlehotelier.com/en/articles/8851270-create-edit-or-delete-room-types-in-front-desk)) |
| Texte und Sprachen der Buchungsseite | **Direct Booking > Setup > Property** ([Anleitung](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations)) |
| Aktionscodes | **Direct Booking > Setup > Promotion Codes** ([Anleitung](https://helpcentre.littlehotelier.com/en/articles/8673900-set-up-and-manage-promotion-codes)) |

**Channel Manager** und **Direct Booking** öffnen Sie über **My Apps**. Die Anleitungen sind die offiziellen von Little Hotelier; je nach Konto können die Menüs leicht abweichen.

## Was Ihre KI ändern kann und wie weit sie geht

Diese Tabelle lohnt sich als Spickzettel:

| Worum Sie bitten | Kommt es in Little Hotelier an? | Was Sie wissen sollten |
|---|---|---|
| Preis für bestimmte Nächte eintragen | **Ja, sofort** | Bis zu 200 einzelne Nächte pro Anfrage. Den Preis einer abgeleiteten Rate – etwa einer nicht erstattbaren Rate, die aus einer anderen berechnet wird – ändert sie nicht |
| Anreisen und Abreisen öffnen oder sperren | **Ja, sofort** | Abgeleitete Raten werden zusammen mit dem Zimmer geöffnet oder gesperrt. Konnte die KI eine Nacht vorher nicht auslesen, verweigert sie die Änderung |
| Mindestaufenthalt ändern | **Ja, wenn Sie ihn hier verwalten** | Dafür muss **Mindestaufenthalt verwalten** unter **Anreisen, Abreisen & Aufenthalte** eingeschaltet sein |
| Verkauf auf einem Kanal stoppen oder wieder öffnen | **Geht an SiteMinder** | Bis zu 180 Tage pro Anfrage. Erfordert Zugriff auf den Channel Manager |
| Anreisen oder Abreisen auf einem Kanal sperren | **Geht an SiteMinder** | Hostelworld unterstützt das nicht. Danach wird jede Nacht erneut ausgelesen, um zu prüfen, ob die Änderung übernommen wurde |
| Festpreis für eine Nacht speichern | **Noch nicht** | Das ist eine Regel. Sie kommt erst an, wenn Sie die Preise neu berechnen und übernehmen |
| Preisregeln oder Wettbewerber ändern | **Nein** | Ändert künftige Berechnungen, nicht die heutigen Preise |
| Beschreibungen, Übersetzungen, Zimmerdetails | **Nein** | Werden in Hotelier Tools gespeichert. Sie übertragen sie per Kopieren und Einfügen |
| Aktionscodes anlegen oder pausieren | **Verlassen Sie sich nicht darauf** | Wir haben das nicht im Echtbetrieb getestet. Erledigen Sie es von Hand unter **Promotion Codes** |

SiteMinder ist das Unternehmen hinter Little Hotelier, und sein Channel Manager ist der **Channel Manager**, den Sie in Ihrem Konto öffnen. Wenn CTA, CTD und Stop Sell für Sie verschwimmen, finden Sie die Erklärung unter [Anreisen, Abreisen und Verkauf sperren](/blog/little-hotelier-cta-ctd-stop-sell).

### Einen Preis zu berechnen heißt nicht, ihn zu übernehmen

Hier kommt es leicht zu Missverständnissen, denn es sind drei getrennte Schritte:

1. **Die Regel** legt fest, was Sie wollen. Zum Beispiel: „Doppelzimmer am 4. Juni für 95 €“.
2. **Die Berechnung** macht aus Ihren Regeln eine Preisempfehlung pro Nacht.
3. **Übernehmen** schreibt diesen Preis in Little Hotelier.

Die KI kann alle drei Schritte ausführen, aber der eine zieht den nächsten nicht automatisch nach sich. Wenn sie „gespeichert“ meldet, fragen Sie nach, wo.

::screenshot{src="/images/blog/demo/en/pricing-settings-arrivals-departures-stays.webp" alt="Die Seite Anreisen, Abreisen & Aufenthalte in der Demo von Hotelier Tools mit der Regel Keine Anreise, den Wochentagen, einem Feld für bestimmte Daten und dem Hinweis, dass hier nichts in Little Hotelier geschrieben wird" caption="Eine Regelseite. Was Sie hier speichern, ändert künftige Vorschläge – in Little Hotelier wird erst geschrieben, wenn Sie übernehmen." path="/pricing/settings/restrictions"}
::

### Beschreibungen erscheinen nicht von selbst auf Ihrer Buchungsseite

Ihre KI kann eine Beschreibung überarbeiten oder übersetzen und in Hotelier Tools speichern. Ab diesem Moment nutzt die KI, die Gästeantworten entwirft, den neuen Text – Ihre Buchungsseite bleibt jedoch unverändert. Das direkte Veröffentlichen in Little Hotelier ist standardmäßig ausgeschaltet und wurde von uns nicht im Echtbetrieb getestet. Die vollständige Anleitung finden Sie unter [Ihre Hotelbeschreibung übersetzen](/blog/translate-property-description-little-hotelier).

## Was sie nicht ändern kann

**Erledigen Sie in Little Hotelier:**

- Zimmerkategorien, Raten oder Extras anlegen
- Steuern, Betten, Fotos, Benutzer und Kanalverbindungen
- eine Buchung stornieren, ihre Daten ändern oder jemanden als No-Show markieren

Für nichts davon gibt es eigene Tools. Mit **Vollzugriff** sieht Ihre KI jedoch auch einige technische Tools, die nicht prüfen, was Sie senden. Wenn Sie sicher sein wollen, dass keine Buchung angerührt wird, nutzen Sie **Nur lesen**.

**Lässt sich nicht kanalweise eintragen:** Preis und Mindestaufenthalt. Der Preis jedes Kanals ergibt sich aus Ihrer Rate in Little Hotelier plus der Regel des jeweiligen Kanals. Wenn Sie Booking.com anpassen wollen, ändern Sie die Rate oder die Regel.

**Entscheidet ein Mensch in Hotelier Tools:** den Preis-**Autopilot** einschalten oder das **Gästeportal** öffnen.

**Für externe KIs standardmäßig gesperrt:** Geld erstatten, eine Rechnung ausstellen oder erneut senden, einen Zahlungslink erstellen, die INE-Erhebung einreichen (die offizielle Belegungsstatistik für Hotels in Spanien), jemanden ins Team einladen und einem Gast aus dem Posteingang antworten.

## Ihre eigene KI oder der KI-Chat in Hotelier Tools?

Es gibt zwei Zugänge, und sie verhalten sich genau dort unterschiedlich, wo es am meisten zählt:

| | Ihre eigene KI (Claude, ChatGPT …) | **KI-Chat** (`/chat`), in der Beta |
|---|---|---|
| Vor einer Änderung | Hängt von Ihrer App ab. Ruft sie ein schreibendes Tool auf, läuft es durch | Es erscheint eine Karte **Bestätigung erforderlich** und nichts passiert bis **Bestätigen und ausführen** |
| Geld erstatten oder Rechnungen ausstellen | Standardmäßig gesperrt | Mit Bestätigungskarte |
| Wer stellt die KI bereit | Ihr Claude- oder ChatGPT-Konto | Hotelier Tools, sofern KI im Dashboard eingeschaltet ist. Verbraucht Ihr KI-Guthaben |

Wenn Ihnen unwohl bei dem Gedanken ist, dass eine Maschine Ihre Preise anfasst, nutzen Sie den KI-Chat für Änderungen und Ihre eigene KI für Fragen.

## Berechtigungen: Nur lesen oder Vollzugriff

Wenn Sie Ihre KI verbinden, öffnet sich **MCP-Zugriff autorisieren**. Dort treffen Sie zwei Entscheidungen:

- **Was er darf.** Anfangs ist **Vollzugriff** ausgewählt. Stellen Sie zum Einstieg auf **Nur lesen** um: Die KI sieht, was Ihre Rolle sieht, und ändert nichts.
- **Läuft ab nach.** 30, 90, 180 oder 365 Tagen. Verlängert sich nicht automatisch.

Die Berechtigung lässt sich nachträglich nicht ändern. Um zwischen beiden zu wechseln, verbinden Sie die KI neu.

::callout{type="warning" title="Was Vollzugriff bedeutet"}
Damit kann Ihre KI Buchungen anlegen, Preise ändern, Verkäufe stoppen, geplante Aufgaben anhalten oder das gespeicherte Passwort für Little Hotelier ändern – immer im Rahmen Ihrer Rolle. Ein Vorschlag im Chat ist eine gute Gewohnheit, aber keine Sicherung. Die Sicherung ist **Nur lesen**.
::

Standardmäßig dürfen Inhaber, Administrator und Leitung eine KI verbinden. Die Rezeption darf es nicht, es sei denn, Sie erteilen diese Berechtigung. Die Rollen sind erklärt unter [Wer was in Ihrem Team darf](/blog/team-roles-permissions-little-hotelier).

Noch ein Punkt: **Nur lesen** begrenzt die Verbindung mit Hotelier Tools. Mit Ihrem Login für Little Hotelier können Sie in Little Hotelier selbst weiterhin alles ändern.

## Schritt für Schritt

### 1. KI mit „Nur lesen“ verbinden

Little Hotelier muss unter **Zugangsdaten** (`/credentials`) verbunden sein. Die Serveradresse finden Sie unter **API & MCP > MCP-Einrichtung** (`/developer/mcp-setup`):

`https://dashboard.hotelier.tools/api/mcp`

Die Schritte für die jeweilige App stehen in der passenden Anleitung: [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) oder [Gemini, Grok und Codex](/blog/connect-gemini-grok-codex-to-little-hotelier).

### 2. Erst einen Vorschlag anfordern

Nennen Sie Zimmer, Daten mit Jahreszahl, Kanal und was unangetastet bleiben soll. „Mach das Wochenende teurer“ kann vieles bedeuten; „das Doppelzimmer, Nächte vom 4. und 5. Juni 2027, auf 95 €“ nur eines.

### 3. Entscheiden, wer die Änderung übernimmt

- **Sie**, in der **Preiskonfiguration** (`/price-recommendations`), mit dem Vorschlag vor sich.
- **Der KI-Chat**, mit seiner Bestätigungskarte.
- **Ihre KI**, mit einer neuen Verbindung mit **Vollzugriff**, die nach 30 Tagen abläuft. In Claude öffnen Sie den Connector, gehen zu **Permissions** und stellen schreibende Tools auf **Always ask**. Diese Option wird schrittweise für kostenpflichtige Tarife ausgerollt, sodass Sie sie womöglich noch nicht sehen ([Claude-Hilfe](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

### 4. An einer weit entfernten Nacht testen

Ein Zimmer, eine Nacht, mehrere Monate im Voraus. Geht etwas schief, haben Sie Zeit, es zu korrigieren, bevor jemand bucht.

### 5. Prüfen und schließen

Sehen Sie sich das Ergebnis in Little Hotelier an. Wenn Sie eine Verbindung mit **Vollzugriff** angelegt haben, trennen Sie sie danach unter **API & MCP > API-Schlüssel** (`/developer/api-keys`) mit **Widerrufen**. Die Verbindung mit **Nur lesen** kann bleiben.

## Beispiel: Stadtfest-Wochenende im Hostal Las Tinajas

Das Hostal Las Tinajas ist erfunden, ebenso seine zwölf Zimmer und seine Inhaberin Marta. Das Fest läuft von Freitag, 4., bis Sonntag, 6. Juni 2027. Mit ihrer KI auf **Nur lesen** tippt sie ein:

::prompt{label="Ihre KI, auf Nur lesen"}
Schau dir über Hotelier Tools das Doppelzimmer für die Nächte vom 4., 5. und 6. Juni 2027 an. Ich möchte 95 € am Freitag und Samstag, keine Anreise am Samstag und keine Anreise am Sonntag nur auf Booking.com. Erstelle mir eine Tabelle mit dem aktuellen Stand, was sich ändern würde und wo jeder Punkt eingetragen wird. Ändere nichts.
::

Sie erhält diese Tabelle:

| Nacht | Jetzt | Vorschlag | Wo eingetragen |
|---|---|---|---|
| Freitag, 4. | 78 €, Anreise offen | 95 € | Little Hotelier |
| Samstag, 5. | 82 €, Anreise offen | 95 €, keine Anreise | Little Hotelier |
| Sonntag, 6. | 70 €, Anreise offen | 70 €, keine Anreise auf Booking.com | SiteMinder |

Marta fallen zwei Dinge auf. Erstens: Die Anreisesperre am Samstag in Little Hotelier gilt nicht nur für Booking.com, sondern auch für ihre Website und alle anderen Kanäle, die diese Sperre unterstützen. Das passt für sie: Wer am Freitag anreist, kann beide Nächte bleiben. Zweitens: Ihre nicht erstattbare Rate fehlt in der Tabelle. Sie ist abgeleitet – ihr Preis berechnet sich aus dem Doppelzimmer, und die Samstagssperre greift auch dort.

Sie hebt sich die Tabelle mit den alten Preisen auf, falls sie zurückrudern möchte. Dann übernimmt sie Preise und Anreisesperre im KI-Chat, prüft die Karte und bestätigt. Die Sperre für Booking.com beauftragt sie separat, damit sie jeden Punkt an der richtigen Stelle prüfen kann.

::callout{type="tip" title="Ist Ihr Autopilot eingeschaltet?"}
Ein von Hand eingetragener Preis kann sich bei der nächsten Berechnung wieder verschieben. Wenn er stehen bleiben soll, bitten Sie darum, ihn zusätzlich als Festpreis für diese Nächte zu speichern und die Sperren so beizubehalten, wie Sie sie gesetzt haben. Den Festpreis sehen Sie unter **Preiseinstellungen > Datumsregeln** (`/pricing/settings/dates`).
::

## Fünf Prompts zum Kopieren

Ersetzen Sie die Angaben in eckigen Klammern. Die ersten vier lesen nur. Der fünfte ändert tatsächlich etwas: Er braucht **Vollzugriff** oder den KI-Chat.

::prompt{label="1. Nächte, die nicht buchbar sind"}
Sag mir über Hotelier Tools für jedes Zimmer, welche Nächte in den nächsten 30 Tagen nicht buchbar sind und warum: kein Preis, keine Anreise, keine Abreise oder nicht ausgelesen.
::

::prompt{label="2. Regeln verständlich erklärt"}
Erkläre mir meine Preisregeln so, als hätte ich gerade erst im Hotel angefangen, und sag mir, warum [Zimmer] für die Nacht vom [Datum mit Jahreszahl] genau diesen empfohlenen Preis hat.
::

::prompt{label="3. Widersprüche in den Beschreibungen"}
Lies meine Unterkunftsbeschreibung, die Zimmerbeschreibungen und meine Richtlinien. Widerspricht sich irgendwo etwas bei Zeiten, Parken, Frühstück, Betten oder Haustieren? Mach mir eine Liste und ändere nichts.
::

::prompt{label="4. Was sich geändert hat"}
Zeig mir die Preise, die in den letzten 7 Tagen in Little Hotelier eingetragen wurden, mit altem Wert, neuem Wert und Grund.
::

::prompt{label="5. Nur ein Kanal"}
Ich möchte auf Booking.com für die Nacht vom [Datum mit Jahreszahl] die Anreise für [Zimmer] sperren. Zeig mir zuerst den aktuellen Stand und warte, bis ich Ja sage. Fasse keine anderen Kanäle und keine anderen Daten an. Wenn du fertig bist, sag mir, was sich wirklich geändert hat und was nicht.
::

Weitere Alltagsideen finden Sie unter [Prompts für Little Hotelier mit KI](/blog/ai-prompts-little-hotelier-recipes).

## So prüfen Sie, ob die Änderung in Little Hotelier angekommen ist

Ein „Erledigt“ der KI reicht nicht. Schauen Sie hier nach:

| Was Sie geändert haben | Wo Sie nachsehen |
|---|---|
| Preis, Anreisen, Abreisen, Mindestaufenthalt | **Front Desk > Inventory** in Little Hotelier |
| Verkauf oder Anreisen auf einem Kanal | **Channel Manager > Inventory** in Little Hotelier |
| Jeder übernommene Preis, mit Datum und Grund | **Verlauf & Ergebnisse** (`/pricing-log`) in Hotelier Tools |
| Beschreibungen | Ihre Buchungsseite, nachdem Sie sie eingefügt haben |

Wenn die KI Preise übernimmt, geht außerdem eine E-Mail mit den Änderungen an Ihre Berichtsempfänger – es sei denn, Sie bitten sie, keine zu senden. Wenn Sie die Preise selbst auf der Seite übernehmen, setzen Sie vorher das Häkchen bei **Mir eine E-Mail mit diesen Änderungen senden**.

## Grenzen

- Die Verbindung mit Ihrer KI und der KI-Chat sind in der **Beta**. Der Preisbereich ist in der **Alpha**.
- Eine KI kann ein Datum oder ein Zimmer falsch lesen. Prüfen Sie die Tabelle, bevor Sie Ja sagen.
- Es gibt kein automatisches Rückgängigmachen.
- Was Ihre KI liest, geht an das Unternehmen, das sie bereitstellt. Für die Einrichtung braucht sie keine Gästenamen – fragen Sie also nicht danach.

::callout{type="info" title="Eigenständiges Tool"}
Hotelier Tools gehört nicht zu SiteMinder, Little Hotelier, Anthropic oder OpenAI und wird von ihnen nicht empfohlen. Es verbindet sich über die eigenen Little-Hotelier-Zugangsdaten Ihres Hotels.
::

::demo-cta{path="/price-recommendations"}
::

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder schauen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) an, ganz ohne Anmeldung.

## Zusammenfassung

- Eine KI kann Preise für bestimmte Nächte sowie Anreisen und Abreisen in Little Hotelier ändern. Kanalsperren gehen an SiteMinder.
- Preisregeln und Beschreibungen bleiben in Hotelier Tools, bis Sie sie übernehmen oder einfügen.
- Zimmer, Raten, Steuern, Fotos und Verbindungen ändern weiterhin Sie selbst.
- Starten Sie mit **Nur lesen**, lassen Sie sich eine Vorher-Nachher-Tabelle zeigen und testen Sie an einer weit entfernten Nacht.
- Prüfen Sie immer im **Inventory**. Steht es dort nicht, ist es nicht angekommen.
