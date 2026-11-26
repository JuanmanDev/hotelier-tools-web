---
title: "Hotelier Tools an einem Nachmittag einrichten: Schritt-für-Schritt-Anleitung mit Screenshots für Little-Hotelier-Hotels"
seoTitle: "Hotelier Tools einrichten: Der erste Tag Schritt für Schritt"
description: "Richten Sie Hotelier Tools für Little Hotelier an einem Nachmittag ein: Konto verbinden, Unterkunftsdaten, Team, Prüfungen und Erinnerungen aktivieren."
date: 2026-11-26
category: tips
tags: [einrichtung, onboarding, little hotelier, anleitung, checkliste, team, automatisierung, ki]
keywords: [hotelier tools einrichtung, hotelier tools einrichten, little hotelier tools anleitung, hotelier tools onboarding, little hotelier zusatzprogramm einrichten, hotelsoftware einrichten anleitung, hotelier tools erster tag, hotel automatisierung checkliste]
feature: dashboard
demoPath: /
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Übersicht des Hotelier-Tools-Dashboards, der erste Bildschirm nach der Anmeldung, mit den heutigen Anreisen, offenen Punkten und Links zu den wichtigsten Modulen"
faq:
  - q: "Wie lange dauert die Einrichtung?"
    a: "Für ein kleines Hotel etwa einen Nachmittag: Little Hotelier verbinden, das Team anlegen, die gewünschten Prüfungen und Erinnerungen aktivieren und die KI-Quellen einrichten. API-Schlüssel und KI-Tools können Sie später hinzufügen."
  - q: "Muss ich in Little Hotelier etwas ändern?"
    a: "Nein. Hotelier Tools meldet sich mit Ihrem eigenen Little-Hotelier-Login an und liest und schreibt über dieselben Little-Hotelier-Bildschirme, die Ihr Team bereits nutzt. Lassen Sie Ihr Little-Hotelier-Login, wie es ist."
  - q: "Sind automatische Zahlungserinnerungen standardmäßig eingeschaltet?"
    a: "Nein. Eine Erinnerungsregel bleibt aus, bis Sie sie in der Regelliste einschalten. Nutzen Sie zuerst Preview, um zu sehen, was sie heute tun würde."
  - q: "Kann mein Team eigene Logins nutzen?"
    a: "Ja. Laden Sie jede Person mit eigenem Login ein und weisen Sie ihr eine Rolle zu, damit Rezeption, Housekeeping und Inhaber nur sehen, was sie brauchen."
  - q: "Brauche ich am ersten Tag einen API-Schlüssel?"
    a: "Nein. Erstellen Sie einen erst, wenn ein Tool ihn braucht, etwa ein KI-Assistent oder ein n8n-Workflow. Benennen Sie ihn nach dem Tool, damit Sie ihn einzeln widerrufen können."
---

Hotelier Tools ergänzt Little Hotelier um Prüfungen, Erinnerungen, Rechnungsstellung, KI-Antworten und Berichte. Sie müssen nichts umziehen und können jeden Teil einschalten, wenn Sie bereit sind. Diese Anleitung führt durch den ersten Nachmittag, in der Reihenfolge, die die wenigsten Überraschungen verursacht. Jeder Schritt sagt, worauf Sie klicken, was Sie sehen sollten und was Sie vorerst ausgeschaltet lassen.

Halten Sie bereit: Ihr Little-Hotelier-Login, eine Liste Ihres Teams, die Adresse Ihrer FAQ-Seite (falls vorhanden) und Ihre Hausregeln.

## Schritt 1: Anmelden und die Übersicht prüfen

Melden Sie sich mit Ihrem eigenen Konto bei Hotelier Tools an. Der erste Bildschirm ist die Dashboard-Übersicht mit den heutigen Anreisen, offenen Punkten und Verknüpfungen zu jedem Modul.

::screenshot{src="/images/blog/demo/en/dashboard-overview.webp" alt="Unterkunfts-Dashboard in Hotelier Tools mit dem Hotelnamen, Einrichtungshinweisen zu fehlender Website und fehlender Antwortadresse, zwei Nachrichtenkanälen, die Aufmerksamkeit brauchen, und Kacheln für Little Hotelier, Booking.com, KI-Wissen und Preise" caption="Die Übersicht zeigt, was noch fehlt. Arbeiten Sie die Hinweise ab, bevor Sie etwas einschalten." path="/"}
::

**Prüfen:** Der Name der Unterkunft und die Statuskacheln stimmen mit dem überein, was Sie in Little Hotelier sehen. Lesen Sie die Hinweise oben: Sie zeigen, was der Unterkunft noch fehlt.

