---
title: "Connect n8n to Little Hotelier: three front-desk recipes with a read-only key"
seoTitle: "Connect n8n to Little Hotelier: 3 front desk recipes"
description: "Connect n8n to Little Hotelier through the Hotelier Tools API: a read-only key, a test call, three recipes with code and options if you don't code."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, mcp, api, automation, little hotelier, integrations, front desk, no-code]
keywords: [n8n little hotelier, connect n8n to little hotelier, little hotelier n8n integration, n8n little hotelier api, n8n hotel pms, n8n hotel front desk automation, n8n mcp server hotel, n8n mcp client tool, read-only api key hotel]
feature: automations
demoPath: /daily/departures
cover: /images/blog/demo/en/daily-lists-departures.webp
coverAlt: "Daily lists in Hotelier Tools, Departures tab for 7 November 2026: two demo guests, both labelled Not invoiced, one of them with no room assigned"
faq:
  - q: "Can n8n connect to Little Hotelier directly?"
    a: "We have not found a public Little Hotelier API that a property can use for its own bookings. n8n connects to the Hotelier Tools API or MCP server with your key, and Hotelier Tools reads your property in Little Hotelier."
  - q: "Is there an official Little Hotelier or Hotelier Tools node for n8n?"
    a: "Not for Hotelier Tools. You use the HTTP Request node that comes with n8n, with a Header Auth credential. It is not an official n8n or Little Hotelier integration."
  - q: "Can n8n change anything in my Little Hotelier?"
    a: "Not with a read-only key: any attempt to change something gets a 403 error with the code key_read_only. With a full access key it could, so for reports always choose Read-only."
  - q: "Where do I put the API key in n8n?"
    a: "In a Header Auth credential, with the name Authorization and the value Bearer followed by your htk_ key. All the nodes use that credential, so if you change the key you update it in one place."
  - q: "Do I need artificial intelligence for these recipes?"
    a: "No. The three recipes read data, filter a list and send an email. AI only comes in if you connect an agent through MCP, and that is optional."
  - q: "What if I can't code?"
    a: "Look first at Daily lists and Automated Checks in Hotelier Tools, which cover a good part of this with nothing to build. If you still want n8n, the only code is one block to copy and paste in each recipe."
---

If your small hotel, guesthouse or B&B uses Little Hotelier, you can connect n8n to it, but you need a go-between: Hotelier Tools reads your bookings in Little Hotelier and hands them to n8n through an API. In this guide you set that up with a key that can only read, plus three recipes a small front desk will really use: arrivals with no room, balances to collect and departures with no invoice.

You know the scene. It's eight o'clock, there are two people at the desk, the phone is ringing, and the eleven o'clock booking has no room assigned. That information had been sitting in Little Hotelier since yesterday. Nobody looked, because nobody's job is to stare at a screen just in case. That's a job for n8n: a program that does a task at a set time and sends you the result.

Would you rather not touch anything technical? There is a section for you further down: you can solve most of this without n8n.

## What you need before you start

- **Little Hotelier connected to Hotelier Tools**, on **Credentials**.
- **An n8n account**, in their cloud or on your own server.
- **Permission to create keys** in Hotelier Tools. The owner has it.
- **An email node** in n8n that you can already use, such as Send Email, Gmail or Outlook.

By hand it goes like this: you open Little Hotelier, filter the arrivals, open the doubtful ones and check each balance. It works. The weak point isn't Little Hotelier, it's that someone has to remember. And as of December 2026 we have not found a public API that a hotel can use with its own bookings; we explain in [does Little Hotelier have an API?](/blog/little-hotelier-api)

## Step 1: create a read-only key

1. In Hotelier Tools, open **API & MCP > API Keys** (`/developer/api-keys`).
2. Under **Generate a new key**, type a name you will still recognise in a year: `n8n front desk`.
3. Under **What it may do**, choose **Read-only**.
4. Under **Expires after**, choose **365 days** if the workflow will run every day. Put the date in your calendar: the key does not renew itself.
5. Press **Generate key** and copy it. It is not shown again.

Why read-only? Because a report needs no permission to change anything. If someone copies the key, or if one day you paste a workflow you found somewhere into n8n, an attempt to change something hits a 403 error (`key_read_only`).

Two more things about that key. It works for **one property only**: if you run two, create two keys. And it sees what the person who created it sees, so it is still sensitive: it gives access to guest names and amounts. Don't send it on WhatsApp or stick it in a note.

## Step 2: save the key in n8n and test the connection

1. In n8n, create a **Header Auth** credential and call it `Hotelier Tools`.
2. As the header name, type `Authorization`.
3. As the value, type `Bearer htk_YOUR_KEY`, with a space after `Bearer`.
4. In a new workflow, add an **HTTP Request** node with these settings:

| Setting | Value |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/account/context` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |

Run it. If it answers, you're talking to each other. If you get a **401**, check the header: look first for a missing `Bearer` or a missing space.

## The one call behind all three recipes

All three recipes use the same address and only change the day:

`GET https://dashboard.hotelier.tools/api/v1/daily/day?date=2027-01-15`

