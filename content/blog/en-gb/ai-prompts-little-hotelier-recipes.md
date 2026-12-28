---
title: "A day at the front desk with AI and Little Hotelier: 25 prompts ready to copy"
seoTitle: "25 AI prompts for Little Hotelier operations (2027)"
description: "Copy-ready AI prompts for Little Hotelier: arrivals, payments, invoices and prices with Claude or ChatGPT, plus what they can and can't change."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ai, prompts, mcp, claude, chatgpt, little hotelier, front desk, operations, revenue]
keywords: [little hotelier prompts, ai prompts hotel front desk, claude prompts hotel management, chatgpt hotel prompts, hotel ai prompt examples, little hotelier ai assistant questions, hotel operations prompts mcp, run little hotelier with ai, hotel revenue prompts ai]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Start screen of the AI assistant in Hotelier Tools with suggested questions: current prices, today's reservations, this week's reservations, find a reservation and conversations that need a reply"
faq:
  - q: "Do these prompts change anything in Little Hotelier?"
    a: "No. All 25 ask for information, a draft or a proposal. But if you give your AI Full access and ask it for a change, the tool runs as soon as the AI calls it: outside the Hotelier Tools dashboard there is no approval card from us. Connect it as Read-only and it can't change anything."
  - q: "Which AI app do I need?"
    a: "Any app that lets you add your own MCP server and connect it to Hotelier Tools. We have step-by-step guides for Claude and ChatGPT, and another for Codex, Grok and Antigravity based on their official documentation. What each one can do depends on your plan with that provider."
  - q: "Why doesn't the answer match the dashboard?"
    a: "Nearly always because of the dates or filters. Ask the AI to tell you which dates and filters it used, and compare the same thing in the dashboard before you trust the figure."
  - q: "Can the AI send an invoice or refund money?"
    a: "Not from an external AI such as Claude or ChatGPT. Issuing and resending invoices, refunding money, creating payment links, replying to a guest from the inbox and filing the INE occupancy report (for hotels in Spain) are blocked by default. A person does those, in the dashboard or in Little Hotelier."
  - q: "Can my receptionist use these prompts?"
    a: "By default, only the Owner, Administrator and Manager can connect an external AI. The Front desk role has no API access. The AI never sees or does more than the person who connected it."
---

If your hotel, guesthouse or B&B runs on Little Hotelier, you can ask Claude, ChatGPT or another AI who is arriving today, who owes money and which invoice is stuck, and it will answer from your own Little Hotelier data. To do that you connect the AI to Hotelier Tools, an independent dashboard for Little Hotelier properties, and type sentences like the ones on this page.

Here is a full day at the front desk, 25 prompts to copy and a clear list of what the AI can and can't change. A "prompt" is the sentence you type to it. That's the whole mystery.

## The problem: the answer exists, but you have to go and fetch it

It's eight o'clock, two people are at the desk and someone on the phone wants to know if their room is ready. It's all in Little Hotelier. By hand, you open the day's arrivals, go into each booking and check the room, the balance and the invoice details. With three arrivals that's fine. With fourteen, it gets rushed.

You could also copy the arrivals list into ChatGPT every morning, but then you're the office junior. Connect it, and the AI reads the data itself while you just ask.

## Start with Read-only

Before the first prompt you need to connect your AI. Follow the guide for yours:

- [Connect Claude to Little Hotelier](/blog/connect-claude-to-little-hotelier)
- [Connect ChatGPT to Little Hotelier](/blog/connect-chatgpt-to-little-hotelier)
- [Connect Gemini, Grok or Codex to Little Hotelier](/blog/connect-gemini-grok-codex-to-little-hotelier)
- [Claude Code, Cursor and VS Code](/blog/little-hotelier-mcp-claude-code-cursor-vscode), if you're at home in a terminal

When you sign in, all of them bring you to the same Hotelier Tools page, **Authorize MCP access**. That is where you decide (with an API key, you make the same choices when you generate it):

1. Under **What it may do**, tick **Read-only**. **Full access** is ticked to begin with.
2. Under **Expires after**, choose 30, 90, 180 or 365 days.
3. Press **Allow access**.

With Read-only, the AI sees what your role sees and changes nothing. The 25 prompts below are written to be used that way. Once you've spent a while checking its answers, decide whether you need more. This choice can't be edited later: to move to Full access you create another connection, and you cut off the old one under **API & MCP → API Keys** (`/developer/api-keys`) with **Revoke**.

Connecting an external AI is in beta.

## A day at the front desk with your AI

The names and amounts in the examples are invented.

### Morning: the arrivals

::prompt{label="8:00"}
Using Hotelier Tools, go through today's arrivals. Tell me first who has no room assigned, who owes money and who is missing a detail for the invoice. Finish with how many arrivals are all in order.
::

A useful answer looks something like this, from an imaginary guesthouse with eight arrivals:

| What's missing | Who | What you do |
|---|---|---|
| Room | Chloé Martin, 2 nights | Assign it in Little Hotelier |
| €94 payment | Andrés Molina, 1 night | Take it on arrival |
| Company tax number (NIF, in Spain) | Lucía Ferrer, 3 nights | Ask for it at check-in |
| Nothing | The other 5 arrivals | Have breakfast |

