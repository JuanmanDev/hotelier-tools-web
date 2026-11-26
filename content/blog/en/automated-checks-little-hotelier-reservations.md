---
title: "Automated checks for Little Hotelier reservations: catch missing rooms, IDs and balances at every stage of the stay"
seoTitle: "Automated Reservation Checks for Little Hotelier (2026)"
description: "Automated checks read Little Hotelier at five moments of the stay and flag missing rooms, IDs, addresses, balances and do-not-rebook guests."
date: 2026-11-25
category: operations
tags: [automated checks, reservations, little hotelier, front desk, compliance]
keywords: [little hotelier automated checks, hotel reservation checks, hotel missing room check, hotel guest id check, hotel check-in checklist automation, hotel unpaid balance alert, hotel do not rebook check, little hotelier reservation issues]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/automated-checks-issues.webp
coverAlt: "Automated Checks issues page in Hotelier Tools listing reservation problems such as a missing room, a missing ID or an unpaid balance, grouped by booking with a Verify button"
faq:
  - q: "What do automated checks look for in Little Hotelier?"
    a: "A room that is not assigned, a missing ID document or address, an unpaid balance, and a guest on your do-not-rebook list. Which checks run depends on the moment of the stay."
  - q: "Do the checks change my bookings?"
    a: "No. They only alert. No check edits, cancels or charges a booking. The one exception is the optional automatic check-out, which writes to Little Hotelier and is off by default."
  - q: "How do I close an issue?"
    a: "Fix the booking in Little Hotelier, then press Verify on the issue. The checks run again on that one reservation, and the issue closes when the problem is gone."
  - q: "How often do the checks run?"
    a: "At most once an hour per job, because each run signs in to Little Hotelier."
  - q: "Which checks must I still do by hand?"
    a: "Invalid Booking.com cards, guest counts and arrival times. Those need a person to read the booking and decide."
---

Most front-desk problems are visible in Little Hotelier days before the guest arrives: a stay with no room, a missing ID, an address that is blank, a balance nobody has chased. Automated checks read your reservations on a schedule and put those problems in one list, grouped by booking, so they are fixed before the guest is at the desk. This guide explains the five moments of a stay, how to switch them on, and how an issue closes.

## Five moments of a stay

Each moment is its own scheduled job and checks a different set of things:

| Moment | Which reservations | What it checks |
|---|---|---|
| After a booking is made | Booked yesterday and today | Room, ID, address and the do-not-rebook list |
| Before they arrive | Check-in from today to 7 days ahead (1 to 60 days, adjustable) | Room, payment and the do-not-rebook list |
| When they arrive | Check-in today | ID, address and room |
| While they are here | Check-in in the last 7 days (adjustable) | ID and address |
| When they leave | Check-out today | ID, address and balance |

The "before they arrive" moment is the best place to start. It catches a stay without a room while there is still time to assign one.

## Switch a moment on

Open the moment on **Automated Checks** (`/automated-checks`), switch its checks on or off, and press **Save and activate task**. Hotelier Tools creates the job with a schedule. Before you rely on it, check the schedule on the scheduled tasks page, so you know when it runs.

You need Little Hotelier connected on **Credentials**, and report recipients set on **Settings > Notifications**. Each run sends a report email to those recipients.

::callout{type="note" title="Beta, and it only alerts"}
Automated checks are in beta. They read Little Hotelier and raise issues, but they do not change, cancel or charge a booking. Check the issues list before you act on it, and keep your own process for guest contact.
::

## Work through the issues

Issues appear on **Issues** (`/automated-checks/issues`), grouped by reservation, so one booking with two problems shows as one entry. For each one:

1. Open the booking and fix it in Little Hotelier: assign the room, add the ID, complete the address, or record the payment.
2. Back on the issue, press **Verify**. The checks run again on that one reservation, and the issue closes if the problem is gone.

If a problem is not yours to fix, such as a guest who has not sent an ID, leave the issue open and note the next step in the booking. The report keeps showing it until it is resolved.

## The do-not-rebook list

The **Do-not-rebook list** (`/automated-checks/watchlist`) holds the guests you have flagged. Every night, the checks compare new bookings and upcoming arrivals with that list. A match becomes an issue and a line in the report.

A match never refuses a guest. It tells your team that a booking needs a decision. How to keep such a list lawful, and what to put on it, is covered in [the do-not-rent list guide](/blog/hotel-do-not-rent-list).

## What the checks do not do

Some problems need a person, and the checks do not pretend otherwise:

- **Invalid Booking.com cards** need a decision on what to do with the guest.
- **Guest counts and arrival times** are not checked automatically; they stay a manual check.
- **Payments** are flagged as an unpaid balance, but the reminder and the conversation stay with you. For reminders, see [automatic payment reminders](/blog/payment-reminders-little-hotelier).

For the routine behind the checks, read [the front desk checklist](/blog/hotel-front-desk-checklist-automation).

## Limits to know

- **Frequency.** At most once an hour for each job, because each run signs in to Little Hotelier.
- **Sign-in.** If your Little Hotelier password expires, the jobs pause instead of retrying until you save the new one.
- **Alerts only.** Nothing is edited in Little Hotelier unless you turn on the optional automatic check-out, which is off by default.

## Summary

- Checks run at five moments of a stay, each with its own job and its own list of checks.
- Issues are grouped by reservation, so a booking with several problems is one item.
- Fix the booking in Little Hotelier, then press Verify to close the issue.
- The do-not-rebook list is compared every night, and a match is a decision for your team, not an automatic refusal.
- The checks alert only, and three cases stay manual: invalid Booking.com cards, guest counts and arrival times.
