---
title: "n8n workflow: email tomorrow's arrivals from Little Hotelier every morning (with the code)"
seoTitle: "n8n + Little Hotelier: Daily Arrivals Email Workflow (2026)"
description: "Build an n8n workflow that calls the Hotelier Tools API each morning, filters tomorrow's arrivals and emails the front desk. Node-by-node setup with code."
date: 2026-11-26
category: api
tags: [n8n, automation, workflow, little hotelier, api, arrivals, front desk, no-code]
keywords: [n8n little hotelier, n8n hotel automation, little hotelier automation n8n, n8n hotel api workflow, daily arrivals email hotel automation, n8n http request hotel api, hotel front desk automation n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Daily arrivals list in Hotelier Tools showing the guests due to check in today with their room types and status badges"
faq:
  - q: "Do I need to write code to use n8n with Little Hotelier?"
    a: "Not much. The HTTP Request node does the API call with no code. This workflow uses a short Code node for the filter, which you can also do with n8n's built-in If and Filter nodes."
  - q: "Which API endpoint does the workflow call?"
    a: "GET /reservations with startDate and endDate set to tomorrow, plus status=confirmed. It needs the reservations.view permission on the key."
  - q: "Where do I store the API key in n8n?"
    a: "In an n8n credential of type Header Auth, with the name Authorization and the value Bearer followed by your htk_ key. Do not type the key into the node itself, because the node is visible to everyone who can edit the workflow."
  - q: "Will the workflow send messages to guests?"
    a: "Not in this version. It only reads reservations and emails your team. Adding a guest message is a separate step that needs its own approval."
  - q: "What if the API call fails at 7 a.m.?"
    a: "Turn on Retry On Fail for the HTTP Request node with a short wait, and add an error branch that emails you the error code. A workflow that fails silently is worse than one that is late."
---

Most front desks start the day with the same question: who is arriving today or tomorrow, and what do they need? This tutorial builds a workflow in [n8n](https://n8n.io) that asks the Hotelier Tools API every morning, keeps tomorrow's confirmed arrivals and emails the list to the team. It takes about 20 minutes, uses only the reservations endpoint and runs without you opening the dashboard.

You need an n8n instance (cloud or self-hosted), a Hotelier Tools API key with `reservations.view`, and an email node you already use. For the key, follow [API authentication](/blog/hotel-api-authentication-api-keys).

## What the workflow does

1. **Schedule Trigger** fires at 07:00 every day.
2. **HTTP Request** calls `GET /reservations` for tomorrow with `status=confirmed`.
3. **Code** keeps only rows whose check-in is tomorrow and formats a short list.
4. **Send Email** mails the list to the front desk.

## Step 1: store the key as a credential

1. In n8n, open **Credentials, Create credential**, and choose **Header Auth**.
2. Name: `Hotelier Tools`.
3. Header name: `Authorization`.
4. Header value: `Bearer htk_YOUR_KEY`.

Saving the key as a credential keeps it out of the node, out of exported workflows and out of the logs people see when they edit the flow.

## Step 2: the schedule

Add a **Schedule Trigger** with the rule "every day at 07:00" in your hotel's time zone. Set the workflow's time zone under its settings as well, so 07:00 means local time.

## Step 3: the HTTP Request node

Add an **HTTP Request** node after the trigger:

| Setting | Value |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type, then Header Auth, then **Hotelier Tools** |
| Send Query Parameters | On |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

Under **Settings** on this node, turn on **Retry On Fail** with three tries and a 60 second wait. A brief Little Hotelier hiccup then does not stop the morning email.

Run the node once. The output has the fields `success`, `count` and `data`, and the reservations are in `data`. Each reservation has `guestName`, `status`, `checkIn`, `checkOut`, `roomType` and `totalAmount`. Check your own output, because the schema says its shape may vary.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Daily arrivals list in Hotelier Tools with guest names, room types and status badges for the guests due to check in today" caption="The same arrivals you will email from n8n, shown in the dashboard so you can compare the counts for one day." path="/daily-lists"}
::

## Step 4: filter in a Code node

Add a **Code** node in "Run Once for All Items" mode, and paste this:

```js [Code node]
// Keep only reservations whose check-in is tomorrow, and build one text line per guest.
const tomorrow = $now.plus({ days: 1 }).toFormat('yyyy-MM-dd');
const rows = ($input.first().json.data ?? []).filter(r => r.checkIn === tomorrow);

const lines = rows
  .sort((a, b) => String(a.roomType ?? '').localeCompare(String(b.roomType ?? '')))
  .map(r => `- ${r.guestName ?? 'Guest'} | ${r.roomType ?? 'room type not set'} | ${r.status}`);

return [{
  json: {
    date: tomorrow,
    count: rows.length,
    subject: `Arrivals tomorrow (${tomorrow}): ${rows.length}`,
    body: rows.length
      ? `Confirmed arrivals for ${tomorrow}:\n\n${lines.join('\n')}`
      : `No confirmed arrivals for ${tomorrow}.`,
  },
}];
```

Two details matter here. The filter compares `checkIn` as a plain `YYYY-MM-DD` string, so there is no time-zone surprise. And a day with zero arrivals still sends an email, which tells the team the workflow ran.

## Step 5: send the email

Add a **Send Email** node (or Gmail, Outlook or Slack, whichever the team reads). Map:

- **To:** your front desk address
- **Subject:** `{{ $json.subject }}`
- **Text:** `{{ $json.body }}`

Send a test to yourself, then activate the workflow.

## Errors and what to watch

- **401 Unauthorized.** The credential is wrong or the key was revoked. Create a new key and update the credential, not the nodes.
- **403 with `permission_denied`.** The key lacks `reservations.view`. Read `data.permission` in the error body.
- **429.** Too many calls in a minute. A once-a-day workflow should never reach this, so check that no other script shares the IP.
- **Zero rows on a busy day.** Check that the reservation status is `confirmed` and not something else. Also confirm the date window in the output.

Add an **Error Trigger** workflow that emails you when this one fails. A morning list that never arrives is easy to miss.

## Make it better, without making it risky

- Add a second email for departures the next morning, using the same pattern with `checkOut`.
- Send the list to Slack instead of email with the same Code node output.
- Keep the workflow read-only. A message to guests or a change to a reservation should be a separate, deliberate step with a person's approval.

For the other ways to connect n8n, read [n8n and Little Hotelier: connecting the API and MCP server](/blog/n8n-little-hotelier-api-mcp-connect). For the call details, see [listing reservations with code](/blog/hotel-api-list-reservations-code).

## Summary

- Schedule, HTTP Request, Code, Email: four nodes.
- The key lives in a Header Auth credential, never in a node.
- Filter on `checkIn` as a date string and send an email even when the list is empty.
- Turn on retries and an error workflow, then keep it read-only.