Three things to sort out instead of eight bookings to open. The first few times, compare it with **Daily lists** (`/daily`).

### Midday: departures and invoices

::prompt{label="12:00"}
Which of today's departures have a balance to pay? And which can't be invoiced yet? For each one, tell me the exact detail that's missing.
::

The AI tells you what's missing. It can't issue the invoice: you do that in Little Hotelier or in **Invoice Download** (`/invoices`).

If Lucía gives you her company details, ask it to compare them with what's already there:

::prompt{label="Company details"}
For booking BDC-1234567890, compare the current invoice details with these: Reformas Arce, S. L., NIF B00000000, calle del Ejemplo 5, 28000 Madrid. Write out the current value and the new one for each here. Don't change anything.
::

With Read-only, the AI writes it out in the chat and you enter the details in the booking. With Full access, it can enter them when you ask.

### Afternoon: messages and prices

::prompt{label="17:00"}
Which guest conversations are unread? Put the ones from people arriving today or tomorrow first. Summarise each in one line and draft a short reply in their language. Don't send anything.
::

For this you need your mailbox connected to the **Inbox** (`/messaging`), which is in alpha. You check the reply and send it yourself from there.

::prompt{label="On the phone"}
How much is a double room for 2 people on our website from 12 to 14 February 2027?
::

This is the price a guest would pay on your Little Hotelier direct booking page, so you need to have that switched on. If the AI can't read it, it should say so: don't accept a "roughly".

### Evening: the handover

::prompt{label="22:00"}
Give me the handover in under 150 words: who was due today and still isn't checked in, which rooms check out tomorrow and who arrives tomorrow with something outstanding. Tell me the dates you checked.
::

The first part is the most valuable. A guest who is already asleep in room 12, but hasn't arrived according to Little Hotelier, causes trouble the next day. We explain it in [what happens if you forget to check a guest in](/blog/forgotten-check-in-little-hotelier).

::screenshot{src="/images/blog/demo/en/ai-chat-arrivals-this-week.webp" alt="AI assistant in the Hotelier Tools dashboard with the question Which bookings arrive this week? and a list of reservations showing guest name, dates, status and whether each one is paid or pending" caption="This is the dashboard's AI Chat, with a prepared answer and invented demo data. Your external AI will show it in its own style." path="/chat"}
::

## What it can change and what it can't

This applies to an external AI: Claude, ChatGPT, Codex, Grok or whichever you use.

| | With Read-only | With Full access |
|---|---|---|
| Read bookings, balances, invoices, prices and issues | Yes | Yes |
| Write out in the chat what it would change in a booking, with the current and new value | Yes, as text | Yes |
| Add internal notes to a booking | No | Yes |
| Confirm, check in or check out | No | Yes |
| Add a company, tax number or address to a booking | No | Yes |
| Create a booking | No | Yes |
| Write prices to Little Hotelier | No | Yes |
| Stop sales on a channel, with the channel manager connected | No | Yes |

**Blocked by default for any external AI:** refunding money, issuing or resending an invoice, creating a payment link, replying to a guest from the inbox, filing the INE report (the official occupancy survey, for hotels in Spain) and inviting someone to the team.

**Always do these in Little Hotelier, because there is no tool made for them:** cancelling, marking a no-show, changing dates, assigning a room to an existing booking and changing the guest's email or phone number. Don't mistake that for a lock: with Full access, your AI also sees technical tools that don't check what you send them. The lock is Read-only.

::callout{type="warning" title="With Full access, we don't ask a second time"}
In the dashboard's **AI Chat** (beta), every change appears on a card, **Confirmation needed**, and waits until you press **Confirm and run**. Outside the dashboard that card doesn't exist: if your AI calls a tool that writes, it runs. Leave your own app's approval switched on. And remember that some changes end up as an email to the guest later on, such as adding them to the waiting list or to the [invoice at check-out](/blog/send-invoice-to-guest-at-checkout).
::

Want it to change settings, prices or texts? That deserves its own guide: [set up Little Hotelier with your AI](/blog/configure-little-hotelier-with-ai).

## The 25 prompts, by topic

A good prompt says three things: the dates, what you want to see and what it mustn't do. Under each one is what's worth checking. Some only answer if you use that part of Hotelier Tools: competitor prices, received invoices, automated checks, reporting, payment links or channel closures.

### Front desk

1. **Arrivals with problems.** "List tomorrow's arrivals. For each, tell me if a room is assigned and if anything is still to pay. Put the problems first."
   *Check: the date in the answer is tomorrow's.*

2. **Getting ready for check-in.** "Which arrivals in the next 3 days have no room or are missing their ID document? Name and date."
   *Check: it only knows what's recorded on the booking.*

3. **Late arrivals.** "Who arrives after 20:00 today, going by the time they gave? One line per booking."
   *Check: if the guest gave no time, they won't be on the list.*

