---
title: "Gemini, Grok oder Codex mit Little Hotelier verbinden: was jede App erlaubt"
seoTitle: "Gemini, Grok oder Codex mit Little Hotelier verbinden (MCP)"
description: "Codex, Grok oder Googles Antigravity mit Ihrer Little-Hotelier-Unterkunft verbinden: was jede App erlaubt, die Schritte, Nur-lesen-Zugriff und die Grenzen."
date: 2026-12-28
category: ai
tags: [gemini, grok, codex, antigravity, mcp, little hotelier]
keywords: [gemini mit little hotelier verbinden, grok mit little hotelier verbinden, codex little hotelier, antigravity mcp, grok benutzerdefinierter connector, codex mcp, gemini mcp hotel, little hotelier mcp server]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/developer-portal.webp
coverAlt: "Entwicklerportal von Hotelier Tools mit vier Karten: REST API & Swagger, MCP-Einrichtung, API-Schlüssel und LH-Methoden sowie darunter der Bereich Authentifizierung"
faq:
  - q: "Kann ich die Gemini-App außerhalb der USA mit Little Hotelier verbinden?"
    a: "Noch nicht. Stand 26. Dezember 2026 heißt es in der Google-Hilfe, dass benutzerdefinierte Apps in Gemini voraussetzen, dass Sie sich in den USA befinden, volljährig sind, ein privates Google-Konto nutzen und den Aktivitätenverlauf eingeschaltet haben – und dass sie nur auf Englisch funktionieren. Googles anderer Weg, Antigravity, führt Spanien hingegen auf seiner Länderliste."
  - q: "Funktioniert die Gemini CLI noch?"
    a: "Nur für einen Teil der Nutzer. Seit dem 18. Juni 2026 bedient Google in der Gemini CLI keine kostenlosen Konten und kein Google AI Pro oder Ultra mehr: Diese wurden auf die Antigravity CLI umgestellt. Die Gemini CLI bleibt für Geschäftslizenzen von Gemini Code Assist sowie für kostenpflichtige API-Schlüssel bestehen."
  - q: "Haben Sie diese Verbindungen getestet?"
    a: "Eine davon: Am 26. Dezember 2026 haben wir Grok im Terminal mit einem Schlüssel an die öffentliche Demo angebunden, und es hat geantwortet, wer anreist und wer noch Geld schuldet. Codex, Antigravity, grok.com und die Anmeldung über den Browser haben wir nicht getestet: Diese Schritte stammen aus der offiziellen Dokumentation des jeweiligen Anbieters."
  - q: "Können Grok oder Codex meine Reservierungen in Little Hotelier ändern?"
    a: "Mit Vollzugriff ja: Notizen, Check-in, Preise und mehr – und die Änderung erfolgt, sobald die KI das Tool aufruft. Mit Nur lesen nein. Rückerstattungen, das Ausstellen von Rechnungen, das Erstellen von Zahlungslinks und das Einreichen der INE-Belegungserhebung (für Hotels in Spanien) sind für jede externe KI standardmäßig gesperrt."
  - q: "Ist das eine offizielle Integration von Little Hotelier, Google, Grok oder OpenAI?"
    a: "Nein. Hotelier Tools ist ein unabhängiges Produkt ohne Verbindung zu einem dieser Unternehmen. Es nutzt MCP, einen offenen Standard, den diese Apps zum Einbinden fremder Server unterstützen."
---

Wenn Ihr Hotel mit Little Hotelier arbeitet, können Sie Ihre Buchungen tatsächlich aus Codex, Grok und Antigravity (Googles Tool auf Basis von Gemini) abfragen. Die Verbindung läuft über Hotelier Tools: Sie geben Ihrer KI die Adresse `https://dashboard.hotelier.tools/api/mcp`, melden sich an und setzen das Häkchen bei **Nur lesen**. Die Ausnahme ist die Gemini-App auf dem Smartphone und unter gemini.google.com: Eigene Server erlaubt Google dort nur in den USA und auf Englisch.

Diesen Zwischenschritt brauchen Sie, weil Little Hotelier keinen eigenen MCP-Server anbietet (Stand Oktober 2026). Wenn MCP für Sie wie ein Autokennzeichen klingt, lesen Sie zuerst [Was ist ein MCP-Server?](/blog/what-is-mcp-server-hotels) und kommen Sie dann zurück.

