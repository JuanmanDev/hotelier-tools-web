---
title: "Hotel waitlist with Little Hotelier: how to run one when your dates are sold out"
seoTitle: "Hotel waitlist for sold-out dates: how to run one"
description: "What to do with guests who want full dates: a spreadsheet, an automatic check every 3 hours, and a page where guests add themselves."
date: 2026-10-03
updated: 2026-12-28
category: guests
tags: [waitlist, cancellations, direct booking, little hotelier, availability]
keywords: [hotel waitlist, waitlisted hotel meaning, hotel waiting list sold out, hotel cancellation waitlist, little hotelier waitlist, hotel waiting list form, fill hotel cancellations]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-history.webp
coverAlt: "Waiting list history page in Hotelier Tools: counters for fulfilled, expired, cancelled and with a message, and three closed entries below; for the first, Pierre Dubois, a room came free and was announced, with a What was sent button"
faq:
  - q: "Does Little Hotelier have a waitlist?"
    a: "Not that we could find: a search of the Little Hotelier help centre for 'waitlist' returned no articles in October 2026. You can keep one in a spreadsheet, or use a tool that watches availability for you."
  - q: "Does joining a hotel waitlist reserve a room?"
    a: "No. Being waitlisted means the hotel will tell you if a room frees up for your dates. Nothing is reserved, and you pay nothing until you actually book."
  - q: "How quickly are waitlisted guests told about a free room?"
    a: "With a spreadsheet, as soon as someone sees the cancellation and looks at the list. With Hotelier Tools' waitlist, at the next check: every 3 hours by default. You can bring that down to every 20 minutes."
  - q: "Can guests add themselves to the waitlist?"
    a: "Yes, with Hotelier Tools' public waitlist page. It is off until you switch it on, asks for consent and, by default, makes guests confirm their email address before they join. If the dates can already be booked on your website, it offers booking instead of waiting."
  - q: "What happens if only some of the rooms free up?"
    a: "By default only the property is told, once, so you can ring the guest and find a solution. The request stays on the list until all the rooms they asked for are free."
  - q: "Is a waitlist form allowed under GDPR?"
    a: "It can be, if guests agree to it and you only use their details for that stay. Hotelier Tools' form requires a consent box, shows a privacy notice built from your property details, and removes contact details from closed entries after 90 days."
---

If your hotel or B&B uses Little Hotelier and you're full, your waitlist is the guests who want those nights and will hear from you if a room frees up. You can run it in a spreadsheet, with Little Hotelier's cancellation alerts, or let Hotelier Tools check your availability every 3 hours and message the guest when every night they asked for is free.

Looking for what to say in August, at Easter or on a long weekend? That's in [the busy-season guide, with replies to copy](/blog/hotel-waitlist-august-easter-long-weekends). Here is the full method.

## What does "waitlisted" mean at a hotel?

It means you asked for dates that are full, and the hotel will contact you if a room becomes free. Nothing is reserved and nothing is paid. When the message comes, the room goes to whoever books first, so a good waitlist message includes a link to book those dates.

## Why keep a waitlist when Booking.com shows you sold out?

- **Cancellations resell fast.** A cancelled room goes back on sale on every channel at once, and an OTA guest may book it before you remember who asked.
- **The guest who rang you can book on your website**, without the OTA commission ([how much Booking.com takes](/blog/booking-com-commission)).
- **It shows demand.** A list of nights people wanted and couldn't get is useful when you set next year's prices.

Little Hotelier doesn't seem to have a waitlist of its own: a search of its help centre for "waitlist" returned no articles in October 2026. So you keep one yourself, by hand or with a tool.

## The manual method: a spreadsheet plus cancellation alerts

### 1. Set up the sheet

One row per request, with these columns:

| Column | Example |
|---|---|
| Requested on | 3 Mar |
| Name and contact | Ana, ana@example.com, +34 600 000 000 |
| Arrival and departure | 14–16 May |
| Rooms and type | 1 double |
| Flexible? | ±1 day |
| Agreed to be contacted | Yes, by email |
| Status | Offered 11 May, 10:05 |

### 2. Get an alert when a room frees up

