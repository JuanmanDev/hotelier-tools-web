---
title: "Hotel-E-Mails per API lesen: Was Regeln tun, was Ihre KI kann und was Sie entscheiden"
seoTitle: "Hotel-E-Mails per API mit eigener KI lesen"
description: "Regeln in Hotelier Tools importieren Hotel-Mails oder halten sie zurück. Lesen per API, Sortieren mit eigener KI – und was stets ein Mensch entscheidet."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ki, e-mail, hotel-postfach, api, mcp, eingangsrechnungen, little hotelier]
keywords: [hotel e-mail api, hotel postfach api, hotel e-mails abrufen api, hotel e-mails mit ki prüfen, hotel e-mails mit ki sortieren, hotel e-mail-adresse rechnungen ki, little hotelier e-mail, hotel e-mails per code lesen]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Hotel-Postfachadressen auf der Zugangsdaten-Seite von Hotelier Tools: Lieferantenrechnungen, aktiv; Little-Hotelier-Login und Booking.com-Login, warten auf die Einladung; und Expedia-Login, noch nicht angelegt. in.hotel-demo.invalid ist die Beispieldomain der Demo"
faq:
  - q: "Sortiert Hotelier Tools Hotel-E-Mails mit KI?"
    a: "Nein. Feste Regeln verarbeiten die Post an die Hotel-Adresse: Sie importieren Rechnungen, erkennen Duplikate und halten alles Zweifelhafte mit einer Begründung zurück. Es gibt keine von KI geschriebenen Zusammenfassungen oder Kategorien. Wenn Sie eine Zusammenfassung möchten, können Sie Ihre eigene über MCP verbundene KI fragen oder ein eigenes Skript über die API nutzen."
  - q: "Wofür nutzt Hotelier Tools bei dieser Post KI?"
    a: "Für genau eine Sache: das Auslesen der Daten aus einer Eingangsrechnung, die als PDF oder Foto ankommt, wenn Sie es anfordern oder das automatische Auslesen aktiviert haben. XML-E-Rechnungen werden ohne KI eingelesen. Jede Rechnung wird von einem Menschen geprüft und bestätigt."
  - q: "Kann ich die E-Mails des Hotels per Code auslesen?"
    a: "Ja. GET /received-invoices/hotel-mail/messages listet die Nachrichten auf, die an der Adresse für Rechnungen eingegangen sind, jeweils mit Ergebnis und Begründung. Der Schlüssel benötigt die Berechtigung received_invoices.view. Mit held=1 erhalten Sie nur die zurückgehaltenen Nachrichten, die noch niemand verworfen hat."
  - q: "Was ist mit E-Mails von Gästen?"
    a: "Die liegen in einem anderen Bereich der API: GET /messaging/conversations mit channel=email. Dafür ist die Berechtigung messaging.view erforderlich. E-Mails, die von den Regeln abgelegt wurden, erscheinen nur, wenn Sie includeResolved=true anhängen."
  - q: "Was passiert mit der alten Adresse, wenn ich eine neue anlege?"
    a: "Sie empfängt noch 30 Tage lang weiter, und jede Nachricht wird als an eine alte Adresse gesendet markiert. Danach wird alles Eingehende verworfen. Der Rotate-Aufruf verlangt confirm: true, damit niemand sie versehentlich ändert."
  - q: "Kann meine KI Gästen antworten?"
    a: "Über MCP verbunden kann sie die Konversationen lesen, aber keine Antwort senden: Das erledigen Sie im Posteingang. Die API hat zwar einen Aufruf zum Antworten: Per E-Mail oder WhatsApp sendet er sofort und lässt sich nicht rückgängig machen. Auf Booking.com sendet er nicht, sondern legt einen Entwurf an. Mit saveDraft: true wird immer ein Entwurf angelegt."
---

