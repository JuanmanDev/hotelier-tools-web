---
title: "Prompts, die mit KI-Assistenten für Little Hotelier funktionieren: 25 Rezepte für Rezeption, Housekeeping, Revenue und Buchhaltung"
seoTitle: "25 KI-Prompts für den Betrieb mit Little Hotelier"
description: "25 fertige Prompts für Claude oder ChatGPT mit Hotelier Tools: Anreisen, Zahlungen, Verfügbarkeit, Preise, Rechnungen und E-Mails, jeweils mit Prüfhinweis."
date: 2026-11-26
category: ai
tags: [ki, prompts, mcp, claude, chatgpt, little hotelier, rezeption, betrieb, revenue]
keywords: [little hotelier prompts, ki prompts hotel rezeption, claude prompts hotelmanagement, chatgpt hotel prompts, hotel ki prompt beispiele, little hotelier ki-assistent fragen, hotelbetrieb prompts mcp, hotel revenue prompts ki]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Startbildschirm des Hotelier-Tools-KI-Assistenten mit vorgeschlagenen Fragen zu Anreisen, Zahlungen und Verfügbarkeit"
faq:
  - q: "Ändern diese Prompts etwas in Little Hotelier?"
    a: "Die meisten nicht. Sie fragen nach Informationen. Die als Vorschlag gekennzeichneten Prompts bitten den Assistenten, eine Änderung zuerst anzuzeigen. Jeder Prompt, der eine Änderung anwendet, braucht Ihre Bestätigung, und manche Tools laufen außerhalb des Dashboards ohne Karte."
  - q: "Welche KI-App funktioniert mit diesen Prompts am besten?"
    a: "Jeder MCP-Client, der die Hotelier-Tools-Tools auflistet: Claude, ChatGPT, Cursor oder VS Code. Die Ergebnisse hängen davon ab, welche Tools Ihr Schlüssel erlaubt, prüfen Sie also zuerst die Berechtigungen."
  - q: "Warum weichen meine Antworten vom Dashboard ab?"
    a: "Der Assistent liest über Tools mit Datumsfenstern und Filtern. Bitten Sie ihn, die verwendeten Daten und Filter zu nennen, und vergleichen Sie dasselbe Fenster im Dashboard, bevor Sie der Zahl vertrauen."
  - q: "Kann ich diese Prompts speichern?"
    a: "Ja. Speichern Sie die, die Sie oft nutzen, in Ihrer KI-App und behalten Sie die Formulierung, die eine klare Antwort geliefert hat. Fügen Sie dem Prompt das Datumsfenster hinzu, denn 'diese Woche' kann für verschiedene Tools Verschiedenes bedeuten."
  - q: "Sollte ein Gast diese Prompts je sehen?"
    a: "Nein. Sie sind für das Personal. Ein Assistent für Gäste braucht ein eigenes Design mit weniger Tools und klaren Grenzen. Dazu siehe die WebMCP- und REST-Anleitungen."
---

Ein guter Prompt für einen Hotel-Assistenten tut drei Dinge: Er nennt das Datumsfenster, er nennt die gewünschte Ausgabe und er sagt, was zu tun ist, wenn die Antwort unklar ist. Die folgenden Rezepte folgen diesem Muster. Jedes sagt, welche Art Tool es nutzt und was Sie prüfen sollten, bevor Sie auf die Antwort hin handeln.

