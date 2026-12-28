---
title: "How to connect Gemini, Grok or Codex to Little Hotelier: what each one allows"
seoTitle: "Connect Gemini, Grok or Codex to Little Hotelier (MCP)"
description: "Connect Codex, Grok or Google's Antigravity to your Little Hotelier property: what each app allows, the steps, read-only access and the limits."
date: 2026-12-28
category: ai
tags: [gemini, grok, codex, antigravity, mcp, little hotelier]
keywords: [connect gemini to little hotelier, connect grok to little hotelier, codex little hotelier, antigravity mcp, grok custom connector, codex mcp, gemini mcp hotel, little hotelier mcp server]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/developer-portal.webp
coverAlt: "Hotelier Tools developer portal with four cards: REST API & Swagger, MCP setup, API keys and LH methods, and the Authentication section below"
faq:
  - q: "Can I connect the Gemini app to Little Hotelier outside the US?"
    a: "Not yet. As of 26 December 2026, Google's help says custom apps in Gemini require you to be in the United States, be an adult, use a personal Google Account and have activity history switched on, and that they only work in English. Google's other route, Antigravity, does list Spain among its countries."
  - q: "Does Gemini CLI still work?"
    a: "Only for some people. Since 18 June 2026, Google no longer serves free accounts or Google AI Pro and Ultra in Gemini CLI: it has moved them to Antigravity CLI. Gemini CLI remains for Gemini Code Assist business licences and for paid API keys."
  - q: "Have you tested these connections?"
    a: "One of them: on 26 December 2026 we connected Grok in the terminal, with a key, to the public demo, and it answered who was arriving and who owed money. We have not tested Codex, Antigravity, grok.com or signing in through the browser: those steps come from each company's official documentation."
  - q: "Can Grok or Codex change my Little Hotelier reservations?"
    a: "With Full access, yes: notes, check-in, prices and more, and the change happens as soon as the AI calls the tool. With Read-only, no. Refunding money, issuing invoices, creating payment links and filing the INE occupancy survey (for hotels in Spain) are blocked by default for any external AI."
  - q: "Is this an official Little Hotelier, Google, Grok or OpenAI integration?"
    a: "No. Hotelier Tools is an independent product with no link to any of those companies. It uses MCP, an open standard that those apps support for connecting other people's servers."
---

If your hotel runs on Little Hotelier, then yes, you can ask about your bookings from Codex, from Grok and from Antigravity, Google's tool that uses Gemini. The connection goes through Hotelier Tools: you give your AI the address `https://dashboard.hotelier.tools/api/mcp`, sign in and tick **Read-only**. The exception is the Gemini app, on your phone and at gemini.google.com: Google only lets you add your own servers in the United States, and in English.

You need that middle step because Little Hotelier doesn't offer an MCP server of its own (as of October 2026). If MCP sounds like a number plate, read [what an MCP server is](/blog/what-is-mcp-server-hotels) first and come back.

::callout{type="info" title="What we have checked and what we haven't"}
On 26 December 2026 we read the official documentation from Google, Grok and OpenAI and compared it with what our server supports. The same day we connected **Grok in the terminal, with a key,** to our public demo: we asked who was arriving and who owed money, and it answered in about 25 seconds. **We have not tested Codex, Antigravity, grok.com or signing in through the browser.** Menu names follow that documentation and may change.
::

## What changes at the front desk

Without a connection, you do the work. You open Little Hotelier, look at the arrivals, open each booking to see the balance and the room and, if you want the AI to help, copy the list and paste it into the chat. Ten minutes later someone books and your list is already history.

With the connection, the AI fetches that data itself when you ask. You export nothing and paste nothing, and the answer comes from Little Hotelier, with a few minutes' delay at most on the daily lists.

## Which AI should you use?

| App | Plan needed, according to its documentation | Does it ask before changing anything? |
|---|---|---|
| **Codex** (ChatGPT desktop app, terminal or editor) | Terminal and editor: Plus and above. Desktop app: Free and Go too, as it rolls out | Depends on how you set it up |
| **Grok** at grok.com | All users. In Business and Enterprise, an administrator adds it first | The connectors page doesn't say |
| **Grok** in the terminal | The MCP page doesn't say | By default, an automatic filter decides what gets through |
| **Antigravity** (Google) | Has free and paid plans. Spain is on its list of countries | Yes, by default |
| **Gemini CLI** | Business licences or paid keys | Yes, by default |
| **Gemini app** | United States, English and a personal account | Yes, according to Google |

