---
title: "Ratenlimits und Wiederholungen der Hotel-API: 429, 502 und create_uncertain behandeln, ohne Buchungen zu duplizieren"
seoTitle: "Hotel-API: Ratenlimits, Wiederholungen, 429 und 502"
description: "Die Hotelier Tools API erlaubt 100 Anfragen pro Minute und IP. Rate-Limit-Header lesen, bei 429 zurückfahren und nach create_uncertain sicher wiederholen."
date: 2026-11-26
category: api
tags: [api, ratenlimit, wiederholungen, fehler, zuverlässigkeit, little hotelier, code]
keywords: [hotel api ratenlimit, little hotelier api ratenlimit, api 429 retry after, hotel api wiederholungslogik, create_uncertain reservierung api, hotel api fehlerbehandlung, idempotente reservierung api, hotelier tools ratenlimit]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST-API-Referenzseite in Hotelier Tools mit der Tabelle der Endpunktgruppen und Codebeispielen zur Fehlerbehandlung"
faq:
  - q: "Wie hoch ist das Ratenlimit der Hotelier Tools API?"
    a: "100 Anfragen pro Minute und IP-Adresse. Jede Antwort enthält die Header X-RateLimit-Limit, X-RateLimit-Remaining und X-RateLimit-Reset. Ein 429 enthält zusätzlich Retry-After."
  - q: "Was soll ich bei einem 429 tun?"
    a: "Warten Sie die Anzahl Sekunden aus Retry-After ab und wiederholen Sie dann. Wiederholen Sie nicht sofort in einer Schleife. Verringern Sie die Zahl der Aufrufe, indem Sie nach Datumsfenstern bündeln."
  - q: "Was bedeutet create_uncertain bei POST /reservations?"
    a: "Ein 502 mit create_uncertain bedeutet, dass Little Hotelier die Reservierung möglicherweise erstellt hat, obwohl der Aufruf fehlschlug. Suchen Sie nach der Buchung, bevor Sie dieselbe Anfrage erneut senden, sonst entsteht womöglich ein Duplikat."
  - q: "Ist es sicher, ein fehlgeschlagenes POST zu wiederholen?"
    a: "Nicht automatisch. GET-Anfragen lassen sich gefahrlos wiederholen. Ein POST, das etwas erstellt oder sendet, braucht zuvor eine Prüfung, etwa das Lesen der Übersicht, der Liste oder der Reservierung."
  - q: "Was bedeutet eine 423-Antwort?"
    a: "Die Little-Hotelier-Anmeldung ist für die Unterkunft nach wiederholten fehlgeschlagenen Logins pausiert (lh_frozen). Es wurde nichts versucht, eine Wiederholung hilft also nicht, bis die Anmeldung korrigiert ist."
---

Die meisten Integrationsfehler betreffen nicht den Idealfall. Sie treten auf, wenn die API mitten in einem Job "langsamer" sagt oder "ich konnte das andere System nicht erreichen". Diese Anleitung erklärt das Ratenlimit von Hotelier Tools, wie Sie bei 429 zurückfahren und wie Sie nach 502 wiederholen, ohne eine zweite Buchung zu erzeugen.

Die Beispiele nutzen Node.js 22+. Die vollständige Fehlertabelle finden Sie in der [REST-API-Referenz](/blog/hotelier-tools-openapi-rest-api-reference).

## Das Limit

Das Limit beträgt **100 Anfragen pro Minute und IP-Adresse**. Die Header zeigen, wo Sie stehen:

- `X-RateLimit-Limit`: Ihre Obergrenze für das Fenster
- `X-RateLimit-Remaining`: verbleibende Aufrufe
- `X-RateLimit-Reset`: wann das Fenster zurückgesetzt wird

Wenn Sie es überschreiten, erhalten Sie `429` mit `Retry-After` in Sekunden. Das Limit gilt pro IP, ein Server, der zehn Skripte über eine Adresse laufen lässt, teilt sich also ein einziges Budget.

## Die Header bei jedem Aufruf lesen