It returns the whole day inside `data`: `arrivals`, `departures`, `inHouse` (guests still staying) and `housekeeping`. It is the same information you see in **Daily lists** (`/daily`), so you can compare the email with the screen. Cancelled bookings don't appear.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Daily lists in Hotelier Tools, Arrivals tab for 7 November 2026, with two demo guests, their rooms, arrival times, balance due and a Balance due label on one of them" caption="This is what n8n receives, minus the screen. Compare the two the first time." path="/daily/arrivals"}
::

Each recipe has four nodes, always in this order:

1. **Schedule Trigger**, set to the time you want the email.
2. **HTTP Request**, with the `Hotelier Tools` credential, the address above without the `?date=` part and, under **Send Query Parameters**, a parameter called `date`. Its value is written as an expression, not as fixed text.
3. **Code**, in **Run Once for All Items** mode, with the recipe's block.
4. **Send Email**, with `{{ $json.subject }}` as the subject and `{{ $json.text }}` as the text.

Before going on, open the workflow settings and set your hotel's time zone in **Timezone**. Otherwise "tomorrow" may be some other city's day.

## Three useful recipes for the front desk

### Recipe 1: tomorrow's arrivals with no room assigned

**When:** every evening at 18:00. **Value of `date`:** `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: arrivals with no room]
const day = $input.first().json.data;
const rows = day.arrivals.filter(r => r.flags.includes('no_room'));

const lines = rows.map(r =>
  `- ${r.guestName} | ${r.roomTypes.join(', ') || 'type not read'} | ${r.bookingReference}`);

return [{ json: {
  subject: `Arrivals with no room (${day.date}): ${rows.length}`,
  text: rows.length
    ? `Assign these rooms in Little Hotelier:\n\n${lines.join('\n')}`
    : `Every arrival on ${day.date} has a room.`,
} }];
```

With made-up guests, the email looks like this:

> **Arrivals with no room (2027-01-15): 2**
>
> Assign these rooms in Little Hotelier:
>
> - Marino, Onur | Standard double | EXAMPLE-1042
> - Vidal, Clara | Single | EXAMPLE-1057

A three-room booking with just one room unassigned shows up too. That is deliberate.

### Recipe 2: today's departures with money still to pay

**When:** every morning at 07:30. **Value of `date`:** `{{ $now.toFormat('yyyy-MM-dd') }}`

```js [Code: balances to collect]
const day = $input.first().json.data;
const amount = n => (n === null
  ? 'amount not read'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const rows = day.departures.filter(r => r.flags.includes('unpaid'));
const unread = day.departures.filter(
  r => r.balanceDue === null && !r.flags.includes('unpaid'));

const lines = rows.map(r =>
  `- Room ${r.rooms.join(', ') || 'not assigned'} | ${r.guestName} | ${amount(r.balanceDue)}`);
const warning = unread.length
  ? `\n\nBalance not read for ${unread.length} departure(s): check by hand.` : '';

return [{ json: {
  subject: `To collect before check-out (${day.date}): ${rows.length}`,
  text: (rows.length
    ? lines.join('\n')
    : 'No departures today with money still to pay.') + warning,
} }];
```

Look at `unread`. If the API couldn't read a balance, it returns `null`. That means "I don't know", not "zero". A report that mixes up the two is worse than no report.

Would you rather have it on arrival? Change `day.departures` to `day.arrivals` on the two lines, and the wording of the subject.

### Recipe 3: yesterday's departures with no invoice