- **Little Hotelier mobile app:** tap the settings wheel, then **Notification settings**, and turn on **Reservations** notifications (they include cancellations), as push or email ([Little Hotelier help centre](https://helpcentre.littlehotelier.com/en/articles/12055494-notifications-in-the-little-hotelier-mobile-app)).
- **Booking.com Pulse app:** real-time alerts for new bookings and cancellations ([Partner Help](https://partner.booking.com/en-us/help/first-steps/online-bookable/using-pulse-app)).

### 3. When a cancellation arrives

1. Filter the sheet by the freed dates.
2. Check in Little Hotelier that **every night** of the requested stay is free. A guest who wants three nights needs all three.
3. Message the first match with your direct booking link and a deadline, for example "I'm offering it to you first, until 12:00; it isn't held, so someone else could book it on the website before you".
4. No answer by the deadline? Move to the next person.
5. Update the status. Delete rows once the dates have passed.

The weak spot is people. Someone has to see the alert, open the sheet and check every night by hand, and cancellations don't wait for office hours.

## Who gets offered first, and should you hold the room?

Pick a rule and write it at the top of the sheet:

- **First come, first served.** Simple and easy to explain.
- **Best fit first.** An exact match, or the longest stay, goes first.
- **Everyone at once.** Message all matches; the first to book wins. It's the fastest way, but some guests will be disappointed.

Hotelier Tools' automatic list works the third way: it tells everyone who matches in the same check. If you want to keep an order, have it tell only you and do the calling yourself (step 3 further down shows how).

**Holding the room** is a promise you have to keep on every channel. If you want to hold it for an hour, enter a provisional reservation in Little Hotelier so your channel manager stops selling it, then send a payment link for that reservation. With Little Hotelier Pay, **Send Payment Request** does that ([payment requests](https://helpcentre.littlehotelier.com/en/articles/8673558-little-hotelier-pay-payment-requests)). If you don't hold rooms, say so clearly: "nothing is held until you book". Closing nights on every channel is a different tool, explained in [CTA, CTD, minimum stay and stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## The automatic way: let Hotelier Tools watch Little Hotelier

The **Availability Queue** in Hotelier Tools (`/availability-watch`, beta) keeps the list and does the checking. A scheduled task looks at the whole queue in Little Hotelier every 3 hours, night included. When it finds all the requested rooms free on every night, the guest, you or both of you get a message by email or WhatsApp. Nothing is reserved or held, and the message says so.

1. Open **Availability Queue** and go to **Add a stay to watch**.
2. Pick the first and the last **night**. Set **Rooms needed** (on every night) and **Room types**; leave the types empty and any room counts. For a mixed group, tick **Different numbers per room type**.
3. Under **Tell the guest**, choose the **Channels** and enter their email or phone number with the country code. Under **Tell the property**, add yours, or leave the email empty to use your account's address. Would you rather ring them and keep your own order? Leave the guest channels empty: the field will say **Do not tell the guest** and only you will hear.
4. Choose when each one is told: **Everything asked for is free** (closes the request), **Some rooms came free, but not all** (by default only the property) or **About to expire with nothing found** (the stay starts in less than 48 hours; again only the property by default).
5. Press **Add to the queue**.
6. Look at the **Checks on the queue** card. Accounts with Little Hotelier connected get the task created by itself, every 3 hours, so it will normally say **Running**. If it says **Not configured yet**, press **Check every 3 hours**. **Change** lets you pick another frequency, down to every 20 minutes.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Availability queue page: the Add to the queue button, the Public waiting-list page card marked open with its address, and In the queue with three active entries: Tom Walker, one room of any type; Lena Fischer, one Doble Superior; and an example agency asking for three Doble Estándar and one Familiar 4 pax" caption="Each request is an entry with its nights, its rooms and the channels to use." path="/availability-watch"}
::

The **Check the queue now** button runs the same check straight away. Careful: it isn't a dry run, it sends real messages.

### An example with numbers

Hostal Mirador (made up, like every name in this example) is full for the weekend of 14 to 16 May 2027. There are two people on the list:

- **Marta Gil** wants a double for the nights of Friday 14 and Saturday 15.
- **Pablo Rey** wants a double for three nights: Thursday 13, Friday 14 and Saturday 15.

On Tuesday 11, at 9:10, someone cancels a double for the Friday and Saturday. At the next check, three hours later at most, this happens:

1. Marta gets an email, "A room is free for your dates", with a **Book now** button and her dates filled in. Her request closes.
2. Pablo gets nothing, because Thursday is still full. With **Offer similar dates** switched on, and if he has agreed to it, he can be offered Friday to Sunday.
3. You get the property's copy.

If Marta books two nights on your website at €85, that's €170 booked direct. With an OTA charging 15%, to pick a number, the commission on the same stay would have been €25.50. And if Marta was at the dentist and missed the email, the room is still on sale: anyone can have it.

### What to know before you rely on it

- **The tightest night decides.** A stay only counts as free when every night has the rooms. A night with no data counts as full, never free.
- **Closed to arrival and closed to departure count.** If the arrival day is closed to arrival, or the departure day is closed to departure, the stay counts as one that can't be sold.
- **Price and Close Channels don't count.** The check doesn't look at whether the night has a rate, or at Little Hotelier's **Close Channels** box. If you've closed a night only that way and a room is unsold, the message may go out. Don't add anyone for those nights without first reading the preparation step further down.
- **Minimum stay isn't checked for the exact stay.** If someone is waiting for a single night and your rate requires two, the message may go out and your website won't let them book. Remove the minimum for that night in Little Hotelier, or enter the stay with the nights you really sell.
- **The booking link needs your direct booking page.** Without one, the email goes out with no button.
- **One message per requested stay.** Once it goes, the request closes. If the guest misses the room, they have to be added again. **History** (`/availability-watch/history`) keeps the exact text that was sent, which helps when a guest replies.
- **Nobody gets in twice for the same dates.** It matches on email or phone.
- **WhatsApp messages** go out from the WhatsApp number you've connected (see [WhatsApp with Little Hotelier](/blog/whatsapp-little-hotelier)). If there isn't one, only the email is sent.
- **No task, no check.** If someone pauses or deletes the task, the list just sits there, and nobody switches it back on for you.

In peak season, three hours can be a long time. A room freed at 9:10 may wait until almost 12:10, and by then someone else may have bought it. Check more often, or ring them yourself if the stay is for tomorrow. The text the guest reads will still say "every 3 hours", because it's fixed.

Not every request is for a sold-out night. A guest may ask for dates you haven't opened yet, or an agency may want more rooms than you have. The same queue handles both, but unopened dates need a step first: mark them closed to arrival in Little Hotelier. That's explained in [how to keep a queue of availability requests](/blog/hotel-availability-requests-queue).

### Offer similar dates or another room

Often just one night is the problem. Under **Similar dates and rooms** (`/availability-watch/settings`) there are two options, both off by default:

- **Offer similar dates.** It looks for stays that can be booked and share at least one night with the one requested. You set the **Days before the check-in** and **Days after the check-out**, from 0 to 7; both are set to 1 by default. It offers three at most.
- **Offer other room types.** If the request names a room type, it looks for another that is free on the same nights and sleeps the same number of people.

The check is stricter here: it does look at minimum and maximum stay. Each suggestion is sent only once and doesn't close the request, so the guest is still waiting for what they wanted. By default they come to you; the guest gets them only if they accepted it on the public page or you select it under **Tell them when**.

### How the waitlist affects your prices

Each party waiting for a night raises that night's price recommendation by 3%, up to 12% per night, in Hotelier Tools' dynamic pricing (alpha). A full waitlist is a sign of demand, and the recommendation shows it. It is a recommendation: the autopilot is off by default ([dynamic pricing for small hotels](/blog/dynamic-pricing-little-hotelier)).

::demo-cta{path="/availability-watch"}
::

## Let guests join from your website: the public waitlist page

Instead of typing in every request yourself, let guests add themselves. The waitlist's **Public page** (`/availability-watch/public`) is off until you open it.

1. Switch on **Page open**. The address uses the name (slug) of your Little Hotelier booking page.
2. Under **Which stays**, choose **Any future stay** or **Only stays inside these dates**. Set the **Longest stay (nights)**, 14 by default; **Which room types** you offer; and **Rooms per request (max)**, 2 by default, up to 10.
3. Under **Protection**, keep **Ask guests to confirm their email (double opt-in)** on: the guest presses a button in an email before joining, and the link lasts 48 hours. The page also caps the list at 100 people waiting and 40 sign-ups a day. **Let guests leave a phone number for WhatsApp** is off by default.
4. If you like, write some **Text at the top of the page** and check the **Arrival and departure warnings**: if you don't take Sunday arrivals, the page explains this and suggests dates that do work.
5. Press **Save changes**, then **Copy link**. Put it on your website and in your "sorry, we're full" replies.

The guest picks their dates and, if they like, a room type; leaves an email address and ticks the consent box. The page doesn't go into your Little Hotelier: those checks are done by the task, separately. It's protected against bots, and closed entries lose their contact details after 90 days. Your property is the data controller, and the privacy notice is built from your **Property card**, so keep your legal name and address filled in.

### If there's space, the page offers booking

Before adding anyone, the page checks your public booking website for those dates and that party. If the stay can be booked, it shows the prices and a **Book now** button, and doesn't add the guest. If only another room type is left, it shows it and lets them join for their own. If it can't read your website, it says so and lets them join anyway. This is on by default, and you change it under **When a room is free now**.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Public waiting-list form with three nights chosen and a green box saying Good news: you can book these dates now, with four room types, the rooms left, prices with the direct discount and a Book now button" caption="If the dates can already be booked, the guest books instead of waiting." path="/waitlist" width="1100" height="1000"}
::

## Do waitlists work for hostels and dorm beds?

Yes. Pick the dorm's room type and the number of units the group needs. The check reads availability the way Little Hotelier counts it for that room type, so if you sell the dorm by the bed, ask for beds. For a group that would split across room types, use **Different numbers per room type**, and keep the partial alerts on for yourself: a partial match is a phone call.

You'll find an overview of everything it does on the [waitlist page](/tools/bot/waitlist). You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It reads availability with your hotel's own Little Hotelier login and never changes a booking from the waitlist.
::

## Summary

- A waitlist is there to tell the people who asked when a cancellation frees their dates, so they can book on your website.
- By hand: a sheet, cancellation alerts in the Little Hotelier or Pulse app, and a clear rule about who goes first.
- Automatic: Hotelier Tools' **Availability Queue** (beta) checks every night of each stay, every 3 hours by default, and sends a message with a booking link. It tells everyone who matches and holds nothing.
- If what they asked for is still full, it can offer similar dates or another room. You switch that on.
- With the public page, guests add themselves, with consent and email confirmation. If there's space, it offers them booking.
