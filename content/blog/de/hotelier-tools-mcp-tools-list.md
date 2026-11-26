---
title: "Hotelier-Tools-MCP-Tools: was ein KI-Assistent lesen und was er ändern kann (Lesen vs. Schreiben)"
seoTitle: "Hotelier Tools MCP-Tools: Lesen und Schreiben im Überblick"
description: "Die Tool-Arten des Hotelier-Tools-MCP-Servers für Claude, ChatGPT und Cursor: Lese- und Schreib-Tools, Dashboard-Aktionen und wie Sie die aktuelle Liste sehen."
date: 2026-11-26
category: ai
tags: [mcp, tools, ki-assistent, claude, chatgpt, cursor, little hotelier, berechtigungen]
keywords: [hotelier tools mcp tools, mcp server hotel tool-liste, little hotelier mcp tools, claude little hotelier tools, chatgpt little hotelier mcp, mcp lese- und schreib-tools hotel, check_availability mcp, list_arrivals mcp tool]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "MCP-Einrichtungsseite in Hotelier Tools mit der Serveradresse, dem Schlüssel-Platzhalter und den Tabs zur Client-Konfiguration"
faq:
  - q: "Wie viele Tools hat der Hotelier-Tools-MCP-Server?"
    a: "Mehr als 100 Hotel-Tools, Stand Ende November 2026. Die aktuelle Liste ändert sich mit Veröffentlichungen. Bitten Sie daher Ihren Client, die Tools aufzulisten, oder prüfen Sie die MCP-Einrichtungsseite."
  - q: "Welche Tools lesen nur Daten?"
    a: "Beispiele sind list_arrivals, check_availability, list_room_types, list_hotel_mail_messages, list_hotel_mail_addresses, list_expedia_payment_requests und get_cancellation_policy. Ihre Namen sagen, was sie tun, und sie ändern nichts."
  - q: "Welche Tools ändern Daten?"
    a: "Beispiele sind apply_reservation_changes, apply_price_recommendations, set_channel_stop_sell, create_payment_link, request_expedia_payments und rotate_hotel_mail_address. Ein Schreibzugriff läuft, sobald das Tool aufgerufen wird."
  - q: "Kann ein KI-Assistent einem Gast eine Rechnung senden?"
    a: "Nicht über MCP. Rechnungen per E-Mail an Gäste senden, Rückerstattungen, die INE-Statistik einreichen, Teameinladungen, Gästelinks per E-Mail senden, Booking.com-Fragen beantworten und die Wartelistenprüfung, die Gäste anschreibt, gibt es nur im Dashboard."
  - q: "Wie verhindere ich, dass ein Agent Änderungen vornimmt?"
    a: "Nutzen Sie einen Schlüssel nur mit Leseberechtigungen und weisen Sie den Agenten in seinen Anweisungen an, Lese-Tools zu nutzen. Ein Schlüssel kann nicht mehr, als die Person dahinter darf, die Berechtigungen sind also die eigentliche Kontrolle."
---

Wenn Sie Claude, ChatGPT oder Cursor mit Hotelier Tools verbinden, erhält der Assistent eine Liste von Tools. Jedes Tool hat einen Namen, eine verständliche Beschreibung und die Eingaben, die es akzeptiert. Dieser Artikel erklärt die Arten von Tools auf dem Server, gibt Beispiele für lesende und schreibende, listet die Aktionen auf, die dem Dashboard vorbehalten sind, und zeigt, wie Sie die aktuelle Liste selbst prüfen.

