---
title: "Set up Little Hotelier with your AI: what it can change and what you do yourself"
seoTitle: "Configure Little Hotelier with AI: what it can change"
description: "Which Little Hotelier settings an AI such as Claude or ChatGPT can change, which it never touches and how to ask safely, step by step."
date: 2026-12-28
category: ai
tags: [ai, little hotelier, setup, mcp, pricing, channels]
keywords: [configure little hotelier with ai, little hotelier chatgpt setup, little hotelier claude, change little hotelier prices with ai, close arrivals on booking.com little hotelier, little hotelier settings, automate little hotelier]
feature: api-mcp
demoPath: /price-recommendations
cover: /images/blog/demo/en/price-recommendations-apply-dialog.webp
coverAlt: "The Apply to Little Hotelier window in the Hotelier Tools demo: three nights of the Doble Estándar room with the current and new price, and a warning that there is no automatic undo"
faq:
  - q: "Can ChatGPT set up Little Hotelier?"
    a: "In part. Connected through Hotelier Tools, it can read your prices, restrictions and descriptions, and change some of them if you give it full access. Depending on your OpenAI plan, it may only let you read. Creating rooms, rates or taxes is still done in Little Hotelier."
  - q: "Can the AI change something without asking me?"
    a: "It depends where you use it. In the AI Chat in Hotelier Tools, every change waits until you press 'Confirm and run'. With your own AI there is no such card: if it calls a tool that writes, the change is made. That's why it's wise to connect it as Read-only."
  - q: "Can it create new room types or rates?"
    a: "No. Nor does it touch taxes, beds, photos, users or channel connections. You do all of that in Little Hotelier."
  - q: "Can a price change be undone?"
    a: "There is no automatic undo. Note the old price, or ask the AI to show it to you first, and type it in again if need be. Every applied price is listed in History & outcomes."
  - q: "Do descriptions changed by the AI show on my booking page?"
    a: "Not by default. They are saved in Hotelier Tools. For people booking to read them, you copy and paste them into Little Hotelier."
  - q: "Is this an official Little Hotelier feature?"
    a: "No. Hotelier Tools is an independent product that connects using your own hotel's login. It is not affiliated with SiteMinder or Little Hotelier."
---

If your hotel or guesthouse uses Little Hotelier, you can change part of its setup from an AI such as Claude or ChatGPT, by connecting it through Hotelier Tools. Prices and arrival or departure closures reach Little Hotelier straight away, single-channel closures go to its channel manager, and descriptions stay in Hotelier Tools until you paste them in.

The rest is up to you: creating rooms, rates and taxes, or connecting channels. This guide separates the two, so you don't assume a change has happened when it never left your screen.

## The short answer

- **Goes through straight away:** the price for particular nights, and opening or closing arrivals and departures.
- **Goes to the channel manager (SiteMinder):** stopping sales, arrivals or departures on one channel, such as Booking.com.
- **Stays in Hotelier Tools:** pricing rules, descriptions, translations and room details.
- **The AI doesn't do it:** rooms, rates, taxes, photos, users and channel connections.

## The problem: three decisions and several menus

The town festival is coming. You want to raise the price of the double on Friday and Saturday, stop anyone arriving on Saturday for a single night and close Sunday arrivals on Booking.com only. That's three decisions you can make in a minute, coffee in hand.

Then you have to find them in the menus. Prices and arrivals for all channels are in one place; the Booking.com closure is in another.

For a single night, doing it by hand is fine. The AI starts to pay off when the change covers several nights, several rooms and one channel that's treated differently.

## Where to change each setting by hand in Little Hotelier

Here is the map, with other settings you might also ask an AI about:

