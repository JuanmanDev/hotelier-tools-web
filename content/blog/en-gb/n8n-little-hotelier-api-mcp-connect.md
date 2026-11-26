---
title: "Connect n8n to Little Hotelier: the REST API, the MCP server and a safe setup (with examples)"
seoTitle: "Connect n8n to Little Hotelier: API & MCP Setup (2026)"
description: "Connect n8n to Little Hotelier through the Hotelier Tools REST API or MCP server: credentials, a first test call, retries, pagination and a safe setup."
date: 2026-11-26
category: api
tags: [n8n, mcp, api, automation, little hotelier, integrations, developers, no-code]
keywords: [n8n little hotelier api, connect n8n hotel pms, n8n mcp server hotel, n8n little hotelier integration, little hotelier n8n, n8n hotel api connection, n8n mcp client tool, hotelier tools n8n setup]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "MCP setup page in Hotelier Tools with the server address, the Bearer key placeholder and client configuration tabs for connecting an AI client"
faq:
  - q: "Can n8n connect to Little Hotelier directly?"
    a: "Little Hotelier does not offer a public API for property owners. n8n connects through the Hotelier Tools REST API or its MCP server, using your Hotelier Tools API key, which acts on your Little Hotelier property with your permissions."
  - q: "What is the difference between the REST connection and the MCP connection in n8n?"
    a: "The REST connection uses the HTTP Request node and fixed endpoints you choose, so the workflow is predictable. The MCP connection lets an AI agent inside n8n choose tools. Use REST for scheduled jobs and MCP for agent-style flows you review carefully."
  - q: "Where do I put the API key in n8n?"
    a: "In a Header Auth credential with the name Authorization and the value Bearer htk_... Reuse that credential in every HTTP Request node, so you change the key in one place."
  - q: "Can an n8n agent make changes in Little Hotelier?"
    a: "Yes, if the key has write permissions and the agent calls a write tool. Write tools run as soon as they are called, with no approval card, so keep agents on read tools unless a person reviews each step."
  - q: "How do I test the connection first?"
    a: "Call GET /account/context with an HTTP Request node. It returns who the key acts as and whether the account is in good standing, and it needs no other data."
---

n8n is the tool many hotel teams reach for when they want automation without a developer on call: a schedule, a few nodes, and an email or a spreadsheet at the end. This guide shows how to connect n8n to Little Hotelier through Hotelier Tools, either with the REST API for predictable scheduled jobs or with the MCP server for agent-style flows. It covers credentials, a first test call, retries and the mistakes that cause silent failures.

Read [API authentication](/blog/hotel-api-authentication-api-keys) first to create a key. Little Hotelier itself does not offer an API to owners, so this route is the one to use. See [does Little Hotelier have an API?](/blog/little-hotelier-api) for the background.

## Choose REST or MCP

| | REST with HTTP Request | MCP with an MCP client node |
|---|---|---|
| Best for | Schedules, reports, sync to a sheet or database | An agent that answers questions or chooses steps |
| Who decides the calls | You, in the workflow | The agent, from the tools the server offers |
| Predictability | High: same endpoint, same fields | Lower: the agent may pick different tools |
| Write risk | You control each write | Writes run as soon as the agent calls them |
| Start with | [Listing reservations](/blog/hotel-api-list-reservations-code) | [The tool list](/blog/hotelier-tools-mcp-tools-list) |

Start with REST. Add MCP once you know which questions you want an agent to answer.

## Option 1: REST with the HTTP Request node

### Create the credential

In n8n, create a **Header Auth** credential named `Hotelier Tools`:

- Header name: `Authorization`
- Header value: `Bearer htk_YOUR_KEY`

Every HTTP Request node uses this credential. If the key changes, you update one place.

### Test with the account endpoint

Add an **HTTP Request** node with:

- Method: `GET`
- URL: `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication: Generic Credential Type, Header Auth, `Hotelier Tools`

Run it. A healthy response says who the key acts as. If you get 401, the header value is wrong. If you get 403, the key lacks a permission for the next step.

### Call the reservations endpoint

Use `GET /reservations` with `startDate` and `endDate` in the query parameters, as shown in [the n8n arrivals workflow](/blog/n8n-daily-arrivals-email-little-hotelier). Keep the window short. The endpoint returns up to 100 rows per call, and the rows are in `data`.

### Make the node tolerate hiccups

On the HTTP Request node, open **Settings** and set:

- **Retry On Fail:** on, three tries, 60 seconds apart
- **Continue On Fail:** only if a later node checks for errors, otherwise leave it off

Retry reads freely. Do not add retries to a node that creates a reservation or sends a message, because a retry can duplicate the action. [The rate limits and retries guide](/blog/hotel-api-rate-limits-retries-errors) explains the `create_uncertain` case.

### Split long periods in a Loop node

To pull a month, use a **Split In Batches** or **Loop Over Items** node with a list of weekly windows, and a short **Wait** node between calls. The API allows 100 requests per minute per IP, so one call per window is comfortably inside it.

Here is a Code node that builds the windows, which you can paste in front of the loop:

```js [Code node: weekly windows]
// Produces one item per 7-day window starting from a date, for a month or more.
const start = new Date($json.startDate + 'T00:00:00Z');
const weeks = Number($json.weeks ?? 4);
const items = [];
for (let i = 0; i < weeks; i++) {
  const s = new Date(start); s.setUTCDate(s.getUTCDate() + i * 7);
  const e = new Date(s);     e.setUTCDate(e.getUTCDate() + 7);
  items.push({ json: {
    startDate: s.toISOString().slice(0, 10),
    endDate: e.toISOString().slice(0, 10),
  }});
}
return items;
```

Map `startDate` and `endDate` from each item into the HTTP Request node's query parameters.

## Option 2: MCP in n8n

Recent n8n versions include an MCP client node. The exact labels change between releases, so check your version's documentation for the MCP Client Tool node. The settings you need are the same everywhere:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Transport:** HTTP streamable (the MCP setup page shows the current value)
- **Authentication:** a header named `Authorization` with `Bearer htk_YOUR_KEY`

Connect it to an AI Agent node, and give the agent a clear instruction, for example: "Answer questions about arrivals and rooms. Use only read tools. Never change a reservation."

::callout{type="warning" title="Write tools run without an approval card"}
Inside the Hotelier Tools dashboard, a change waits for a person to approve it. Through MCP, a write tool runs as soon as the agent calls it. Give the agent a key with read permissions only, unless a person reviews each step before the agent acts.
::

## Security checklist

- Keep the key in a credential, never in node parameters or in notes.
- Create one key for n8n and name it `n8n-production`, so you can revoke it alone.
- Give that key only the permissions the workflows need.
- Use a separate key for testing, with a test property if you have one.
- Export workflows without credentials, and check any export before you share it.

## Troubleshooting

- **The node works in the editor but not on schedule.** Check the workflow's time zone and that the workflow is active.
- **Empty results.** Print the full response once and check the date window and the `status` filter.
- **Errors you cannot explain.** Read `data.code` in the response body. It is more reliable than the message.

## Summary

- Use Header Auth credentials with `Authorization: Bearer htk_...`.
- Test with `GET /account/context` before anything else.
- Use REST for scheduled work and retry only reads.
- Use MCP for agents, with read permissions unless a person approves each write.

Next: [the daily arrivals workflow](/blog/n8n-daily-arrivals-email-little-hotelier), or [the full list of MCP tools](/blog/hotelier-tools-mcp-tools-list).