Verbinden Sie zuerst Ihren Assistenten mit [der MCP-Einrichtungsanleitung](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Lesen Sie [die Tool-Liste](/blog/hotelier-tools-mcp-tools-list), um zu sehen, was jede Art von Tool kann.

## Rezeption

1. **Anreisen mit Problemen.** "Liste die Anreisen für morgen auf. Sage zu jeder, ob ein Zimmer zugewiesen ist und ob noch eine Zahlung aussteht. Setze die Probleme an den Anfang."
   *Tools: lesen. Prüfen: Das Datumsfenster in Ihrer Antwort stimmt mit dem Dashboard überein.*

2. **Check-in-Bereitschaft.** "Welche Anreisen in den nächsten 3 Tagen haben kein zugewiesenes Zimmer oder es fehlt ein Ausweisdokument? Nenne Gastname und Datum."
   *Tools: lesen. Prüfen: Fehlende Ausweise hängen davon ab, was das Gästeverzeichnis enthält.*

3. **Späte Anreisen.** "Wer checkt heute nach 20:00 Uhr ein, laut Reservierungsdaten? Fasse ihre Zimmerkategorien in je einer Zeile zusammen."
   *Tools: lesen. Prüfen: Ankunftszeiten sind nur so gut wie das, was die Buchung enthält.*

4. **Gäste mit offenem Betrag.** "Welche Reservierungen mit Abreise in den nächsten 7 Tagen haben einen unbezahlten Restbetrag? Summiere den Betrag."
   *Tools: lesen. Prüfen: Die Summe nutzt die Beträge, die der Assistent sieht, nicht Ihre Bank.*

5. **Eine Erinnerung entwerfen, nicht senden.** "Entwirf für die drei Reservierungen mit unbezahltem Restbetrag eine höfliche Erinnerung auf Deutsch. Sende nichts."
   *Tools: nur lesen. Prüfen: Sie senden sie selbst.*

## Verfügbarkeit und Verkauf

6. **Freie Daten.** "Prüfe die Verfügbarkeit für jede Zimmerkategorie vom 3. bis 7. März. Zeige eine Tabelle mit den Zimmerkategorien als Zeilen und den Nächten als Spalten."
   *Tools: lesen (`check_availability`). Prüfen: Die Tabelle stimmt mit dem Kalender überein.*

7. **Lückennächte.** "Welche einzelnen Nächte in den nächsten 30 Tagen sind für jede Zimmerkategorie frei? Das sind die Lücken, die man mit einer Aktion füllen kann."
   *Tools: lesen. Prüfen: Füll-Angebote brauchen eine Person, die Preise festlegt.*

8. **Kanalprüfung.** "Welche Kanäle sind derzeit für irgendeine Zimmerkategorie gestoppt? Nenne Kanal und Daten."
   *Tools: lesen. Prüfen: Stop-Sell-Änderungen erfolgen nur im Dashboard oder über einen freigegebenen Schreibzugriff.*

## Preise und Revenue

9. **Preisvergleich.** "Vergleiche unsere Preise für die nächsten 14 Nächte mit den Wettbewerberpreisen, die du hast. Sage mir, wo wir am günstigsten und wo am teuersten sind, nach Nacht."
   *Tools: lesen. Prüfen: Wettbewerberdaten tragen ein eigenes Aktualitätsdatum.*

10. **Empfehlungen zur Prüfung.** "Zeige die Preisempfehlungen für die nächsten 14 Nächte mit Begründung und erwarteter Änderung. Wende nichts an."
    *Tools: lesen. Prüfen: Wenden Sie im Dashboard an, nachdem Sie die Begründungen gelesen haben.*

11. **Wöchentliche Umsatzübersicht.** "Fasse die Reservierungen der letzten Woche nach Zimmerkategorie zusammen: Anzahl Nächte, Gesamtbetrag und Durchschnitt pro Nacht. Markiere Auffälliges."
    *Tools: lesen. Prüfen: Bestätigen Sie die Summe für eine Zimmerkategorie gegen Ihre Buchhaltung.*

## Reservierungen

12. **Vorgeschlagene Änderung.** "Schlage für Reservierung 1234 vor, die Abreise auf den 9. zu verschieben. Zeige das Vorher und Nachher und wende es noch nicht an."
    *Tools: lesen und vorschlagen (`propose_reservation_changes`). Prüfen: Lesen Sie den Vorschlag Zeile für Zeile.*

13. **Eine Buchung finden.** "Finde die Reservierung für einen Gast namens Ana Pérez mit Anreise im Februar. Wenn es mehrere gibt, liste sie mit Daten auf."
    *Tools: lesen. Prüfen: Gleichen Sie nach Daten ab, nicht nur nach Namen.*

14. **Stornoregeln.** "Wie lauten die Stornobedingungen für Reservierung 1234, und wann endet das Fenster für kostenlose Stornierung?"
    *Tools: lesen (`get_cancellation_policy`). Prüfen: Zitieren Sie dem Gast die Bedingungen erst, nachdem Sie sie gelesen haben.*

## Rechnungen und Buchhaltung

15. **Fehlende Rechnungen.** "Welche Aufenthalte mit Abreise letzte Woche haben noch keine Rechnung? Warum kann jeder noch nicht in Rechnung gestellt werden?"
    *Tools: lesen. Prüfen: Der angezeigte Grund ist das, was Sie zuerst beheben sollten.*

16. **Quartalsübersicht für den Steuerberater.** "Liste die im letzten Quartal ausgestellten Rechnungen nach Monat mit Anzahl und Summe auf. Nimm keine Entwürfe auf."
    *Tools: lesen. Prüfen: Vergleichen Sie die Summe mit Ihrem Rechnungsverzeichnis.*

17. **Lieferantenrechnungen zur Prüfung.** "Welche in diesem Monat empfangenen Lieferantenrechnungen warten auf Prüfung? Zeige Lieferant, Betrag und Datum."
    *Tools: lesen (empfangene Rechnungen). Prüfen: Jede IBAN-Warnung kommt zuerst.*

## E-Mails und Verwaltung

18. **E-Mail-Triage.** "Liste die in den letzten 3 Tagen an der Rechnungsadresse eingegangenen Nachrichten nach Absender gruppiert auf. Markiere alles, was eine Bankänderung oder eine Zahlung erwähnt, als dringend."
    *Tools: lesen (Hotel-E-Mail). Prüfen: Der Absender ist eine Behauptung, kein Beweis; verifizieren Sie telefonisch.*

19. **Expedia-Zahlungsanfragen.** "Welche Expedia-Collect-Zahlungsanfragen sind noch offen? Zeige Reservierung und Betrag."
    *Tools: lesen. Prüfen: Bestätigen Sie im Expedia-Bildschirm, bevor Sie einem Gast nachgehen.*

20. **Zahlungslinks.** "Welche Reservierungen mit Restbetrag haben noch keinen Zahlungslink? Erstelle keine."
    *Tools: lesen. Prüfen: Das Erstellen von Links ist ein eigener Schritt, den eine Person freigibt.*

## Teams und Planung

21. **Schichtübergabe.** "Gib mir eine Übergabe für heute Abend: Anreisen, Abreisen, offene Probleme und alles mit einem Zahlungsproblem. Halte sie unter 150 Wörtern."
    *Tools: lesen. Prüfen: Ein kurzer Blick ins Dashboard, bevor die Schicht beginnt.*

22. **Housekeeping-Liste.** "Liste die Zimmer mit Abreise heute und die Zimmer mit Anreise morgen in zwei Spalten auf, damit das Housekeeping den Wechsel planen kann."
    *Tools: lesen. Prüfen: Zimmerzuweisungen ändern sich im Laufe des Tages.*

23. **Zusatzbetten.** "Welche Anreisen in den nächsten 7 Tagen brauchen ein Zusatzbett oder ein Kinderbett? Zeige Zimmerkategorie und Anzahl der Gäste."
    *Tools: lesen. Prüfen: Bestätigen Sie mit dem Gast, bevor Sie das Zimmer vorbereiten.*

## Mit den Antworten arbeiten

24. **Nach der Methode fragen.** "Sage mir, welche Tools du genutzt hast, das Datumsfenster und die Filter. Gib dann die Antwort."
    *Nutzen Sie es immer, wenn die Antwort wichtig ist, etwa bei einer Zahlung oder einer Rechnung.*

25. **Nach Unsicherheit fragen.** "Was in dieser Antwort ist unsicher oder fehlt? Welches Feld hast du nicht gefunden?"
    *Nutzen Sie es, wenn eine Zahl zu glatt aussieht.*

## Regeln für jeden Prompt

- Nennen Sie die Daten vollständig, etwa 3. bis 7. März 2027.
- Fragen Sie nach den verwendeten Tools und Filtern, wenn eine Zahl eine Entscheidung bestimmt.
- Bitten Sie vor jeder Änderung um einen Vorschlag und lesen Sie ihn.
- Lassen Sie den Assistenten bei Lese-Tools, es sei denn, eine Person überwacht jeden Schritt.

Als Nächstes: [die sechs Wege, Little Hotelier zu steuern](/blog/ways-to-control-little-hotelier-with-ai-and-code) oder [die Entscheidungshilfe WebMCP, MCP und REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