| What you want to change | Where it is in Little Hotelier |
|---|---|
| Prices, minimum stay, arrivals and departures | **Front Desk > Inventory**, night by night or with **Bulk Update** ([guide](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid)) |
| Stop sales on one channel only | **Channel Manager > Inventory**, the rate's **Channels** button and **Stop Sell** ([guide](https://helpcentre.littlehotelier.com/en/articles/8673615-add-or-remove-stop-sells-for-specific-channels)) |
| Close arrivals on one channel only | **Channel Manager > Inventory**, if your account lets you edit them. The guide in the row above only covers sales |
| Rooms and their details | **Front Desk > Setup > Property & Room Settings > Rooms & Rates** ([guide](https://helpcentre.littlehotelier.com/en/articles/8851270-create-edit-or-delete-room-types-in-front-desk)) |
| Booking page wording and languages | **Direct Booking > Setup > Property** ([guide](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations)) |
| Promo codes | **Direct Booking > Setup > Promotion Codes** ([guide](https://helpcentre.littlehotelier.com/en/articles/8673900-set-up-and-manage-promotion-codes)) |

**Channel Manager** and **Direct Booking** open from **My Apps**. The guides are the official ones, and menus can differ a little depending on your account.

## What your AI can change and how far it goes

This is the table to keep handy:

| What you ask for | Does it reach Little Hotelier? | What you should know |
|---|---|---|
| Write the price for some nights | **Yes, straight away** | Up to 200 individual nights per request. It doesn't change the price of a derived rate, such as a non-refundable calculated from another one |
| Open or close arrivals and departures | **Yes, straight away** | Derived rates open or close along with the room. If it couldn't read that night beforehand, it refuses to change it |
| Change the minimum stay | **Yes, if you manage it here** | You need to switch on **Manage minimum stay** in **Arrivals, departures & stays** |
| Stop or reopen sales on a channel | **Goes to SiteMinder** | Up to 180 days per request. Needs channel manager access |
| Close arrivals or departures on a channel | **Goes to SiteMinder** | Hostelworld doesn't support it. Afterwards each night is read again to see whether it changed |
| Save a fixed price for a night | **Not yet** | It's a rule. It gets there when you recalculate and apply the prices |
| Change pricing rules or competitors | **No** | It changes future calculations, not today's prices |
| Descriptions, translations, room details | **No** | They're saved in Hotelier Tools. You move them over by copy and paste |
| Create or pause promo codes | **Don't count on it** | We haven't tested it for real. Do it by hand, in **Promotion Codes** |

SiteMinder is the company behind Little Hotelier, and its channel manager is the **Channel Manager** you open from your account. If CTA, CTD and Stop Sell blur into one, they're explained in [how to close arrivals, departures and sales](/blog/little-hotelier-cta-ctd-stop-sell).

### Calculating a price isn't applying it

It's easy to get muddled here, because there are three separate steps:

1. **The rule** says what you want. For example, "the Double at €95 on 4 June".
2. **The calculation** turns your rules into a recommended price for each night.
3. **Applying** writes that price into Little Hotelier.

The AI can do all three, but one doesn't drag the next along with it. If it says "saved", ask where.

::screenshot{src="/images/blog/demo/en/pricing-settings-arrivals-departures-stays.webp" alt="Arrivals, departures & stays page in the Hotelier Tools demo, with the No arrivals rule, the days of the week, a field for specific dates and the text warning that nothing here writes to Little Hotelier" caption="A rules page. What you save here changes future proposals, and nothing is written to Little Hotelier until you apply." path="/pricing/settings/restrictions"}
::

### Descriptions don't reach your booking page by themselves

Your AI can fix or translate a description and save it in Hotelier Tools. From then on, the AI that drafts guest replies uses it, but your booking page stays as it was. Direct publishing to Little Hotelier is off to begin with and we haven't tested it for real. The full steps are in [how to translate your hotel's description](/blog/translate-property-description-little-hotelier).

## What it can't change

**Done in Little Hotelier:**

- creating room types, rates or extras
- taxes, beds, photos, users and channel connections
- cancelling a booking, changing its dates or marking someone as a no-show

There are no tools made for any of this. But with **Full access**, your AI also sees some technical tools that don't check what you send them. If you want to be sure it won't touch a booking, use **Read-only**.

**Can't be written channel by channel:** price and minimum stay. Each channel's price comes from your Little Hotelier rate plus that channel's rule. If you want to move Booking.com, you move the rate or the rule.

**Decided by a person in Hotelier Tools:** switching on the pricing **Autopilot** or opening the **Guest portal**.

**Blocked by default for an external AI:** refunding money, issuing or resending an invoice, creating a payment link, filing the INE survey (the official occupancy survey, for hotels in Spain), inviting someone to the team and replying to a guest from the inbox.

## Your own AI or the AI Chat in Hotelier Tools?

There are two ways in, and they behave differently exactly where it matters most:

| | Your own AI (Claude, ChatGPT…) | **AI Chat** (`/chat`), in beta |
|---|---|---|
| Before a change | Depends on your app. If it calls a tool that writes, it runs | A **Confirmation needed** card appears and nothing happens until **Confirm and run** |
| Refunding money or issuing invoices | Blocked by default | With a card |
| Who supplies the AI | Your Claude or ChatGPT account | Hotelier Tools, if AI is switched on in the dashboard. It uses your AI credit |

If a machine touching your prices makes you nervous, use the AI Chat to change things and your own AI to ask questions.

## Permissions: Read-only or Full access

When you connect your AI, **Authorize MCP access** opens. There are two decisions to make there:

- **What it may do.** **Full access** is ticked to begin with. Change it to **Read-only** to start: it sees what your role sees and changes nothing.
- **Expires after.** 30, 90, 180 or 365 days. It doesn't renew itself.

The permission can't be changed afterwards. To switch from one to the other, you connect again.

::callout{type="warning" title="What Full access means"}
With it, your AI can create bookings, change prices, stop sales, stop scheduled tasks or change the saved Little Hotelier password, always within what your role allows. A proposal written in the chat is a healthy habit, not a lock. The lock is **Read-only**.
::

By default, the Owner, Administrator and Manager can connect an AI. Front desk can't, unless you give it that permission. The roles are set out in [who can do what in your team](/blog/team-roles-permissions-little-hotelier).

One more thing: **Read-only** limits the connection with Hotelier Tools. Your Little Hotelier login can still change everything inside Little Hotelier.

## How to do it, step by step

### 1. Connect your AI as Read-only

You need Little Hotelier connected on **Credentials** (`/credentials`). The server address is under **API & MCP > MCP Setup** (`/developer/mcp-setup`):

`https://dashboard.hotelier.tools/api/mcp`

The steps for each app are in its guide: [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) or [Gemini, Grok and Codex](/blog/connect-gemini-grok-codex-to-little-hotelier).

### 2. Ask for a proposal first

Give the room, the dates with the year, the channel and what you don't want touched. "Put the weekend up" can mean lots of things; "the Double, nights of 4 and 5 June 2027, to €95" can only mean one.

### 3. Choose who applies the change

- **You**, in **Price config** (`/price-recommendations`), with the proposal in front of you.
- **The AI Chat**, with its confirmation card.
- **Your AI**, with a new **Full access** connection that expires after 30 days. In Claude, open the connector, go to **Permissions** and set the tools that write to **Always ask**. This option is rolling out gradually to paid plans, so you may not have it yet ([Claude help](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

### 4. Test with a night a long way off

One room, one night, several months away. If something goes wrong, you have time to fix it before anyone books it.

### 5. Check and close

Look at the result in Little Hotelier. If you created a **Full access** connection, cut it off when you've finished, under **API & MCP > API Keys** (`/developer/api-keys`), with **Revoke**. The **Read-only** one can stay.

## Example: festival weekend at Hostal Las Tinajas

Hostal Las Tinajas is made up, along with its twelve rooms and its owner, Marta. The festival runs from Friday 4 to Sunday 6 June 2027. With her AI on **Read-only**, she types:

::prompt{label="Your AI, on Read-only"}
Using Hotelier Tools, look at the Double for the nights of 4, 5 and 6 June 2027. I want €95 on Friday and Saturday, no arrivals on Saturday, and no arrivals on Sunday on Booking.com only. Make me a table of what's there now, what would change and where each thing gets written. Don't change anything.
::

The table she gets:

| Night | Now | Proposal | Where it's written |
|---|---|---|---|
| Friday 4 | €78, arrivals open | €95 | Little Hotelier |
| Saturday 5 | €82, arrivals open | €95, no arrivals | Little Hotelier |
| Sunday 6 | €70, arrivals open | €70, no arrivals on Booking.com | SiteMinder |

Marta spots two things. First, closing Saturday arrivals in Little Hotelier isn't just for Booking.com: it also applies to her website and the other channels that support that closure. She's happy with that: anyone arriving on Friday can stay both nights. Second, her non-refundable rate isn't in the table. It's derived: its price is calculated from the Double, and the Saturday closure affects it too.

She keeps the table with the old prices, in case she wants to go back. Then she applies the prices and arrivals in the AI Chat, checks the card and confirms. She asks for the Booking.com closure separately, so she can check each thing where it belongs.

::callout{type="tip" title="Is your autopilot switched on?"}
A price written by hand can move at the next calculation. If you want it to stay put, ask for it to be saved as a fixed price for those nights too, and for the closures to be kept as you set them. You'll see the fixed price under **Pricing settings > Date rules** (`/pricing/settings/dates`).
::

## Five prompts to copy

Change what's in square brackets. The first four only read. The fifth really does change something: it needs **Full access** or the AI Chat.

::prompt{label="1. Nights that can't sell"}
Using Hotelier Tools, tell me which nights in the next 30 days can't be booked for each room and why: no price, no arrivals, no departures or not read.
::

::prompt{label="2. Rules in plain English"}
Explain my pricing rules as if I'd just started at the hotel, and tell me why [room] has that recommended price for the night of [date with year].
::

::prompt{label="3. Descriptions that contradict each other"}
Read my property description, the room descriptions and my policies. Is there anything that contradicts itself on times, parking, breakfast, beds or pets? Make me a list and don't change anything.
::

::prompt{label="4. What has changed"}
Show me the prices written to Little Hotelier in the last 7 days, with the old value, the new one and the reason.
::

::prompt{label="5. One channel only"}
I want to close arrivals on Booking.com for the night of [date with year] for [room]. First show me how it looks now and wait until I say yes. Don't touch other channels or other dates. When you've finished, tell me what really changed and what didn't.
::

There are more everyday ideas in [prompts for using Little Hotelier with AI](/blog/ai-prompts-little-hotelier-recipes).

## How to check the change reached Little Hotelier

"Done" from the AI isn't enough. Look here:

| What you changed | Where to look |
|---|---|
| Price, arrivals, departures, minimum stay | **Front Desk > Inventory** in Little Hotelier |
| A channel's sales or arrivals | **Channel Manager > Inventory** in Little Hotelier |
| Every applied price, with date and reason | **History & outcomes** (`/pricing-log`) in Hotelier Tools |
| Descriptions | Your booking page, after you've pasted them |

When the AI applies prices, an email with the changes also goes to your report recipients, unless you ask it not to send it. If you apply them yourself from the page, tick **Send me an email with these changes** first.

## Limits

- The connection with your AI and the AI Chat are in **beta**. The pricing part is in **alpha**.
- An AI can misread a date or a room. Read the table before you say yes.
- There is no automatic undo.
- What your AI reads passes to the company that provides it. It doesn't need guest names to set things up, so don't ask for them.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder, Little Hotelier, Anthropic or OpenAI. It connects using your own hotel's Little Hotelier login.
::

::demo-cta{path="/price-recommendations"}
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- An AI can change prices for particular nights, arrivals and departures in Little Hotelier. Channel closures go to SiteMinder.
- Pricing rules and descriptions stay in Hotelier Tools until you apply or paste them.
- Rooms, rates, taxes, photos and connections are still yours to change.
- Start on **Read-only**, ask for a before-and-after table and test with a night a long way off.
- Always check in **Inventory**. If it isn't there, it hasn't arrived.
