---
title: "Hotelier Tools REST API: the OpenAPI spec, every endpoint group and how to call it"
seoTitle: "Hotelier Tools REST API & OpenAPI Spec (Reference 2026)"
description: "Hotelier Tools API spec: 205 paths, 244 operations in 27 groups, Bearer auth with htk_ keys, error codes, rate limits and curl examples."
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, developers, reference]
keywords: [hotelier tools api, hotelier tools openapi, hotelier tools openapi json, little hotelier rest api reference, little hotelier api endpoints, little hotelier openapi, hotel api openapi spec, little hotelier api authentication, little hotelier api rate limit]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "REST API reference page in Hotelier Tools listing endpoint groups with their methods and paths, and an interactive explorer section below"
faq:
  - q: "Where is the Hotelier Tools OpenAPI spec?"
    a: "At https://dashboard.hotelier.tools/api/v1/openapi.json. It is OpenAPI 3.0.3, titled Hotelier Tools API, version 1.0.0, and you can load it into Swagger UI, Postman, Insomnia or any code generator."
  - q: "How do I authenticate to the Hotelier Tools API?"
    a: "Send Authorization: Bearer htk_YOUR_KEY. Create the key under Developer, API & MCP, API Keys. A key acts on one property, as the person who created it, with that person's current role. Only /health, /openapi.json and GET /methods are public."
  - q: "What do the status codes mean?"
    a: "401 means the key is missing or invalid. 403 means your role does not allow the operation (data.code is permission_denied). 402 means the plan does not include the feature. 409 account_mismatch means the key belongs to another property. 429 is the rate limit. Read data.code rather than the message."
  - q: "What is the rate limit?"
    a: "100 requests per minute per IP address. Responses carry X-RateLimit-Limit, X-RateLimit-Remaining and X-RateLimit-Reset. A 429 also includes Retry-After."
  - q: "Can I create reservations through the API?"
    a: "Yes, with POST /reservations, which needs reservations.edit. If the response is 502 with create_uncertain, the reservation may already exist, so check before you send the request again."
  - q: "Is the API stable?"
    a: "It is in beta. The spec and the methods list can change, so pin your integration to a date and check the spec before each release. There is no public sandbox key and no official SDK yet."
---

The Hotelier Tools REST API gives your Little Hotelier property a JSON interface over HTTPS. Its public OpenAPI description is at **https://dashboard.hotelier.tools/api/v1/openapi.json**. It lists **205 paths and 244 operations** in **27 groups**, with 84 named data types. This page explains how the spec is organised, how to authenticate, what the errors mean and how to make your first call.

If you only want the short version, read [does Little Hotelier have an API?](/blog/little-hotelier-api) first. For the AI side, see [what an MCP server is](/blog/what-is-mcp-server-hotels) and [the MCP setup guide](/blog/little-hotelier-mcp-claude-code-cursor-vscode).

::callout{type="note" title="Independent API, not an official SiteMinder one"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. The API uses your property's own Little Hotelier login. Its status is beta, and the spec says that `/api/v1` belongs to the API & MCP feature of the Pro plan. Check pricing before you build on it.
::

## Where to find the spec

- **OpenAPI JSON:** `https://dashboard.hotelier.tools/api/v1/openapi.json`. Version 3.0.3, title "Hotelier Tools API", version 1.0.0, support contact support@hotelier.tools.
- **Servers:** the spec lists `https://dashboard.hotelier.tools/api/v1` as production and `/api/v1` as a relative server for the current host.
- **Interactive explorer:** the REST API page in Developer, **REST API & Swagger** (`/developer/rest-api`), with code templates.

Import the JSON into Swagger UI, Postman, Insomnia or a code generator of your choice. The spec is also the most accurate list of parameters, because this article does not repeat every field.

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="REST API and Swagger page in the Hotelier Tools demo: a demo-instance warning, a quick authorize box for a Bearer token, the Base URL https://demo.hotelier.tools/api/v1, and code templates for cURL, JavaScript, Python and PowerShell" caption="The REST API page in the demo: paste a key into Quick authorize to try the explorer, or copy a code template." path="/developer/rest-api" width="1568" height="744"}
::

