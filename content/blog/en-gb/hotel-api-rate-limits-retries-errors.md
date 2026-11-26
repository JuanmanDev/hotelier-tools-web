---
title: "Hotel API rate limits and retries: handle 429, 502 and create_uncertain without duplicating bookings"
seoTitle: "Hotel API Rate Limits & Retries: 429, 502 Handling (2026)"
description: "The Hotelier Tools API allows 100 requests a minute per IP. Read the rate-limit headers, back off on 429 and retry after create_uncertain safely."
date: 2026-11-26
category: api
tags: [api, rate limit, retries, errors, reliability, little hotelier, code]
keywords: [hotel api rate limit, little hotelier api rate limit, api 429 retry after, hotel api retry logic, create_uncertain reservation api, hotel api error handling, idempotent reservation api, hotelier tools rate limit]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST API reference page in Hotelier Tools with the endpoint groups table and code examples for error handling"
faq:
  - q: "What is the Hotelier Tools API rate limit?"
    a: "100 requests per minute per IP address. Every response carries X-RateLimit-Limit, X-RateLimit-Remaining and X-RateLimit-Reset headers. A 429 also carries Retry-After."
  - q: "What should I do when I get a 429?"
    a: "Wait for the number of seconds in Retry-After, then retry. Do not retry immediately in a loop. Reduce the number of calls by batching by date window."
  - q: "What does create_uncertain mean on POST /reservations?"
    a: "A 502 with create_uncertain means Little Hotelier may have created the reservation even though the call failed. Search for the booking before you send the same request again, or you may create a duplicate."
  - q: "Is it safe to retry a failed POST?"
    a: "Not automatically. GET requests are safe to repeat. A POST that creates or sends something needs a check first, such as reading the summary, the list or the reservation."
  - q: "What does a 423 response mean?"
    a: "Little Hotelier sign-in is paused for the property after repeated failed logins (lh_frozen). Nothing was attempted, so retrying will not help until the login is fixed."
---

Most integration bugs are not about the happy path. They show up when the API says "slow down" or "I could not reach the other system" in the middle of a job. This guide explains the Hotelier Tools rate limit, how to back off on 429, and how to retry after 502 without creating a second booking.

The examples use Node.js 22+. For the full error table, see the [REST API reference](/blog/hotelier-tools-openapi-rest-api-reference).

## The limit

The limit is **100 requests per minute per IP address**. The headers tell you where you stand:

- `X-RateLimit-Limit`: your ceiling for the window
- `X-RateLimit-Remaining`: calls left
- `X-RateLimit-Reset`: when the window resets

If you exceed it, you get `429`, with `Retry-After` in seconds. The limit is per IP, so a server that runs ten scripts through one address shares a single budget.

## Read the headers on every call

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

## Back off on 429

Use `Retry-After` when it is there, and fall back to exponential backoff when it is not. Cap the number of attempts so a broken job stops instead of spinning.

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

Use this wrapper for reads only. Retrying a read is safe. Retrying a write needs the checks below.

## Retry safely: GET versus POST

| Call type | Safe to repeat? | What to do before a retry |
|---|---|---|
| `GET` (lists, reads, downloads) | Yes | Just retry with backoff |
| `POST` that creates something (`/reservations`, invoices, payment links) | Not blindly | Look for the object first |
| `POST` that sends (emails, guest messages, filings) | No | Check the log or the outbox before resending |
| `POST /price-recommendations/apply` and other price writes | No | Read the current value and the price log |

## The dangerous one: create_uncertain

When `POST /reservations` returns `502` with `create_uncertain`, the server could not confirm whether Little Hotelier created the booking. The reservation may exist. Sending the same body again can create a duplicate.

The safe sequence:

1. Stop. Do not resend the request.
2. Search for the booking with `GET /guests?query=` using the guest name, email or phone, or list reservations for the check-in window.
3. If you find it, record the ID and carry on.
4. If you do not find it after a short wait, create it once more and log both attempts.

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

## Other status codes that need a different response

- **423 `lh_frozen`.** Little Hotelier sign-in is paused for the property after failed logins. Nothing was attempted. Retrying in a loop can make the freeze last longer. Fix the login on the Credentials page.
- **502 `lh_unavailable`.** Little Hotelier did not answer. The write did not happen. Back off and retry, as with reads.
- **503.** The service cannot do this now, for example an email provider is down. Retry later.
- **402 or 403.** Plan or permission. Retrying will not change the answer.

## Designing jobs that behave

- **Spread the work.** A job that does 300 reads in one minute will hit 429. Run it in windows, as described in [listing reservations with code](/blog/hotel-api-list-reservations-code).
- **Log every write.** Keep the request, the response status and the data code. You need this when `create_uncertain` appears.
- **Use one job per purpose.** A nightly report and a live dashboard do not need to share one loop.
- **Stop on 401 and 403.** These are configuration problems. Backoff will not fix them and will only hide them.

## Summary

- 100 requests per minute per IP. Read `X-RateLimit-Remaining` and respect `Retry-After`.
- Back off and retry reads freely; check before retrying anything that creates or sends.
- `create_uncertain` means search first, then decide. Never resend blindly.
- 401, 402, 403 and 423 are not retry problems. Fix the cause.

Related: [authentication and key errors](/blog/hotel-api-authentication-api-keys) and [invoices through the API](/blog/hotel-api-invoices-pdf-download).
