---
title: "Six ways to control Little Hotelier with AI and code: dashboard, REST API, MCP, WebMCP, n8n and Chrome extensions compared"
seoTitle: "Control Little Hotelier with AI: 6 Ways Compared (2026)"
description: "Six ways to work with Little Hotelier through Hotelier Tools: dashboard, REST API, MCP, n8n, WebMCP and Chrome extensions, compared with the risks of each."
date: 2026-11-26
category: ai
tags: [ai, mcp, api, webmcp, n8n, automation, little hotelier, integrations, hotel operations]
keywords: [control little hotelier with ai, little hotelier ai, ways to use little hotelier api, little hotelier automation, hotel software ai tools, little hotelier mcp webmcp n8n, hotel pms ai integration, hotelier tools integrations]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Hotelier Tools dashboard overview with today's arrivals, the open tasks and the quick links to the main modules of the property"
faq:
  - q: "What is the easiest way to control Little Hotelier with AI?"
    a: "Connect Claude, ChatGPT or Cursor to the Hotelier Tools MCP server with your API key, then ask questions in plain language. Start with read-only questions such as which guests arrive tomorrow."
  - q: "Do I need to be a developer?"
    a: "No for the dashboard, the MCP connection and n8n templates. The REST API and WebMCP need some code, but the examples on this site are copy-and-adapt."
  - q: "Which option is safest?"
    a: "The dashboard, because every write waits for an approval card. MCP and the API run writes as soon as they are called, so use keys with only the permissions you need."
  - q: "Can a guest's browser use these tools?"
    a: "Only with WebMCP, and only on a page you build and control. WebMCP tools live in the page. They are a draft standard, so treat them as an experiment for now."
  - q: "Can I use more than one method at once?"
    a: "Yes. Many teams use the dashboard for daily work, MCP for questions, the API for reports and n8n for scheduled jobs. Use a separate key for each one."
---

There is no single way to work with a hotel's software now. The same question, "who arrives tomorrow and has not paid?", can be answered by a person clicking through the dashboard, by Claude in a chat window, by a script that runs each morning, or by an n8n workflow that emails the list. Each method suits a different job and carries a different risk. This article maps the six that Hotelier Tools supports, so you can pick the right one for each task.

The short version: use the dashboard for judgement, MCP for questions, the REST API for reliable code, n8n for schedules, WebMCP for tools on your own website, and browser extensions for the Little Hotelier screen itself.

## The six ways at a glance

| Method | Who uses it | Typical task | Writes? | Start here |
|---|---|---|---|---|
| Dashboard | Front desk, owners | Daily work with approvals | Yes, with approval cards | [Hotelier Tools guide](/blog/little-hotelier-tips) |
| MCP server | AI clients: Claude, ChatGPT, Cursor, VS Code | Questions and multi-step help | Yes, runs when called | [MCP setup](/blog/little-hotelier-mcp-claude-code-cursor-vscode) |
| REST API | Developers, spreadsheets, dashboards | Reports, syncs, exports | Yes, runs when called | [API authentication](/blog/hotel-api-authentication-api-keys) |
| n8n | Anyone comfortable with nodes | Scheduled messages and reports | Only if you add write nodes | [Daily arrivals workflow](/blog/n8n-daily-arrivals-email-little-hotelier) |
| WebMCP | Developers with a hotel website | Tools for an agent on your page | Depends on your code | [WebMCP explained](/blog/webmcp-explained-ai-agents-websites) |
| Chrome extensions | Staff using Little Hotelier daily | Small fixes to the Little Hotelier screen | No, they change the view | [Chrome extensions](/blog/little-hotelier-chrome-extensions) |

## 1. The dashboard

The dashboard is the safest way to act. In Hotelier Tools, anything that changes a booking, a price or a guest message waits for an approval card that a person reads before it runs. Use it for work that needs judgement.

## 2. The MCP server

MCP connects an AI client to Hotelier Tools with your key. The client can list the available tools, call them and answer in plain language. It is the fastest way to ask questions across the whole property: arrivals, room types, invoices, mail. Remember that outside the dashboard a write tool runs as soon as the agent calls it. Read [the tool list](/blog/hotelier-tools-mcp-tools-list) before you give an agent write access.

## 3. The REST API

The REST API is for code that must run the same way every time. Each endpoint has a fixed purpose, a documented permission and a predictable error code. It suits reports, exports and syncs. Start with [listing reservations](/blog/hotel-api-list-reservations-code) and keep [rate limits and retries](/blog/hotel-api-rate-limits-retries-errors) in mind.

## 4. n8n

n8n gives you schedules, branches and notifications without writing a server. A daily email of arrivals, a weekly occupancy summary or a Slack alert for a failed payment are typical jobs. Connect with the HTTP Request node, using a Header Auth credential. Read [connecting n8n](/blog/n8n-little-hotelier-api-mcp-connect) for the setup.

## 5. WebMCP

WebMCP is a draft browser API that lets a web page publish its own tools to an agent running in the visitor's browser. For a hotel, that could mean "check availability" on the booking site. It is not yet a W3C standard, and browser support is early. Use it as an experiment, keep the normal booking form working, and never let a tool take a payment or cancel a booking without a guest confirming it. The full explanation is in [WebMCP explained](/blog/webmcp-explained-ai-agents-websites), and the decision guide is in [WebMCP, MCP or REST: which to use](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).

## 6. Chrome extensions

The Hotelier Tools Chrome extensions change how the Little Hotelier screen looks and behaves for staff: compact calendars, better tables, touch-friendly layouts and a commission view. They are not an AI interface. Use them when the problem is the screen itself.

## Which one should you pick?

- **"Who checks in tomorrow?"** Ask the MCP server, or read the arrivals list in the dashboard.
- **"Send me that list every morning."** Use n8n.
- **"Export last quarter's reservations to a sheet."** Use the REST API with a script.
- **"Let guests check dates on my website."** Build WebMCP tools as an experiment, and keep the normal form.
- **"The calendar is hard to read on a tablet."** Use the Chrome extension.

## Security rules that apply to all six

1. One key per tool, named after the tool, so you can revoke a single one.
2. Read permissions first. Add writes only for a specific job.
3. Keep write tools behind a person's approval, or inside a workflow you have tested.
4. Never commit a key or paste it into a shared chat.

## Summary

- Dashboard for judgement, MCP for questions, REST for reliable code, n8n for schedules, WebMCP for your website, extensions for the screen.
- Use the smallest permission that does the job.
- Writes outside the dashboard run immediately; plan for that.

Next: [the MCP tools list](/blog/hotelier-tools-mcp-tools-list) and [example prompts for AI assistants](/blog/ai-prompts-little-hotelier-recipes).
