---
title: "Teamrollen und Berechtigungen für Little Hotelier: wer einladen, Preise ändern und Zugriff entziehen darf"
seoTitle: "Teamrollen und Berechtigungen für Little Hotelier (2026)"
description: "Jedem Little-Hotelier-Nutzer den passenden Zugriff geben: Personal per E-Mail einladen, Standard- oder eigene Rollen, Zugriff sofort sperren, Audit-Log prüfen."
date: 2026-11-25
category: operations
tags: [team, rollen, berechtigungen, little hotelier, mitarbeiterzugriff, audit-log]
keywords: [little hotelier benutzerrollen, little hotelier berechtigungen, hotelsoftware mitarbeiterrollen, zugriffskontrolle hotel benutzer, little hotelier mitarbeiter einladen, hotel mitarbeiter zugriff entziehen, hotelsoftware audit log, eigene rollen hotelsoftware]
feature: dashboard
demoPath: /team
cover: /images/blog/demo/en/team-hotelier-tools-logins.webp
coverAlt: "Teamseite in Hotelier Tools mit den Logins der Unterkunft, ihren Rollen und ihrem Status"
faq:
  - q: "Was ist der Unterschied zwischen einer Rolle und einer Berechtigung?"
    a: "Eine Berechtigung ist eine einzelne Sache, die eine Person tun darf, etwa Reservierungen ansehen oder Rechnungen ausstellen. Eine Rolle ist ein benannter Satz von Berechtigungen. Standardrollen sind in der App enthalten, und eine eigene Rolle legen Sie für Ihr eigenes Personal an."
  - q: "Kann ein Mitarbeiter seine eigene Rolle ändern?"
    a: "Nein. Die Rolle des Inhabers kann nicht geändert werden, und Ihre eigene können Sie nicht ändern. Eine Person kann nur eine Rolle vergeben, die sie sich auch selbst geben könnte, und nie eine, die eine Berechtigung enthält, die ihr fehlt."
  - q: "Wie lange ist eine Einladung gültig?"
    a: "Der per E-Mail verschickte Link ist 7 Tage gültig. Ein erneutes Senden erzeugt einen neuen Link, weitere 7 Tage gültig, und der alte funktioniert nicht mehr. Sie können dreimal erneut senden, mit mindestens zehn Minuten Abstand. Zum Annehmen muss sich die Person mit der eingeladenen Adresse anmelden."
  - q: "Was passiert, wenn ich jemanden entferne?"
    a: "Der Zugriff auf die Unterkunft endet sofort, und im selben Schritt werden die API-Schlüssel und OAuth-Codes der Person für diese Unterkunft gelöscht."
  - q: "Wo sehe ich, wer was geändert hat?"
    a: "Im Aktivitätsprotokoll des Teams, die neuesten Einträge zuerst: Einladungen, Beitritte, Rollenwechsel, Sperrungen, Entfernungen, Rollenänderungen und Aktionen an Gästelinks. Es zeigt nie ein Token, ein Passwort oder einen steuerlichen Wert."
---

Hotelsoftware ist nur so sicher wie die Menschen, die sie nutzen. Die Rezeption muss Gäste einchecken, ein Manager muss Preise ändern, und die Buchhaltung braucht Rechnungen, aber niemand braucht alles. Little Hotelier lässt Sie das Konto teilen, und Hotelier Tools ergänzt Rollen, Einladungen und ein Aktivitätsprotokoll. Dieser Leitfaden erklärt, wie Sie Personal einladen, die richtige Rolle wählen, Zugriff sperren oder entziehen und den Prüfpfad lesen.

## Rollen und Berechtigungen

Jede Person im Team hat eine Rolle. Eine Rolle ist ein Satz von Berechtigungen, und jede Berechtigung deckt eine Art von Aktion ab: Reservierungen ansehen, eine Rechnung ausstellen, einen Preis ändern, das Team verwalten.

- Der **Inhaber** ist der Kontoinhaber. Seine Rolle kann von niemand anderem geändert werden.
- **Standardrollen** sind in der App enthalten. Sie werden für Ihre Unterkunft als vollständige Kopie gespeichert, sodass eine spätere Änderung der Vorgaben nicht stillschweigend erweitert, was Ihr Personal tun darf.
- **Eigene Rollen** sind für Ihre eigene Aufgabenverteilung gedacht, etwa eine Nachtrezeption, die eincheckt, aber keine Rechnungen ausstellen darf. Pro Unterkunft sind bis zu 20 möglich, und jeder Name ist eindeutig.

Manche Berechtigungen sind durch Ihren Tarif gesperrt. Diese werden auf der Seite der Rollen angezeigt, damit Sie wissen, was ein Tarif-Upgrade freischalten würde.