Sources, checked on 26 December 2026: [Codex plans](https://learn.chatgpt.com/docs/pricing), [Grok connectors](https://docs.grok.com/grok/connectors), [Grok terminal permissions](https://docs.grok.com/build/features/permissions), [MCP in Antigravity](https://antigravity.google/docs/mcp), [Gemini CLI](https://github.com/google-gemini/gemini-cli) and [Gemini custom apps](https://support.google.com/gemini/answer/17209137?hl=en).

In short:

- **You already use Grok in the browser:** yours is the shortest road, one form and one address.
- **You already use the ChatGPT desktop app:** try Codex from its settings, no terminal needed.
- **You use Gemini or would rather stay with Google:** Antigravity, on your computer.
- **You don't mind which:** start with Claude or ChatGPT. Codex and Antigravity were built for programmers, and sometimes it shows.

## Before you start

### The server address

You need three things:

1. **Little Hotelier connected** in Hotelier Tools, on **Credentials** (`/credentials`).
2. **A login with API access.** By default the Owner, Administrator and Manager have it. Front desk doesn't.
3. **The server address**, the same for every app: `https://dashboard.hotelier.tools/api/mcp`

You'll also find it in the menu, under **API & MCP → MCP Setup** (`/developer/mcp-setup`). The MCP connection is in beta.

### Read-only access and expiry

The first time your AI connects, a Hotelier Tools page opens in the browser: **Authorize MCP access**. It is the most important screen in the whole process.

1. Sign in with your Hotelier Tools login.
2. If you have several properties, choose one under **Property**. Each connection works for one only.
3. Under **What it may do**, tick **Read-only**. Watch out: **Full access** is ticked to begin with.
4. Under **Expires after**, choose 30, 90, 180 or 365 days.
5. Press **Allow access**.

Why all the fuss about Read-only? Inside the Hotelier Tools dashboard, every change the AI proposes waits for your click. Outside the dashboard there is no such card: if Grok or Codex calls a tool that writes, it runs. The only brake is the question your own app asks you, and as the table shows, they don't all ask the same way.

Two details. Read-only limits this connection, not your Little Hotelier login. And it can't be changed later: if you want Full access one day, you create another connection.

### Sign in or use a key

Signing in through the browser is easiest. The other way is an API key: it helps when the app can't open or finish that window properly, and it's how we tested Grok.

1. Open **API & MCP → API Keys** (`/developer/api-keys`).
2. Under **Generate a new key**, type a name you'll recognise, such as `codex-front-desk`.
3. Tick **Read-only**, choose **Expires after** and press **Generate key**.
4. Copy it there and then: it isn't shown again. It starts with `htk_`.

Treat it like the hotel's master key. Don't paste it into a chat or send it by WhatsApp.

## How to connect Gemini to Little Hotelier

### Can you do it with the Gemini app?

Only if you're in the United States, so not from Spain or anywhere else in Europe. Google lets you add a "custom app" with the address of an MCP server, but [its help page](https://support.google.com/gemini/answer/17209137?hl=en) requires you to be in the United States, be over 18, sign in with a personal account (work accounts don't count) and have activity history switched on. It also only works in English.

If your hotel is in the United States, the route is gemini.google.com, **Settings → Connected Apps → Add a custom app**, then paste the address.

### Antigravity, step by step on your computer