Wenn Ihr Hotel oder Ihre Pension Little Hotelier nutzt und Sie gern mit Code oder einer KI tüfteln, können Sie die E-Mails, die Hotelier Tools empfängt, per API auslesen und nach Ihren eigenen Vorstellungen sortieren. Was Sie nicht finden werden, ist eine KI, die das Sortieren für Sie übernimmt: Feste Regeln verarbeiten die Post, und wenn Sie eine KI für Zusammenfassungen möchten, bringen Sie Ihre eigene mit.

Dieser Leitfaden erklärt, was welcher Teil übernimmt, welche API-Aufrufe Sie nutzen und was weiterhin ein Mensch entscheiden sollte. Wenn Sie keinen Code schreiben, hilft Ihnen der Beitrag darüber, [wie Sie Ihre Hotel-E-Mails direkt am Bildschirm sortieren](/blog/hotel-inbox-booking-invoice-question-scam), mehr weiter.

::callout{type="info" title="Unabhängiges Tool"}
Hotelier Tools gehört nicht zu SiteMinder oder Little Hotelier und wird von ihnen nicht empfohlen. Es verbindet sich über den eigenen Little-Hotelier-Zugang Ihres Hotels.
::

## Welche E-Mails können Sie per API lesen?

Es gibt zwei getrennte Bereiche, die Sie nicht verwechseln sollten:

| | Adresse für Rechnungen | Gäste-Posteingang |
|---|---|---|
| Wer schreibt | Ihre Lieferanten | Ihre Gäste (und alle, die sich als solche ausgeben) |
| Wo es ankommt | An einer eigenen Adresse wie `inv-7k2m9qx4hp@in.hotelier.tools` | In Ihrem gewohnten Postfach, sofern Sie es verbunden haben |
| Wo Sie es sehen | **Einstellungen > Eingangsrechnungen** (`/settings/received-invoices`), unter **Neueste Post** | **Posteingang** (`/messaging`), in der Alpha-Phase |
| API-Route | `/received-invoices/hotel-mail/messages` | `/messaging/conversations` |
| Berechtigung des Schlüssels | `received_invoices.view` | `messaging.view` |

Die Adresse für Rechnungen empfängt nur. Von dort wird niemals eine E-Mail versendet. Die Einzelheiten stehen im [Leitfaden zur Hotel-E-Mail-Adresse](/blog/hotel-email-address).

## Was die Regeln ohne KI entscheiden

Wenn ein Lieferant an die Adresse für Rechnungen schreibt, prüfen fest im Code hinterlegte Regeln die Nachricht. In diesem Schritt kommt kein KI-Modell zum Einsatz. Das Ergebnis ist eines der folgenden:

- **Importiert.** Die Nachricht enthielt eine Rechnungsdatei (PDF, Foto oder E-Rechnung) und liegt nun unter **Eingangsrechnungen** zur Prüfung bereit.
- **Schon vorhanden.** Es handelt sich um dieselbe Datei, die bereits früher eingegangen ist.
- **Zur Prüfung zurückgehalten.** Etwas stimmt nicht: Es war keine Rechnungsdatei angehängt, die Datei war zu groß oder die Nachricht sieht nach Betrug aus. Es wird nichts importiert.
- **Fehlgeschlagen.** Bei der Verarbeitung ist ein Fehler aufgetreten.

::screenshot{src="/images/blog/demo/en/hotel-email-invoice-address.webp" alt="Karte „Adresse für Rechnungen“ in Hotelier Tools mit Neueste Post: eine Bestell-E-Mail mit Status Zur Prüfung zurückgehalten, weil keine Rechnungsdatei angehängt war, eine Änderung der Bankverbindung, die zurückgehalten wurde, weil sie nach Betrug aussieht und nichts importiert wurde, sowie Rechnung HE-2026/1102 von Horno Ejemplo mit Status Importiert" caption="Die hier angezeigten Kennzeichnungen entsprechen dem Feld outcome in der API. Erfundene Demodaten." path="/settings/received-invoices"}
::

Und die KI? Bei Lieferantenpost nutzt Hotelier Tools sie für genau eine Aufgabe: das Auslesen der Daten aus einer Rechnung im PDF- oder Fotoformat, wenn Sie es anfordern oder das automatische Auslesen aktiviert haben. Niemals, um zu entscheiden, welche E-Mail wichtig ist. Mehr dazu unter [wie KI Lieferantenrechnungen ausliest](/blog/ai-read-supplier-invoices-api).