## Schritt 2: Little Hotelier verbinden

Öffnen Sie **Credentials** (`/credentials`) und verbinden Sie Ihr Little-Hotelier-Konto. Hotelier Tools speichert das Login verschlüsselt und nutzt es nur für das, was die Little-Hotelier-Web-App erlaubt.

**Prüfen:** Eine Reservierung, die Sie gut kennen, erscheint mit demselben Gastnamen, denselben Daten und demselben Zimmer. Schlägt die Verbindung mit einem Login-Fehler fehl, prüfen Sie zuerst das Passwort bei Little Hotelier. Wiederholte fehlgeschlagene Anmeldungen können die Anmeldung für eine Weile sperren, versuchen Sie es also nicht immer wieder.

## Schritt 3: Unterkunftsdaten eintragen

Die Übersicht warnt vor Lücken, durch die Gäste keine Antworten bekommen. Öffnen Sie **Settings, Your property** und tragen Sie ein:

- die Website-Adresse (oder Ihre Seite für Direktbuchungen)
- eine Telefonnummer und eine Antwortadresse (Reply-to) per E-Mail, damit Gästenachrichten beantwortet werden können

Die Übersicht meldet, wenn eine Angabe fehlt, sodass Sie sie dort abhaken können.

## Schritt 4: Das Team mit eigenen Logins anlegen

Öffnen Sie **Settings, Team** und laden Sie jede Person ein. Geben Sie jeder eine Rolle, die zur Aufgabe passt, etwa Rezeption, Housekeeping oder Inhaber.

::screenshot{src="/images/blog/demo/en/team-hotelier-tools-logins.webp" alt="Seite Team unter Settings in Hotelier Tools mit einem Hinweis, dass diese Logins nur für Hotelier Tools gelten, einer Platzanzahl und der Teamliste mit Rolle und Status jeder Person" caption="Ein Login pro Person. Der Hinweis erklärt, dass Little Hotelier Änderungen weiterhin als vom verbundenen Benutzer gemacht sieht und dass das Entfernen einer Person hier ihren Zugang sofort beendet." path="/settings/team"}
::

**Prüfen:** Jede Person meldet sich mit ihrem eigenen Konto an. Gemeinsame Logins machen die Änderungsprotokolle nutzlos, vermeiden Sie sie also.

Hotelier-Tools-Logins sind von Little-Hotelier-Benutzern getrennt. Die Unterkunft nutzt Ihre eine Little-Hotelier-Verbindung; Teammitglieder sehen deren Passwort nie. Rollen und Berechtigungen werden in [der Anleitung zu Teamrollen](/blog/team-roles-permissions-little-hotelier) erklärt.

## Schritt 5: Die benötigten Prüfungen einschalten

Öffnen Sie **Automated checks** und schalten Sie die Prüfungen ein, die zu Ihren Problemen passen: fehlende Zimmer, fehlende Ausweisdokumente, offene Beträge und Buchungen, die in jeder Phase des Aufenthalts genauer angesehen werden müssen. Beginnen Sie mit zwei oder drei, damit die erste Liste kurz genug ist, um sie abzuarbeiten.

**Prüfen:** Öffnen Sie die Liste der Probleme und erledigen Sie die ersten Einträge. Meldet eine Prüfung etwas, von dem Sie wissen, dass es in Ordnung ist, passen Sie sie an, bevor Sie weitere hinzufügen.

Mehr Details finden Sie in [der Anleitung zu automatischen Prüfungen](/blog/automated-checks-little-hotelier-reservations).

## Schritt 6: Zahlungserinnerungen einrichten, aber vorerst ausgeschaltet lassen

Öffnen Sie **Payment reminders**. Eine neue Regel ist **aus**: Es wird nichts gesendet, bis Sie sie in der Regelliste einschalten.

::screenshot{src="/images/blog/demo/en/payment-reminders-rule-editor.webp" alt="Regeleditor für Zahlungserinnerungen mit ausgeschalteter Regel, dem Mindestbetrag der offenen Forderung, der Kanalauswahl und den Einstellungen zum Zeitpunkt der Erinnerung" caption="Legen Sie die Regel fest und nutzen Sie dann Preview, um zu sehen, was sie heute senden würde. Schalten Sie sie erst ein, nachdem Sie die Vorschau gelesen haben." path="/payment-reminders"}
::

1. Legen Sie den Mindestbetrag der offenen Forderung fest, damit kleine Rundungsdifferenzen ignoriert werden.
2. Wählen Sie die Kanäle, für die die Regel gilt.
3. Legen Sie die Erinnerungstage fest.
4. Klicken Sie auf **Preview** und lesen Sie die Liste der Gäste, die sie kontaktieren würde.
5. Erst dann schalten Sie die Regel ein.