::callout{type="info" title="Was wir geprüft haben und was nicht"}
Am 26. Dezember 2026 haben wir die offizielle Dokumentation von Google, Grok und OpenAI gelesen und mit dem abgeglichen, was unser Server unterstützt. Am selben Tag haben wir **Grok im Terminal mit einem Schlüssel** an unsere öffentliche Demo angebunden: Wir fragten, wer anreist und wer noch Geld schuldet, und bekamen nach etwa 25 Sekunden eine Antwort. **Codex, Antigravity, grok.com und die Anmeldung über den Browser haben wir nicht getestet.** Die Menünamen stammen aus dieser Dokumentation und können sich ändern.
::

## Was sich an der Rezeption ändert

Ohne Verbindung erledigen Sie die Arbeit selbst. Sie öffnen Little Hotelier, sehen sich die Anreisen an, öffnen jede Buchung einzeln, um offenen Betrag und Zimmer zu prüfen, und kopieren die Liste in den Chat, wenn die KI helfen soll. Zehn Minuten später bucht jemand, und Ihre Liste ist schon veraltet.

Mit der Verbindung holt sich die KI diese Daten selbst, sobald Sie fragen. Sie exportieren nichts und kopieren nichts, und die Antwort kommt direkt aus Little Hotelier – bei den Tageslisten mit höchstens ein paar Minuten Verzögerung.

## Welche KI sollten Sie nutzen?

| App | Erforderlicher Tarif laut Dokumentation | Fragt sie vor Änderungen nach? |
|---|---|---|
| **Codex** (ChatGPT-Desktop-App, Terminal oder Editor) | Terminal und Editor: ab Plus. Desktop-App: auch Free und Go, die schrittweise freigeschaltet werden | Hängt von Ihrer Einstellung ab |
| **Grok** unter grok.com | Alle Nutzer. In Business und Enterprise fügt ein Administrator ihn zuerst hinzu | Auf der Connectors-Seite steht es nicht |
| **Grok** im Terminal | Auf der MCP-Seite steht es nicht | Standardmäßig entscheidet ein automatischer Filter, was durchgeht |
| **Antigravity** (Google) | Kostenlose und kostenpflichtige Tarife. Spanien steht auf der Länderliste | Ja, standardmäßig |
| **Gemini CLI** | Geschäftslizenzen oder kostenpflichtige Schlüssel | Ja, standardmäßig |
| **Gemini-App** | USA, Englisch und privates Konto | Ja, laut Google |

