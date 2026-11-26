---
title: "Hotel API: read prices, room types and availability by date (with code), and what not to write"
seoTitle: "Hotel API Prices, Room Types & Availability (Code, 2026)"
description: "Read prices, inventory and room types for a date range with the Hotelier Tools API (curl, JavaScript), and learn which price writes change guest prices."
date: 2026-11-26
category: api
tags: [api, prices, availability, room types, inventory, code, little hotelier]
keywords: [hotel availability api, hotel room types api, little hotelier prices api, hotel inventory api, check hotel availability code, hotel rates api example, hotelier tools prices endpoint, hotel pricing api read only]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST API reference in Hotelier Tools showing endpoint groups including Prices, Pricing and Competitor prices, with code templates below"
faq:
  - q: "Which endpoint gives me prices and inventory?"
    a: "GET /prices with startDate and endDate. Both parameters are required, and the call returns prices and inventory for that range."
  - q: "How do I list room types?"
    a: "GET /room-types with a startDate parameter. It returns the room types and their inventory from that date."
  - q: "Can the API tell a guest whether rooms are free?"
    a: "Yes, through the same data your calendar shows. Use it for internal checks, a dashboard or an agent that answers staff questions. Use the Little Hotelier booking engine for guest bookings."
  - q: "Which price calls change what guests pay?"
    a: "POST /price-recommendations/apply and other apply or write routes under pricing change live prices. Read the recommendation and the log before you apply anything, and never run it from a loop."
  - q: "Do I need special permissions to read prices?"
    a: "GET /prices needs pricing.view. GET /room-types needs reservations.view. A key without the permission gets 403 with data.code permission_denied, so check the x-permission entry for each operation."
---

Prices, inventory and room types answer the questions hotel teams ask most often: what is free next weekend, what did we charge in March, and which room types are close to sold out. This guide shows the read calls for those questions, how to call them safely, and which price calls can change what guests pay. The read endpoints change nothing. The write endpoints do.

For authentication, read [the API authentication guide](/blog/hotel-api-authentication-api-keys) first. The examples use `$HT_API_KEY`.

## Read prices and inventory for a range

`GET /prices` needs both `startDate` and `endDate`. Keep the window short, a few weeks at most, so responses stay easy to read.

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

Print one response before you write parsing code. Field names for prices and inventory are defined in the spec's data types, so check them in the OpenAPI JSON rather than guessing.

## List room types

Room types give you the names and the inventory structure that prices refer to. Call them once per run and cache the result, since they change rarely.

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

## A simple availability check

"Are we free on these dates?" is usually two questions: which room types exist, and what their inventory is for each night. Join them in your code:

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

Two calls in parallel is fine. Do not call the price endpoint once per night, which multiplies your requests against the rate limit.

## The write calls: they change real prices

Reading is safe. These calls change what guests see or pay, so treat each one as a production change:

- `POST /price-recommendations/apply` applies suggested prices to Little Hotelier. It needs `pricing.apply` and takes either a list of `updates` or a `window`, never both.
- Other calls under `pricing` and `price-recommendations` write rules or prices.
- Stop-sell and channel changes, and payment links, also reach guests or OTAs.

Before any write:

1. Read the recommendation or the current value and save it.
2. Check the price log endpoint so you can see the before and after.
3. Apply one item, not a list, and check the result.
4. Keep `force` flags and "apply all" options for a human to use after reading the warning.

::callout{type="warning" title="Automation and prices"}
A script that re-applies recommended prices every hour can undo a manual decision overnight. Run price writes only from a person's request, or from a workflow with a clear approval step, and keep a log of every change.
::

## Competitor and channel data

The same key can read competitor prices and price recommendations, which is useful for a weekly comparison. The data behind those endpoints comes from the scraping and pricing features in the dashboard, so check the freshness date in each response before you use it to set a price. Read the [dynamic pricing guide](/blog/dynamic-pricing-little-hotelier) for how recommendations are built.

## Summary

- `GET /prices` needs `startDate` and `endDate`; `GET /room-types` needs `startDate`.
- Combine a few calls in parallel rather than one call per night.
- Print one response, then map fields by name from the spec.
- Price writes change what guests pay. Read, save, apply one, check.

Related: [listing reservations with code](/blog/hotel-api-list-reservations-code) and [rate limits and retries](/blog/hotel-api-rate-limits-retries-errors).