4. **Who owes money.** "Which bookings checking out in the next 7 days have a balance to pay? Add up the total."
   *Check: it's the balance in Little Hotelier, not the one at your bank.*

5. **A reminder, not sent.** "For the three bookings with the biggest balance, draft a friendly reminder in each guest's language. Don't send anything."
   *Check: amount and name before you copy it.*

### Availability and sales

6. **Free dates.** "Show me how many rooms of each type are left from 3 to 7 March 2027. Room types as rows, nights as columns."
   *Check: compare it with the Little Hotelier calendar.*

7. **Gap nights.** "Which single nights are free between two full nights in the next 30 days? By room type."
   *Check: look at the minimum stay before you open them.*

8. **Closed channels.** "Which channels have sales stopped in the next 14 days? Room type, channel and nights."
   *Check: this needs channel manager access connected.*

### Prices and revenue

9. **Compare with competitors.** "Compare our prices for the next 14 nights with the competitor prices you have saved. Tell me when each one was read, too."
   *Check: these aren't live prices, only the last reading.*

10. **Recommendations to review.** "Show me the recommended prices for the next 14 nights with the reason for each change. Don't apply anything."
    *Check: they need to have been calculated in the dashboard first.*

11. **The week in brief.** "Summarise last week's stays by room type: nights, room revenue and average per night."
    *Check: you need to press **Start building** in **Reporting** (`/reporting`) first. The figures haven't yet been verified against Little Hotelier's reports, so compare one room type with your accounts.*

### Bookings

12. **Preparing a change.** "Read the notes on booking BDC-1234567890 and write out how they'd look if I add: arriving with a small dog. Show me before and after, and don't change anything."
    *Check: that it's the right booking.*

13. **Finding someone.** "Find Ana Pérez's booking arriving in February. If there's more than one, show me all of them with dates."
    *Check: identify it by dates, not just the name.*

14. **Cancellation terms.** "According to the saved details for our property, what are our cancellation terms? Quote them word for word and tell me if the field is empty."
    *Check: these are the general ones; a particular rate may have others.*

### Invoices and accounts

15. **Stays without an invoice.** "Which stays ended last week and have no invoice? What is each one missing before it can be issued?"
    *Check: bookings from OTAs appear on the list even if they already have an invoice, and so do ones invoiced by hand in Little Hotelier. Look at each one before you issue anything.*

16. **Summary for the accountant.** "Give me the number and total of invoices for last quarter, month by month."
    *Check: it counts the ones generated with Hotelier Tools, by check-out date. For the ZIP, see [how to download a quarter's invoices](/blog/download-all-little-hotelier-invoices).*

17. **Supplier invoices.** "Which of this month's supplier invoices are waiting for review? Supplier, amount and date."
    *Check: first, any with a warning about a changed IBAN.*

### Mail and admin

18. **Hotel mail.** "Show me the messages that have reached our Hotelier Tools invoice address in the last 3 days, by sender. Warn me if any subject line mentions changing a bank account."
    *Check: call the supplier on the number you've always used.*

19. **Open issues.** "Which issues from the automated checks are still open? Start with the newest and tell me what's missing on each."
    *Check: only the checks you have switched on appear.*

20. **Payment links.** "Of tomorrow's arrivals with a balance to pay, which already have a payment link and which don't?"
    *Check: it looks booking by booking, so ask about a few days only. You create the link yourself; an external AI can't.*

### Team and planning

21. **Shift handover.** "Write me a handover for tonight: arrivals, departures, open issues and unpaid balances. 150 words at most."
    *Check: a glance at the dashboard before you go.*

22. **Housekeeping list.** "Two columns: rooms checking out today and rooms checking in tomorrow."
    *Check: rooms get moved during the day.*

23. **Extra beds.** "Which arrivals in the next 7 days need an extra bed or a cot?"
    *Check: confirm with the guest before you set it up.*

### So you can trust the answer

24. **Ask for the method.** "Tell me which tools you used, which dates and which filters. Then give me the answer."
    *Use it whenever money is involved.*

25. **Ask for the doubts.** "Which part of this answer isn't certain? What information couldn't you find?"
    *Use it when a figure looks too neat.*

## Limits worth knowing

- **The AI can be wrong.** Check anything you're about to charge, invoice or send as a reply.
- **It reads what's there.** If something is missing from Little Hotelier, the AI doesn't know it.
- **Data goes out to your AI.** Names, dates and amounts pass to the company behind the AI you use, and your hotel is still responsible for them. Ask only for what you need.
- **Your AI plan matters.** In ChatGPT, for example, what you can do depends on the plan you have.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by Little Hotelier, SiteMinder or any of the AI companies we mention. It connects using your own property's Little Hotelier login.
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Connect your AI to Hotelier Tools and tick **Read-only**. The 25 prompts are written for that.
- Start with four questions a day: arrivals, departures, messages and handover.
- Always write the dates, and ask it to tell you which ones it used.
- With **Full access**, a change happens as soon as the AI asks for it. Money, invoices and messages to guests are still your job.
- Not sure whether you want MCP, the API or the dashboard? See [the ways to control Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code).
