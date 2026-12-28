---
title: "Less paperwork, more hotel: a guide for small hotels that use Little Hotelier"
seoTitle: "Cut small hotel paperwork with Little Hotelier"
description: "A day and a month at a guesthouse on Little Hotelier: arrivals, email, prices, invoices and Spain's INE survey, plus a seven-day plan to cut paperwork."
date: 2026-12-28
category: tips
tags: [paperwork, small hotel, guesthouse, front desk, invoices, ine, little hotelier]
keywords: [reduce hotel paperwork, small hotel admin, how to run a small guesthouse, automate small hotel tasks, hotel front desk admin, little hotelier guide]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-housekeeping.webp
coverAlt: "Hotelier Tools Daily lists, Housekeeping tab: each room, what needs doing in it and which guest is leaving, arriving or staying. Made-up demo data"
faq:
  - q: "Where do I start cutting paperwork in a small hotel?"
    a: "Mark every check-in before you close the desk. It costs nothing, you do it in Little Hotelier, and automatic check-out, the check-out invoice and, in Spain, the INE occupancy survey all depend on it."
  - q: "Do I have to leave Little Hotelier to use Hotelier Tools?"
    a: "No. Your bookings, rates and invoices stay in Little Hotelier. Hotelier Tools reads what is there. It only writes there when you ask it to, when a task you have switched on is due, or when a guest fills in a form you sent them."
  - q: "What runs by itself as soon as I connect Little Hotelier?"
    a: "A few tasks that change nothing in Little Hotelier. The two you notice most are the Before they arrive check, which tells your team, and the waiting list check, which tells people who asked for certain dates when they come free. Automatic check-out, the check-out invoice, payment reminders and the pricing autopilot come switched off."
  - q: "Do I need artificial intelligence?"
    a: "No. The lists, checks, invoices, waiting list and INE report work by fixed rules. AI is optional: you can use it to ask questions in plain language, translate text or prepare drafts."
  - q: "Is it any use if my hotel is not in Spain?"
    a: "Yes, apart from two parts. The INE occupancy survey and the SES.Hospedajes guest report to the police are obligations for hotels in Spain. The rest works for any hotel that uses Little Hotelier."
---

To cut the paperwork in a small hotel that uses Little Hotelier, write each detail down once and on time: the check-in, the room, the ID document, the company, the province. This guide follows one hostal (a small Spanish guesthouse) through a day and a month, and shows you at each step what you do in Little Hotelier, what Hotelier Tools can take off your hands and where the full guide is.

Hostal Siete Gatos (“Seven Cats”) is made up, and so are its guests. It has twelve rooms, an owner, Pilar, and an afternoon receptionist, Rubén. Cats, so far, none.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It connects with your own hotel's Little Hotelier login.
::

## Where does the time go in a small hotel?

Hardly ever on one big job. It goes on hunting, yet again, for a detail nobody wrote down. Here is what stops in Hotelier Tools when a detail is missing in Little Hotelier:

| Missing from the booking | What stops later |
|---|---|
| **The check-in** | Automatic check-out skips it, the check-out invoice isn't sent and, in Spain, the INE report (the statistics office's occupancy survey) isn't ready |
| **The room** | That arrival has no line on the housekeeping sheet |
| **The payment** | Automatic check-out leaves it for a person |
| **The ID document** | Automatic check-out doesn't close it either, and at month-end invoicing it lands in **Errors** |
| **The company's CIF (Spanish tax number) or address** | The company invoice isn't issued |
| **The country or province** | The INE report waits |

We won't tell you how many hours you'll save, because we haven't measured it. Measure it yourself: for a week, make a mark on a piece of paper every time you open a booking to look for something you'd already asked.

## Before guests arrive: rooms and unpaid balances

Friday 12 February 2027, 9:20. Pilar opens her email with the first coffee.

**By hand**, you'd go to **Front Desk > Reservations** in Little Hotelier, filter by check-in date and look for gaps in the **Room** and **Outstanding** columns. It works, if someone remembers every day.

**With Hotelier Tools**, the **Before they arrive** check looks each morning at the arrivals for the next 7 days and emails you only if something is new or has changed. It is created by itself when you connect Little Hotelier, if you don't already have another check. Confirm it in **Automated Checks** (`/automated-checks`, beta).