**Prüfen:** Die Vorschauliste enthält nur Gäste, die Sie wirklich kontaktieren möchten. Stornierte Buchungen und Nichterscheinen (No-Shows) sind nie enthalten.

## Schritt 7: Der KI Ihre FAQ und Hausinfos beibringen

Öffnen Sie **Inbox** und dann den Tab **FAQ & knowledge**. Fügen Sie Ihre öffentliche FAQ-Seite per Adresse hinzu, fügen Sie Ihre Hausregeln als Klartext ein und schreiben Sie die Hausinfos. Die KI antwortet aus diesen Quellen und aus nichts sonst.

::screenshot{src="/images/blog/demo/en/guest-messaging-faq-knowledge.webp" alt="Bildschirm FAQ and knowledge mit einer gespeicherten FAQ-Quelle und dem Textfeld für Hausinfos" caption="Die Quellen darf die KI zitieren. Halten Sie sie kurz, sachlich und aktuell." path="/messaging/faq"}
::

**Prüfen:** Stellen Sie sich drei Fragen, die Gäste oft stellen, und lesen Sie die Antworten. Stellen Sie dann eine Frage, von der Sie wissen, dass sie nicht in Ihren Quellen steht. Eine gute Antwort sagt, dass die KI es nicht weiß. Die vollständige Methode steht in [der Anleitung zu FAQ und Hausinfos](/blog/teach-hotel-ai-your-faq-and-house-notes).

## Schritt 8: KI-Tools nur verbinden, wenn Sie sie brauchen

Möchten Sie, dass ein KI-Assistent Ihre Daten liest, erstellen Sie einen API-Schlüssel und verbinden Sie das Tool. Öffnen Sie **Developer, API and MCP, API Keys**, benennen Sie den Schlüssel nach dem Tool (zum Beispiel `claude-desk`), kopieren Sie ihn einmal und speichern Sie ihn in den Einstellungen Ihres Tools, nie in einer gemeinsamen Datei.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Seite API-Schlüssel mit dem Formular Generate a new key und einem aktiven Schlüssel mit der Schaltfläche Revoke" caption="Ein Schlüssel pro Tool. Widerrufen Sie den Schlüssel jedes Tools, das Sie nicht mehr nutzen." path="/developer/api-keys"}
::

Geben Sie dem ersten Schlüssel nur Leserechte. Fügen Sie Schreibrechte erst hinzu, wenn Sie einen Freigabeschritt haben. Die Einrichtung für jedes Tool steht in [der MCP-Einrichtungsanleitung](/blog/little-hotelier-mcp-claude-code-cursor-vscode) und in [der Anleitung zur API-Authentifizierung](/blog/hotel-api-authentication-api-keys).

## Schritt 9: Festhalten, was Sie eingerichtet haben

Führen Sie eine kurze Notiz: welche Prüfungen an sind, welche Erinnerungsregeln an sind und mit welchen Tagen, wer welche Rolle hat, welche Schlüssel es gibt und für welches Tool jeder gedacht ist. Prüfen Sie diese Notiz einmal im Monat. So erklären Sie Ihre Einrichtung am schnellsten einem neuen Teammitglied oder Ihrer Steuerberatung.

## Was Sie für später lassen

- Die Automatisierung der Rechnungsstellung, bis Sie eine Rechnung von Hand geprüft haben.
- Dynamische Preise, bis Sie wissen, welche Preise Sie schützen möchten.
- Online-Check-in-Links und das Meldewesen (police register), bis das Team sich einig ist, wer sie versendet.
- KI-Tools mit Schreibrechten, bis Sie einige Wochen lang Tools nur mit Leserechten genutzt haben.

## Zusammenfassung

1. Anmelden und die Übersicht prüfen.
2. Little Hotelier verbinden und eine bekannte Reservierung bestätigen.
3. Die Unterkunftsdaten eintragen, nach denen die Übersicht fragt.
4. Das Team mit eigenen Logins und Rollen einladen.
5. Zwei oder drei Prüfungen einschalten und die erste Liste abarbeiten.
6. Zahlungserinnerungen mit Preview prüfen, dann einschalten.
7. FAQ und Hausinfos hinzufügen und testen.
8. API-Schlüssel nur für Tools erstellen, die Sie nutzen.
9. Die Einrichtung festhalten und monatlich prüfen.

Als Nächstes: [Bringen Sie Ihrem KI-Assistenten Ihre FAQ bei](/blog/teach-hotel-ai-your-faq-and-house-notes) oder [was Hotelier Tools für Sie tun kann](/what-hotelier-tools-can-do).
