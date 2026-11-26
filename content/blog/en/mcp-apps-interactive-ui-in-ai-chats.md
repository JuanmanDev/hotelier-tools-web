---
title: "MCP Apps explained: interactive tool screens inside Claude and other AI chats"
seoTitle: "MCP Apps Explained: Interactive UI in AI Chats (2026)"
description: "MCP Apps lets a tool show an interactive screen inside the AI chat. How the ui:// resource, _meta.ui and the sandbox work, and what a hotel could build."
date: 2026-11-25
category: ai
tags: [mcp apps, mcp, ui, claude, chatgpt, ai agents, hotel software]
keywords: [mcp apps, mcp apps explained, ui:// resource, text/html;profile=mcp-app, mcp ui resource, interactive mcp tool, mcp apps claude, mcp apps chatgpt, mcp apps extension, io.modelcontextprotocol/ui]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-oauth-consent-card.webp
coverAlt: "Consent card shown during the MCP sign-in flow in Hotelier Tools, with the requested permissions listed and an Allow and Deny choice, used here as an example of a small interactive card inside an AI workflow"
faq:
  - q: "What are MCP Apps?"
    a: "MCP Apps is an official optional extension to the Model Context Protocol. It lets a tool return an interactive HTML screen, such as a table, form or chart, that the AI host shows inside the chat in a sandboxed iframe."
  - q: "How does a tool link to its UI?"
    a: "The tool's metadata carries _meta.ui.resourceUri with a ui:// address. The server serves that address through resources/read as text/html;profile=mcp-app. The host loads the HTML in a sandboxed iframe and exchanges JSON-RPC messages with it over postMessage."
  - q: "Do all AI clients show MCP Apps?"
    a: "No. Hosts must negotiate the extension. The spec says a tool without host support acts as a text-only tool, so servers should always return a useful text answer too. Check each client's documentation for current support."
  - q: "Are MCP Apps safe?"
    a: "The spec requires sandboxed iframes, a Content Security Policy built from the resource's declared domains, and blocking connections to undeclared domains. Apps should not assume camera, microphone or location permissions are granted."
  - q: "Can an MCP App change my data?"
    a: "It can call tools, and an app-only tool can be hidden from the model. Any change still goes through the server's own tools, so keep the write checks, approvals and confirmations you would use for a normal tool call."
---

An MCP App is a tool that answers with a small interactive screen, not just text. Ask an AI assistant for this week's arrivals and, instead of a paragraph, you get a sortable table you can filter, with buttons that call the same server again. The screen runs inside the chat, in a sandbox, and it is defined by the MCP server.

This article explains how MCP Apps works in the spec, what a developer has to build, what the safety rules are, and what a hotel could do with it. The specification is young, so check the current version before you build anything.

## Where MCP Apps comes from

MCP Apps began as a proposal (SEP-1865) that merged two earlier efforts: the community MCP-UI project and the Apps SDK from OpenAI. The result is an optional extension with the identifier `io.modelcontextprotocol/ui`. The version we read is dated **2026-01-26**, and the repository's draft is still moving.

Because it is an extension, a client and a server have to agree to use it. A client advertises support during setup. If it does not, the server should fall back to a plain text answer.

## The three parts of an MCP App

1. **A tool** that does the work, such as `list_arrivals`. Like any MCP tool, it has a name, a description and an input schema.
2. **A UI resource** with a `ui://` address, such as `ui://hotel-desk/arrivals`. The server returns its HTML when the host asks for it with `resources/read`.
3. **A link** between them. The tool's `_meta` points to the resource.

The spec's linking rules, in short:

- The resource MIME type is `text/html;profile=mcp-app`. The content must be a valid HTML5 document, sent as text or base64.
- The tool links to it with `_meta.ui.resourceUri`. The older `_meta["ui/resourceUri"]` key is deprecated and "will be removed before GA".
- `_meta.ui.visibility` says who may see the tool: `"model"` (the AI can pick it) and/or `"app"` (the screen itself can call it). The default is both.
- Hosts must not offer a tool to the model unless it includes `"model"`, and must refuse calls from an app to a tool that lacks `"app"`.

A simplified tool definition looks like this:

```json [tool definition]
{
  "name": "list_arrivals",
  "description": "List reservations arriving between two dates, with payment status.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "startDate": { "type": "string", "format": "date" },
      "endDate":   { "type": "string", "format": "date" }
    },
    "required": ["startDate", "endDate"]
  },
  "_meta": {
    "ui": {
      "resourceUri": "ui://hotel-desk/arrivals",
      "visibility": ["model", "app"]
    }
  }
}
```

## How the screen talks to the host

The HTML runs in an iframe. The iframe and the host exchange **JSON-RPC 2.0** messages over `postMessage`. The spec names the messages you will see most often:

- **Setup:** the view sends `ui/initialize`, then `ui/notifications/initialized`. The host must not send anything to the view before it receives that notification.
- **Data in:** the host sends `ui/notifications/tool-input` and then `ui/notifications/tool-result`. An optional `tool-input-partial` can stream arguments while they are still arriving.
- **Calls out:** the view can use the standard `tools/call` and `resources/read`, plus `ui/open-link`, `ui/message`, `ui/request-display-mode` (`inline`, `fullscreen` or `pip`) and `ui/update-model-context`.
- **Sizing and teardown:** `ui/notifications/size-changed` and `ui/resource-teardown`.

You rarely write this by hand. The official `@modelcontextprotocol/ext-apps` SDK wraps it, and its documentation is the place to start.

## Security rules you can rely on

The spec is strict about the sandbox:

- **Sandboxed iframes.** All view content "MUST be rendered in sandboxed iframes with restricted permissions." On web hosts, the view sits behind a proxy on a different origin.
- **Default CSP.** If the resource does not declare one, the host uses a restrictive policy: `default-src 'none'`, no network connections (`connect-src 'none'`), and images, scripts and styles only from the same origin or `data:` where listed.
- **Declared domains only.** `_meta.ui.csp` can list `connectDomains`, `resourceDomains`, `frameDomains` and `baseUriDomains`. Anything not declared is blocked, and hosts must not loosen the policy.
- **Permissions.** `_meta.ui.permissions` can request `camera`, `microphone`, `geolocation` or `clipboardWrite`. Hosts may grant them, and apps should not assume they will.

Read the rest of the security section in the spec before shipping a public app. It also asks hosts to limit CPU and memory use by views.

## What a hotel could build with it

An MCP App makes sense when a table, a form or a calendar is clearer than a paragraph. Good candidates for a hotel:

- **Arrivals board.** `list_arrivals` returns a table with status badges. Buttons can call `send_invoice` only if the server allows it for apps.
- **Availability calendar.** A month grid of occupancy, with a read-only tool behind it.
- **Invoice check.** A card for one reservation that shows whether an invoice exists and why one cannot be issued yet.

Keep writes behind confirmation. An app button that changes a reservation should go through the same proposal-then-apply step that the Hotelier Tools MCP server uses for changes, so a guest is never emailed by accident.

## Which clients support it?

We could not confirm current support for every client. The spec's own examples name Claude Desktop as a host. OpenAI's Apps SDK was one of the sources for the extension, but we did not find a firm statement of ChatGPT's current support for MCP Apps in the material we checked. Before you rely on an app, test it in the client your guests' staff actually use, and make sure the text answer alone is still useful.

## How this relates to the Hotelier Tools MCP server

The Hotelier Tools MCP server gives Claude, ChatGPT, Cursor and VS Code more than 100 hotel tools as plain text and structured results today. Hotelier Tools has not announced interactive MCP App screens. If you want the working setup now, follow [the MCP setup guide](/blog/little-hotelier-mcp-claude-code-cursor-vscode), and check [what an MCP server is](/blog/what-is-mcp-server-hotels) if the terms are new.

::prompt{label="Claude"}
Show me this week's arrivals as a table I can sort, with payment status.
::

::screenshot{src="/images/blog/demo/en/mcp-setup-demo-live.jpg" alt="MCP setup page in the Hotelier Tools demo: a What is MCP? explanation and Client configuration tabs for Claude Desktop, VS Code, Cursor and Custom / SDK" caption="Pick your client tab and copy its configuration. The demo shows a sample address; use your own Hotelier Tools server." path="/developer/mcp-setup" width="1568" height="744"}
::

::callout{type="tip" title="Always keep the text answer"}
Not every host shows apps. Return a short text summary in every tool result, so the answer still works in a client that only shows text.
::

## Summary

- MCP Apps is an official optional MCP extension (`io.modelcontextprotocol/ui`, spec version 2026-01-26) for interactive tool screens.
- A tool points to a `ui://` resource through `_meta.ui.resourceUri`. The resource is served as `text/html;profile=mcp-app`.
- The screen runs in a sandboxed iframe and talks to the host with JSON-RPC over `postMessage`.
- Declared CSP domains are the only network access allowed. Permissions are requests, not guarantees.
- Always return a text answer too, and keep writes behind the same checks as any other tool.