Not there? Switch it on with **Save and activate task**, but look at its switches first. If you create it yourself, **Adjust cents automatically** and **Register OTA prepayments at this stage** come switched on, and both write to Little Hotelier. (An OTA is an online travel agency, such as Booking.com.)

Today's email has two warnings:

- The Duarte family booked last night, arrives today and has no room.
- Ana Ferrer, who booked on the hostal's website, arrives on Friday the 19th and owes €116.00.

The balance warning leaves out bookings you enter by hand in Little Hotelier: check those yourself.

Pilar assigns the room in Little Hotelier and presses **Verify** under **Issues**. For cases like Ana's there are **Payment reminders**, which write to the guest on the days you choose. They come switched off, and **Preview today** shows who they would write to without sending anything.

Read on in [the 8 problems to catch before guests arrive](/blog/hotel-front-desk-checklist-automation) and [payment links and reminders](/blog/little-hotelier-payment-links).

### What about travellers' details?

They can arrive before the suitcases. With [online check-in](/blog/online-check-in-links-little-hotelier) (alpha, off by default), the guest fills in the whole group's details on their phone. If you already do this with Little Hotelier or Chekin, don't switch on another: two forms are more paperwork, not less.

## Email and messages: do they have a booking?

12:30. Four unread emails and four different jobs:

| What it says | Do they have a booking? | What Pilar does |
|---|---|---|
| Javier Olmo asks for an invoice in his company's name | Yes, arrives today | Sends him the invoice details form |
| A couple ask about May | No | Replies with a price and a booking link |
| Irene Soler asks if there's a lift | Yes, arrives today | Replies and makes a note to check the description |
| Someone demands a refund and sends a link | No | Clicks nothing and checks it separately |

