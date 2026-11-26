---
title: "Little-Hotelier-Reservierungen über die API auflisten: Beispiele in curl, Node.js und Python"
seoTitle: "Reservierungen über die Hotelier Tools API auflisten (Code)"
description: "Beispiele, um Reservierungen nach Datum und Status aufzulisten, eine Buchung abzurufen und durch Stoßzeiten zu blättern, in curl, Node.js und Python."
date: 2026-11-26
category: api
tags: [api, reservierungen, code, curl, node.js, python, little hotelier, rest]
keywords: [little hotelier reservierungen api, reservierungen auflisten api, hotel reservierungen api beispiel, little hotelier api curl, little hotelier api node.js, hotel reservierungen python, hotelier tools reservierungen endpunkt, reservierung per id abrufen api hotel]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST-API-Referenzseite in Hotelier Tools mit Endpunktgruppen, darunter die Gruppe Reservierungen, und Code-Vorlagen für cURL, JavaScript, Python und PowerShell"
faq:
  - q: "Welcher Endpunkt listet Reservierungen auf?"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations mit den Query-Parametern startDate, endDate sowie optional status und limit. Er erfordert die Berechtigung reservations.view."
  - q: "Wie viele Reservierungen liefert ein Aufruf höchstens?"
    a: "100 pro Aufruf. Standard sind 50. Für mehr grenzen Sie das Datumsfenster ein und rufen erneut auf, statt Tausende auf einmal anzufordern."
  - q: "Wie rufe ich eine einzelne Reservierung ab?"
    a: "Rufen Sie GET /reservations/{id} mit der numerischen ID oder der UUID auf. Eine Buchung einer anderen Unterkunft liefert dasselbe 404 wie eine nicht vorhandene."
  - q: "Warum gibt mein Code eine andere Struktur aus als die Beispiele?"
    a: "Das Reservation-Schema ist als eines beschrieben, dessen Form variieren kann. Geben Sie die vollständige Antwort einmal aus, prüfen Sie die benötigten Felder und lesen Sie diese nach Namen statt nach Position."
  - q: "Kann ich Reservierungen nach Status filtern?"
    a: "Ja. Der Parameter status akzeptiert Werte wie confirmed, cancelled, checked_in, checked_out und no_show, wie im Reservation-Schema aufgeführt."
---

Reservierungen aufzulisten ist der erste Aufruf der meisten Integrationen: ein Tagesbericht, eine Tabelle, ein Dashboard oder eine Automatisierung, die prüft, wer morgen anreist. Diese Anleitung zeigt den Aufruf `GET /reservations` mit Datumsfenster und Statusfilter, den Abruf einer einzelnen Buchung und eine einfache Methode, durch eine stark gebuchte Zeit zu blättern. Die Beispiele sind in curl, Node.js 22+ und Python 3.11+.

Bevor Sie loslegen, erstellen Sie einen Schlüssel wie in der [API-Authentifizierung](/blog/hotel-api-authentication-api-keys) beschrieben. Der Schlüssel braucht die Berechtigung `reservations.view`.

## Die Anfrage

| Parameter | Pflicht | Hinweise |
|---|---|---|
| `startDate` | In der Praxis ja | Beginn des Fensters, `YYYY-MM-DD` |
| `endDate` | In der Praxis ja | Ende des Fensters, `YYYY-MM-DD` |
| `status` | Nein | `confirmed`, `cancelled`, `checked_in`, `checked_out` oder `no_show` |
| `limit` | Nein | 1 bis 100, Standard 50 |

Die Daten sind das Check-in-Fenster, das die API für die Abfrage nutzt. Wählen Sie ein Fenster, das Sie einem Kollegen erklären können, etwa "Anreisen nächste Woche", und halten Sie es kurz.

Die Antwort enthält ein `success`-Flag, ein `count` und die Zeilen in `data`. Lesen Sie das Array aus `body.data`, nicht aus der obersten Ebene.

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Leiten Sie die Ausgabe durch `jq`, falls vorhanden, um sie zu lesen, während Sie die Struktur herausfinden:

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

Diese Version gibt eine lesbare Zusammenfassung aus und schlägt bei Fehlern laut fehl, damit ein defekter Schlüssel nicht wie "keine Buchungen" aussieht.

