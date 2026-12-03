---
title: "Ask Expedia to pay you every day, automatically: stop copying reservation IDs into Partner Central"
seoTitle: "Automate Expedia Collect payment requests every day"
description: "Stop pasting Expedia reservation IDs into Partner Central. Hotelier Tools asks Expedia to pay each stay every morning, so no payment is forgotten."
date: 2026-12-03
category: invoicing
tags: [expedia, expedia collect, payments, partner central, automation, hostel, scheduled tasks]
keywords: [automate expedia payment requests, expedia collect automatic payment request, copy reservation ids expedia partner central, expedia payment request every day, get paid by expedia automatically, expedia collect hostel payments, stop requesting expedia payments by hand, expedia partner central request payment automation]
feature: automated-checks
demoPath: /credentials/expedia-extranet/automatic-requests
cover: /images/blog/demo/en/expedia-collect-preview-run.webp
coverAlt: "Run details of the Request Expedia Collect payments task in Hotelier Tools, marked Success: in preview, 1 stay would be requested from Expedia (54.08 EUR) and 2 stays Expedia refused before are left for a person"
faq:
  - q: "Does Expedia pay me every day if I automate the requests?"
    a: "No. What runs every day is the request. Expedia then pays each request according to your payment terms, typically 30 days later, plus 2 to 8 bank days. Asking every morning means no stay waits weeks to be asked for, and none is forgotten."
  - q: "Do I still have to copy reservation IDs into Partner Central?"
    a: "Not for Expedia Collect stays requested from Hotelier Tools. The scheduled task finds the stays that checked out, sends the same Create Invoice request Partner Central does, and keeps Expedia's queue ID for each one."
  - q: "Can it ask Expedia twice for the same stay?"
    a: "No. Each stay is claimed before it is sent, whether a person, the daily task or the check-out check asks for it. Stays Expedia refused or did not answer are left for a person to review."
  - q: "Is it fully hands-off?"
    a: "Almost. It never signs in to Partner Central by itself: a person signs in once, and the Keep Expedia signed in task keeps that session alive. If Expedia ends the session, someone signs in again. Refused stays also need a person."
  - q: "Does it charge Expedia virtual cards?"
    a: "No. Stays paid by virtual card show as Virtual card and are skipped. Charge those on your own card terminal from the check-in date."
  - q: "Is Hotelier Tools part of Expedia or Little Hotelier?"
    a: "No. Hotelier Tools is independent and not affiliated with or endorsed by Expedia Group, SiteMinder or Little Hotelier. It works with your own Little Hotelier login and your own Partner Central login."
---

With Expedia Collect, Expedia holds the guest's money until you ask for it. For most small hotels and hostels that means a chore: open Partner Central, search a date range, copy reservation IDs, tick the stays, create the invoice, write down the queue ID. Do it late and the money arrives late. Forget a stay and Expedia never pays it. Hotelier Tools (beta) does that round for you every morning: it finds the stays that checked out, asks Expedia to pay them, and keeps a record of every answer. You stop chasing Expedia and get back to your guests.

For the full mechanics (virtual card, payment request, automatic payouts and the 365-day limit), read [Expedia Collect: how to get paid with the virtual card or a payment request](/blog/expedia-collect-payment-requests).

## The chore you can drop

Requesting an Expedia Collect payment by hand looks like this, every time:

1. Sign in to Partner Central and open **Payments > Request a payment from Expedia Group**.
2. Search **By Date Range** (31 days at most) or paste up to 200 IDs in **By Reservation ID**.
3. Find which stays are still unpaid and not requested yet, usually by comparing with your Little Hotelier list.
4. Tick them, check the amounts and press **Create Invoice**.
5. Copy the **Transmission Queue ID** somewhere, so you can follow the payment later.

None of it is hard. It is simply easy to put off, and every week you put it off is a week later that Expedia starts its payment clock. In a busy month it is also easy to miss one booking among dozens.

## Before and after

| | By hand in Partner Central | With Hotelier Tools |
|---|---|---|
| Finding the stays to request | Search dates, compare with your PMS | Every Expedia stay already shows its payment state |
| Reservation IDs | Copied and pasted, 31 days at a time | Never copied: the task picks them up |
| When it happens | When someone remembers | Every day, by default at 09:30 |
| Asking twice by mistake | Possible | Blocked: each stay is claimed once |
| Queue IDs and answers | In a notebook or a spreadsheet | Stored with each stay, with who asked |
| Forgotten stays | Lost after 365 days | Shown as **To request** until someone deals with them |

The money does not arrive faster than Expedia's terms allow, typically 30 days after each request. What changes is that each request goes out the day after check-out instead of whenever someone finds the time.

## How it works in Hotelier Tools

### 1. Connect Partner Central once

On **Credentials > Expedia Partner Central** (`/credentials/expedia-extranet`) you sign in with your Partner Central login, or better, with a separate Partner Central user you invite for Hotelier Tools. Expedia may email a code the first time; you type it in. From then on, the **Keep Expedia signed in** task keeps the session alive every 20 minutes.

The same page lists every Expedia stay that checked out in the dates you choose, with where its money stands: **To request**, **Requested**, **Refused by Expedia**, **Reconciled by Expedia**, **Paid by Expedia**, **Virtual card** and more.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-states.webp" alt="Expedia Collect payments card in Hotelier Tools: chips All 7, To request 2 (€224.08), Refused by Expedia 1, Check in Partner Central 1, Requested 1, Reconciled by Expedia 1 and Cancelled 1, and seven demo stays with amount, state, who asked and Expedia queue IDs" caption="Every Expedia stay with where its money stands. No reservation ID to copy: the stays to request are already marked." path="/credentials/expedia-extranet"}
::

