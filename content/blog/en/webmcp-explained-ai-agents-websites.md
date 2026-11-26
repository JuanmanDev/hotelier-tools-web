---
title: "WebMCP explained: how websites give AI agents their own tools (and what it means for hotels)"
seoTitle: "WebMCP Explained: Website Tools for AI Agents (2026)"
description: "WebMCP lets a web page offer its own tools to AI agents. What the draft says, how registerTool works, browser support and what hotel sites can do."
date: 2026-11-25
category: ai
tags: [webmcp, mcp, ai agents, browser, hotel website, seo]
keywords: [webmcp, what is webmcp, webmcp explained, navigator.modelContext, document.modelContext, registerTool webmcp, webmcp vs mcp, ai agents website tools, webmcp hotel website, webmcp chrome]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "MCP setup page in Hotelier Tools with a What is MCP explanation and client configuration tabs, used here as an illustration of how AI clients connect to tools"
faq:
  - q: "What is WebMCP in one sentence?"
    a: "WebMCP is a draft browser API that lets a web page register JavaScript tools, with names, descriptions and input schemas, so an AI agent running in the same browser can call them while the visitor is on that page."
  - q: "Is WebMCP the same as MCP?"
    a: "No. MCP connects an AI client to a server over a network. WebMCP connects an in-page agent to tools that the page itself declares in the browser. Both use the idea of a named tool with a description and an input schema, so a site can offer both."
  - q: "Is WebMCP a W3C standard?"
    a: "Not yet. The current document is a Draft Community Group Report from the Web Machine Learning Community Group, dated 24 November 2026. It says it is not a W3C Standard and is not on the Standards Track."
  - q: "Which browsers support WebMCP?"
    a: "Chrome has shipped an early preview and origin trial, and Edge has it behind a flag. The sources we checked did not show firm commitments from Firefox or Safari. Check the browser's own release notes before you build something a visitor depends on."
  - q: "Should a hotel add WebMCP to its booking site now?"
    a: "Only as an experiment. Use it to test whether availability and rates can be read through tools, keep the normal booking form as the working path, and never let a tool take a payment or cancel a booking without the guest confirming it."
---

WebMCP is a proposed browser API that lets a web page describe its own actions to an AI agent. Instead of an agent guessing which button to click on a booking form, the page registers a tool such as `check_availability`, with a plain-language description and a schema for its inputs. The agent reads that list, calls the tool, and gets structured data back. It is still a draft, so treat everything below as a snapshot from late November 2026.

This article explains what the draft says, how the code looks, where browser support stands, and what it could mean for a hotel website. For the server-side standard that connects Claude and ChatGPT to software such as a property management system, read [what an MCP server is](/blog/what-is-mcp-server-hotels) first.

## WebMCP in one paragraph

A browser tab can already run JavaScript that talks to the page. WebMCP adds a standard place to publish that JavaScript as **tools**. A tool has a `name`, a `description`, an `inputSchema` (JSON Schema for its arguments) and an `execute` function. Any agent that the browser allows to see the page can list those tools and call them, usually on behalf of the visitor who is sitting there.

The idea is the same as MCP: name the actions, describe them, and let the model choose. The difference is where the tools live. MCP tools sit on a server. WebMCP tools sit inside the page, so they can use the visitor's session, cookies and what is already on screen.

## What the draft spec says today

Based on the Draft Community Group Report, these are the parts most likely to matter to a developer:

- **The entry point is `document.modelContext`.** Early Chrome builds shipped `navigator.modelContext`, and older guides still use it. The current draft defines the API on `Document`, so code should check for both while the name settles.
- **`registerTool(tool, options)`** adds a tool and returns a Promise. There is no separate `unregisterTool`. You remove a tool by aborting the `AbortSignal` you pass in `options.signal`.
- **`getTools()`** lists the tools a caller is allowed to see. **`executeTool()`** calls one.
- **Tool names** are 1 to 128 characters: letters, digits, `_`, `-` and `.`.
- **Annotations** tell agents how careful to be. `readOnlyHint` marks a tool that changes nothing. `consequentialHint` marks one with a real-world effect, such as a payment, so an agent can ask the user first. The spec says these are advisory and that agents must not rely only on what a site claims about its own tools.
- **`exposedTo`** lets a site limit which origins can see a tool, which matters if your page is embedded in other sites.
- **Events** such as `ontoolchange` tell the page when the tool list changes.
- **Permissions.** The `tools` permission can be delegated to iframes with `allow="tools"`, or switched off with a `Permissions-Policy` header.