Quellen, geprüft am 26. Dezember 2026: [Codex-Tarife](https://learn.chatgpt.com/docs/pricing), [Grok-Connectoren](https://docs.grok.com/grok/connectors), [Berechtigungen im Grok-Terminal](https://docs.grok.com/build/features/permissions), [MCP in Antigravity](https://antigravity.google/docs/mcp), [Gemini CLI](https://github.com/google-gemini/gemini-cli) und [benutzerdefinierte Apps in Gemini](https://support.google.com/gemini/answer/17209137?hl=en).

Kurz gesagt:

- **Sie nutzen Grok bereits im Browser:** Für Sie ist der Weg am kürzesten – ein Formular und eine Adresse.
- **Sie nutzen bereits die ChatGPT-Desktop-App:** Probieren Sie Codex direkt über die Einstellungen, ohne Terminal.
- **Sie nutzen Gemini oder möchten bei Google bleiben:** Antigravity auf Ihrem Computer.
- **Es ist Ihnen egal, welche KI:** Starten Sie mit Claude oder ChatGPT. Codex und Antigravity wurden für Programmierer gebaut, und manchmal merkt man das.

## Bevor Sie loslegen

### Die Serveradresse

Sie brauchen drei Dinge:

1. **Little Hotelier verbunden** in Hotelier Tools unter **Zugangsdaten** (`/credentials`).
2. **Einen Zugang mit API-Zugriff.** Standardmäßig haben ihn Inhaber, Administrator und Manager. Die Rezeption nicht.
3. **Die Serveradresse**, für jede App dieselbe: `https://dashboard.hotelier.tools/api/mcp`

Sie finden sie auch im Menü unter **API & MCP → MCP-Einrichtung** (`/developer/mcp-setup`). Die MCP-Verbindung befindet sich in der Beta-Phase.

### Nur-lesen-Zugriff und Ablaufdatum

Wenn sich Ihre KI zum ersten Mal verbindet, öffnet sich im Browser eine Seite von Hotelier Tools: **MCP-Zugriff autorisieren**. Das ist der wichtigste Bildschirm im gesamten Ablauf.

1. Melden Sie sich mit Ihrem Zugang für Hotelier Tools an.
2. Wenn Sie mehrere Unterkünfte haben, wählen Sie eine unter **Unterkunft** aus. Jede Verbindung gilt nur für eine einzige.
3. Setzen Sie unter **Was er darf** das Häkchen bei **Nur lesen**. Achtung: **Vollzugriff** ist anfangs vorausgewählt.
4. Wählen Sie unter **Läuft ab nach** 30, 90, 180 oder 365 Tage.
5. Klicken Sie auf **Zugriff erlauben**.

Warum so viel Aufhebens um „Nur lesen“? Im Dashboard von Hotelier Tools wartet jede Änderung, die die KI vorschlägt, auf Ihren Klick. Außerhalb des Dashboards gibt es diese Bestätigungskarte nicht: Ruft Grok oder Codex ein Tool auf, das schreibt, wird es sofort ausgeführt. Die einzige Bremse ist die Rückfrage Ihrer eigenen App – und wie die Tabelle zeigt, fragt nicht jede auf dieselbe Art.

Zwei Details noch: „Nur lesen“ beschränkt nur diese Verbindung, nicht Ihren Zugang zu Little Hotelier. Und die Einstellung lässt sich später nicht ändern: Wenn Sie eines Tages Vollzugriff möchten, legen Sie eine neue Verbindung an.

### Anmelden oder einen Schlüssel nutzen

Die Anmeldung über den Browser ist am einfachsten. Der andere Weg ist ein API-Schlüssel: Er hilft, wenn die App dieses Fenster nicht richtig öffnen oder abschließen kann, und genau so haben wir Grok getestet.

1. Öffnen Sie **API & MCP → API-Schlüssel** (`/developer/api-keys`).
2. Geben Sie unter **Neuen Schlüssel erzeugen** einen Namen ein, den Sie wiedererkennen, zum Beispiel `codex-front-desk`.
3. Setzen Sie das Häkchen bei **Nur lesen**, wählen Sie **Läuft ab nach** und klicken Sie auf **Schlüssel erzeugen**.
4. Kopieren Sie ihn sofort: Er wird kein zweites Mal angezeigt. Er beginnt mit `htk_`.

Behandeln Sie ihn wie den Generalschlüssel Ihres Hotels. Fügen Sie ihn nicht in einen Chat ein und verschicken Sie ihn nicht per WhatsApp.

## So verbinden Sie Gemini mit Little Hotelier

### Geht das mit der Gemini-App?

Nur, wenn Sie sich in den USA befinden – aus Spanien oder dem übrigen Europa also nicht. Google erlaubt zwar das Hinzufügen einer „benutzerdefinierten App“ mit der Adresse eines MCP-Servers, doch laut [Hilfeseite](https://support.google.com/gemini/answer/17209137?hl=en) müssen Sie sich in den USA befinden, über 18 Jahre alt sein, sich mit einem privaten Konto anmelden (geschäftliche Konten zählen nicht) und den Aktivitätenverlauf eingeschaltet haben. Außerdem funktioniert es nur auf Englisch.

Liegt Ihr Hotel in den USA, lautet der Weg gemini.google.com, **Settings → Connected Apps → Add a custom app**, und dort die Adresse einfügen.

### Antigravity Schritt für Schritt auf dem Computer

[Antigravity](https://antigravity.google/docs/mcp) ist Googles Agenten-Plattform. Sie läuft auf Windows, macOS und Linux. Die mobile App ist im Europäischen Wirtschaftsraum nicht verfügbar, machen Sie das also am Computer.

1. Öffnen Sie in der Seitenleiste **Plugins → Installed** und suchen Sie nach **MCP Servers**.
2. Wenn Sie diesen Bereich nicht sehen, gehen Sie zu **Settings → General → Interface Layout** und wählen Sie **Software Engineering**. Die Ansicht **Knowledge Work** blendet ihn aus.
3. Klicken Sie auf **Add MCP Server** (**+**) und dann auf **+ Custom**.
4. Fügen Sie unter **Server URL** `https://dashboard.hotelier.tools/api/mcp` ein und klicken Sie auf **Continue**.
5. Nennen Sie ihn `hotelier-tools`, lassen Sie **OAuth client** auf **Automatic** und klicken Sie auf **Add**.
6. Klicken Sie auf **Authenticate**. Setzen Sie im Browser das Häkchen bei **Nur lesen** und klicken Sie auf **Zugriff erlauben**.
7. Kopieren Sie den angezeigten Code und fügen Sie ihn bei **Enter authorization code** ein. Seien Sie schnell: Unser Code ist nur eine Minute gültig. Klicken Sie auf **Submit**.

Standardmäßig fragt Antigravity um Erlaubnis, bevor es ein Tool eines MCP-Servers verwendet. Belassen Sie es dabei.

### Antigravity im Terminal

Wenn Sie das schwarze Fenster bevorzugen, lautet der Befehl `agy`. Mit einem Schlüssel:

```bash [Terminal]
agy mcp add --type http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Um sich ohne Schlüssel anzumelden, lassen Sie den Teil `-H "…"` weg, öffnen `agy`, geben `/mcp` ein, wählen den Server und klicken auf **Authenticate**. Wenn Sie den Schlüssel speichern, bleibt er in einer Datei auf Ihrem Computer stehen (`~/.gemini/config/mcp_config.json`). Ein Grund mehr, ihn auf „Nur lesen“ zu beschränken.

### Gemini CLI: nur für Geschäftskunden

Viele Anleitungen verweisen noch auf die Gemini CLI. Google hat die Änderung im Mai 2026 [angekündigt](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/): Seit dem 18. Juni 2026 werden dort keine kostenlosen Konten und kein Google AI Pro oder Ultra mehr bedient. Sie läuft weiter für Lizenzen von Gemini Code Assist Standard und Enterprise sowie für kostenpflichtige API-Schlüssel.

Trifft das auf Sie zu, finden Sie die Einrichtung unter [Claude Code, Cursor, VS Code und Gemini CLI](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Kopieren Sie diese Datei nicht einfach unverändert in Antigravity: Die Gemini CLI verwendet `httpUrl`, Antigravity hingegen `serverUrl`.

## So verbinden Sie Codex mit Little Hotelier

Codex ist der Agent von OpenAI. Laut [Dokumentation](https://learn.chatgpt.com/docs/extend/mcp) teilen sich die ChatGPT-Desktop-App, das Terminal und die Editor-Erweiterung dieselbe Serverliste: Einmal eingerichtet, funktioniert es in allen dreien.

### In der Desktop-App

1. Öffnen Sie **Settings → MCP servers** und klicken Sie auf **Add server**.
2. Geben Sie `hotelier-tools` ein, wählen Sie **Streamable HTTP** und fügen Sie `https://dashboard.hotelier.tools/api/mcp` ein.
3. Speichern Sie und klicken Sie auf **Restart**.
4. Klicken Sie in der Liste auf **Authenticate**. Setzen Sie auf der Seite von Hotelier Tools das Häkchen bei **Nur lesen** und klicken Sie auf **Zugriff erlauben**.
5. Geben Sie im Eingabefeld `/mcp` ein, um zu prüfen, ob die Verbindung steht.

### Im Terminal

```bash [Terminal]
codex mcp add hotelier-tools --url https://dashboard.hotelier.tools/api/mcp
codex mcp login hotelier-tools
```

Der zweite Befehl öffnet den Browser: Setzen Sie das Häkchen bei **Nur lesen** und klicken Sie auf **Zugriff erlauben**. Wenn die Anmeldung nicht abgeschlossen wird, nutzen Sie einen Schlüssel. Speichern Sie ihn in einer Variable namens `HT_API_KEY` (unter Windows `setx HT_API_KEY "htk_YOUR_API_KEY"`, unter macOS `export HT_API_KEY="htk_YOUR_API_KEY"` in `~/.zshrc`), öffnen Sie ein neues Terminal und bearbeiten Sie die Konfigurationsdatei:

```toml [~/.codex/config.toml]
[mcp_servers.hotelier-tools]
url = "https://dashboard.hotelier.tools/api/mcp"
bearer_token_env_var = "HT_API_KEY"
default_tools_approval_mode = "writes"
```

Die letzte Zeile sorgt dafür, dass Codex nachfragt, bevor es ein Tool ausführt, das nicht als reines Lesetool markiert ist. In Hotelier Tools tragen die reinen Lesetools diese Markierung.

## So verbinden Sie Grok mit Little Hotelier

### Unter grok.com

Laut [Dokumentation von Grok](https://docs.grok.com/grok/connectors) stehen Connectoren allen Nutzern zur Verfügung, und Sie können Ihren eigenen MCP-Server einbinden:

1. Gehen Sie auf [grok.com/connectors](https://grok.com/connectors).
2. Klicken Sie auf **New Connector** und wählen Sie **Custom**.
3. Fügen Sie `https://dashboard.hotelier.tools/api/mcp` ein und schließen Sie die angezeigte Anmeldung ab.
4. Setzen Sie auf der Seite von Hotelier Tools das Häkchen bei **Nur lesen** und klicken Sie auf **Zugriff erlauben**.

In Grok Business und Enterprise [fügt ein Administrator ihn zuerst hinzu](https://docs.grok.com/grok/connector-management) über **+ Add Connector → Other**. Danach verbindet jede Person ihr eigenes Konto.

Auf dieser Seite steht nicht, ob Grok nachfragt, bevor es etwas auf einem selbst hinzugefügten Server ändert. Bis Sie das selbst geprüft haben, verbinden Sie ihn ausschließlich mit **Nur lesen**.

### Im Terminal

Grok hat auch eine Terminal-Version, [Grok Build](https://docs.grok.com/build/features/mcp-servers):

```bash [Terminal]
grok mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Beim ersten Aufruf öffnet sich der Browser zur Anmeldung. Setzen Sie wie zuvor das Häkchen bei **Nur lesen**.

Mit einem Schlüssel – so haben wir es getestet – lautet der Befehl (achten Sie darauf, dass der Schlüssel auf „Nur lesen“ steht):

```bash [Terminal]
grok mcp add --transport http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

`grok mcp doctor hotelier-tools` zeigt Ihnen, was nicht stimmt, falls etwas hakt. Der Schlüssel wird in `~/.grok/config.toml` gespeichert; geben Sie diese Datei also nicht weiter.

Hier ist der automatische Modus voreingestellt: Ein Filter gibt frei, was er für unbedenklich hält. Wenn Grok stattdessen nachfragen soll, tragen Sie im Abschnitt `[ui]` von `~/.grok/config.toml` die Zeile `permission_mode = "ask"` ein.

## Claude und ChatGPT

Für diese beiden gibt es eigene Anleitungen, in denen jeder Bildschirm erklärt wird: [Claude mit Little Hotelier verbinden](/blog/connect-claude-to-little-hotelier) und [ChatGPT mit Little Hotelier verbinden](/blog/connect-chatgpt-to-little-hotelier). Bei ChatGPT hängt es von Ihrem Tarif ab, was möglich ist.

## Ihre erste Frage

Starten Sie mit etwas, auf das Sie die Antwort schon kennen. So prüfen Sie die Verbindung – und gleich mit, ob die KI rechnen kann.

::prompt{label="Codex, Grok oder Antigravity"}
Wer reist morgen laut Hotelier Tools an? Gib mir eine Tabelle mit Gast, Nächten, zugewiesenem Zimmer und noch offenem Betrag. Stelle alle, bei denen etwas fehlt, nach oben und sag mir, welches Datum du geprüft hast.
::

Ein erfundenes Beispiel aus dem Hostal Tres Limones, das es ebenfalls nicht gibt:

| Gast | Nächte | Zimmer | Offen |
|---|---|---|---|
| Kenji Tanaka | 3 | Nicht zugewiesen | 186 € |
| Sophie Laurent | 1 | 7 | 62 € |
| Marta Ibáñez | 2 | 4 | 0 € |

Marta ist startklar. Sophie schuldet 62 €. Bei Kenji fehlen sowohl das Zimmer als auch die Zahlung – das weiß man lieber heute als morgen, wenn er mit seinem Koffer an der Rezeption steht. Insgesamt sind noch 248 € einzuziehen.

Die KI sagt es Ihnen, weist das Zimmer aber nicht zu: Dafür hat sie kein Tool. Das erledigen Sie in Little Hotelier. Vergleichen Sie die Tabelle bei den ersten Malen mit den **Tageslisten** (`/daily`).

Wenn alles läuft, finden Sie weitere Fragen in [25 Prompts für einen Tag an der Rezeption](/blog/ai-prompts-little-hotelier-recipes).

## Was eine externe KI kann und was nicht

Mit **Nur lesen** sieht sie dasselbe wie Sie: Buchungen, offene Beträge, Rechnungen, Preise, Probleme. Sie ändert nichts.

Mit **Vollzugriff** kann sie unter anderem interne Notizen hinzufügen, Gäste ein- oder auschecken und Preise in Little Hotelier schreiben. Bevor Sie so weit gehen, lesen Sie [Little Hotelier mit Ihrer KI einrichten](/blog/configure-little-hotelier-with-ai).

In keinem der beiden Fälle kann sie Geld erstatten, eine Rechnung ausstellen oder erneut senden, einen Zahlungslink erstellen, jemanden ins Team einladen oder die INE-Erhebung einreichen (die amtliche Belegungserhebung für Hotels in Spanien). All das ist für jede externe KI standardmäßig gesperrt.

### Wohin gehen die Daten Ihrer Gäste?

An das Unternehmen hinter der KI, die Sie nutzen. Namen, Reisedaten und Beträge werden Teil der Unterhaltung und von Google, Grok oder OpenAI gemäß den Bedingungen Ihres Tarifs verarbeitet. Prüfen Sie, ob Ihr Tarif Unterhaltungen zum Trainieren von Modellen verwendet, und schalten Sie das ab, wenn es möglich ist. Die Verantwortung für diese Daten bleibt bei Ihrem Hotel – fragen Sie also nur ab, was Sie wirklich brauchen.

## Wenn die Verbindung nicht klappt

| Was Sie sehen | Wahrscheinliche Ursache | Was Sie tun können |
|---|---|---|
| Fehler 401 | Der Zugriff ist abgelaufen oder wurde widerrufen, oder der Schlüssel wurde falsch kopiert | Erneut verbinden oder einen neuen Schlüssel erzeugen |
| „No Little Hotelier credentials configured“ | Little Hotelier ist noch nicht verbunden | Unter **Zugangsdaten** (`/credentials`) verbinden |
| Fehler 403 `api_access_not_allowed` | Ihre Rolle hat keinen API-Zugriff | Den Inhaber darum bitten |
| Fehler 403 `permission_denied` | Ihrer Rolle fehlt die Berechtigung für genau diese Aktion | Den Inhaber darum bitten |
| Fehler 423 `lh_frozen` | Die Anmeldung bei Little Hotelier wurde nach Fehlversuchen pausiert | Benutzername und Passwort unter **Zugangsdaten** prüfen, bevor Sie es erneut versuchen |
| `key_read_only` | Die KI wollte mit Nur-lesen-Zugriff etwas ändern | Nichts: Es hat funktioniert |
| Antigravity lehnt den Code ab | Es ist mehr als eine Minute vergangen | Auf **Authenticate** klicken und den Code schneller einfügen |
| Antigravity akzeptiert `httpUrl` nicht | Sie haben die Konfiguration der Gemini CLI kopiert | In `serverUrl` ändern |
| Die Anmeldung wird nicht abgeschlossen | App und Browser kommen nicht miteinander zurecht | Einen Nur-lesen-Schlüssel verwenden |

Um den Zugriff zu trennen, öffnen Sie **API & MCP → API-Schlüssel** und klicken unter **Aktive Schlüssel** auf **Widerrufen**. Was die KI bereits gelesen hat, bleibt in dieser Unterhaltung stehen.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools ist weder mit Little Hotelier, SiteMinder, Google, Grok oder OpenAI verbunden noch von ihnen empfohlen. Die Verbindung erfolgt über den eigenen Little-Hotelier-Zugang Ihrer Unterkunft.
::

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [Konto erstellen](https://dashboard.hotelier.tools/register) – oder schauen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) an, ganz ohne Anmeldung.

## Zusammenfassung

- **Codex** und **Grok** akzeptieren Ihren eigenen MCP-Server, per Anmeldung oder mit einem Schlüssel. Die Adresse lautet `https://dashboard.hotelier.tools/api/mcp`.
- Bei **Google** führt der Weg außerhalb der USA über **Antigravity** (Spanien steht auf der Länderliste; prüfen Sie Ihr Land). Die Gemini-App erlaubt das nur in den USA, und die Gemini CLI ist inzwischen für Unternehmen und kostenpflichtige Schlüssel gedacht.
- Wir haben Grok im Terminal mit einem Schlüssel an der Demo getestet. Die übrigen Schritte stammen aus der offiziellen Dokumentation, geprüft am 26. Dezember 2026.
- Setzen Sie beim Autorisieren das Häkchen bei **Nur lesen**: Außerhalb des Dashboards fragt Hotelier Tools nicht nach, bevor eine Änderung erfolgt. Wenn Ihre App ebenfalls nicht fragt, passiert sie einfach.
- Erste Frage: Wer reist morgen an, wer schuldet noch Geld und wer hat noch kein Zimmer?
