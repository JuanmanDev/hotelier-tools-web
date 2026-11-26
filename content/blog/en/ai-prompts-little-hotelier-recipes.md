---
title: "Prompts that work with Little Hotelier AI assistants: 25 recipes for the front desk, housekeeping, revenue and accounting"
seoTitle: "25 AI Prompts for Little Hotelier Operations (2026)"
description: "25 copy-ready prompts for Claude or ChatGPT connected to Hotelier Tools: arrivals, payments, availability, prices, invoices and mail, each with what to check."
date: 2026-11-26
category: ai
tags: [ai, prompts, mcp, claude, chatgpt, little hotelier, front desk, operations, revenue]
keywords: [little hotelier prompts, ai prompts hotel front desk, claude prompts hotel management, chatgpt hotel prompts, hotel ai prompt examples, little hotelier ai assistant questions, hotel operations prompts mcp, hotel revenue prompts ai]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Hotelier Tools AI assistant chat start screen with suggested questions about arrivals, payments and availability"
faq:
  - q: "Do these prompts change anything in Little Hotelier?"
    a: "Most do not. They ask for information. The prompts marked as proposals ask the assistant to show a change first. Any prompt that applies a change needs you to confirm it, and some tools run without a card outside the dashboard."
  - q: "Which AI app works best with these prompts?"
    a: "Any MCP client that lists the Hotelier Tools tools: Claude, ChatGPT, Cursor or VS Code. The results depend on which tools your key allows, so check the permissions first."
  - q: "Why do my answers differ from the dashboard?"
    a: "The assistant reads through tools with date windows and filters. Ask it to state the dates and filters it used, then compare the same window in the dashboard before you trust the number."
  - q: "Can I save these prompts?"
    a: "Yes. Save the ones you use often in your AI app, and keep the wording that gave you a clear answer. Add the date window to the prompt, since 'this week' can mean different things to different tools."
  - q: "Should a guest ever see these prompts?"
    a: "No. These are for staff. A guest-facing assistant needs its own design, with fewer tools and clear limits. See the WebMCP and REST guides for that."
---

A good prompt for a hotel assistant does three things: names the date window, names the output you want and names what to do if the answer is unclear. The recipes below follow that pattern. Each one says which kind of tool it uses and what to check before you act on the answer.