## Authentication

Every endpoint except `GET /health`, `GET /openapi.json` and `GET /methods` needs a Bearer token. Two kinds are accepted:

- **API key**, starting with `htk_`, sent as `Authorization: Bearer htk_xxxxxxxx`. Create one under **Developer > API & MCP > API Keys**. You can have up to 10 keys.
- **Supabase JWT** from a browser session, used by the Hotelier Tools dashboard itself.

A key is bound to one property and acts as the person who created it, with that person's **current** role. Three consequences matter in practice:

1. A front-desk key can do what front desk may do, and nothing more.
2. If someone is removed from the team, their keys stop working at the next request.
3. You do not send a property header. A key from another property returns `409 account_mismatch`.

Each operation states what it needs, both in its description ("Access") and in an `x-permission` extension. Examples include `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` and `invoice_links.manage`. The spec links to a permissions document in the project, so you can see which role has which permission.

Store the key in an environment variable, not in a file you commit:

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="API keys page in the Hotelier Tools demo: the four-step guide, a Generate a new key form with a name field and button, and the Active keys list" caption="Name each key after the tool that uses it. The key is shown only once, when it is created, and you can revoke it at any time." path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Errors

Errors share one shape:

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

Read `data.code`, not the sentence, because the sentence may change. The status codes that carry meaning:

| Status | Meaning |
|---|---|
| 400 | Bad request or missing parameter |
| 401 | The credential is missing or invalid. Only this status means that. |
| 402 | The plan does not include this (`plan_blocked`), or every seat is taken (`seat_limit`). Only where the server enforces plans. |
| 403 | Your role lacks the permission (`permission_denied`, with `data.permission`), or the action is the owner's alone |
| 404 | Not found. A record from another property gets the same answer. |
| 409 | The current state refuses it, for example `already_member` or `link_closed`, or `account_mismatch` for a key from another property |
| 422 | Invalid query parameters |
| 423 | Little Hotelier sign-in is paused for this property after failed logins (`lh_frozen`). Nothing was attempted. |
| 429 | Rate limited. Obey `Retry-After`. |
| 500 | Unexpected server-side error |
| 502 | Little Hotelier did not answer (`lh_unavailable`), or an email failed (`email_failed`, nothing changed). For `POST /reservations`, `create_uncertain` means the reservation may exist, so look before you resend. |
| 503 | The server cannot do this now, for example the email service is down (`invite_email_failed`) |

The spec defines these as shared responses: BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway and ServiceUnavailable.

## Rate limit

The limit is **100 requests per minute per IP address**. Every response carries:

- `X-RateLimit-Limit`: your ceiling
- `X-RateLimit-Remaining`: calls left in the window
- `X-RateLimit-Reset`: when the window resets

When you hit it, you get `429` with `Retry-After`. Batch your reads, for example one `GET /reservations` per date window, not one call per booking.

## The endpoint groups

The table lists each group in the spec, its operation count and what it covers. Counts are operations, not paths.

