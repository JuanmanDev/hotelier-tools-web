---
title: "Guest asked for dates you can't sell yet? Keep an availability request queue"
seoTitle: "Hotel availability requests: never lose one again"
description: "Guests ask for dates that are full or not priced yet, and the email gets buried. Keep a log, or let a queue check and tell them when there's room."
date: 2026-11-05
updated: 2026-12-28
category: operations
tags: [availability, waitlist, enquiries, little hotelier, group requests, direct booking]
keywords: [guest asked for dates not available yet hotel, hotel availability request follow up, hotel enquiry log template, notify guest when room available, hotel rates not loaded yet booking engine, group room request hotel sold out, hotel waiting list for future dates, little hotelier waitlist, how to track room requests hotel]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-requests.webp
coverAlt: "Availability queue page in Hotelier Tools: the Add to the queue button, the Public waiting-list page card marked open with its link, and In the queue with three active requests: Tom Walker (email and WhatsApp, 1 room of any type, 27 to 29 November), Lena Fischer (1 Doble Superior, 18 to 21 December) and Viajes Ejemplo (agency), who wants 3 Doble Estándar plus 1 Familiar 4 pax for 26 to 29 March 2027"
featured: true
faq:
  - q: "What should I do when a guest asks for dates I haven't priced yet?"
    a: "Write the request down with the exact nights, rooms and contact, tell the guest you'll write as soon as the dates open, and check the list each time you load new rates. A tool like Hotelier Tools' availability queue does the checking for you, every 3 hours by default, and writes to the guest when it finds the rooms free. Careful: that check counts rooms, not prices. Until you open the dates, mark them in Little Hotelier as closed to arrival (CTA) on every rate."
  - q: "Does an availability request hold a room for the guest?"
    a: "No. Nothing is reserved or blocked. When the rooms free up, the guest gets a message with a booking link, and the room goes to whoever books first. Say so clearly in every reply."
  - q: "How does the queue know a stay is really free?"
    a: "It reads Little Hotelier's inventory for every night of the stay and takes the lowest count. An arrival day closed to arrival, a departure day closed to departure, or a night missing from the inventory counts as zero, so 'no data' never reads as 'free'. Minimum stay, price and the Close Channels box don't come into it."
  - q: "What if only some of the rooms an agency asked for become free?"
    a: "That is a 'partial' match. By default only the property hears about it, once, so you can ring the agency and offer what is free. The request stays in the queue until all the rooms are free."
  - q: "Can a guest get the same message twice?"
    a: "No. A request announces once that everything asked for is free and then closes. Hotelier Tools also refuses to queue the same person twice for the same dates, whether the request comes from the dashboard, an assistant, the API or the public page."
  - q: "Is Hotelier Tools part of Little Hotelier?"
    a: "No. Hotelier Tools is an independent tool, not affiliated with or endorsed by SiteMinder or Little Hotelier. It reads availability with your hotel's own Little Hotelier login and never creates or changes a booking from the queue."
---

If your hotel or B&B uses Little Hotelier and a guest asks for dates you can't sell today (full, closed, or not priced yet), write the request down with the exact nights, rooms and contact, and look at that list every time something changes. The quickest way is a queue that checks Little Hotelier for you: Hotelier Tools' **Availability queue** looks at every request every 3 hours and sends the guest a single message, with a booking link, when it finds every night they asked for free.

## Why do availability requests get lost?

Because the question lives in one place and the answer turns up somewhere else, weeks later. The usual cases:

- **The email or WhatsApp is buried.** "Do you have a double for the first week of August?" arrives in March. By the time rooms free up, the message is 400 emails down, and nobody remembers who asked.
- **The dates have no rates yet.** You haven't loaded next summer's prices, so the booking engine shows nothing and the guest writes to you instead. You say "we'll let you know", and then you load the rates on a hectic afternoon.
- **The dates are sold out.** A cancellation frees a room on Tuesday at 10:00. The guest who asked in January never hears about it, and an OTA sells it again.
- **An agency wants several rooms.** Three doubles and a family room for Easter weekend. You have two doubles. Is that a no, or a phone call?
- **Part of the request becomes possible.** Two of the three nights free up, or one of the two rooms. Nobody checks every night of every request by hand.

Each of these is a direct booking you already had in your inbox.

## How do you track availability requests by hand?

A simple log works if someone keeps it up. One row per request:

| What to record | Why |
|---|---|
| Date asked, and how (email, WhatsApp, phone) | So you can find the original message |
| Name, email and phone with country code | So you can reply the way they got in touch |
| First night and departure day | A stay needs every night, not just the first |
| Rooms and room types, per type for groups | "3 doubles + 1 family" is not "4 rooms" |
| Why you couldn't sell it | Full, closed or no rates: each one tells you when to look again |
| Status and date | Waiting, offered, booked, dropped |