Connect your assistant first, using [the MCP setup guide](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Read [the tools list](/blog/hotelier-tools-mcp-tools-list) to see what each kind of tool can do.

## Front desk

1. **Arrivals with issues.** "List arrivals for tomorrow. For each one, say whether a room is assigned and whether a payment is still pending. Put the problems first."
   *Tools: read. Check: the date window in your answer matches the dashboard.*

2. **Check-in readiness.** "Which arrivals in the next 3 days have no room assigned or are missing an ID document? Give the guest name and the date."
   *Tools: read. Check: missing ID checks depend on what the guest register holds.*

3. **Late arrivals.** "Who checks in today after 20:00, based on the reservation data? Summarise their room types in one line each."
   *Tools: read. Check: arrival times are only as good as what the booking holds.*

4. **Guests who still owe money.** "Which reservations checking out in the next 7 days have an unpaid balance? Total the amount."
   *Tools: read. Check: the total uses the amounts the assistant can see, not your bank.*

5. **Draft a reminder, do not send it.** "For the three reservations with an unpaid balance, draft a polite reminder in English. Do not send anything."
   *Tools: none beyond reading. Check: you send it yourself.*

## Availability and sales

6. **Free dates.** "Check availability for each room type from 3 to 7 March. Show a table with the room types as rows and the nights as columns."
   *Tools: read (`check_availability`). Check: the table matches the calendar.*

7. **Gap nights.** "Which single nights in the next 30 days are free for every room type? These are the gaps to fill with a promotion."
   *Tools: read. Check: fill-in offers need a person to set prices.*

8. **Channel check.** "Which channels are currently stopped for any room type? List the channel and the dates."
   *Tools: read. Check: stop-sell changes happen only in the dashboard or through an approved write.*

## Prices and revenue

9. **Price comparison.** "Compare our prices for the next 14 nights with the competitor prices you have. Tell me where we are cheapest and where we are most expensive, by night."
   *Tools: read. Check: competitor data carries its own freshness date.*

10. **Recommendations to review.** "Show the price recommendations for the next 14 nights, with the reason and the expected change. Do not apply anything."
    *Tools: read. Check: apply in the dashboard after you read the reasons.*

11. **Weekly revenue summary.** "Summarise last week's reservations by room type: number of nights, total amount and average per night. Flag anything unusual."
    *Tools: read. Check: confirm the total against your accounting for one room type.*

## Reservations

12. **Proposed change.** "For reservation 1234, propose moving the check-out to the 9th. Show the before and after, and do not apply it yet."
    *Tools: read and propose (`propose_reservation_changes`). Check: read the proposal line by line.*

13. **Find a booking.** "Find the reservation for a guest named Ana Pérez arriving in February. If there are several, list them with dates."
    *Tools: read. Check: match on dates, not only names.*

14. **Cancellation rules.** "What is the cancellation policy for reservation 1234, and when does the free cancellation window end?"
    *Tools: read (`get_cancellation_policy`). Check: quote the policy to the guest only after you read it.*

## Invoices and accounting

15. **Missing invoices.** "Which stays checked out last week and still have no invoice? Why can't each one be invoiced yet?"
    *Tools: read. Check: the reason shown is the thing to fix first.*

16. **Quarter summary for the accountant.** "List the invoices issued in the last quarter by month, with the count and total. Do not include drafts."
    *Tools: read. Check: compare the total with your invoice register.*

17. **Supplier invoices to review.** "Which supplier invoices received this month are waiting for review? Show the supplier, amount and date."
    *Tools: read (received invoices). Check: any IBAN warning comes first.*

## Mail and admin

18. **Mail triage.** "List the messages received at the invoice address in the last 3 days, grouped by sender. Mark anything that mentions a bank change or a payment as urgent."
    *Tools: read (hotel mail). Check: the sender is a claim, not proof; verify by phone.*

19. **Expedia payment requests.** "Which Expedia Collect payment requests are still open? Show the reservation and the amount."
    *Tools: read. Check: confirm in the Expedia screen before you chase a guest.*

20. **Payment links.** "Which reservations with a balance have no payment link yet? Do not create any."
    *Tools: read. Check: creating links is a separate step that a person approves.*

## Teams and planning

21. **Shift handover.** "Give me a handover for tonight: arrivals, departures, open issues and anything with a payment problem. Keep it under 150 words."
    *Tools: read. Check: a quick scan of the dashboard before the shift starts.*

22. **Housekeeping list.** "List the rooms checking out today and the rooms checking in tomorrow, in two columns, so housekeeping can plan the turnover."
    *Tools: read. Check: room assignments change during the day.*

23. **Extra beds.** "Which arrivals in the next 7 days need an extra bed or a cot? Show the room type and the number of guests."
    *Tools: read. Check: confirm with the guest before you prepare the room.*

## Working with the answers

24. **Ask for the method.** "Tell me which tools you used, the date window and the filters. Then give the answer."
    *Use it whenever the answer matters, such as a payment or an invoice.*

25. **Ask for uncertainty.** "What in this answer is uncertain or missing? Which field did you not find?"
    *Use it when a number looks too clean.*

## Rules for every prompt

- Say the dates in full, such as 3 to 7 March 2027.
- Ask for the tools and filters used when a number will drive a decision.
- Ask for a proposal before any change, and read it.
- Keep the assistant on read tools unless a person is watching each step.

Next: [the six ways to control Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code), or [the WebMCP, MCP and REST decision guide](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