**When:** every morning at 09:00. **Value of `date`:** `{{ $now.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: departures with no invoice]
const day = $input.first().json.data;
const notInvoiced = day.departures.filter(r => r.invoiceStatus === 'not_invoiced');
const noData = day.departures.filter(r => r.invoiceStatus === 'unknown');

const line = r => `- ${r.guestName} | ${r.bookingReference}`;
const parts = [];
if (notInvoiced.length) parts.push(`Not invoiced:\n${notInvoiced.map(line).join('\n')}`);
if (noData.length) parts.push(`No data, check by hand:\n${noData.map(line).join('\n')}`);

return [{ json: {
  subject: `Yesterday's departures not invoiced (${day.date}): ${notInvoiced.length}`,
  text: parts.join('\n\n') || 'All of yesterday\'s departures have an invoice.',
} }];
```

The recipe warns you, but it doesn't invoice. With a read-only key it couldn't, and that's just as well: an invoice with the wrong details costs more to fix than to issue. To issue the missing ones, see [how to create a month of invoices in one go](/blog/download-all-little-hotelier-invoices).

The **Errors** page in Hotelier Tools, the one that explains why each invoice couldn't be issued, cannot be read through API v1 for now. You check that one on screen.

### Why send the email even when the answer is zero

All three recipes write to you even when there is nothing to do. An email saying "0" confirms the workflow works. If it only writes when there's a problem, silence can mean two things, and one of them is that it has been broken for a week.

## If you can't code

You have three routes, from least work to most.

**1. Use what is already built.** In Hotelier Tools, **Daily lists** (`/daily`) shows arrivals, departures, in-house guests and housekeeping for any day, and prints the lot. **Automated Checks** go through upcoming bookings and email you about what is missing, such as an unassigned room or a payment still due. They are in beta. For many front desks that is enough: see [the daily lists](/blog/little-hotelier-daily-lists) and [the front-desk checklist](/blog/hotel-front-desk-checklist-automation).

**2. Ask an AI.** The **AI Chat** in Hotelier Tools (beta) understands "who arrives tomorrow without a room?". You can also [connect Gemini, Grok or Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). It's handy for one-off questions, but you have to remember to ask.

**3. Get someone to build it.** Copy this brief and give it to your IT person, your niece or your AI assistant:

::prompt{label="Brief for whoever builds it"}
I need an n8n workflow with four nodes: Schedule Trigger every day at 18:00 (my hotel's time zone), HTTP Request GET to https://dashboard.hotelier.tools/api/v1/daily/day with the date parameter set to tomorrow's date (YYYY-MM-DD), Code and Send Email. The key goes in a Header Auth credential, never in the node, and it is read-only. The Code node reads data.arrivals, keeps the bookings whose flags field contains "no_room" and writes an email in English with the name, room type and reference. It must be sent even when there are zero. If it fails, I want to be told.
::

Don't put the key in the brief. Create it yourself and type it into the n8n credential yourself. If you can't, create one for that person and press **Revoke** when they've finished.

## How to connect an n8n agent through MCP

The recipes above always do the same thing. If you want an agent that decides what to look up depending on the question, n8n has the **MCP Client Tool** node. MCP is a standard way of giving tools to an AI.

| | API with HTTP Request | MCP with an agent |
|---|---|---|
| Good for | Reports at a set time | Questions that change every time |
| Who decides the call | You | The agent |
| Result | Always the same list | May vary |
| Needs AI | No | Yes, with your own model in n8n |

These are the settings:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Server Transport:** HTTP Streamable
- **Authentication:** Bearer Auth, with your `htk_` key
- **Tools to Include:** choose **Selected** and tick only the ones that read

::callout{type="warning" title="Through MCP there is no approval card"}
Inside the Hotelier Tools dashboard, a change waits until a person approves it. Through MCP, a tool that writes runs as soon as the agent calls it. Use the read-only key here too: then, even if the agent gets it wrong, it can't change anything.
::

The MCP connection is in beta. [The list of MCP tools](/blog/hotelier-tools-mcp-tools-list) shows what each one does.

## Retries, errors and your guests' data

On the HTTP Request node, open **Settings**:

- **Retry On Fail:** turn it on with 3 tries. n8n waits at most 5 seconds between one and the next, so it fixes a stumble, not a long outage.
- **On Error:** leave **Stop Workflow**. A workflow that carries on without data ends up sending a false "all good".

Also create a workflow that starts with **Error Trigger** and writes to you, and choose it as the error workflow in each recipe's settings.

| Error | What it usually is | What to do |
|---|---|---|
| 401 | Key copied wrong, expired or revoked | Create another and update the credential |
| 403 `permission_denied` | The key lacks a permission | Check the role of whoever created it |
| 409 `lh_not_connected` | Little Hotelier isn't connected | Connect it on **Credentials** |
| 423 `lh_frozen` | Sign-in paused after failed logins | Check the login on **Credentials** before trying again |
| 429 | More than 100 calls in a minute from your IP | Spread the workflows out |
| 502 `lh_unavailable` | Little Hotelier didn't answer | Try again in a while |

The exact code is in `data.code`, inside the response. There is more detail in [the guide to limits and retries](/blog/hotel-api-rate-limits-retries-errors).

And the data: n8n stores what passes through each workflow, and here that means names and amounts. In the workflow settings, set **Save successful production executions** to **Do not save**. Send the emails to hotel addresses only.

## Limits worth knowing

- **n8n asks; it isn't told.** Hotelier Tools doesn't yet notify other programs when a booking comes in. That's why the recipes run on a schedule.
- **The recipes use the documented API fields, but we have not run them on a real n8n.** Press **Execute workflow** and compare the result with **Daily lists** before you publish them. Setting names change a little between n8n versions.
- **The data can be a few minutes old.** The day is kept for a short while so that Little Hotelier isn't asked on every call.
- **The developer portal is in alpha.** It may change.
- **There is no official node or template** in the n8n catalogue.

::callout{type="info" title="Independent tool"}
Hotelier Tools is an independent product. It is not affiliated with or endorsed by SiteMinder, Little Hotelier or n8n.
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Create a key in **API & MCP > API Keys** with **Read-only** and keep it in an n8n Header Auth credential.
- A single call, `GET /daily/day`, gives you a day's arrivals, departures and balances.
- Three recipes: arrivals with no room, today's balances and yesterday's departures with no invoice.
- `null` and `unknown` mean "I don't know". Handle them separately.
- If you can't code, start with **Daily lists** and **Automated Checks**.
- Through MCP, use a read-only key and pick the tools by hand.

Next step: [the daily email with tomorrow's arrivals](/blog/n8n-daily-arrivals-email-little-hotelier), explained node by node.