::callout{type="note" title="Nur geben, was die Aufgabe braucht"}
Geben Sie jeder Person zunächst die kleinste Rolle, mit der sie ihre Arbeit erledigen kann. Eine Berechtigung später hinzuzufügen, ist einfacher, als zu erklären, warum ein ehemaliger Mitarbeiter noch Rechnungen ausstellen konnte.
::

## Jemanden einladen

Laden Sie die Adresse mit einer Rolle ein, die Sie vergeben dürfen. Die Einladung ist eine E-Mail in der Sprache der eingeladenen Person, und sie enthält die einzige Kopie des Links. Der Link ist 7 Tage gültig. Zum Annehmen braucht die eingeladene Person diesen Link und muss mit der eingeladenen Adresse angemeldet sein.

Jede Einladung belegt einen Platz in Ihrem Tarif, und eine Unterkunft kann höchstens 20 Einladungen pro Tag verschicken. Eine Einladung, die in den letzten 30 Tagen abgelaufen ist, bleibt in der Liste, damit Sie sie erneut senden können. Ein erneutes Senden erzeugt einen neuen Link, und der vorherige funktioniert nicht mehr.

## Eine Rolle ändern oder jemanden sperren

Eine Rollenänderung wirkt sofort. Wenn Sie eine Person sperren, bleibt ihr Eintrag erhalten, aber ihr Zugriff endet; lassen Sie sie wieder herein, belegt sie erneut einen Platz, prüfen Sie also zuerst die Zahl der Plätze.

Manche Änderungen werden abgelehnt, und die Meldung sagt, warum. Sie können weder den Inhaber noch sich selbst ändern, und Sie können niemandem eine Rolle geben, die eine Berechtigung enthält, die Ihnen fehlt. Dieselbe Regel gilt beim Bearbeiten einer Rolle: Die Rolle, die Sie selbst haben, können Sie nicht bearbeiten.

## Jemanden entfernen

Wenn Sie eine Person entfernen, verliert sie sofort ihren Zugriff. Die Mitgliedschaft bleibt als entfernter Eintrag bestehen, damit der Verlauf erhalten bleibt, aber nichts von ihr funktioniert mehr. Ihre API-Schlüssel und OAuth-Codes für diese Unterkunft werden im selben Schritt gelöscht.

Dieser letzte Punkt ist für Integrationen wichtig. Ein Schlüssel, den ein ehemaliger Mitarbeiter für einen Assistenten oder ein Skript angelegt hat, funktioniert nicht mehr, sobald der Mitarbeiter entfernt wird. Das Skript bricht also ab, statt stillschweigend mit seinem Zugriff weiterzulaufen. Legen Sie einen neuen Schlüssel unter einem aktuellen Teammitglied an und aktualisieren Sie das Skript.

## Das Aktivitätsprotokoll des Teams lesen

Das Aktivitätsprotokoll listet die Ereignisse auf, die ändern, wer was tun darf, die neuesten zuerst:

- verschickte und widerrufene Einladungen,
- Personen, die beitreten,
- Rollenwechsel und Sperrungen,
- Entfernungen,
- Rollenänderungen,
- Aktionen an Gästelinks, etwa ein Link, der widerrufen oder verlängert wurde.

Das Protokoll zeigt nie ein Token, ein Passwort oder einen steuerlichen Wert, sodass Sie es mit der Buchhaltung oder einem Manager teilen können, ohne Geheimnisse preiszugeben.

## Bewährte Praxis

- Prüfen Sie das Team einmal im Quartal, und entfernen Sie Personen, die gegangen sind, noch am selben Tag.
- Geben Sie Rechnungsrechte an eine oder zwei Personen, nicht an alle an der Rezeption.
- Prüfen Sie das Audit-Log nach einem großen Personalwechsel, um zu sehen, was die ausscheidende Person zuletzt getan hat.
- Nutzen Sie das Inhaberkonto für das Unternehmen, nicht als persönlichen Login.

## Zusammenfassung

- Rollen sind Sätze von Berechtigungen: Standardrollen sind in der App enthalten, und eigene Rollen passen zu Ihren eigenen Aufgaben.
- Einladungen sind E-Mails, die 7 Tage gültig sind, und die eingeladene Person muss sich mit der eingeladenen Adresse anmelden.
- Änderungen wirken sofort, und den Inhaber und Ihre eigene Rolle können Sie nicht ändern.
- Wenn Sie jemanden entfernen, werden im selben Schritt seine Schlüssel und Codes für die Unterkunft gelöscht.
- Das Aktivitätsprotokoll zeigt jede Änderung daran, wer was tun darf, ohne Tokens oder steuerliche Werte.