**When to look:**

- **Every time you load or open rates.** In Little Hotelier you set rates and close or open dates in **Front Desk > Inventory**, one by one or with **Bulk Update** ([Little Hotelier help centre](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid), as of November 2026). Filter your log by the dates you've just opened.
- **Every time a cancellation arrives** for dates in the log.
- **Once a week**, to close requests whose dates have passed.

**How to answer:** send the guest a direct booking link for their exact dates, say plainly that nothing is held, and set a deadline if you're offering it to several people. If you work in Gmail, a label such as "Availability requests" keeps the original emails together ([Gmail Help](https://support.google.com/mail/answer/118708)).

The weak spot is still people: someone has to compare every night of every row with the inventory, and remember to do it.

## The quick way: Hotelier Tools' availability queue

The **Availability queue** (`/availability-watch`, beta) keeps the list and does the checking. You add a stay once. A scheduled task reads Little Hotelier for the whole queue and, when it finds the rooms free on every night, the guest, you or both of you hear about it by email or WhatsApp. Nothing is reserved or held, and the message says so.

1. Open **Availability Queue** and fill in **Add a stay to watch**: the nights, **Rooms needed** and **Room types**. For an agency, tick **Different numbers per room type**. Are these dates not on sale yet? Before you add them, close them to arrival (**CTA**) in Little Hotelier: the reason is further down.
2. Under **Tell the guest** and **Tell the property**, choose the channels and when each one is told.
3. Click **Add to the queue**.
4. Look at the **Checks on the queue** card. On accounts with a Little Hotelier login the task is set up automatically, every 3 hours, day and night. If it says **Not configured yet**, press **Check every 3 hours**. For another schedule, press **Change** (or **Choose**, if there's no task yet); the most frequent it allows is every 20 minutes. If someone pauses or deletes it, nothing gets checked.

The step-by-step for sold-out dates and cancellations is in the companion guide, [how to run a waitlist for sold-out dates](/blog/hotel-waitlist-sold-out-dates). For the big dates, with replies already written, see [August, Easter and long weekends](/blog/hotel-waitlist-august-easter-long-weekends). This guide explains how the queue decides and how requests get into it.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Availability queue page: the Add to the queue button, the Public waiting-list page card marked open with its address, and In the queue with three active entries: Tom Walker on email and WhatsApp for 1 room of any type, 27 to 29 November 2026, and Lena Fischer for 1 Doble Superior, 18 to 21 December 2026, both marked Not checked yet; and Viajes Ejemplo (agency) for 3 Doble Estándar plus 1 Familiar 4 pax, 26 to 29 March 2027" caption="One list for every request: a single guest, a WhatsApp enquiry and an agency group months ahead." path="/availability-watch"}
::

### How does the queue decide a stay is free?

- **The night with the fewest rooms wins.** A room type with four free on Friday and none on Saturday can't sell a Friday-to-Sunday stay. The queue takes the lowest figure across all the nights, which is what you can really sell.
- **Closed to arrival and closed to departure count as full.** An arrival day closed to arrival, a departure day closed to departure, or a night missing from the inventory counts as zero, even if the room count says otherwise. "No data" never reads as "free".
- **Minimum stay doesn't count.** For the exact stay, the queue looks at rooms and at arrival and departure days, not at the minimum number of nights. If someone asks for one night and your rate requires two, they may get the message and then be unable to book on your website. Enter the stay with the nights you really sell.
- **Price and Close Channels don't count either.** The queue doesn't look at whether the night has a rate, or at Little Hotelier's **Close Channels** box. A night you've closed only that way, with rooms unsold, can read as free.
- **For dates with no price, use CTA.** Mark next season's nights closed to arrival (**CTA**), on every rate of each room, until you have your prices, and anyone asking to arrive in August will wait in the queue. The first check after you load the prices and remove that mark finds the rooms free, and the guest hears about it without you looking anything up.
- **One check for the whole queue.** Every waiting request is checked on every run, so two guests waiting for the same night hear about the same cancellation at the same time. Little Hotelier is read once per arrival date, not once per request.
- **It tells people once.** When a request is announced as available, it closes. Availability comes and goes, and a guest shouldn't get a message at every check about the same room.
- **A stay that has already started is taken off the queue**, and nothing is sent.

### Who hears what: available, partial or about to expire

Under **Tell them when** (the guest) and **Tell us when** (you), you choose which situations each one wants to hear about:

| Situation | Label in the form | Who is told by default |
|---|---|---|
| **Available**: every room asked for can be booked on every night | **Everything asked for is free** | The guest and the property. The request closes. |
| **Partial**: something came free, but fewer rooms than asked | **Some rooms came free, but not all** | The property only. It's a phone call, not an automatic email. |
| **About to expire**: the stay starts in less than 48 hours and nothing was found | **About to expire with nothing found** | The property only. Your last chance to offer an alternative. |
| **Similar dates**: what was asked for is still full, but another stay sharing at least one night is free | **Similar dates are free** | The property, and only if you switch this option on. The guest, if they've also asked for it. |
| **Another room**: their type is full, but another is free on the same nights | **Another room type is free** | Same as the one above. |

Only the first situation closes the request. The last two are off until you switch them on under **Similar dates and rooms** (`/availability-watch/settings`), and each suggestion is sent only once.

A partial match that doesn't change is reported once, not on every run, and the request keeps waiting until all the rooms are free. This is the agency case.

An example with invented figures: Viajes Ejemplo asks for three doubles at €90 and a family room at €140, from 26 to 29 March 2027. That's €410 a night and €1,230 for the three nights. One Tuesday, two doubles free up. The agency doesn't get an email it can't do anything with; you do: **Partial availability**. You ring, offer the two doubles (€540 for the three nights) and the request stays in the queue in case the rest appears. Do remember, though: if the agency takes the two doubles, edit the entry down to what's still missing. Otherwise you'll go on waiting for four rooms for someone who now only needs two.

### Email or WhatsApp, for the guest and for you

The guest can be told by email, WhatsApp or both, and the property on its own channels. WhatsApp messages go out from your connected number ([WhatsApp with Little Hotelier](/blog/whatsapp-little-hotelier)); the phone number must include its country code, and Hotelier Tools never makes one up. Leave **Property email** empty to use your account's notification address. The email to the guest is written in the language you choose under **Guest's language** and, if everything asked for is free, carries a direct booking link with the dates and number of rooms already filled in (you need a booking page). It also includes a fixed sentence saying the check runs every 3 hours and the list is new: it doesn't change even if you check more often. **History** (`/availability-watch/history`) keeps the exact message each request sent.

::screenshot{src="/images/blog/demo/en/availability-queue-history.webp" alt="Waiting list history page: counters of 1 Fulfilled, 1 Expired, 1 Cancelled and 3 With a message, then Closed entries: Pierre Dubois, fulfilled, a room came free and was announced (AVAILABLE Doble Superior ×3, told guest/email, hotel/email) with a What was sent button; Lucas Moreau, expired because the stay started before anything freed up; Sean Murphy, cancelled by the property because the guest booked other dates by phone" caption="Every closed request stays on record, with the exact message the guest received." path="/availability-watch/history"}
::

### Requests that arrive in the inbox

The AI assistants ([AI Chat](/blog/ai-assistant-hotel-front-desk), beta, and the Inbox assistant, alpha) know when your property uses the queue. When a guest asks for dates and the booking engine finds nothing to sell, the assistant offers the waiting list in the same reply instead of stopping at "no availability". First it checks whether that person is already waiting, by email or phone, and it never adds them twice for the same dates. The request appears as a card you confirm, with the guest, the stay, the rooms and who will be told. If only some rooms can be booked, it offers those with their price and suggests the queue for the rest. More in [AI replies to guest messages](/blog/ai-replies-guest-messages).

## Let guests ask on your website: the public waiting-list page

The **Public waiting-list page** (`/availability-watch/public`) lets guests add themselves. It's off until you switch on **Page open**, and **Ask guests to confirm their email (double opt-in)** is on by default: a request only joins the queue when the guest confirms from an email. You can open it for **Any future stay** or for **Only stays inside these dates**.

**Bookable now: book it, don't wait for it.** When a guest picks a stay, the form checks your public booking page (it doesn't go into your Little Hotelier account) for those dates and that number of guests. If rooms are free, it shows the prices with your direct promo code applied and a **Book now** button, and it doesn't put that stay on the waiting list. If only other room types or fewer rooms are left, it shows those and lets the guest join for the rest. If it can't read those prices, it says so and the guest can still join.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Public waiting-list form for 18 to 21 December 2026, 1 room for 2 adults: a green box saying Good news: you can book these dates now, with Dormitorio 6 camas mixto, Doble Estándar, Doble Superior and Familiar 4 pax, the rooms left, struck-through prices and discounted totals per rate, the note about the direct discount code DEMOSOL and a Book now button" caption="If the dates can be booked, the guest sees your direct price and books instead of waiting." path="/waitlist"}
::

