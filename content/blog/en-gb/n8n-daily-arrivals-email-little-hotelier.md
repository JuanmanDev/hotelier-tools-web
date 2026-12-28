---
title: "n8n and Little Hotelier: get tomorrow's arrivals by email every day (with the code)"
seoTitle: "n8n + Little Hotelier: daily arrivals email workflow"
description: "Build an n8n workflow that reads tomorrow's arrivals from Little Hotelier and emails the front desk. Step by step, with code you can copy."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, automation, workflow, little hotelier, api, arrivals, front desk, no-code]
keywords: [n8n little hotelier, little hotelier automation n8n, n8n hotel automation, n8n hotel api workflow, daily arrivals email hotel, n8n http request hotel api, hotel front desk automation n8n, hotelier tools n8n]
feature: automations
demoPath: /daily/arrivals
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Daily lists in Hotelier Tools, Arrivals tab for 7 November 2026: two demo guests with their rooms, arrival times, balance due and a Balance due label"
faq:
  - q: "Do I need to write code to use n8n with Little Hotelier?"
    a: "Write it, no: copy it. The HTTP Request node makes the call with no code, and the Code node in this workflow is a single block you paste as it is. If you want different wording in the email, change the sentences inside the quotation marks."
  - q: "Which API endpoint does the workflow call?"
    a: "GET /api/v1/daily/day, with tomorrow's date in the date parameter. It returns that day's arrivals, departures and in-house guests. The key needs the reservations.view permission, and read-only is enough."
  - q: "Where do I store the API key in n8n?"
    a: "In an n8n credential of type Header Auth, with the name Authorization and the value Bearer followed by your htk_ key. Don't type it into the node itself, because anyone who can open the workflow will see it there."
  - q: "Will the workflow send messages to guests?"
    a: "No. It only reads the arrivals and emails your team. With a read-only key it can't change any booking either."
  - q: "What if the API call fails at 7 in the morning?"
    a: "Turn on Retry On Fail in the HTTP Request node and create a second workflow with an Error Trigger that alerts you. If no email arrives at all, not even one with zero arrivals, the workflow didn't work."
---

