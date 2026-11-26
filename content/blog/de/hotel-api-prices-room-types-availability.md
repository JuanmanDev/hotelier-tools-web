---
title: "Hotel-API: Preise, Zimmerkategorien und Verfügbarkeit nach Datum lesen (mit Code) und was man nicht schreiben sollte"
seoTitle: "Hotel-API: Preise, Zimmerkategorien, Verfügbarkeit (Code)"
description: "Preise, Bestand und Zimmerkategorien für einen Zeitraum mit der Hotelier Tools API lesen (curl, JavaScript) und wissen, welche Schreibzugriffe Preise ändern."
date: 2026-11-26
category: api
tags: [api, preise, verfügbarkeit, zimmerkategorien, bestand, code, little hotelier]
keywords: [hotel verfügbarkeit api, hotel zimmerkategorien api, little hotelier preise api, hotel bestand api, hotel verfügbarkeit prüfen code, hotel raten api beispiel, hotelier tools preise endpunkt, hotel preis api nur lesen]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST-API-Referenz in Hotelier Tools mit Endpunktgruppen, darunter Preise, Preisgestaltung und Wettbewerberpreise, mit Code-Vorlagen darunter"
faq:
  - q: "Welcher Endpunkt liefert Preise und Bestand?"
    a: "GET /prices mit startDate und endDate. Beide Parameter sind Pflicht, und der Aufruf liefert Preise und Bestand für diesen Zeitraum."
  - q: "Wie liste ich Zimmerkategorien auf?"
    a: "GET /room-types mit dem Parameter startDate. Er liefert die Zimmerkategorien und deren Bestand ab diesem Datum."
  - q: "Kann die API einem Gast sagen, ob Zimmer frei sind?"
    a: "Ja, über dieselben Daten, die Ihr Kalender zeigt. Nutzen Sie sie für interne Prüfungen, ein Dashboard oder einen Agenten, der Mitarbeiterfragen beantwortet. Für Gästebuchungen nutzen Sie die Little-Hotelier-Buchungsmaschine."
  - q: "Welche Preisaufrufe ändern, was Gäste zahlen?"
    a: "POST /price-recommendations/apply und andere Apply- oder Schreibrouten unter pricing ändern Live-Preise. Lesen Sie die Empfehlung und das Protokoll, bevor Sie etwas anwenden, und führen Sie es nie in einer Schleife aus."
  - q: "Brauche ich besondere Berechtigungen, um Preise zu lesen?"
    a: "GET /prices erfordert pricing.view. GET /room-types erfordert reservations.view. Ein Schlüssel ohne die Berechtigung erhält 403 mit data.code permission_denied. Prüfen Sie daher den x-permission-Eintrag jeder Operation."
---

Preise, Bestand und Zimmerkategorien beantworten die Fragen, die Hotelteams am häufigsten stellen: Was ist nächstes Wochenende frei, was haben wir im März berechnet, und welche Zimmerkategorien sind fast ausgebucht. Diese Anleitung zeigt die Lese-Aufrufe für diese Fragen, wie Sie sie sicher aufrufen und welche Preisaufrufe ändern können, was Gäste zahlen. Die Lese-Endpunkte ändern nichts. Die Schreib-Endpunkte schon.

Zur Authentifizierung lesen Sie zuerst [die Anleitung zur API-Authentifizierung](/blog/hotel-api-authentication-api-keys). Die Beispiele nutzen `$HT_API_KEY`.

## Preise und Bestand für einen Zeitraum lesen