You switch this check off under **When a room is free now**. On the same card you can remove the **Book on our website** link. The other settings shape what guests see:

- **Look of your booking page:** paste your direct-book.com address and press **Import**. Here you choose whether to show room photos and descriptions.
- **Arrival and departure warnings:** the page warns, never refuses, when a guest picks a day you usually close to arrivals or departures, and suggests dates that do work.
- **Public availability banner & occupancy:** by default, it shows only a status notice for the coming days, such as **Fully booked** or **Limited availability**. Figures and percentages are off. Think before you switch them on: anyone can see them, competitors included.

The theme, colours, banner, name, address, contact details and map links live somewhere else, under **Public web settings** (`/settings/guest-profile`), because they're the same for all your guest pages. Each detail can come **From the property card**, have an **Own value for this page**, or be set to **Do not show**. Sign-in addresses are never shown to guests.

::screenshot{src="/images/blog/demo/en/availability-queue-public-settings.webp" alt="Public waiting-list page settings: the When a room is free now card with Check availability on the booking engine and Show a Book on our website link both on, and Direct promo code DEMOSOL with its booking link; below, the Look of your booking page card with a field for the direct-book.com address and an Import button, Nothing imported yet" caption="The booking engine is checked first; further down, the page borrows the look of your booking page." path="/availability-watch/public"}
::

