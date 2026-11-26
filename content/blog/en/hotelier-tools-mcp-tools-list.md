---
title: "Hotelier Tools MCP tools: what an AI assistant can read and what it can change (read vs write)"
seoTitle: "Hotelier Tools MCP Tools List: Read vs Write (2026)"
description: "The kinds of tools the Hotelier Tools MCP server gives Claude, ChatGPT and Cursor: read tools, write tools, dashboard-only actions and how to see the live list."
date: 2026-11-26
category: ai
tags: [mcp, tools, ai assistant, claude, chatgpt, cursor, little hotelier, permissions]
keywords: [hotelier tools mcp tools, mcp server hotel tools list, little hotelier mcp tools, claude little hotelier tools, chatgpt little hotelier mcp, mcp read vs write tools hotel, check_availability mcp, list_arrivals mcp tool]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "MCP setup page in Hotelier Tools showing the server address, key placeholder and the client configuration tabs"
faq:
  - q: "How many tools does the Hotelier Tools MCP server have?"
    a: "More than 100 hotel tools, as of late November 2026. The live list changes with releases, so ask your client to list the tools, or check the MCP setup page."
  - q: "Which tools only read data?"
    a: "Examples include list_arrivals, check_availability, list_room_types, list_hotel_mail_messages, list_hotel_mail_addresses, list_expedia_payment_requests and get_cancellation_policy. Their names say what they do, and they change nothing."
  - q: "Which tools change data?"
    a: "Examples include apply_reservation_changes, apply_price_recommendations, set_channel_stop_sell, create_payment_link, request_expedia_payments and rotate_hotel_mail_address. A write runs when the tool is called."
  - q: "Can an AI assistant send an invoice to a guest?"
    a: "Not through MCP. Emailing invoices to guests, refunds, filing the INE survey, team invitations, emailing guest links, answering Booking.com questions and the waitlist check that messages guests are dashboard-only."
  - q: "How do I stop an agent from making changes?"
    a: "Use a key with read permissions only, and tell the agent in its instructions to use read tools. A key cannot do more than the person behind it is allowed to do, so the permissions are the real control."
---

When you connect Claude, ChatGPT or Cursor to Hotelier Tools, the assistant gets a list of tools. Each tool has a name, a plain description and the inputs it accepts. This article explains the types of tools on the server, gives examples of the read and write ones, lists the actions kept for the dashboard, and shows how to check the live list yourself.

If you have not connected yet, follow [the MCP setup guide](/blog/little-hotelier-mcp-claude-code-cursor-vscode). For the difference between the server and a plain REST call, read [what an MCP server is](/blog/what-is-mcp-server-hotels).

## How many tools are there?

The Hotelier Tools MCP server offers more than 100 hotel tools. That number changes as features are added, so do not rely on it for a long-term plan. Ask your client to list the tools, or open the MCP setup page in the dashboard, which shows what your key can use.

## Read tools: safe to ask freely

Read tools return information and change nothing. Use them for questions, reports and checks. Examples:

| Tool | What the assistant can get |
|---|---|
| `list_arrivals` | Guests due to check in in a date range, with status and payment state |
| `check_availability` | Whether room types are free for a date range |
| `list_room_types` | The room types and their names |
| `list_hotel_mail_messages` | Messages that reached the property's invoice address |
| `list_hotel_mail_addresses` | The addresses that receive hotel mail |
| `list_expedia_payment_requests` | Expedia Collect payment requests and their state |
| `get_cancellation_policy` | The cancellation policy that applies to a booking |

Read tools are the right default for an assistant. Ask it things like "which arrivals this week still have no room assigned?" and check the answer against the dashboard the first few times.

## Write tools: they run when called

Write tools change data in Little Hotelier or send something to a guest. Examples:

| Tool | What it changes |
|---|---|
| `propose_reservation_changes` | Shows a before and after for a reservation. It changes nothing by itself. |
| `apply_reservation_changes` | Applies the proposed change. It needs `confirmed: true`. |
| `apply_price_recommendations` | Writes recommended prices to Little Hotelier |
| `set_channel_stop_sell` | Stops or reopens sales on a channel |
| `create_payment_link` | Creates a payment link that a guest can use |
| `request_expedia_payments` | Asks Expedia to collect payment |
| `rotate_hotel_mail_address` | Replaces the property's invoice address |

The reservation flow is two steps by design. Ask for a proposal, read the before and after, and then apply with confirmation. Make that a habit with any tool that writes.

::callout{type="warning" title="No approval card outside the dashboard"}
In the dashboard, a change waits for a person to approve it. When Claude, ChatGPT or Cursor calls a write tool, it runs immediately. The confirmation inside your AI app is the only check, so keep it switched on and do not use auto-run modes with this server.
::

## Dashboard-only actions

Some actions are kept out of the MCP server on purpose, because they reach guests or authorities and need a person to press the button. As of this writing they are:

- emailing invoices to guests
- refunds
- filing the INE survey
- team invitations
- emailing guest links
- answering Booking.com questions
- the waitlist check that messages guests

If you need one of these from code, the REST API has its own rules. Read [the invoices API guide](/blog/hotel-api-invoices-pdf-download) before you automate anything that sends to a guest.

## Permissions decide what a tool can do

A tool is not a permission. A key carries the permissions of the person who created it, on one property. A front-desk key can list arrivals, but it cannot apply prices if its role does not allow it. So the safest setup is:

1. Create a key for the assistant, named after the app, such as `claude-desk`.
2. Give the person behind it only the role the assistant's job needs.
3. Check that the assistant gets a clear permission error when it tries something outside that role.

## How to see the live list

- In your AI client, ask it to list the tools available from the Hotelier Tools server. Every MCP client shows them.
- Open the MCP setup page in the dashboard for the current address and key placeholders.
- Read the description of each tool before you use it for the first time.

## Summary

- More than 100 tools; read the live list rather than trusting a count.
- Read tools are safe for questions. Write tools run as soon as they are called.
- Reservation changes are two steps: propose, then apply with `confirmed: true`.
- Some actions stay in the dashboard on purpose.
- The key's permissions are the real limit, so scope them.

Next: [example prompts for AI assistants](/blog/ai-prompts-little-hotelier-recipes) and [the MCP versus REST comparison](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