The draft does not define a consent screen. That is left to the browser and the agent. It also has no declarative HTML form attributes in the version we read, so tools are registered from JavaScript.

## What the code looks like

This is a sketch of the draft shape for a hotel booking page. Check the editor's draft before you ship it, because names and return types may still change.

```js [booking-page.js]
const controller = new AbortController();

await document.modelContext.registerTool({
  name: "check_availability",
  description: "Check whether rooms are free between two dates and return the lowest price per night.",
  inputSchema: {
    type: "object",
    properties: {
      checkIn:  { type: "string", format: "date", description: "Arrival date, YYYY-MM-DD" },
      checkOut: { type: "string", format: "date", description: "Departure date, YYYY-MM-DD" },
      guests:   { type: "integer", minimum: 1, default: 2 }
    },
    required: ["checkIn", "checkOut"]
  },
  annotations: { readOnlyHint: true },
  execute: async ({ checkIn, checkOut, guests = 2 }) => {
    const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
    return JSON.stringify(await res.json());
  }
}, { signal: controller.signal });

// Later, when the widget goes away:
controller.abort();
```

Notice what the tool does not do. It does not book anything. A booking tool would be a separate tool with `consequentialHint: true`, and the normal form would still ask the guest to confirm.

## Where browser support stands

- **Chrome** has shipped WebMCP in an early preview and an origin trial. It is the place to experiment.
- **Edge** has it behind a flag.
- **Firefox and Safari** had not committed to it in the sources we checked.
- **AI agents.** One audit from May 2026 reported that none of the major hosted agents called these in-page tools directly. Most agents still reach websites through screenshots, clicks and MCP servers, so a WebMCP tool is not yet a way to get discovered by a mainstream assistant.

In short, WebMCP is worth understanding and prototyping now, but it is not a channel you can count on for bookings yet.

## What it could mean for a hotel website

A hotel site already has the data an agent would need: rooms, rates, dates and policies. Three experiments make sense:

1. **Read-only availability.** Expose `check_availability` with `readOnlyHint: true`, backed by the same engine the booking form uses, so the answer matches what a guest would see.
2. **Policy questions.** A `get_cancellation_policy` tool that returns the text from your rate plan, with the date it was last updated.
3. **Hand-off to a human.** A `request_callback` tool that opens your contact form with the dates already filled in.

Keep the payment and cancellation steps on your normal checkout pages, where a guest sees the price and clicks to confirm.

## WebMCP and the rest of your AI setup

WebMCP does not replace the MCP server that lets Claude or ChatGPT read your property data. The two solve different problems:

| | MCP server | WebMCP tools |
|---|---|---|
| Where the tools live | On a server you run or connect to | In the visitor's browser tab |
| Who calls them | An AI client such as Claude, ChatGPT, Cursor | An agent running in that page |
| Needs the visitor to be on your page | No | Yes |
| Typical hotel use | "Which bookings arrive this week?" | "Are rooms free next Friday?" on the booking site |
| Status (late 2026) | Shipping in many clients | Draft, early browser preview |

To connect Little Hotelier data to an AI assistant today, use the MCP server described in [the MCP setup guides](/blog/little-hotelier-mcp-claude-code-cursor-vscode). For the REST side, see the [Hotelier Tools API reference](/blog/hotelier-tools-openapi-rest-api-reference).

::callout{type="note" title="Check the draft before you build"}
The WebMCP API is still changing. The document we read was dated 24 November 2026 and renames things between drafts. Feature-detect `document.modelContext` and `navigator.modelContext`, keep the fallback path working without any tools, and re-read the spec before each release.
::

## Security and privacy checklist

- Mark anything that only reads data with `readOnlyHint: true`, and anything that spends money or changes a booking with `consequentialHint: true`.
- Validate every input on the server, not only in the schema. An agent can send any value.
- Return only what a guest is allowed to see. Do not return other guests' names, phone numbers or payment details.
- Use `exposedTo` if your page should not be callable from other sites.
- Log tool calls so you can see what an agent asked for.

## Summary

- WebMCP is a draft browser API for page-level AI tools, not yet a W3C Standard.
- The current draft uses `document.modelContext.registerTool()`; older builds used `navigator.modelContext`.
- Chrome has an early preview, and the rest of the browser market has not committed.
- For hotels, start with read-only availability and policy tools on a test page, and keep bookings and payments on your normal, human-confirmed flow.
- For AI access to your property data today, use an MCP server, and for custom software, the REST API.

**See also:** the [WebMCP landing page with every current tool](/webmcp), the [WebMCP, MCP or REST decision guide](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use) and the [six ways to control Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code).