### Share a pre-filled link, or embed the form

**Share and embed** (`/availability-watch/embed`) builds two things to copy. A **Link** that fills in the form, using the same parameter names as your booking page (`checkInDate`, `checkOutDate`, `items[0][adults]`, `promocode`, `locale`), so you can answer an enquiry with a link that already has the guest's dates. And a **Frame for your website**: an `<iframe>` at full width or 480, 640 or 800 px, with a preview. Only this public page can be embedded in other websites; the rest of the dashboard can't.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="Share and embed page: What the link fills in with Your nights, Rooms, Adults, Children, Room type (optional), Language set to The guest's own and Promo code showing DEMOSOL, and the Link card with the waitlist address, Copy link and Open" caption="Answer an enquiry with a link that already has the guest's dates." path="/availability-watch/embed"}
::

## The queue feeds your pricing

People waiting for a night are demand. In Hotelier Tools' dynamic pricing (alpha), each party waiting raises that night's price recommendation by 3%, up to 12% per night, only for the room types they asked for, and the same guest counts once. You can change it or switch it off in the pricing rules (`/pricing/settings/rules`): **Raise per guest on the waiting list** and **Never raise for the waiting list more than**. See [dynamic pricing for small hotels](/blog/dynamic-pricing-little-hotelier).

## For developers: MCP and REST

The MCP tools (`availability_watch_list`, `_add`, `_update`, `_cancel`, `_check_now`, `_schedule`, `_set_schedule`, plus `list_room_types`) and the REST API (`/api/v1/availability-watch`) do the same, with the same duplicate check. Checking the queue sends real messages, so AI Chat asks you to confirm it. See [the Little Hotelier API guide](/blog/little-hotelier-api) and [how to connect Claude to Little Hotelier](/blog/connect-claude-to-little-hotelier).

## What the queue doesn't do

- **It doesn't hold or reserve anything.** The room goes to whoever books first, on any channel.
- **It doesn't create bookings** or change anything in Little Hotelier.
- **It's only as fast as its schedule.** With the standard check, a message can take hours. In peak season, go down to every 20 or 30 minutes.
- **It isn't first come, first served.** It tells everyone who matches in the same check. If you want an order, have it tell only you and do the calling yourself.
- **It sees what Little Hotelier shows.** If the inventory read returns rates but no room counts, the page says **Little Hotelier is not returning room counts** instead of treating the dates as full.
- **It doesn't look at prices or minimum stay.** Before you queue dates you aren't selling yet, go back over the **CTA** trick above.

::demo-cta{path="/availability-watch"}
::

Everything the queue does is on the [waitlist page](/tools/bot/waitlist). You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It reads availability with your hotel's own Little Hotelier login and never creates or changes a booking from the queue.
::

See also: [what to say in August, at Easter and on long weekends](/blog/hotel-waitlist-august-easter-long-weekends), [CTA, CTD, minimum stay and stop sell](/blog/little-hotelier-cta-ctd-stop-sell), [a hotel email address for supplier invoices](/blog/hotel-email-address), [promo codes in Little Hotelier](/blog/little-hotelier-promo-codes).

## Summary

- Requests get lost because the question arrives long before the answer: buried messages, dates with no price, sold-out nights, group requests, partial matches.
- By hand: note the nights, rooms by type, contact and why you couldn't sell, and check it whenever you load rates or get a cancellation.
- Hotelier Tools' **Availability queue** (beta) checks every request on one schedule, every 3 hours by default, counts nights with no data and closed arrivals as full, and tells the guest once, with a booking link.
- By default, partial matches and requests about to expire go only to the property; when everything is free, both are told.
- Guests can add themselves from a public page that, if the dates can be booked now, offers to book them first. Nothing is ever held.