[Antigravity](https://antigravity.google/docs/mcp) is Google's agent platform. It runs on Windows, macOS and Linux. Its mobile app isn't available in the European Economic Area, so do this on a computer.

1. In the sidebar, open **Plugins → Installed** and look for **MCP Servers**.
2. If you can't see that section, go to **Settings → General → Interface Layout** and choose **Software Engineering**. The **Knowledge Work** view hides it.
3. Press **Add MCP Server** (**+**), then **+ Custom**.
4. In **Server URL**, paste `https://dashboard.hotelier.tools/api/mcp` and press **Continue**.
5. Name it `hotelier-tools`, leave **OAuth client** on **Automatic** and press **Add**.
6. Press **Authenticate**. In the browser, tick **Read-only** and press **Allow access**.
7. Copy the code that appears and paste it into **Enter authorization code**. Be quick: our code lasts one minute. Press **Submit**.

By default, Antigravity asks your permission before using any tool from an MCP server. Leave it that way.

### Antigravity in the terminal

If you prefer the black window, the command is `agy`. With a key:

```bash [Terminal]
agy mcp add --type http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

To sign in without a key, remove the `-H "…"` part, open `agy`, type `/mcp`, choose the server and press **Authenticate**. If you save the key, it stays written in a file on your computer (`~/.gemini/config/mcp_config.json`). One more reason to make it read-only.

### Gemini CLI: business only

Plenty of guides still send you to Gemini CLI. Google [announced the change](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) in May 2026: since 18 June 2026 it no longer serves free accounts or Google AI Pro and Ultra. It carries on for Gemini Code Assist Standard and Enterprise licences and for paid API keys.

If that's you, the setup is in [Claude Code, Cursor, VS Code and Gemini CLI](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Don't copy that file as it is into Antigravity: Gemini CLI uses `httpUrl` and Antigravity uses `serverUrl`.

## How to connect Codex to Little Hotelier

Codex is OpenAI's agent. According to [its documentation](https://learn.chatgpt.com/docs/extend/mcp), the ChatGPT desktop app, the terminal and the editor extension share the same list of servers: set it up in one and it works in all three.

### In the desktop app

1. Open **Settings → MCP servers** and press **Add server**.
2. Type `hotelier-tools`, choose **Streamable HTTP** and paste `https://dashboard.hotelier.tools/api/mcp`.
3. Save and press **Restart**.
4. In the list, press **Authenticate**. On the Hotelier Tools page, tick **Read-only** and press **Allow access**.
5. In the text box, type `/mcp` to check that it's connected.

### In the terminal

```bash [Terminal]
codex mcp add hotelier-tools --url https://dashboard.hotelier.tools/api/mcp
codex mcp login hotelier-tools
```

The second command opens the browser: tick **Read-only** and press **Allow access**. If the sign-in never finishes, use a key. Store it in a variable called `HT_API_KEY` (on Windows, `setx HT_API_KEY "htk_YOUR_API_KEY"`; on macOS, `export HT_API_KEY="htk_YOUR_API_KEY"` inside `~/.zshrc`), open a new terminal and edit the config file:

```toml [~/.codex/config.toml]
[mcp_servers.hotelier-tools]
url = "https://dashboard.hotelier.tools/api/mcp"
bearer_token_env_var = "HT_API_KEY"
default_tools_approval_mode = "writes"
```

The last line makes Codex ask before using any tool that isn't marked as read-only. In Hotelier Tools, the tools that only read carry that mark.

## How to connect Grok to Little Hotelier

### At grok.com

[Grok's documentation](https://docs.grok.com/grok/connectors) says connectors are available to all users and that you can bring your own MCP server:

1. Go to [grok.com/connectors](https://grok.com/connectors).
2. Press **New Connector** and choose **Custom**.
3. Paste `https://dashboard.hotelier.tools/api/mcp` and complete the sign-in it asks for.
4. On the Hotelier Tools page, tick **Read-only** and press **Allow access**.

In Grok Business and Enterprise, [an administrator adds it first](https://docs.grok.com/grok/connector-management) with **+ Add Connector → Other**. Then each person connects their own account.

That page doesn't say whether Grok asks you before changing something on a server you've added yourself. Until you've checked for yourself, only connect it as **Read-only**.

### In the terminal

Grok also has a terminal version, [Grok Build](https://docs.grok.com/build/features/mcp-servers):

```bash [Terminal]
grok mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

The first time you use it, the browser opens so you can sign in. Tick **Read-only**, as before.

With a key, which is how we tested it, this is the command (make sure the key is read-only):

```bash [Terminal]
grok mcp add --transport http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

`grok mcp doctor hotelier-tools` tells you what's wrong, if anything is. The key is saved in `~/.grok/config.toml`, so don't share that file.

Here the default mode is automatic: a filter approves whatever it considers safe. To make it ask, put `permission_mode = "ask"` in the `[ui]` section of `~/.grok/config.toml`.

## Claude and ChatGPT

These two have their own guides, with every screen explained: [connect Claude to Little Hotelier](/blog/connect-claude-to-little-hotelier) and [connect ChatGPT to Little Hotelier](/blog/connect-chatgpt-to-little-hotelier). In ChatGPT, what you can do depends on your plan.

## Your first question

Start with something you already know the answer to. That way you check the connection and, while you're at it, whether the AI can count.

::prompt{label="Codex, Grok or Antigravity"}
Using Hotelier Tools, who is arriving tomorrow? Give me a table with guest, nights, room assigned and amount still to pay. Put anyone with something missing first, and tell me which date you checked.
::

A made-up example from Hostal Tres Limones, which doesn't exist either:

| Guest | Nights | Room | To pay |
|---|---|---|---|
| Kenji Tanaka | 3 | Not assigned | €186 |
| Sophie Laurent | 1 | 7 | €62 |
| Marta Ibáñez | 2 | 4 | €0 |

Marta is ready. Sophie owes €62. Kenji is missing both a room and his payment, and it's better to know that today than tomorrow with his suitcase at the desk. That's €248 to collect in total.

The AI tells you, but it doesn't assign the room: it has no tool for that. You do it in Little Hotelier. The first few times, compare the table with **Daily lists** (`/daily`).

Once it works, there are more questions in [25 prompts for a day at the front desk](/blog/ai-prompts-little-hotelier-recipes).

## What an external AI can and can't do

With **Read-only** it sees what you see: bookings, balances, invoices, prices, issues. It changes nothing.

With **Full access** it can, among other things, add internal notes, check guests in or out and write prices to Little Hotelier. Before you go there, read [how to set up Little Hotelier with your AI](/blog/configure-little-hotelier-with-ai).

In neither case can it refund money, issue or resend an invoice, create a payment link, invite someone to the team or file the INE survey (the official occupancy survey, for hotels in Spain). These are blocked by default for any external AI.

### Where does your guest data go?

To the company behind the AI you use. Names, dates and amounts become part of the conversation and are processed by Google, Grok or OpenAI under the terms of your plan. Check whether your plan uses conversations to train models and switch that off if you can. Your hotel is still responsible for that data, so only ask for what you need.

## If it won't connect

| What you see | Likely cause | What to do |
|---|---|---|
| Error 401 | Access has expired or been revoked, or the key was copied wrongly | Connect again or generate another key |
| "No Little Hotelier credentials configured" | Little Hotelier isn't connected yet | Connect it on **Credentials** (`/credentials`) |
| Error 403 `api_access_not_allowed` | Your role has no API access | Ask the owner for it |
| Error 403 `permission_denied` | Your role lacks the permission for that particular thing | Ask the owner for it |
| Error 423 `lh_frozen` | Little Hotelier sign-in is paused after failed attempts | Check the username and password on **Credentials** before trying again |
| `key_read_only` | The AI tried to change something with Read-only access | Nothing: it worked |
| Antigravity rejects the code | More than a minute went by | Press **Authenticate** and paste it faster |
| Antigravity won't accept `httpUrl` | You copied the Gemini CLI setup | Change it to `serverUrl` |
| Sign-in never finishes | The app and the browser aren't getting along | Use a read-only key |

To cut off access, open **API & MCP → API Keys** and press **Revoke** under **Active keys**. Whatever the AI has already read stays in that conversation.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by Little Hotelier, SiteMinder, Google, Grok or OpenAI. It connects using your own property's Little Hotelier login.
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- **Codex** and **Grok** accept your own MCP server, with a sign-in or a key. The address is `https://dashboard.hotelier.tools/api/mcp`.
- With **Google**, the route outside the United States is **Antigravity** (Spain is on its list of countries; check yours). The Gemini app only allows it in the United States, and Gemini CLI is now for businesses and paid keys.
- We have tested Grok in the terminal, with a key, against the demo. The other steps come from the official documentation, checked on 26 December 2026.
- Tick **Read-only** when you authorise: outside the dashboard, Hotelier Tools doesn't ask you to confirm changes. If your app doesn't ask either, they just happen.
- First question: who arrives tomorrow, who owes money and who has no room.