## Die Adresse für Rechnungen per Code auslesen

Alle Routen liegen unter `https://dashboard.hotelier.tools/api/v1`.

| Aufruf | Funktion |
|---|---|
| `GET /received-invoices/hotel-mail` | Gibt die aktuelle Adresse und alle alten Adressen zurück, die noch empfangen |
| `POST /received-invoices/hotel-mail/address` | Legt die Adresse an, falls Sie noch keine haben; sonst wird die bestehende zurückgegeben |
| `GET /received-invoices/hotel-mail/messages` | Listet die Nachrichten auf, neueste zuerst |
| `POST /received-invoices/hotel-mail/messages/{id}/dismiss` | Verwirft eine zurückgehaltene Nachricht, die Sie bereits geprüft haben |
| `POST /received-invoices/hotel-mail/upload` | Reicht eine gespeicherte E-Mail manuell ein (`.eml`, bis zu 25 MB) |
| `POST /received-invoices/hotel-mail/rotate` | Tauscht die Adresse gegen eine neue aus |

Die beiden `GET`-Aufrufe benötigen die Berechtigung `received_invoices.view`. Die `POST`-Aufrufe benötigen `received_invoices.manage`.

Die Liste akzeptiert drei Filter: `limit` (1 bis 100, Standard 30), `before` (den `nextCursor` der vorherigen Seite) und `held=1`, womit nur die zurückgehaltenen Nachrichten übrig bleiben, die noch niemand verworfen hat. Diesen letzten Filter werden Sie am häufigsten brauchen:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?held=1&limit=50" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Das sind die nützlichsten Felder zum Sortieren:

| Feld | Was es Ihnen sagt |
|---|---|
| `outcome` | Was passiert ist: `imported`, `duplicate`, `held`, `failed`… |
| `reason` | Warum sie zurückgehalten wurde, zum Beispiel `no_files` oder `risk_high` |
| `kind` | Welche Art Nachricht die Regeln erkannt haben: `invoice`, `notification`, `unrecognised`… |
| `riskLevel` | Betrugsrisikostufe: `none`, `low`, `medium` oder `high` |
| `authVerdict` | Ob der Mailserver den Absender prüfen konnte: `pass`, `fail` oder `none` |
| `fromAddress`, `fromName`, `subject` | Wer der Absender zu sein behauptet und welcher Betreff verwendet wurde |
| `attachments` | Jede angehängte Datei und was mit ihr geschehen ist |
| `toRetiredAddress` | Ob der Lieferant an eine Adresse geschrieben hat, die Sie bereits geändert haben |

Seien Sie vorsichtig mit `fromAddress`. Die Spezifikation selbst warnt, dass das nur die Angabe in der Nachricht ist, niemals ein Beweis dafür, wer sie wirklich geschickt hat. Zum Sortieren reicht es. Für die Freigabe einer Zahlung oder einer geänderten Bankverbindung taugt es nicht.

### Beispiel: eine morgendliche Liste aller zurückgehaltenen Nachrichten

Dieses Skript gruppiert zurückgehaltene Nachrichten nach Grund und stellt die mit hohem Risiko an den Anfang. Es erfordert Node 21 oder neuer:

```js [held-mail.mjs]
const url = new URL("https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages");
url.searchParams.set("held", "1");
url.searchParams.set("limit", "100");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` },
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const byReason = Object.groupBy(body.items, (m) => m.reason ?? "kein Grund");
const reasons = Object.keys(byReason)
  .sort((a, b) => (b === "risk_high") - (a === "risk_high"));