The question that sorts them is answered by looking the sender up in Little Hotelier. With your mailbox connected, the **Inbox** (`/messaging`, alpha) looks them up for you, puts the booking next to the message and warns you if it sees signs of a scam. It doesn't catch them all, and it doesn't decide for you. The full method is in [how to sort your hotel email](/blog/hotel-inbox-booking-invoice-question-scam), and the most common tricks are in [message scams aimed at hotels](/blog/hotel-scam-messages). If you write code, you can also [read your hotel's email through the API](/blog/ai-review-hotel-emails-api).

If people ask about the lift every week, the problem is your booking page, which doesn't say. Fix it once, in every language: [improve and translate your property description](/blog/translate-property-description-little-hotelier).

## Prices and sold-out dates

### Am I too cheap next Saturday?

17:00. Pilar looks at Saturday 20 February, for two people. Her double is €54 in Little Hotelier and shows at €63 on Booking.com. On the same site, her three neighbours are asking €74, €78 and €81.

The fair comparison is booking site with booking site: €63 against €74, €11 less than the cheapest. She raises the double to €60 in **Front Desk > Inventory** and, with the same mark-up on the site, it will show at about €70.

You can check this in Little Hotelier's **Competitor rates** report, if your account has it, or in **Competitor Prices** (`/competitor-prices`, beta), which brings several booking sites together. They are not live prices, and the page changes no rates. More in [competitor hotel prices](/blog/competitor-prices-hotel-market).

### What do I tell someone who asks when I'm full?

17:40. Carla Nieto rings: she wants a double from Thursday 25 to Sunday 28 March, Easter week. There's nothing left. Rubén could put her in the notebook, which already holds three Carlas and no surnames. Instead he adds her to the **Availability Queue** (`/availability-watch`, beta), the waiting list.

By default, availability is checked every 3 hours. If all three nights come free, Carla gets a message with the booking link. The list doesn't hold the room for her, and it tells everyone who fits at the same time.

- What to say and what to prepare: [August, Easter and long weekends](/blog/hotel-waitlist-august-easter-long-weekends).
- The steps: [a waiting list for sold-out dates](/blog/hotel-waitlist-sold-out-dates).
- Agencies and groups: [the request queue](/blog/hotel-availability-requests-queue).

## Arrival day: a printed list and a marked check-in

In the morning, Pilar had printed the **Daily lists** (`/daily`): arrivals, departures, in-house guests and housekeeping, with **Print all lists**. Little Hotelier has [its own morning reports](/blog/little-hotelier-daily-lists) too. These are the arrivals:

| Guest | Room | Nights | Balance due | What to do |
|---|---|---|---|---|
| Duarte family, 4 people | 11, just assigned | 3 | €0.00 | Tell housekeeping |
| Javier Olmo | 5 | 1 | €0.00 | Invoice to his company |
| Irene Soler, 2 people | 3 | 2 | €0.00 | Nothing |
| Lukas Brandt | 9 | 1 | €58.00 | Take payment on arrival |

Lukas arrives at 21:40, with the phone ringing. Rubén takes his payment, records it, gives him the key and explains breakfast. He doesn't mark the check-in.

It would have shown on the **Arrivals** tab, where Lukas is the only one without “Checked in”. But someone has to open it: **no alert arrives that same night**. Rubén locks up and goes home. Remember Lukas.

The routine that stops this happening to you is in [what happens if you forget to mark the check-in](/blog/forgotten-check-in-little-hotelier).

## Check-out and the invoice

Saturday the 13th. Javier leaves early and his invoice goes out by itself. This is what happened behind the scenes:

1. **He typed the details himself.** On Friday, in **Guest links** (`/invoice-on-leave/links`, off until you switch it on), Pilar pressed **New link** and chose **Create and email to the guest**. Javier entered his company, its CIF and its address. As those fields were empty, they went straight onto the booking.
2. **Pilar checked them and flagged the stay.** Under **Invoice on Leave > Add reservations** (`/invoice-on-leave/add`) she switched on **Auto-invoice**.
3. **At 15:05** the check-out task closed his stay. He was checked in, had an ID document recorded and owed nothing.
4. **At 16:00** the invoice task asked Little Hotelier to generate the invoice and email it.

Both tasks come switched off, because one changes bookings and the other writes to your guests. You create them in **Invoice on Leave** (`/invoice-on-leave`, beta). Without the invoice task, the form saves the details and that's where it all stays.

**By hand**, in Little Hotelier, it's **Invoices > Generate invoice** and then **Email > Invoice** on each booking. For two departures, that's perfectly fine.

And Lukas? He's gone too. His booking is still on **Confirmed**, so nothing closes it. The check-out task's email names him as a possible no-show that day and on the following days, but nobody stops to read it.

::screenshot{src="/images/blog/demo/en/daily-lists-departures.webp" alt="Departures tab of Daily lists in the demo: two guests leaving, each with €0.00 balance due and a Not invoiced label" caption="The day's departures, with what they owe and whether they have an invoice." path="/daily/departures"}
::

Read on in [sending the invoice at check-out](/blog/send-invoice-to-guest-at-checkout), [invoices in a company's name](/blog/invoice-in-company-name) and [the pages where guests do it themselves](/blog/hotel-guest-self-service-pages).

## Month-end: the INE survey and invoices

### The INE survey, in Spain

Monday 22 February. The INE, Spain's National Statistics Institute, has picked Siete Gatos for its occupancy survey (hotels in Spain only) and asks for the week of 15 to 21 February. By hand, Pilar would count guests and nights by country and province and type them into the INE's website. In **Guest Origins** (`/reports/guest-origins`) she generates the report from the 1st to the 21st, because the file starts on day 1 of the month.

The screen says **Not ready to send yet**, for two reasons: three bookings have no province, and a certain Lukas Brandt, who arrived on the 12th, still isn't checked in.

Rubén remembers him: he came, slept and left a good tip. Pilar marks his check-in and check-out in Little Hotelier, completes the provinces and refreshes the report, which gains one arrival and one night. If Lukas hadn't come, she would have pressed **Did not arrive**.

The click that went missing one Friday turned up ten days later. More in [the INE survey from Little Hotelier](/blog/ine-hotel-occupancy-survey).

### The month's invoices

Monday 1 March. Pilar opens **Invoice Download** (`/invoices`), presses **Generate invoices** and chooses **Last month**. Before starting she goes through the tick boxes, because some come ticked and write to Little Hotelier: completing pending check-outs, marking as paid the bookings the booking site has already charged and, depending on your settings, fixing differences of a few cents.

The hostal had 43 departures in February. At the end, 41 have an invoice and 2 are in **Errors** with “Missing DNI” (the DNI is the Spanish ID card), because the form requires an ID document unless you untick that box. Javier's already existed and isn't repeated. Nothing is sent to guests.

The ZIP with all the PDFs is by quarter, not by month, so Pilar will download the accountant's copy in April. The steps and tick boxes are in [downloading and issuing Little Hotelier invoices](/blog/download-all-little-hotelier-invoices). The other half, the laundry and the electricity, is in [supplier invoices](/blog/supplier-invoices-by-email).

## With your own AI

You can also ask instead of opening screens. Connect [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) or [Grok, Codex and Google's options](/blog/connect-gemini-grok-codex-to-little-hotelier), choose **Read-only** and try this at closing time:

::prompt{label="Before closing the desk"}
With Hotelier Tools: who was due to arrive today and still isn't checked in? Who arrives tomorrow with no room assigned? Who leaves tomorrow with something to pay? Tell me which dates you checked and don't change anything.
::

The first question would have caught Lukas. Mind you, the AI answers when you ask; it doesn't keep watch. And whatever it reads, names and amounts included, goes to the company that provides it.

- More prompts: [25 prompts for the front desk](/blog/ai-prompts-little-hotelier-recipes).
- Without connecting another AI: [the dashboard's AI Chat](/blog/ai-assistant-hotel-front-desk) (beta).
- To change prices or closures: [set up Little Hotelier with your AI](/blog/configure-little-hotelier-with-ai).
- To get it by email without asking: [three n8n recipes](/blog/n8n-little-hotelier-api-mcp-connect) and [tomorrow's arrivals](/blog/n8n-daily-arrivals-email-little-hotelier).

## What is still your job

- **Knowing who has walked through the door.** No software saw Lukas.
- **Checking the details.** Nobody checks the CIF with Hacienda (the Spanish tax office), and you're the one who looks at the ID.
- **Deciding.** The price, the refund, the odd-looking email and sending the INE report are for a person to decide.
- **Watching what's new.** The dashboard is in beta, and the Inbox, online check-in and the guest portal are in alpha. Keep your usual method until you trust them.

## Your first week, day by day

One thing a day, in this order:

| Day | What you do | How you know it's working |
|---|---|---|
| **1** | Connect Little Hotelier in **Credentials** (`/credentials`), preferably with the **Advanced** account. Choose who gets the alerts under **Settings > Report recipients** | Under **Reservations**, a booking you know shows its dates and room |
| **2** | Print the **Daily lists** and use them alongside your usual list. In the evening, go through **Arrivals** | Both lists say the same, and everyone sleeping in the house shows “Checked in” |
| **3** | Open **Issues** and fix what **Before they arrive** found | When you press **Verify**, the warning closes |
| **4** | Create the **Invoice on Leave** task and switch on **Auto-invoice** for just one booking that has an email address. Do the check-out yourself, before 16:00 | The guest gets one invoice, once, with their details |
| **5** | Add someone who asked for a full date to the **Availability Queue** | The **Checks on the queue** card says **Running** |
| **6** | In **Competitors & market**, enter your town, your hotel's name and those of three to five neighbours, exactly as they appear on the booking site. Save and, in **Competitor Prices**, press **Scrape data…** and **Queue scrape** | You see your price and theirs for the same night |
| **7** | Connect your AI as **Read-only** and ask it about tomorrow's arrivals | It says the same as the **Daily lists** |

**Leave switched off this week:** automatic check-out (in **Invoice on Leave** you'll see a red notice suggesting it; it can wait), payment reminders, the pricing autopilot and **Full access** for the AI. **For week two:** the mailbox, the invoice form and, if you need it, online check-in.

The screen-by-screen setup is in [the first day guide](/blog/hotelier-tools-first-day-setup-guide).

::demo-cta{path="/daily"}
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Paperwork in a small hotel is mostly hunting for missing details. Write them down once, with the guest in front of you.
- The first is the check-in: without it, automatic check-out, the check-out invoice and, in Spain, the INE report all stop.
- In the morning, **Before they arrive** and **Daily lists**. In the evening, **Arrivals**. At the start of the month, **Generate invoices** and empty **Errors**.
- Switch on one thing a day and check each one before moving to the next.
