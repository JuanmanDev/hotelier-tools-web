---
title: "Booking.com and Little Hotelier: where the connection breaks, and how Hotelier Tools checks it for you"
seoTitle: "Booking.com & Little Hotelier Connection Problems (2026)"
description: "Bookings, restrictions, guest messages and payments pass between Booking.com and Little Hotelier. Where it breaks, and how Hotelier Tools checks each link."
date: 2026-11-26
category: operations
tags: [booking.com, little hotelier, channel manager, sync, overbooking, automated checks, operations]
keywords: [booking.com little hotelier connection, little hotelier booking.com sync, booking.com not syncing little hotelier, booking.com channel manager problems, little hotelier booking.com issues, overbooking booking.com little hotelier, booking.com availability sync hotel, hotel channel manager check]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/ota-missing-calendar-double-booked.webp
coverAlt: "Calendar in Hotelier Tools showing a room double-booked after a Booking.com reservation did not reach the Little Hotelier calendar in time"
faq:
  - q: "What links Booking.com to Little Hotelier?"
    a: "Little Hotelier acts as your channel manager. Reservations come in from Booking.com, and availability, rates and restrictions go out to it. Guest messages and payments travel on their own paths, which is why one link can work while another fails."
  - q: "What is the most common connection failure?"
    a: "A booking that arrives late or not at all. Then the room is still sold elsewhere, and the first sign is a double booking or a guest on the doorstep. Check the reservation against Booking.com the same day it was made."
  - q: "Can Hotelier Tools tell me when a Booking.com booking goes missing?"
    a: "Yes. The automated checks and the missing-booking alert compare what the channels show with what is in Little Hotelier, so a gap is flagged instead of found at check-in. The alert is only as good as the check window you set, so review it weekly."
  - q: "Does Hotelier Tools change my Booking.com availability?"
    a: "Restrictions such as stop sell, CTA and CTD are set in Little Hotelier and then reach Booking.com through that connection. Hotelier Tools can show you the restriction policy and what each channel holds, so you can see when they disagree. Check any automatic change before you rely on it."
  - q: "Is Hotelier Tools an official Booking.com or Little Hotelier product?"
    a: "No. Hotelier Tools is an independent tool that uses your own Little Hotelier login. It is not affiliated with or endorsed by Booking.com or SiteMinder, and it does not replace the channel connection."
---

Most hotels think of Booking.com as one thing: a page where bookings appear. In practice it is a chain. Little Hotelier sits in the middle as the channel manager, and four different flows run along that chain: bookings coming in, availability and rates going out, guest messages travelling both ways, and money that moves on its own schedule. Each link can fail without warning, and the failure usually shows up at the front desk. This article follows that chain, shows where it breaks, and explains what Hotelier Tools checks so you find the gap before a guest does.