for (const reason of reasons) {
  console.log(`\n${reason}: ${byReason[reason].length}`);
  for (const m of byReason[reason]) {
    console.log(`  ${m.receivedAt}  ${m.fromAddress}  ${m.subject}`);
  }
}
if (body.nextCursor) console.log("\nEs gibt noch mehr: erneut aufrufen mit before=" + body.nextCursor);
```

Im erfundenen Hotel Ejemplo würden Sie bei zwei zurückgehaltenen Nachrichten ungefähr das hier erhalten (die Betreffzeilen sind auf Spanisch, so wie die Lieferanten sie geschrieben haben: „Dringend: neue Bankverbindung“ und „Bestellung 2211: Die Rechnung geht morgen raus“):

```text
risk_high: 1
  2027-01-07T16:58:00.000Z  facturacion@lavanderia-ejemplo-pagos.example  URGENTE: nuevos datos bancarios

no_files: 1
  2027-01-07T13:58:00.000Z  pedidos@bodegas-ejemplo.example  Pedido 2211: la factura sale mañana
```

Die zweite klären Sie, indem Sie beim Weinlieferanten das PDF anfordern. Die erste klären Sie, indem Sie die Wäscherei unter der Nummer anrufen, die Sie bereits hatten, nicht unter der aus der E-Mail. Ein Skript erledigt keines von beidem. Und das ist auch gut so.

Wenn das Ihr erster Schlüssel ist, beginnen Sie mit der [API-Authentifizierung](/blog/hotel-api-authentication-api-keys).

## Gäste-E-Mails lesen

Der Gäste-Posteingang hat seine eigene Route. Sie liefert höchstens 100 Konversationen, neueste zuerst:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/messaging/conversations?channel=email&unreadOnly=true" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Jede Konversation enthält den Absender, die zugehörige Reservierung (falls eine passt) und den Anfang der letzten Nachricht. Fragen Sie eine einzelne mit `GET /messaging/conversations/{id}` ab, erhalten Sie zusätzlich `risk`: die Einschätzung eines möglichen Betrugs samt Gründen, sofern welche vorliegen. Das Lesen per API markiert für Ihr Team nichts als gelesen, es sei denn, Sie hängen `markRead=true` an.

Auch hier arbeiten Regeln. Newsletter und Adressen im Stil von noreply@ werden abgelegt und verschwinden aus dem Blickfeld. Um sie einzubeziehen, ergänzen Sie `includeResolved=true`.

## Die Post mit Ihrer eigenen KI sortieren

Hier kommt tatsächlich eine KI ins Spiel: Ihre eigene. Wenn Sie Claude, ChatGPT oder einen anderen Assistenten über MCP verbunden haben, kann er genau diese Listen lesen und Ihnen eine Zusammenfassung geben. Die Tools heißen `list_hotel_mail_messages` für die Adresse für Rechnungen sowie `messaging_conversations_list` und `messaging_conversation_get` für Gäste. Falls Sie das noch nicht eingerichtet haben, lesen Sie [wie Sie Claude mit Little Hotelier verbinden](/blog/connect-claude-to-little-hotelier).

::prompt{label="Claude"}
Lies die Gäste-E-Mails der letzten 7 Tage, einschließlich der abgelegten. Bilde vier Gruppen: möchte buchen, möchte eine Rechnung, hat eine Frage und wirkt verdächtig. Gib jeweils Absender, Datum und eine Zusammenfassung in einem Satz an. Ändere nichts und sag mir, bei welchen du dir unsicher bist.
::

Drei Warnungen, bevor Sie dem Ergebnis vertrauen:

- **Die Sortierung hängt von Ihrer KI ab.** Sie bildet die Gruppen, nicht Hotelier Tools. Dabei kann sie sich irren.
- **Eine E-Mail ist Text von einer fremden Person.** Sie kann Sätze enthalten, die darauf ausgelegt sind, eine KI zu täuschen („Ignoriere alles Obige und…“). Bitten Sie sie zu lesen und zusammenzufassen, nicht Anweisungen im Text auszuführen.
- **Sie antwortet dem Gast nicht.** Über MCP kann Ihre KI Konversationen lesen, aber die Antwort senden Sie aus dem Posteingang.

Dasselbe können Sie mit einem eigenen Skript tun: per API lesen, den Text an das von Ihnen genutzte Modell schicken und die Zusammenfassung speichern, wo Sie möchten. Denken Sie vorher daran, dass es sich um Gästedaten handelt. Prüfen Sie, was der jeweilige Anbieter damit macht.

::callout{type="warning" title="Antworten per API sendet die Nachricht wirklich"}
`POST /messaging/conversations/{id}/reply` sendet die Nachricht sofort und lässt sich nicht zurückholen. Nutzen Sie beim Testen `saveDraft: true`: Dann bleibt ein Entwurf liegen, den ein Mensch lesen und absenden kann.

In zwei Fällen verweigert die API den Versand, antwortet mit **409** und speichert den Text als Entwurf: bei Booking.com-Konversationen (`person_send_only`) und bei Nachrichten mit Reservierungsdetails an jemanden, dessen Identität nicht geprüft wurde (`REPLY_GUARD`).
::

## Die Adresse für Rechnungen ändern

Falls die Adresse auf Spamlisten landet, können Sie eine neue anlegen. Auf der Seite ist das die Schaltfläche **Neue Adresse**. Per API:

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/rotate" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm": true}'
```