Wenn Sie noch nicht verbunden haben, folgen Sie [der MCP-Einrichtungsanleitung](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Zum Unterschied zwischen dem Server und einem einfachen REST-Aufruf lesen Sie [was ein MCP-Server ist](/blog/what-is-mcp-server-hotels).

## Wie viele Tools gibt es?

Der Hotelier-Tools-MCP-Server bietet mehr als 100 Hotel-Tools. Diese Zahl ändert sich, wenn Funktionen hinzukommen, verlassen Sie sich also für keine langfristige Planung darauf. Bitten Sie Ihren Client, die Tools aufzulisten, oder öffnen Sie die MCP-Einrichtungsseite im Dashboard, die zeigt, was Ihr Schlüssel nutzen kann.

## Lese-Tools: unbedenklich, jederzeit zu fragen

Lese-Tools liefern Informationen und ändern nichts. Nutzen Sie sie für Fragen, Berichte und Prüfungen. Beispiele:

| Tool | Was der Assistent erhalten kann |
|---|---|
| `list_arrivals` | Gäste, die in einem Datumsbereich einchecken, mit Status und Zahlungsstatus |
| `check_availability` | Ob Zimmerkategorien für einen Datumsbereich frei sind |
| `list_room_types` | Die Zimmerkategorien und ihre Namen |
| `list_hotel_mail_messages` | Nachrichten, die die Rechnungsadresse der Unterkunft erreicht haben |
| `list_hotel_mail_addresses` | Die Adressen, die Hotel-E-Mails empfangen |
| `list_expedia_payment_requests` | Expedia-Collect-Zahlungsanfragen und ihr Status |
| `get_cancellation_policy` | Die Stornobedingungen, die für eine Buchung gelten |

Lese-Tools sind der richtige Standard für einen Assistenten. Fragen Sie ihn etwa "welche Anreisen dieser Woche haben noch kein zugewiesenes Zimmer?" und prüfen Sie die Antwort die ersten Male gegen das Dashboard.

## Schreib-Tools: Sie laufen beim Aufruf

Schreib-Tools ändern Daten in Little Hotelier oder senden etwas an einen Gast. Beispiele:

| Tool | Was es ändert |
|---|---|
| `propose_reservation_changes` | Zeigt ein Vorher und Nachher für eine Reservierung. Es ändert von sich aus nichts. |
| `apply_reservation_changes` | Wendet die vorgeschlagene Änderung an. Es erfordert `confirmed: true`. |
| `apply_price_recommendations` | Schreibt empfohlene Preise in Little Hotelier |
| `set_channel_stop_sell` | Stoppt oder öffnet den Verkauf auf einem Kanal |
| `create_payment_link` | Erstellt einen Zahlungslink, den ein Gast nutzen kann |
| `request_expedia_payments` | Bittet Expedia, die Zahlung einzuziehen |
| `rotate_hotel_mail_address` | Ersetzt die Rechnungsadresse der Unterkunft |

Der Reservierungsablauf hat bewusst zwei Schritte. Bitten Sie um einen Vorschlag, lesen Sie das Vorher und Nachher und wenden Sie dann mit Bestätigung an. Machen Sie das bei jedem Tool, das schreibt, zur Gewohnheit.

::callout{type="warning" title="Keine Freigabekarte außerhalb des Dashboards"}
Im Dashboard wartet eine Änderung darauf, dass eine Person sie freigibt. Wenn Claude, ChatGPT oder Cursor ein Schreib-Tool aufruft, läuft es sofort. Die Bestätigung in Ihrer KI-App ist die einzige Kontrolle. Lassen Sie sie daher eingeschaltet und nutzen Sie mit diesem Server keine Auto-Run-Modi.
::

## Aktionen nur im Dashboard

Einige Aktionen sind bewusst nicht im MCP-Server enthalten, weil sie Gäste oder Behörden erreichen und eine Person den Knopf drücken muss. Stand heute sind das:

- Rechnungen per E-Mail an Gäste senden
- Rückerstattungen
- die INE-Statistik einreichen
- Teameinladungen
- Gästelinks per E-Mail senden
- Booking.com-Fragen beantworten
- die Wartelistenprüfung, die Gäste anschreibt

Wenn Sie eine davon aus Code brauchen, hat die REST API eigene Regeln. Lesen Sie [die Anleitung zur Rechnungs-API](/blog/hotel-api-invoices-pdf-download), bevor Sie etwas automatisieren, das an einen Gast sendet.

## Berechtigungen bestimmen, was ein Tool kann

Ein Tool ist keine Berechtigung. Ein Schlüssel trägt die Berechtigungen der Person, die ihn erstellt hat, für eine Unterkunft. Ein Rezeptions-Schlüssel kann Anreisen auflisten, aber keine Preise anwenden, wenn seine Rolle das nicht erlaubt. Die sicherste Einrichtung ist daher:

1. Erstellen Sie einen Schlüssel für den Assistenten, nach der App benannt, etwa `claude-desk`.
2. Geben Sie der Person dahinter nur die Rolle, die die Aufgabe des Assistenten braucht.
3. Prüfen Sie, dass der Assistent einen klaren Berechtigungsfehler erhält, wenn er etwas außerhalb dieser Rolle versucht.

## Wie Sie die aktuelle Liste sehen

- Bitten Sie in Ihrem KI-Client darum, die vom Hotelier-Tools-Server verfügbaren Tools aufzulisten. Jeder MCP-Client zeigt sie an.
- Öffnen Sie die MCP-Einrichtungsseite im Dashboard für die aktuelle Adresse und die Schlüssel-Platzhalter.
- Lesen Sie die Beschreibung jedes Tools, bevor Sie es zum ersten Mal nutzen.

## Zusammenfassung

- Mehr als 100 Tools; lesen Sie die aktuelle Liste, statt einer Zahl zu trauen.
- Lese-Tools sind für Fragen unbedenklich. Schreib-Tools laufen, sobald sie aufgerufen werden.
- Reservierungsänderungen haben zwei Schritte: vorschlagen, dann mit `confirmed: true` anwenden.
- Einige Aktionen bleiben bewusst im Dashboard.
- Die Berechtigungen des Schlüssels sind die eigentliche Grenze, legen Sie sie daher eng fest.

Als Nächstes: [Beispiel-Prompts für KI-Assistenten](/blog/ai-prompts-little-hotelier-recipes) und [der Vergleich MCP gegen REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