### 2. Switch on the daily request

On **Automatic Expedia payment requests** (`/credentials/expedia-extranet/automatic-requests`), press **Every day at 09:30**. That creates the scheduled task **Request Expedia Collect payments**. It starts in **Preview**: each run writes which stays it would request and sends nothing, so you can check a few mornings first. When the list looks right, set **What a run does** to **Request: ask Expedia to pay**.

The defaults suit most properties: ask once the check-out is 1 day old, look back 30 days, and send at most 20 stays per run. You can also cap the amount per stay, so an unusually large one waits for a person.

::screenshot{src="/images/blog/demo/en/expedia-collect-preview-run.webp" alt="Run details of the Request Expedia Collect payments task, marked Success: Preview, nothing sent: 1 stay would be requested from Expedia (54.08 EUR). 2 stays Expedia refused or did not answer before are left for a person" caption="In preview, each morning's run lists what it would request. Switch it to Request when you trust the list." path="/credentials/expedia-extranet/automatic-requests"}
::

### 3. Or ask as the guest leaves

If you already run the **When they leave** checks, its **Expedia Collect payment** check can send the request at check-out. Both can be on at once: a stay is only ever claimed once.

::screenshot{src="/images/blog/demo/en/expedia-collect-checkout-check.webp" alt="When they leave checks page with the Expedia Collect payment check, which warns about an amount not requested yet and, with its fix on, asks Expedia once per stay" caption="The check-out check can ask Expedia for each stay as the guest leaves." path="/automated-checks/moment/at_checkout"}
::

### 4. Look only at the exceptions

**Expedia payments** (`/automated-checks/expedia-payments`) keeps every request: who asked (a person, the daily task, the check-out check, the assistant or the API), the queue ID and what Expedia answered. Most days there is nothing to do. When Expedia refuses a stay, for example because the amount does not match, it shows up here with the reason and an **Ask again** button.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-history.webp" alt="Expedia payments history page with filters, chips Requested 12, Refused by Expedia 1 and Check in Partner Central 1, an Ask again button and the list of requests with who asked and Expedia's answer" caption="The ledger of every request. You only open it for the few stays Expedia refused or did not answer." path="/automated-checks/expedia-payments"}
::

## What you get back

- **Time.** No weekly Partner Central session, no copied IDs, no spreadsheet of queue IDs.
- **Money you would have missed.** A stay nobody requested stays visible as **To request**, instead of quietly expiring after 365 days.
- **Steadier cash flow.** Requests go out every day, so Expedia's payments arrive spread over the month instead of in one late batch.
- **Peace of mind.** Every request has an owner, a queue ID and an answer you can show your accountant.
- **Attention for guests.** The reception desk spends its time on arrivals and messages, not on an extranet.

## What it does not do

Being honest about the edges matters more than the promise:

- **Beta.** Expedia payment requests shipped in November 2026.
- **It never signs in by itself.** If Expedia ends the session, a person signs in again before the next request can go out.
- **It never charges virtual cards.** Those stays are marked **Virtual card**; charge them on your terminal.
- **It never asks again on its own** for a stay Expedia refused or did not answer. A person checks Partner Central first, because asking twice could mean being paid twice.
- **It uses your own Partner Central user.** Expedia's partner terms restrict automated access to Partner Central, so Hotelier Tools acts only as the user you sign in with, and nothing is shared between properties.

## Expedia is only one part of it

Payment requests are one of many jobs Hotelier Tools takes off the desk of a small hotel or hostel running Little Hotelier. The same dashboard also:

- **Watches Expedia and Booking.com bookings** and warns when one is missing from Little Hotelier. See [OTA bookings missing in Little Hotelier](/blog/ota-bookings-missing-little-hotelier).
- **Brings Expedia guest messages** into one inbox with WhatsApp, Booking.com and email. See [Expedia guest messages](/blog/expedia-guest-messages).
- **Checks every reservation** at five moments of the stay: room, payment, ID and address. See [automated checks](/blog/automated-checks-little-hotelier-reservations).
- **Issues invoices at check-out** and keeps them ready for your accountant. See the [Invoicing page](/tools/bot/invoicing).
- **Drafts guest replies with AI** that you approve before they go out. See the [Guest inbox page](/tools/bot/guest-inbox).

The full list is on [what Hotelier Tools can do](/what-hotelier-tools-can-do). The dashboard is free for every hotel until billing starts on 10 January 2027.

::demo-cta{path="/credentials/expedia-extranet/automatic-requests"}
::

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by Expedia Group, SiteMinder or Little Hotelier. It connects with your hotel's own Little Hotelier login and your own Expedia Partner Central login.
::

## Summary

- Expedia Collect money is only paid once you ask for it, stay by stay.
- Hotelier Tools asks Expedia every morning for the stays that checked out, with no reservation IDs to copy.
- It starts in preview, never asks twice, never charges virtual cards and never signs in by itself.
- Expedia still pays on its own terms, typically 30 days after each request; the difference is that no request is late or forgotten.
- You look only at the few stays Expedia refuses, and spend the rest of the time on your guests.