| Group | Ops | What it covers |
|---|---|---|
| Reservations | 24 | List, create, read and change reservations, invoices and the front-desk day |
| Methods | 26 | Auto-discovered Little Hotelier methods, executed by name |
| Received invoices | 19 | Supplier invoices: upload, read with AI, status, export for the accountant |
| Guest invoice links | 23 | Links that let guests fill in invoice details, and review of what they send |
| Team | 12 | Members, invitations, custom roles and the team audit log |
| Property | 13 | Property details, names, guest profile and AI translations, published to Little Hotelier |
| INE survey | 13 | Establishment record, saved occupancy reports, validation and filing with the INE |
| Invoice on leave | 8 | Automatic invoicing: enrolment, the daily task and its summary |
| Payment reminders | 8 | Reminder rules, previews, sends and a log |
| Promo codes | 11 | Website promo codes, previews, writes with a log, pause and resume |
| Invoice issuers | 11 | Invoice issuers, logos and invoicing a stay in another company's name |
| Guest register | 10 | Arrivals, police register status and check-in links |
| Emails you receive | 5 | Team emails, the AI review of them and subscriptions |
| Guest messaging | 6 | Guest inbox, reservation conversations and replies |
| Availability queue | 6 | Waiting for sold-out dates: queue, run now and settings |
| Automated checks | 5 | Issues found by the checks, resolve, recheck and delete |
| Do-not-rebook list | 5 | Guest watchlist and checks against a reservation |
| Hotel mailbox | 6 | The invoice address that receives supplier mail |
| Payments | 7 | Payment links, OTA prepayment settings |
| Expedia payments | 5 | Expedia Collect stays and payment requests |
| Price recommendations | 4 | Recommended prices, recompute, apply and the price log |
| Competitor prices | 4 | Competitor prices, channel parity and scrape requests |
| Pricing | 3 | Pricing rules and prices with inventory |
| Extra beds | 4 | Extra-bed settings and arrivals that need a bed or cot |
| Scheduled tasks | 3 | Background tasks: check, schedule, pause and run now |
| Guests | 1 | Search guests by name, phone, email or booking reference |
| Account | 1 | Who the key acts as and where |
| System | 1 | Health check (public) |

### Some calls to start with

- `GET /reservations?startDate=&endDate=&status=&limit=`: check-in window, up to 100 per call (default 50). Needs `reservations.view`.
- `GET /reservations/{id}`: one reservation by numeric ID or UUID.
- `GET /reservations/{id}/invoices` and `POST /reservations/{id}/invoices`: read the invoice summary, or generate one. Generating needs `invoicing.issue`, and its body accepts `force` and `send` flags. `send` emails the guest, so use it with care.
- `GET /reservations/{id}/invoices/{invoiceId}/download`: the PDF of one invoice.
- `GET /prices?startDate=&endDate=`: prices and inventory for a date range (both required).
- `GET /guests?query=`: search across name, phone, email and booking reference, with paging.
- `GET /room-types?startDate=`: room types and their inventory from a start date.
- `GET /methods` and `POST /methods/{methodName}`: discover and run the Little Hotelier methods. `GET /methods` is public, so an AI client can list them without a key.

The `Reservation` schema is described as "shape may vary" and carries `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` or `no_show`), `checkIn`, `checkOut`, `roomType` and `totalAmount`. Check the live response for every field you need.

## Writes and what to be careful with

Read calls change nothing. Write calls change real data in Little Hotelier:

- Creating an invoice is repeatable: each `POST /reservations/{id}/invoices` can create another one. Read the summary first.
- Emails to guests and to the team are real. `send`, `email` and `submit-ine` operations deliver messages or filings.
- Price writes, such as `POST /price-recommendations/apply`, change what guests pay.
- Payment links and reminders can reach guests.

Use `preview` endpoints where they exist (payment reminders, promo codes, invoice-link offers), and keep the `force` flag for cases where a human has read the warning.

## Quick checks in code

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## Summary

- The spec is at `https://dashboard.hotelier.tools/api/v1/openapi.json`: OpenAPI 3.0.3, 205 paths, 244 operations, 27 groups.
- Authenticate with `Authorization: Bearer htk_...`. The key acts as its creator, with their current role.
- Read `data.code` on errors. 401 is authentication, 403 is permission, 402 is plan.
- The limit is 100 requests per minute per IP, with `Retry-After` on 429.
- Writes change real data, so use the preview and confirmation steps.
- The API is in beta. Pin your code to a date and recheck the spec before each release.

**See also:** [API authentication and key rotation](/blog/hotel-api-authentication-api-keys), [listing reservations with code](/blog/hotel-api-list-reservations-code), [prices and room types](/blog/hotel-api-prices-room-types-availability), [invoices and PDFs](/blog/hotel-api-invoices-pdf-download) and [rate limits and retries](/blog/hotel-api-rate-limits-retries-errors).