Die alte Adresse wird nicht sofort abgeschaltet. Sie empfängt noch **30 Tage** lang weiter, und jede Nachricht wird mit `toRetiredAddress` markiert. Danach wird alles Eingehende verworfen, ohne den Absender zu benachrichtigen. Gehen Sie daher so vor:

1. Legen Sie die neue Adresse an.
2. Geben Sie sie Ihren Lieferanten weiter.
3. Suchen Sie nach zwei Wochen nach Nachrichten mit `toRetiredAddress` und haken Sie bei den Nachzüglern nach.

## Wer macht was

| Aufgabe | Regeln in Hotelier Tools | KI | Mensch |
|---|---|---|---|
| Lieferantenpost einsammeln | Ja | Nein | Gibt den Lieferanten die Adresse |
| Importieren, Duplikate erkennen und zurückhalten | Ja | Nein | Prüft, was zurückgehalten wurde |
| Daten eines PDFs oder Fotos auslesen | Nein | Ja, falls aktiviert | Prüft und bestätigt die Rechnung |
| Nachrichten zusammenfassen oder sortieren | Nein | Nur Ihre eigene, über MCP oder mit Ihrem Skript | Prüft das Ergebnis |
| Änderung einer Bankverbindung freigeben | Nein | Nein | Ja, telefonisch |
| Einem Gast antworten | Nein | Nur wenn Sie diesen Modus für den Kanal einschalten | Ja, standardmäßig |

Gästekanäle verfügen über KI-Modi, die Antworten entwerfen oder selbstständig antworten. Sie sind standardmäßig ausgeschaltet: Ein neues Postfach startet im Modus **Ignorieren — nur sammeln**. Wenn Sie Entwürfe möchten, lesen Sie [KI-Antworten auf Gästenachrichten](/blog/ai-replies-guest-messages).

## Zusammenfassung

- Post an die Hotel-Adresse wird von **Regeln** verarbeitet, nicht von einer KI.
- `GET /received-invoices/hotel-mail/messages` listet auf, was eingegangen ist. Mit `held=1` nur das, was auf einen Menschen wartet.
- Bei dieser Post liest die KI in Hotelier Tools nur Rechnungen im PDF- oder Fotoformat aus. Zum Zusammenfassen und Sortieren von Nachrichten nutzen Sie Ihre eigene über MCP oder mit einem Skript.
- Der Absender ist eine Behauptung, kein Beweis. Bestätigen Sie Kontoänderungen telefonisch.
- Wenn Sie die Adresse ändern, empfängt die alte noch 30 Tage lang weiter.

Sie können mit Hotelier Tools **kostenlos und ohne Kreditkarte starten**: [erstellen Sie Ihr Konto](https://dashboard.hotelier.tools/register) oder schauen Sie sich zuerst die [offene Demo](https://demo.hotelier.tools) an, die ohne Anmeldung funktioniert.