`GET /prices` braucht sowohl `startDate` als auch `endDate`. Halten Sie das Fenster kurz, höchstens ein paar Wochen, damit die Antworten leicht lesbar bleiben.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/prices?startDate=2027-02-01&endDate=2027-02-14" \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const params = new URLSearchParams({ startDate: "2027-02-01", endDate: "2027-02-14" });
const res = await fetch(`https://dashboard.hotelier.tools/api/v1/prices?${params}`, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

Geben Sie eine Antwort aus, bevor Sie Parsing-Code schreiben. Die Feldnamen für Preise und Bestand sind in den Datentypen der Spezifikation definiert. Prüfen Sie sie daher im OpenAPI-JSON, statt zu raten.

## Zimmerkategorien auflisten

Zimmerkategorien liefern die Namen und die Bestandsstruktur, auf die sich Preise beziehen. Rufen Sie sie einmal pro Lauf ab und speichern Sie das Ergebnis zwischen, da sie sich selten ändern.

```python [room_types.py]
import os, json, urllib.parse, urllib.request

params = urllib.parse.urlencode({"startDate": "2027-02-01"})
req = urllib.request.Request(
    f"https://dashboard.hotelier.tools/api/v1/room-types?{params}",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
with urllib.request.urlopen(req, timeout=20) as r:
    print(json.dumps(json.load(r), indent=2)[:2000])
```

## Eine einfache Verfügbarkeitsprüfung

"Sind wir an diesen Tagen frei?" sind meist zwei Fragen: Welche Zimmerkategorien gibt es, und wie hoch ist deren Bestand pro Nacht. Verbinden Sie beides in Ihrem Code:

```js [availability-check.mjs]
const KEY = process.env.HT_API_KEY;
const H = { Authorization: `Bearer ${KEY}` };
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function get(path, query) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(query)}`, { headers: H });
  const body = await res.json();
  if (!res.ok) throw new Error(`${path} ${res.status} ${body.data?.code ?? ""}`);
  return body;
}

const [rooms, prices] = await Promise.all([
  get("/room-types", { startDate: "2027-02-01" }),
  get("/prices", { startDate: "2027-02-01", endDate: "2027-02-03" }),
]);

// Inspect both bodies once, then map room type IDs to the inventory rows you need.
console.log("room types:", JSON.stringify(rooms).slice(0, 500));
console.log("prices:", JSON.stringify(prices).slice(0, 500));
```

Zwei parallele Aufrufe sind in Ordnung. Rufen Sie den Preis-Endpunkt nicht einmal pro Nacht auf, das vervielfacht Ihre Anfragen gegen das Ratenlimit.

## Die Schreib-Aufrufe: Sie ändern echte Preise

Lesen ist sicher. Diese Aufrufe ändern, was Gäste sehen oder zahlen, behandeln Sie daher jeden als Änderung im Produktivbetrieb:

- `POST /price-recommendations/apply` wendet vorgeschlagene Preise in Little Hotelier an. Er erfordert `pricing.apply` und nimmt entweder eine Liste von `updates` oder ein `window`, nie beides.
- Andere Aufrufe unter `pricing` und `price-recommendations` schreiben Regeln oder Preise.
- Stop-Sell- und Kanaländerungen sowie Zahlungslinks erreichen ebenfalls Gäste oder OTAs.

Vor jedem Schreibzugriff:

1. Lesen Sie die Empfehlung oder den aktuellen Wert und speichern Sie ihn.
2. Prüfen Sie den Preisprotokoll-Endpunkt, um das Vorher und Nachher zu sehen.
3. Wenden Sie ein Element an, nicht eine Liste, und prüfen Sie das Ergebnis.
4. Überlassen Sie `force`-Flags und "alle anwenden"-Optionen einem Menschen, der zuvor die Warnung gelesen hat.

::callout{type="warning" title="Automatisierung und Preise"}
Ein Skript, das jede Stunde empfohlene Preise erneut anwendet, kann über Nacht eine manuelle Entscheidung rückgängig machen. Führen Sie Preis-Schreibzugriffe nur auf Anfrage einer Person aus oder aus einem Workflow mit klarem Freigabeschritt, und führen Sie ein Protokoll jeder Änderung.
::

## Wettbewerber- und Kanaldaten

Derselbe Schlüssel kann Wettbewerberpreise und Preisempfehlungen lesen, was für einen wöchentlichen Vergleich nützlich ist. Die Daten hinter diesen Endpunkten stammen aus den Scraping- und Preisfunktionen im Dashboard. Prüfen Sie daher das Aktualitätsdatum in jeder Antwort, bevor Sie damit einen Preis festlegen. Wie Empfehlungen entstehen, lesen Sie in der [Anleitung zur dynamischen Preisgestaltung](/blog/dynamic-pricing-little-hotelier).

## Zusammenfassung

- `GET /prices` braucht `startDate` und `endDate`; `GET /room-types` braucht `startDate`.
- Kombinieren Sie einige Aufrufe parallel statt einen Aufruf pro Nacht.
- Geben Sie eine Antwort aus und ordnen Sie Felder dann nach Namen aus der Spezifikation zu.
- Preis-Schreibzugriffe ändern, was Gäste zahlen. Lesen, speichern, eines anwenden, prüfen.

Verwandt: [Reservierungen mit Code auflisten](/blog/hotel-api-list-reservations-code) und [Ratenlimits und Wiederholungen](/blog/hotel-api-rate-limits-retries-errors).