For the detailed case of a booking that never arrived, read [Booking.com or Expedia reservation not showing in Little Hotelier](/blog/ota-bookings-missing-little-hotelier). For the restriction rules, read [CTA, CTD, minimum stay and stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## The four flows

| Flow | Direction | What goes wrong | What it costs you |
|---|---|---|---|
| Bookings | Booking.com to Little Hotelier | Late, missing or duplicated reservation | Overbooking, a guest without a room, or a room sold twice |
| Availability, rates, restrictions | Little Hotelier to Booking.com | Stop sell or a closed date not updated, or a rate that differs | A sale you did not want, or a lost sale |
| Guest messages | Both ways, often through the extranet | A message seen late or answered in the wrong place | Unhappy guests, missed check-in questions |
| Money | Booking.com to the hotel, on its own schedule | A card declined or a no-show charge not collected | Unpaid nights, time spent chasing |

Each row has its own warning signs. The table is the first thing to check when something feels wrong.

## Where the chain breaks in practice

**A booking arrives late.** The room is still on sale for a few minutes after the guest has paid. If another channel books it in that window, you have a double booking. The fix is to check new bookings against the calendar the same day, not at the end of the week.

**A restriction does not reach the channel.** You close a date in Little Hotelier, but Booking.com still sells it. Or the reverse: you reopened a night and the channel never received it. Either way the calendar and the channel disagree, and only a guest notices.

**Two systems edit the same room.** A rate changed in the Booking.com extranet, then changed again in Little Hotelier. The last one written wins, and it may not be the one you wanted. Pick one place to edit prices and restrictions, and treat the other as a view.

**Messages stay in the extranet.** A guest writes on Booking.com about late check-in. Nobody on the front desk sees it, because the message sits in a screen that the desk does not open. A message that waits a day is a complaint.

**The card fails, or the guest does not show.** A Booking.com booking with an invalid card or a no-show needs a different response from a normal stay: a charge, a note or a cancellation, depending on the policy. [Booking.com invalid card or no-show: what to do](/blog/booking-com-invalid-card-no-show) covers the steps.

## Why this keeps happening

The chain has four owners: Booking.com, SiteMinder (which runs the channel connection behind Little Hotelier), Little Hotelier, and you. None of them sees the whole picture, so no one is watching the gap. The connection also works best with a regular rhythm. If a password changes, a connection is re-authorised or a plan is paused, the flows stop quietly.

::screenshot{src="/images/blog/demo/en/ota-missing-checks-issues.webp" alt="Automated checks issues list in Hotelier Tools flagging a booking that is present on one channel but missing from Little Hotelier" caption="A gap between the channel and Little Hotelier appears as an issue, with the reservation and the channel named, so it is not found at check-in." path="/automated-checks/issues"}
::

## What Hotelier Tools checks for you

Hotelier Tools does not replace the connection. It watches the results of the connection, from a second place:

- **Missing bookings.** The OTA check compares what Booking.com shows with what is in Little Hotelier, and raises an alert for a gap. See [the automated checks guide](/blog/automated-checks-little-hotelier-reservations).
- **Double bookings.** The calendar check shows where two stays overlap on one room, so you see the clash the same day.
- **Restrictions.** The restriction policies let you see what stop sell, CTA and CTD are set to, so you can compare them with what each channel holds. Read [the restriction guide](/blog/little-hotelier-cta-ctd-stop-sell) for how each one works.
- **Messages.** Booking.com messages are read in the same inbox as WhatsApp and email, so the desk sees them without opening the extranet. See [how to manage Booking.com guest messages](/blog/booking-com-guest-messages).
- **Money.** The commission view shows what Booking.com keeps, so the net you expected matches the net you got. See [how much commission Booking.com takes](/blog/booking-com-commission).

::screenshot{src="/images/blog/demo/en/ota-missing-calendar-double-booked.webp" alt="Reservation calendar in Hotelier Tools with a room shown twice on the same night, flagged as a double booking" caption="A double booking is visible on the calendar the same day it happens, not at check-in." path="/reservations/calendar"}
::

## A five-minute daily routine

1. **Open the issues list.** Clear any OTA or calendar issue from the last 24 hours.
2. **Check new bookings.** Confirm each one from Booking.com exists in Little Hotelier with the same dates and room.
3. **Glance at the calendar.** Look for any room with two bookings on the same night.
4. **Read the Booking.com messages.** Reply or set the desk to pick them up before the next check-in.
5. **Note any connection error.** A failed sign-in or a paused connection goes to whoever owns the account, the same day.

## What not to do

- Do not edit the same price or restriction in two places.
- Do not assume the channel is right because it looks confident; check the calendar.
- Do not cancel a Booking.com booking to fix a sync problem before you have confirmed it is a duplicate.
- Do not share a login to make the connection easier to fix. Use the team logins and roles described in [team roles and permissions](/blog/team-roles-permissions-little-hotelier).

## Summary

- The Booking.com link is four flows, not one: bookings, restrictions, messages and money.
- Each flow can fail quietly, and the first sign is usually at the front desk.
- Little Hotelier stays the channel manager; Hotelier Tools checks the results from a second place.
- A five-minute daily routine catches most gaps before a guest arrives.

Related guides: [missing OTA bookings](/blog/ota-bookings-missing-little-hotelier), [restrictions and stop sell](/blog/little-hotelier-cta-ctd-stop-sell), and [automated checks](/blog/automated-checks-little-hotelier-reservations).