```js [rate-aware-fetch.mjs]
export async function apiFetch(path, options = {}) {
  const res = await fetch(`https://dashboard.hotelier.tools/api/v1${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}`, ...options.headers },
  });
  const remaining = Number(res.headers.get("X-RateLimit-Remaining"));
  if (Number.isFinite(remaining) && remaining < 10) {
    console.warn(`Only ${remaining} calls left this minute`);
  }
  return res;
}
```

## Bei 429 zurückfahren

Nutzen Sie `Retry-After`, wenn vorhanden, und fallen Sie sonst auf exponentielles Backoff zurück. Begrenzen Sie die Zahl der Versuche, damit ein defekter Job anhält, statt sich im Kreis zu drehen.

```js [backoff.mjs]
export async function withBackoff(fn, { maxAttempts = 5 } = {}) {
  for (let attempt = 1; ; attempt++) {
    const res = await fn();
    if (res.status !== 429 && res.status !== 502 && res.status !== 503) return res;
    if (attempt >= maxAttempts) throw new Error(`Gave up after ${attempt} attempts: ${res.status}`);

    const retryAfter = Number(res.headers.get("Retry-After"));
    const waitSeconds = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter
      : Math.min(60, 2 ** attempt);
    console.warn(`${res.status}, waiting ${waitSeconds}s (attempt ${attempt})`);
    await new Promise((r) => setTimeout(r, waitSeconds * 1000));
  }
}
```

Nutzen Sie diesen Wrapper nur für Lesezugriffe. Ein Lesezugriff lässt sich gefahrlos wiederholen. Eine Wiederholung eines Schreibzugriffs braucht die folgenden Prüfungen.

## Sicher wiederholen: GET gegenüber POST

| Aufrufart | Gefahrlos wiederholbar? | Was vor einer Wiederholung zu tun ist |
|---|---|---|
| `GET` (Listen, Lesezugriffe, Downloads) | Ja | Einfach mit Backoff wiederholen |
| `POST`, das etwas erstellt (`/reservations`, Rechnungen, Zahlungslinks) | Nicht blind | Zuerst nach dem Objekt suchen |
| `POST`, das etwas sendet (E-Mails, Gästenachrichten, Meldungen) | Nein | Vor dem erneuten Senden das Protokoll oder den Postausgang prüfen |
| `POST /price-recommendations/apply` und andere Preis-Schreibzugriffe | Nein | Den aktuellen Wert und das Preisprotokoll lesen |

## Der gefährliche Fall: create_uncertain

Wenn `POST /reservations` `502` mit `create_uncertain` liefert, konnte der Server nicht bestätigen, ob Little Hotelier die Buchung erstellt hat. Die Reservierung kann existieren. Wenn Sie denselben Body erneut senden, kann ein Duplikat entstehen.

Die sichere Reihenfolge:

1. Halten Sie an. Senden Sie die Anfrage nicht erneut.
2. Suchen Sie die Buchung mit `GET /guests?query=` anhand von Gastname, E-Mail oder Telefonnummer, oder listen Sie die Reservierungen für das Check-in-Fenster auf.
3. Wenn Sie sie finden, notieren Sie die ID und machen Sie weiter.
4. Wenn Sie sie nach kurzer Wartezeit nicht finden, erstellen Sie sie noch einmal und protokollieren Sie beide Versuche.

```js [create-reservation-safely.mjs]
async function createReservationOnce(body, searchFn) {
  const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HT_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;

  if (res.status === 502 && data.data?.code === "create_uncertain") {
    const existing = await searchFn(body); // your lookup, using GET /guests or GET /reservations
    if (existing) return { recovered: true, existing };
    throw new Error("create_uncertain and no match found. Check Little Hotelier before retrying.");
  }
  throw new Error(`${res.status} ${data.data?.code ?? ""} ${data.statusMessage ?? ""}`);
}
```

## Weitere Statuscodes, die eine andere Reaktion brauchen

- **423 `lh_frozen`.** Die Little-Hotelier-Anmeldung ist für die Unterkunft nach fehlgeschlagenen Logins pausiert. Es wurde nichts versucht. Eine Wiederholung in der Schleife kann die Sperre verlängern. Korrigieren Sie die Anmeldung auf der Seite Zugangsdaten.
- **502 `lh_unavailable`.** Little Hotelier hat nicht geantwortet. Der Schreibzugriff hat nicht stattgefunden. Fahren Sie zurück und wiederholen Sie wie bei Lesezugriffen.
- **503.** Der Dienst kann dies gerade nicht, zum Beispiel ist ein E-Mail-Anbieter ausgefallen. Versuchen Sie es später erneut.
- **402 oder 403.** Tarif oder Berechtigung. Eine Wiederholung ändert die Antwort nicht.

## Jobs entwerfen, die sich vernünftig verhalten

- **Verteilen Sie die Arbeit.** Ein Job mit 300 Lesezugriffen in einer Minute läuft in 429. Führen Sie ihn in Fenstern aus, wie in [Reservierungen mit Code auflisten](/blog/hotel-api-list-reservations-code) beschrieben.
- **Protokollieren Sie jeden Schreibzugriff.** Halten Sie die Anfrage, den Antwortstatus und den Datencode fest. Sie brauchen das, wenn `create_uncertain` auftritt.
- **Ein Job pro Zweck.** Ein nächtlicher Bericht und ein Live-Dashboard müssen sich keine Schleife teilen.
- **Halten Sie bei 401 und 403 an.** Das sind Konfigurationsprobleme. Backoff behebt sie nicht, sondern verdeckt sie nur.

## Zusammenfassung

- 100 Anfragen pro Minute und IP. Lesen Sie `X-RateLimit-Remaining` und beachten Sie `Retry-After`.
- Lesezugriffe dürfen Sie mit Backoff frei wiederholen; prüfen Sie vor jeder Wiederholung von allem, was etwas erstellt oder sendet.
- `create_uncertain` heißt: erst suchen, dann entscheiden. Nie blind erneut senden.
- 401, 402, 403 und 423 sind keine Wiederholungsprobleme. Beheben Sie die Ursache.

Verwandt: [Authentifizierung und Schlüsselfehler](/blog/hotel-api-authentication-api-keys) und [Rechnungen über die API](/blog/hotel-api-invoices-pdf-download).
