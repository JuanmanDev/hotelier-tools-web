---
title: "Hotelbeschreibung für Little Hotelier mit KI übersetzen, prüfen und dann in jedem Kanal veröffentlichen"
seoTitle: "Little-Hotelier-Beschreibungen mit KI übersetzen (2026)"
description: "Unterkunfts- und Zimmertexte per KI in jede Gastsprache übersetzen, vorab die Kosten prüfen, jeden Entwurf durchsehen und in Little Hotelier veröffentlichen."
date: 2026-11-25
category: ai
tags: [übersetzung, unterkunftsbeschreibung, little hotelier, ki, mehrsprachig, kanäle]
keywords: [little hotelier übersetzung, hotelbeschreibung mit ki übersetzen, hotelbeschreibung mehrere sprachen, little hotelier unterkunftsbeschreibung, zimmerbeschreibung hotel übersetzen, mehrsprachiges hotelangebot, booking.com hotelbeschreibung übersetzen, little hotelier spracheinstellungen]
feature: ai-assistant
demoPath: /settings/property-details
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Dashboard-Übersicht von Hotelier Tools, der Ausgangspunkt für die Unterkunftseinstellungen, in denen die Hoteltexte gespeichert und übersetzt werden"
faq:
  - q: "Kann Hotelier Tools meine Little-Hotelier-Beschreibungen übersetzen?"
    a: "Ja. Unterkunfts- und Zimmertexte werden aus Little Hotelier gelesen, und die KI entwirft die fehlenden Übersetzungen für jede Gastsprache, die Sie eingerichtet haben. Nichts wird gespeichert, bevor Sie es geprüft haben."
  - q: "Was kostet die Übersetzung?"
    a: "Fordern Sie zuerst eine Schätzung an. Sie listet jeden Aufruf auf, den Höchstbetrag, den er im ungünstigsten Fall kosten darf, und die Summe in Mikrodollar, und sie ruft kein Modell auf. Kann das Konto gerade nicht zahlen, sagt die Schätzung das."
  - q: "Überschreiben KI-Übersetzungen meine eigenen Texte?"
    a: "Standardmäßig nicht. Es werden nur fehlende Übersetzungen entworfen. Gespeicherte Übersetzungen zu überschreiben, ist eine ausdrückliche Entscheidung."
  - q: "Wie schicke ich die Texte an Little Hotelier?"
    a: "Veröffentlichen Sie jeweils eine Gruppe, etwa den allgemeinen Tab, einen Zimmertyp oder die Ratenpläne, oder veröffentlichen Sie alle ausstehenden Gruppen. Jede Veröffentlichung wird protokolliert, mit der Anfrage und der Antwort von Little Hotelier selbst."
  - q: "Macht das wöchentliche Einlesen meine Änderungen rückgängig?"
    a: "Ein Text, den Sie in Hotelier Tools ändern, wird als Ihrer markiert, und das wöchentliche Einlesen aus Little Hotelier behält ihn bei. Speichern Sie den Wert von Little Hotelier erneut, wird die Markierung entfernt."
---

Ein Gast, der Ihr Hotel in seiner eigenen Sprache liest, bucht häufiger. Little Hotelier speichert Ihre Beschreibungen, übersetzt sie aber nicht für jeden Kanal und jede Gastsprache. Dieser Leitfaden zeigt, wie Hotelier Tools Ihre Unterkunfts- und Zimmertexte liest, die Übersetzungen mit KI entwirft, Sie diese prüfen lässt und das Ergebnis zurück in Little Hotelier veröffentlicht.

## Was übersetzt wird

**Property & rooms** (`/settings/property-details`) enthält die Texte der Unterkunft, die Gäste sehen: die allgemeinen Texte und die Richtlinien, jeden Zimmertyp mit Name, Beschreibung und Eckdaten, die Ratenpläne und die Extras. Zu jedem Text sehen Sie seine Quelle, seine Übersetzungen und ob die KI ihn liest. Auch die Reihenfolge der Zimmertypen bleibt erhalten.

Die Basissprache ist Ihre eigene. Jede weitere Gastsprache, die Sie einrichten, bekommt ihren eigenen Entwurf.

## Zuerst einlesen

Drücken Sie die Aktion zum Einlesen, oder überlassen Sie das der nächtlichen Aufgabe `refreshPropertySetup`. Beim Einlesen werden die Eckdaten der Unterkunft, die Zimmertypen, Ratenpläne und Extras aus Little Hotelier geholt, und die physischen Zimmer jedes Zimmertyps bleiben erhalten. Während des Einlesens wird nichts in Little Hotelier geschrieben.

