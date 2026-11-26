---
title: "How to list Little Hotelier reservations through the API: curl, Node.js and Python examples"
seoTitle: "List Reservations via Hotelier Tools API (Code Examples)"
description: "Working examples to list reservations by date and status, get one booking and page through busy periods with the Hotelier Tools API in curl, Node.js and Python."
date: 2026-11-26
category: api
tags: [api, reservations, code, curl, node.js, python, little hotelier, rest]
keywords: [little hotelier reservations api, list reservations api, hotel reservations api example, little hotelier api curl, little hotelier api node.js, hotel reservations python, hotelier tools reservations endpoint, get reservation by id api hotel]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST API reference page in Hotelier Tools listing endpoint groups, with the Reservations group and code templates for cURL, JavaScript, Python and PowerShell"
faq:
  - q: "What is the endpoint to list reservations?"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations with startDate, endDate, optional status and limit query parameters. It needs the reservations.view permission."
  - q: "What is the maximum number of reservations per call?"
    a: "100 per call. The default is 50. For more, narrow the date window and call again, rather than requesting thousands at once."
  - q: "How do I get one reservation?"
    a: "Call GET /reservations/{id} with the numeric ID or the UUID. A booking from another property returns the same 404 as a missing one."
  - q: "Why does my code print a different structure than the examples?"
    a: "The Reservation schema is described as one whose shape may vary. Print the full response once, check the fields you need, and read those fields by name rather than by position."
  - q: "Can I filter reservations by status?"
    a: "Yes. The status parameter accepts values such as confirmed, cancelled, checked_in, checked_out and no_show, as listed in the Reservation schema."
---

Listing reservations is the first call most integrations make: a daily report, a sheet, a dashboard or an automation that checks who arrives tomorrow. This guide shows the `GET /reservations` call with its date window and status filter, a single-booking lookup, and a simple way to page through a busy period. Examples are in curl, Node.js 22+ and Python 3.11+.

Before you start, create a key as described in [API authentication](/blog/hotel-api-authentication-api-keys). The key needs the `reservations.view` permission.

## The request

| Parameter | Required | Notes |
|---|---|---|
| `startDate` | Yes in practice | Start of the window, `YYYY-MM-DD` |
| `endDate` | Yes in practice | End of the window, `YYYY-MM-DD` |
| `status` | No | `confirmed`, `cancelled`, `checked_in`, `checked_out` or `no_show` |
| `limit` | No | 1 to 100, default 50 |

Dates are the check-in window the API uses for the query. Choose a window you can explain to a colleague, such as "arrivals next week", and keep it short.

The response has a `success` flag, a `count` and the rows in `data`. Read the array from `body.data`, not from the top level.

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Pipe the output through `jq` if you have it, to read it while you work out the shape:

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

This version prints a readable summary and fails loudly on errors, so a broken key does not look like "no bookings".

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

## Get one reservation

When you have an ID from a list, fetch the full record. The ID can be the numeric ID or the UUID.

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Paging through a busy period

There is no cursor to follow in this guide, so the safe pattern is to split the period into windows and keep each call under the 100-row limit. For example, one call per week of the year rather than one call for twelve months:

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

If a window returns exactly 100 rows, split it in half and call again. This keeps you well below the rate limit described in [rate limits and retries](/blog/hotel-api-rate-limits-retries-errors).

## Checking the data you got

- Print one full response before you write any parsing code. The rows are in `body.data`. The Reservation schema is documented as one whose shape can vary.
- Compare totals with the Little Hotelier calendar for one day you know well. Differences usually come from the date window, not the API.
- Treat `cancelled` and `no_show` as their own states in reports. Do not count them as bookings.

## Where to go next

- Read prices and room types for the same window: [prices, room types and availability](/blog/hotel-api-prices-room-types-availability).
- Automate a daily list of arrivals without writing code: [the n8n daily arrivals workflow](/blog/n8n-daily-arrivals-email-little-hotelier).

## Summary

- `GET /reservations` with `startDate`, `endDate`, optional `status` and `limit` up to 100.
- Print the full shape once, then read fields by name.
- Split long periods into windows; never loop calls without a pause.
- Errors come with `data.code`. Read that, not the sentence.