```js [list-reservations.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function listReservations({ startDate, endDate, status, limit = 100 }) {
  const params = new URLSearchParams({ startDate, endDate, limit: String(limit) });
  if (status) params.set("status", status);

  const res = await fetch(`${BASE}/reservations?${params}`, {
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
  });

  if (res.status === 429) {
    throw new Error(`Rate limited. Retry after ${res.headers.get("Retry-After")} s`);
  }
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`.trim());
  }
  return body;
}

const body = await listReservations({ startDate: "2027-01-01", endDate: "2027-01-07", status: "confirmed" });
// The first run: print the whole shape once, then pick the fields you need.
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

## Python

```python [list_reservations.py]
import os, json, urllib.parse, urllib.request, urllib.error

BASE = "https://dashboard.hotelier.tools/api/v1"

def list_reservations(start_date, end_date, status=None, limit=100):
    params = {"startDate": start_date, "endDate": end_date, "limit": limit}
    if status:
        params["status"] = status
    url = f"{BASE}/reservations?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detail = json.loads(e.read() or b"{}")
        code = detail.get("data", {}).get("code", "")
        raise SystemExit(f"{e.code} {code} {detail.get('statusMessage', '')}")

if __name__ == "__main__":
    data = list_reservations("2027-01-01", "2027-01-07", status="confirmed")
    print(json.dumps(data, indent=2)[:2000])
```

## Eine Reservierung abrufen

Wenn Sie aus einer Liste eine ID haben, rufen Sie den vollständigen Datensatz ab. Die ID kann die numerische ID oder die UUID sein.

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Durch eine stark gebuchte Zeit blättern

In dieser Anleitung gibt es keinen Cursor, dem man folgen könnte. Das sichere Muster ist daher, den Zeitraum in Fenster zu teilen und jeden Aufruf unter dem Limit von 100 Zeilen zu halten. Zum Beispiel ein Aufruf pro Woche des Jahres statt ein Aufruf für zwölf Monate:

```js [weekly-windows.mjs]
function weeklyWindows(startIso, weeks) {
  const out = [];
  let d = new Date(startIso + "T00:00:00Z");
  for (let i = 0; i < weeks; i++) {
    const end = new Date(d);
    end.setUTCDate(end.getUTCDate() + 7);
    out.push({
      startDate: d.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
    });
    d = end;
  }
  return out;
}

// Use with listReservations() from above; wait between calls to stay under 100 per minute.
for (const w of weeklyWindows("2027-01-01", 4)) {
  const body = await listReservations({ ...w, limit: 100 });
  console.log(w.startDate, "done");
}
```

Wenn ein Fenster genau 100 Zeilen liefert, teilen Sie es in der Mitte und rufen erneut auf. So bleiben Sie weit unter dem Ratenlimit, das in [Ratenlimits und Wiederholungen](/blog/hotel-api-rate-limits-retries-errors) beschrieben ist.

## Die erhaltenen Daten prüfen

- Geben Sie eine vollständige Antwort aus, bevor Sie Parsing-Code schreiben. Die Zeilen stehen in `body.data`. Das Reservation-Schema ist als eines dokumentiert, dessen Form variieren kann.
- Vergleichen Sie die Summen mit dem Little-Hotelier-Kalender für einen Tag, den Sie gut kennen. Abweichungen stammen meist vom Datumsfenster, nicht von der API.
- Behandeln Sie `cancelled` und `no_show` in Berichten als eigene Status. Zählen Sie sie nicht als Buchungen.

## Wie es weitergeht

- Preise und Zimmerkategorien für dasselbe Fenster lesen: [Preise, Zimmerkategorien und Verfügbarkeit](/blog/hotel-api-prices-room-types-availability).
- Eine tägliche Anreiseliste ohne Code automatisieren: [der n8n-Workflow für tägliche Anreisen](/blog/n8n-daily-arrivals-email-little-hotelier).

## Zusammenfassung

- `GET /reservations` mit `startDate`, `endDate`, optional `status` und `limit` bis 100.
- Geben Sie die vollständige Struktur einmal aus und lesen Sie dann Felder nach Namen.
- Teilen Sie lange Zeiträume in Fenster; schleifen Sie nie Aufrufe ohne Pause.
- Fehler kommen mit `data.code`. Lesen Sie diesen, nicht den Satz.