If your hotel, guesthouse or B&B uses Little Hotelier, this [n8n](https://n8n.io) workflow emails you tomorrow's arrivals every day: name, room, arrival time and what is still to be paid. It reads the data through the Hotelier Tools API, uses four nodes and changes nothing in your bookings.

At most front desks this list is made by hand. Someone opens Little Hotelier, filters the arrivals, notes who is coming late and checks for missing payments. They do it well nearly every day. The day it goes wrong tends to be the day of the family arriving at eleven at night and the room nobody assigned.

Before you build anything, an alternative: if you only want to see or print the list, **Daily lists** (`/daily`) already has it, no n8n needed. It is explained in [Little Hotelier's daily lists](/blog/little-hotelier-daily-lists). This workflow is for when you want the list to come and find you.

## What you need

- Little Hotelier connected to Hotelier Tools, on **Credentials**.
- An n8n account, on their cloud or on your own server.
- An email node that already works: Send Email, Gmail or Outlook.
- A Hotelier Tools key. In **API & MCP > API Keys** (`/developer/api-keys`), choose **Read-only** under **What it may do** and **365 days** under **Expires after**. Press **Generate key** and copy it, because it is not shown again.

## What the workflow does

1. **Schedule Trigger** starts at 07:00.
2. **HTTP Request** asks Hotelier Tools for tomorrow's arrivals.
3. **Code** writes the email with the arrivals.
4. **Send Email** sends it to the front desk.

## Step 1: save the key as a credential

1. In n8n, create a new **Header Auth** credential.
2. Call it `Hotelier Tools`.
3. Header name: `Authorization`.
4. Header value: `Bearer htk_YOUR_KEY`, with a space after `Bearer`.

That way the key isn't written inside the node, where anyone opening the workflow would see it.

## Step 2: set the time and time zone

Add a **Schedule Trigger** that runs every day at 07:00.

Then open the workflow settings and choose your hotel's zone in **Timezone**, for example `Europe/London`. It is easy to forget. Without it, 07:00 may be New York's 07:00, and so may "tomorrow".

## Step 3: ask for tomorrow's arrivals

Add an **HTTP Request** node after the trigger:

| Setting | Value |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/daily/day` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |
| Send Query Parameters | On |
| Parameter name | `date` |
| Parameter value, as an expression | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |

Under **Settings**, turn on **Retry On Fail** with 3 tries. The longest wait between tries in n8n is 5 seconds: enough for a connection hiccup, not for a long outage.

Run the node. In the response, the arrivals are in `data.arrivals`, and each one has these fields:

| Field | What it is | Watch out |
|---|---|---|
| `guestName` | Surname and first name | |
| `rooms` | Assigned rooms | Empty if there are none |
| `roomTypes` | Room types | |
| `nights` | Nights of the stay | |
| `adults`, `children`, `infants` | People | `null` if it couldn't be read |
| `eta` | Arrival time, as Little Hotelier gives it | `null` if the guest didn't say |
| `balanceDue` | Amount still to pay | `null` means "not read", not zero |
| `flags` | Warnings, such as `no_room` or `unpaid` | |

Cancelled bookings are not on the list.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Daily lists in Hotelier Tools, Arrivals tab for 7 November 2026, with the columns Guest, Room, Guests, Stay, Channel, ETA, Balance due, Online check-in and Notes" caption="The same arrivals in Hotelier Tools. Open tomorrow's date and compare it with what n8n receives." path="/daily/arrivals"}
::

## Step 4: write the email

Add a **Code** node in **Run Once for All Items** mode and paste this:

```js [Code: tomorrow's arrivals]
const day = $input.first().json.data;
const [year, month, number] = day.date.split('-');
const months = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const date = `${Number(number)} ${months[Number(month) - 1]} ${year}`;

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const money = n => (n === null
  ? 'not read, check it in Little Hotelier'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const people = r => {
  if (r.adults === null) return 'number of guests not read';
  const parts = [count(r.adults, 'adult', 'adults')];
  if (r.children) parts.push(count(r.children, 'child', 'children'));
  if (r.infants) parts.push(count(r.infants, 'infant', 'infants'));
  return parts.join(', ');
};

const room = r => {
  const parts = [...r.rooms];
  if (r.flags.includes('no_room')) parts.push('TO BE ASSIGNED');
  return parts.join(' + ') || 'not read';
};

const cards = day.arrivals.map(r => [
  r.guestName || 'Guest with no name',
  `  Room: ${room(r)} (${r.roomTypes.join(', ') || 'type not read'})`,
  `  Stay: ${r.nights === null ? 'nights not read' : count(r.nights, 'night', 'nights')}, ${people(r)}`,
  `  Arrival time: ${r.eta ?? 'not given'}`,
  `  Still to pay: ${money(r.balanceDue)}`,
  `  Booking: ${r.bookingReference}`,
].join('\n'));

const total = day.arrivals.length;

return [{ json: {
  subject: `Tomorrow's arrivals (${date}): ${total}`,
  text: total
    ? `Good morning,\n\nTomorrow, ${date}, we have ${count(total, 'arrival', 'arrivals')}.\n\n${cards.join('\n\n')}`
    : `Good morning,\n\nTomorrow, ${date}, there are no arrivals.`,
} }];
```

This code guesses nothing. If a detail is missing, it says so. And if nobody is arriving, it still writes, so you know the workflow ran.

## Step 5: email it to the front desk

Add a **Send Email** node (or Gmail, or Outlook) and fill in:

- **To Email:** the front desk address
- **Subject:** `{{ $json.subject }}`
- **Email Format:** text, not HTML, so the line breaks survive
- **Text:** `{{ $json.text }}`

### The email you will get

The guests are made up.

**Subject:** Tomorrow's arrivals (15 January 2027): 3

```text [Example email]
Good morning,

Tomorrow, 15 January 2027, we have 3 arrivals.

Berg, Emma
  Room: 201 (Standard double)
  Stay: 5 nights, 1 adult
  Arrival time: 17:00
  Still to pay: 342.78 EUR
  Booking: EXAMPLE-1031

Marino, Onur
  Room: 104 (Single)
  Stay: 2 nights, 1 adult
  Arrival time: not given
  Still to pay: 0.00 EUR
  Booking: EXAMPLE-1036

Vidal, Clara
  Room: TO BE ASSIGNED (Family)
  Stay: 3 nights, 2 adults, 1 child
  Arrival time: 23:00
  Still to pay: 96.00 EUR
  Booking: EXAMPLE-1042
```

With that list, by five past seven you know three things: Clara needs a room, Onur needs a call to find out when he is coming, and someone has to be around at eleven at night.

## How to test the workflow before you publish it

1. Put your own address in **To Email**.
2. Press **Execute workflow**.
3. Open **Daily lists > Arrivals** on tomorrow's date and compare: same number of arrivals, same rooms, same amounts.
4. Try a day with no arrivals: type a fixed date into the `date` parameter.
5. Put the expression back, change the address to the front desk's and publish the workflow. In older versions of n8n this is a switch called **Active**.

We wrote the workflow from the API and n8n documentation, but we have not run it on a real n8n installation. Don't skip this test.

## Errors and what to watch

- **401.** The key was copied wrong, has expired or has been revoked. Create another and update the credential.
- **403 with `permission_denied`.** The key lacks `reservations.view`. Check the role of the person who created it.
- **409 with `lh_not_connected`.** Little Hotelier still needs connecting on **Credentials**.
- **423 with `lh_frozen`.** Access to Little Hotelier is paused after failed sign-ins. Sort it out in Hotelier Tools before running the workflow again.
- **502 with `lh_unavailable`.** Little Hotelier didn't answer. It usually passes: run the workflow again in a while.
- **Zero arrivals on a busy day.** Check which date was sent in `date` and which time zone the workflow uses.

Create a second workflow that starts with **Error Trigger** and emails you, and choose it as the error workflow in the first one's settings.

## Easy, risk-free improvements

- **A second run later in the day.** A booking made at midday for tomorrow wasn't in the seven o'clock email. Add another time to the Schedule Trigger, for example 20:00.
- **Departures.** They are in the same response, in `data.departures`. [The three n8n recipes for the front desk](/blog/n8n-little-hotelier-api-mcp-connect) have the code for unpaid balances and departures with no invoice.
- **Another channel.** Swap Send Email for the node of whatever messaging app your team reads. The text is the same.

Keep the workflow read-only. Writing to a guest or changing a booking is a person's decision. And because the email carries names and amounts, send it to hotel addresses only.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder, Little Hotelier or n8n. There is no official n8n node: this workflow uses the ordinary HTTP Request node. The developer portal is in alpha and may change.
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Four nodes: Schedule Trigger, HTTP Request, Code and Send Email.
- The call is `GET /api/v1/daily/day` with tomorrow's date, and the arrivals are in `data.arrivals`.
- Use a read-only key, kept in a Header Auth credential.
- Set the workflow's time zone. Without it, "tomorrow" may be a different day.
- Send the email even when there are zero arrivals, and create an error workflow that alerts you.
- Compare the first email with **Daily lists** before you publish.