## Schätzen, bevor Sie Geld ausgeben

Drücken Sie vor jedem KI-Aufruf auf **Translate the rest with AI** und prüfen Sie die Schätzung. Sie listet die Aufrufe auf, jeder innerhalb seines Limits pro Aufruf, und ein langer Text wird nach Sprache aufgeteilt. Sie zeigt, was jeder Aufruf im ungünstigsten Fall kosten darf, die Summe und ob Ihr Konto das gerade bezahlen kann. Die Schätzung ruft kein Modell auf und kostet nichts.

::callout{type="tip" title="Erst schätzen, dann übersetzen"}
Beginnen Sie mit einer Sprache und einem Zimmertyp. Prüfen Sie die Kosten und die Qualität des Entwurfs, und übersetzen Sie dann den Rest.
::

## Übersetzen, dann prüfen

Der Übersetzungsschritt entwirft die fehlenden Übersetzungen für jeden Text und jede Sprache außer der Basissprache. Standardmäßig ersetzt er keine Texte, die Sie bereits gespeichert haben. Wenn Sie das möchten, müssen Sie es mit einem ausdrücklichen Überschreiben festlegen.

Die Entwürfe werden erst gespeichert, nachdem Sie sie geprüft haben. Lesen Sie jeden Entwurf im Vergleich mit dem Original: Prüfen Sie Zimmernamen, Entfernungen, Richtlinien und Preise, denn eine Übersetzung kann eine Tatsache falsch wiedergeben, und sie wird unter Ihrem Namen veröffentlicht.

Jeder KI-Entwurf wird von Ihrem Konto bezahlt. Berechnet werden die tatsächlichen Kosten, nicht der ungünstigste Fall, und sie werden mit dem Entwurf angezeigt.

## In Little Hotelier veröffentlichen

**Publish changes to Little Hotelier** schreibt, was Sie geändert haben, in Little Hotelier. Sie wählen, was gesendet wird:

- **Jeweils eine Gruppe**: der allgemeine Tab oder der Tab mit den Richtlinien, ein Zimmertyp, ein Ratenplan, ein Extra, ein Übersetzungs-Tab, die Zimmer eines Zimmertyps oder die Reihenfolge der Zimmertypen.
- **Alle ausstehenden Gruppen**, nacheinander, mit einem Limit pro Aufruf.

Jede Veröffentlichung erscheint im Protokoll auf derselben Seite, die neueste zuerst, mit der Gruppe, dem Ergebnis und den Worten von Little Hotelier selbst. Prüfen Sie dieses Protokoll nach jeder Veröffentlichung.

## Ihre Änderungen behalten

Ein Text, den Sie in Hotelier Tools ändern, wird als Ihrer markiert. Das wöchentliche Einlesen aus Little Hotelier behält diesen Text bei. Möchten Sie später den Wert von Little Hotelier zurück, speichern Sie ihn dort erneut, und die Markierung wird entfernt.

Der Unterkunftsname, den Gäste sehen, wird separat festgelegt, pro Buchungskanal und Gastsprache. Jede Nachricht an Gäste verwendet ihn, von Zahlungserinnerungen bis zu Check-in-Links. Für die Seite der Kanäle lesen Sie, [wie Sie den Unterkunftsnamen in jedem Kanal verwenden](/blog/little-hotelier-integrations).

## Bewährte Praxis

- Sorgen Sie zuerst dafür, dass die Basissprache stimmt. Jede Übersetzung geht von ihr aus.
- Lassen Sie den ersten Entwurf jeder Sprache von jemandem prüfen, der diese Sprache spricht.
- Veröffentlichen Sie in der ersten Runde jeweils eine Gruppe, damit sich ein Problem im Protokoll leicht finden lässt.
- Prüfen Sie die Buchungskanäle nach jeder Veröffentlichung, denn jeder Kanal kann den Text anders darstellen.

## Zusammenfassung

- Unterkunfts- und Zimmertexte werden aus Little Hotelier gelesen und dann mit KI in jede Gastsprache entworfen.
- Die Schätzung zeigt die Kosten, bevor etwas ausgegeben wird.
- Bestehende Übersetzungen bleiben erhalten, es sei denn, Sie entscheiden sich, sie zu überschreiben.
- Entwürfe werden erst nach Ihrer Prüfung gespeichert.
- Beim Veröffentlichen wird eine Gruppe oder werden alle ausstehenden Gruppen in Little Hotelier geschrieben, und jede Veröffentlichung wird protokolliert.
