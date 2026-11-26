---
title: "AI review of the emails your hotel receives: hotel mailbox, API and what to check yourself"
seoTitle: "AI Review of Hotel Emails: Mailbox & API Guide (2026)"
description: "How the hotel mailbox works in Hotelier Tools, how AI sorts incoming mail, how to read messages through the API, and what a person must still decide."
date: 2026-11-26
category: ai
tags: [ai, email, hotel mailbox, operations, api, automation, hotel operations]
keywords: [hotel email ai review, hotel mailbox api, ai email triage hotel, hotel inbox automation, list hotel emails api, hotel email address invoices ai, hotelier tools emails you receive]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Hotel email address list in Hotelier Tools showing the addresses that receive supplier and team mail, each with a status and an action menu"
faq:
  - q: "What is the hotel mailbox in Hotelier Tools?"
    a: "A dedicated address for your property that receives supplier invoices and other mail. Hotelier Tools lists the messages through its API and dashboard, and each message gets an outcome such as imported, duplicate or held."
  - q: "What does the AI review of an email do?"
    a: "It reads the message and gives a summary and a suggested category, so the team sees the important mail first. A person still decides what happens to it."
  - q: "Can I read hotel mail from code?"
    a: "Yes. GET /received-invoices/hotel-mail/messages lists the received messages, with paging through nextCursor. The key needs received_invoices.view."
  - q: "Can I change the hotel email address?"
    a: "Yes, with POST /received-invoices/hotel-mail/rotate. It is a write, and suppliers still using the old address will stop reaching your mailbox, so tell the team and your suppliers first."
  - q: "Does AI reply to these emails automatically?"
    a: "No. Review and suggestions are not replies. Sending mail to suppliers or guests is a separate action that a person approves."
---

A hotel receives more mail than anyone wants to read: supplier invoices, booking notices, questions from companies that want to sell you something, and the occasional genuine emergency. Hotelier Tools gives each property its own receiving address, reads what arrives with AI, and makes the mailbox available through the dashboard and the API. This guide explains how the pieces fit, how to read mail from code, and where a person still has to decide.

Related setup: [the hotel email address guide](/blog/hotel-email-address) and [supplier invoices by email](/blog/supplier-invoices-by-email).

## Three parts

1. **The address.** A property-specific address that you give to suppliers and invoice senders. It is a receiving address, so you use it for mail coming in.
2. **The mailbox.** A list of messages that arrived, with their status and the supplier or sender they came from.
3. **The AI review.** For team email, the system reads each message and gives a short summary and a suggested category. The category helps you sort; it does not act.

## Reading the mailbox from code

The hotel mailbox routes sit under `received-invoices/hotel-mail` in the spec and need `received_invoices.view`.

| Call | What it does |
|---|---|
| `GET /received-invoices/hotel-mail` | Returns the property's address, whether it is configured and whether an old one was retired |
| `POST /received-invoices/hotel-mail/address` | Creates the address for the property |
| `GET /received-invoices/hotel-mail/messages` | Lists received messages, newest first, with `limit` (up to 100), `before` and `held` filters and a `nextCursor` for paging |
| `POST /received-invoices/hotel-mail/rotate` | Replaces the address (see below) |

Each message has the fields `receivedAt`, `source`, `purpose` (`inv`, `lh`, `bk` or `ex`), `fromAddress`, `fromName`, `subject`, `kind`, `outcome` (`imported`, `duplicate`, `held`, `failed`, `accepted`, `read` or `forwarded`) and a `reason` when one applies.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=30"   -H "Authorization: Bearer $HT_API_KEY"
```

The `fromAddress` field is, in the spec's own words, "a claim, never proof of who sent it". A message can show a supplier's name and still come from anyone. Use the sender only to sort mail, never to decide that a payment or a bank change is genuine.

A small triage script can group the last page of messages by sender, so the team sees the biggest sources first:

```js [triage.mjs]
const res = await fetch(
  "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=100",
  { headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` } }
);
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const bySender = new Map();
for (const m of body.items) {
  const key = m.fromAddress ?? "unknown";
  bySender.set(key, (bySender.get(key) ?? 0) + 1);
}
console.log([...bySender].sort((a, b) => b[1] - a[1]).slice(0, 10));
if (body.nextCursor) console.log("More pages: pass before=" + body.nextCursor);
```

## What the AI review is good for

- **Sorting.** Invoices, booking notices and spam land in different piles.
- **Summaries.** A long supplier email becomes two lines.
- **Spotting urgency.** A message about a failed payment or a closed road can rise to the top.

What it is not good for: deciding for you. A summary can be wrong, and a suggested category is a guess. Keep the original message one click away.

::callout{type="note" title="Review is not a reply"}
The AI review never sends a message. Replying to a supplier or a guest is a separate action that a person starts and checks.
::

## Changing the address

The rotate endpoint generates a new address. Any supplier still using the old one will stop reaching your mailbox, so treat it like changing your postal address:

1. Tell the team first.
2. Give the new address to your main suppliers and invoice senders.
3. Run the rotation only after step 2 is under way, and keep the old address for a while if you can.

## Who does what

| Task | AI | Person |
|---|---|---|
| Collect incoming mail | Yes | Share the address |
| Summarise and categorise | Yes | Check anything important |
| Decide what to do | No | Yes |
| Reply to a supplier or guest | No | Yes |
| Change the address | No | Yes |

## Summary

- Each property has a receiving address; mail lands in one mailbox.
- The API lists addresses and messages; check the spec for the exact paths and permissions.
- AI gives summaries and categories as suggestions only.
- Replies and address changes are people's decisions.

Next: [how AI reads supplier invoices](/blog/ai-read-supplier-invoices-api), or [API authentication](/blog/hotel-api-authentication-api-keys) to set up your key.
