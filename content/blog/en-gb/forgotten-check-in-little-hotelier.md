---
title: "Your guest is asleep, but Little Hotelier says they never arrived: what happens if you forget to check them in"
seoTitle: "Forgot to check in a guest in Little Hotelier? Do this"
description: "What breaks when nobody marks the check-in in Little Hotelier, how to find those bookings tonight or tomorrow, and a short routine for closing the desk."
date: 2026-12-28
category: operations
tags: [check-in, front desk, arrivals, no-show, daily lists, little hotelier]
keywords: [forgot to check in guest little hotelier, little hotelier check in a guest, guest not checked in, change reservation status little hotelier, reservation still confirmed after arrival, little hotelier no-show, arrivals not checked in]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Hotelier Tools Daily lists on the Arrivals tab for Saturday 7 November 2026: Emma Berg in room 201 and Onur Marino in room 104, and neither shows “Checked in” in the Notes column"
faq:
  - q: "How do I check in a guest in Little Hotelier?"
    a: "In the classic version, open the booking from Front Desk, in Reservations or Calendar, go to the Details tab and change the status from Confirmed to Checked-in in the drop-down at the bottom right. It is one booking at a time."
  - q: "Can I check a guest in the next day?"
    a: "Yes, if the guest really did arrive. The INE report in Hotelier Tools (Spain's hotel occupancy survey) counts the arrival by the booking's arrival date, not by the time you pressed the button, so marking it late does not move the arrival to another day."
  - q: "Will Hotelier Tools warn me the same night if a check-in is missing?"
    a: "No. There is no alert for today's arrivals. You have to open Daily lists, go to the Arrivals tab and look for names without “Checked in”. The next day, the “Needs a person” block shows anyone who is still staying and not checked in."
  - q: "Does Little Hotelier have a no-show status?"
    a: "We have not found one in its help centre. The reservation filter on the new platform offers Confirmed, Checked in, Checked out and Cancelled. If the guest did not come, the booking stays on Confirmed until someone cancels or changes it."
  - q: "What if the guest has already left and I never checked them in?"
    a: "Make sure they did sleep there, mark the check-in and then the check-out, in that order. Then check by hand whether they are still missing an invoice."
  - q: "Is Hotelier Tools made by Little Hotelier?"
    a: "No. Hotelier Tools is independent: it is not affiliated with or endorsed by SiteMinder or Little Hotelier. It reads and changes your bookings with your own property's Little Hotelier login."
---

If your small hotel, guesthouse or B&B uses Little Hotelier and you forget to mark the check-in, the booking stays on **Confirmed**, even when the guest has been asleep for six hours. You fix it by changing the status to **Checked-in**, and you can do that the next day too. Fixing it is easy. Noticing it is the hard part.

It happens to everyone. Three couples arrive at once, the phone rings, you hand over keys, explain breakfast and save the click for later. At eleven at night the guest in room 12 is snoring and, according to the computer, hasn't arrived yet.

This guide explains what goes wrong, how to find those bookings by hand and with Hotelier Tools, and what to do about the person who really didn't come. We checked the Little Hotelier steps against its help centre in December 2026. Its menu names are given in English, as in the help centre; your screen may show them translated.

## What happens if you don't mark the check-in in Little Hotelier?

That night, hardly anything. The guest sleeps just as well. The trouble comes later, because lots of jobs look at the booking status to decide what to do.

Little Hotelier's help explains that **Confirmed** means the guest has not checked in yet, and that statuses are there so your reports are right and you know when a room is ready to clean ([Change the status of a reservation](https://helpcentre.littlehotelier.com/en/articles/8674163-change-the-status-of-a-reservation)).

| What goes wrong | Why |
|---|---|
| **Your guest totals** | Little Hotelier warns that a guest who stayed and is still on Confirmed is not counted ([help on exporting reservations](https://helpcentre.littlehotelier.com/en/articles/8673668-run-and-export-reservations-information)) |
| **The arrival report to the authorities**, if you use Little Hotelier's Guest Engagement | Its help says the report is sent [after check-in](https://helpcentre.littlehotelier.com/en/articles/10066500-automated-compliance-reporting) |
| **Automatic check-out** in Hotelier Tools, if you have switched it on | It only closes stays that are checked in. It leaves the rest as they are |
| **Invoice on Leave** in Hotelier Tools (`/invoice-on-leave`, beta) | It only goes out for checked-out stays. If the booking is still on Confirmed, there is no invoice |
| **The INE report** in Hotelier Tools (the hotel occupancy survey for Spain's statistics office; hotels in Spain only) | A booking without a check-in adds no arrivals and no nights, and the report is not ready while a past arrival is still unexplained |
| **The missing-details check** in Hotelier Tools (beta) | The country and province check looks at bookings with a check-in or check-out marked. Nobody asks a guest who "hasn't arrived" for anything |

Six things hanging on one click.

## How do you find today's guests who haven't been checked in?

Do it in the evening, when you're hardly expecting anyone else. The list is short and you still remember the faces.

### In Little Hotelier

In the classic version:

1. Go to **My Apps > Front Desk > Reservations**.
2. Choose **Check-in** as the date type and set today.
3. Choose the status **Confirmed** and press **Search**.

On the new platform it is the **Reservations** tab: date type **Check-in**, status **Confirmed**, today as both the first and last day, then **Search** ([platform help](https://help-platform.littlehotelier.com/en/articles/10748772-managing-reservations-in-little-hotelier)).

What you get is today's arrivals that nobody has marked. The calendar helps too: a confirmed booking is orange or yellow, and a checked-in one is green. There's more about the colours in [the reservation calendar guide](/blog/little-hotelier-reservation-calendar).

To correct a booking in the classic version, open it, go to the **Details** tab and change the status in the drop-down at the bottom right. One booking at a time.

### In Hotelier Tools: Daily lists, Arrivals tab

1. Open **Daily lists** and go to the **Arrivals** tab (`/daily/arrivals`).
2. Press **Refresh**. The page keeps what it has read for a few minutes, and in the evening you want the latest.
3. Look at the **Notes** column. Anyone already checked in shows “Checked in”. The rest are the ones to check.
4. Press the guest's name. The booking opens in a side panel, without leaving the list.
5. If the guest is in the building, press **Check in** and confirm. The change is written to Little Hotelier.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Arrivals tab of Daily lists for Saturday 7 November 2026 in the Hotelier Tools demo: Emma Berg in room 201 with €342.78 balance due and a Balance due note, and Onur Marino in room 104; neither has a Checked in note" caption="Two arrivals and neither shows “Checked in” under Notes. If they're already in their rooms, each one is missing a click." path="/daily/arrivals"}
::

Don't mix up two columns. **Online check-in** says whether the guest has filled in the online form before arriving. “Checked in”, under **Notes**, says their arrival has been marked. Someone can have a perfect form and still be on Confirmed.

If you pick the wrong guest, the same panel has **Undo check-in**. You need a login with permission to change bookings.

### A saved view, so you don't set the filters every night

The **Reservations** table (`/reservations`) does the same with filters. Choose **Today** for the dates, set “Dates of” to **Arrival** and **Status** to **Confirmed**. What's left is today's arrivals without a check-in.

Save it with **Save as new view…** and give it a clear name, such as “Not checked in today”. With **Share with the team**, the whole shift can see it. Tomorrow it will show tomorrow's arrivals.

::callout{type="warning" title="No same-day alert"}
None of these lists will ring you at eleven at night. Hotelier Tools sends no alert for today's arrivals without a check-in: you have to open the list. So it works better as a closing-time habit than as a good intention.
::

## And yesterday's? The “Needs a person” block

The next morning, open **Daily lists** (`/daily`) on the **Overview** tab. The **Needs a person** block shows a line like “Nuria Campos is still not checked in” for each guest who arrived on an earlier day, is still staying and hasn't been checked in. On the **In-house** tab, the same booking carries the note “Not checked in”.

There's a gap worth knowing about: **one-night stays don't appear there**. Someone who arrived yesterday and leaves today no longer counts as staying. To see them, press the **Previous day** arrow and open **Arrivals**. Anyone in yesterday's list without “Checked in” is unmarked, whether they're staying one night or ten.

| When you look | Where | What you find | What's missing |
|---|---|---|---|
| Tonight | Today's **Arrivals** | All of today's unmarked arrivals | Nothing, but you have to open it yourself |
| Tomorrow | **Overview**, “Needs a person” | Guests still staying without a check-in | One-night stays |
| Tomorrow | **Previous day** and **Arrivals** | All of yesterday's unmarked arrivals | Those from earlier days |
| With the check-out task switched on | Its report email | Confirmed bookings from the last 30 days whose arrival date has passed | Today's arrivals |

About that last row: the **Check guests out** task, in **Automated Checks** (`/automated-checks`), lists those bookings as possible no-shows and leaves them alone. But its main job is different: it checks out, in Little Hotelier, the stays that can be closed. It comes switched off. Switch it on if you want both things, not just the list. It is in beta, and we explain it in [the front desk checklist](/blog/hotel-front-desk-checklist-automation).

## Example: three unmarked bookings, three different answers

Hostal Mirador (a hostal is a small Spanish guesthouse) is made up and has twelve rooms. On Thursday 14 January 2027 it was expecting five arrivals. At eleven at night, in **Arrivals**, two show “Checked in” and three don't:

| Guest | Room | Stay | Amount | What really happened |
|---|---|---|---|---|
| Nuria Campos, 2 people | 12 | 14 to 16 January | €138.00 | Arrived at six in the evening |
| Paul Weber, 1 person | 7 | 14 to 15 January | €62.00 | Arrived at nine and asked for an invoice |
| Tomás Rivas, 2 people | 3 | 14 to 17 January | €207.00 | Didn't come |

If someone opens the list that night, it's two clicks and a phone call to Tomás.

If nobody opens it, this is Friday:

- **“Needs a person” shows Nuria and Tomás.** Both appear to be staying, because their nights are still running. The software doesn't know that one is having breakfast and the other never turned up. Only you know that.
- **Paul isn't listed.** He leaves that same Friday. You have to look for him in Thursday's **Arrivals**.
- **Paul's invoice isn't generated.** The invoice task looks for checked-out stays, and his is still on Confirmed.
- **If nobody corrects it and the hostal answers the INE survey, its report will be short by 3 arrivals and 5 nights.** Nuria is 2 people for 2 nights, so 4. Paul is 1 person for 1 night, so 1.

Friday's fix: check Nuria in; check Paul in and then out, and look at his invoice; and for Tomás, no check-in at all.

## What if they didn't come? Handling a no-show in Little Hotelier

Before you mark anything, ask yourself whether that person slept there. **Never check in someone who didn't arrive** just to tidy the list. You'd create a fake stay: it would count in the INE report and could end up with a check-out and an invoice.

We haven't found a no-show status in Little Hotelier's help. A guest who didn't come and one nobody marked look the same, so it pays to decide early, while someone on the shift still remembers.

Depending on the case:

1. **Booking.com booking:** mark the no-show on Booking.com within its time limit. The steps and dates are in [invalid card or no-show on Booking.com](/blog/booking-com-invalid-card-no-show).
2. **Direct or phone booking:** ring first. Then apply your terms and, if appropriate, cancel the booking in Little Hotelier. There is no button to cancel a booking in the Hotelier Tools dashboard.
3. **If you answer the INE survey (Spain):** in the Hotelier Tools report you can press **Did not arrive** next to the booking so it stops holding the report up. We go through it step by step in [the INE occupancy survey guide](/blog/ine-hotel-occupancy-survey).

## A short routine before you close the desk

Stick this next to the computer:

1. Open today's **Arrivals** and press **Refresh**.
2. For each name without “Checked in”, ask: are they in the building?
3. **If they are:** complete their details first, then mark the check-in.
4. **If they aren't but may still come:** look at the expected time and leave a note for the next shift.
5. **If they aren't and you've stopped expecting them:** ring, and treat it as a no-show.
6. In the morning, press **Previous day** and go through yesterday's **Arrivals**. That way you also catch whoever turned up in the small hours.

The order in step 3 matters if you use Guest Engagement. Little Hotelier asks you to complete the check-in form **before** moving the booking to Checked-in, otherwise the report may go out with details missing.

In Spain, travellers' details must also be reported within 24 hours of the start of the stay, whether or not the check-in is marked. The details are in [SES.Hospedajes with Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes is the Interior Ministry's guest register).

::demo-cta{path="/daily"}
::

## You can also ask your AI

If you've connected your own assistant to Hotelier Tools, it can read the daily list. The connection is in beta, and there's a guide for [Claude](/blog/connect-claude-to-little-hotelier), one for [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) and one for [Gemini, Grok and Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Copy this:

::prompt{label="Claude"}
Who arrives today and hasn't been checked in yet? Give me name, room, booking reference and expected arrival time. Check yesterday's arrivals too. Don't change anything, just give me the list.
::

It answers when you ask. It doesn't stand watch at the door. And keep the “don't change anything”: the assistant can also mark a check-in if you ask it to, and you're the one who knows whether the guest is in the room.

## Limits, so there are no surprises

- **There is no same-day alert**, by email or on your phone.
- **Hotelier Tools doesn't know who has walked through the door.** It shows you which bookings are unmarked. Deciding whether the guest came is your job.
- **Statuses go in order.** In Hotelier Tools, a confirmed booking goes to checked in and then to checked out, with no skipping.
- **Marking it late fixes the status, not everything else.** If they've already left, check their invoice and details by hand. There's help in [how to send the guest their invoice at check-out](/blog/send-invoice-to-guest-at-checkout).
- **The Hotelier Tools dashboard is marked as beta.** Its guest register is in alpha, and automatic sending only picks up checked-in bookings.

Hotelier Tools is an independent tool. It is not affiliated with or endorsed by SiteMinder or Little Hotelier. It uses your own property's Little Hotelier login.

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Without a check-in the booking stays on Confirmed, and your totals, the check-out, the invoice and, in Spain, the INE report all depend on it.
- Tonight: **Daily lists > Arrivals** (`/daily/arrivals`) and see who doesn't show “Checked in”. In Little Hotelier, Reservations by check-in date and Confirmed status.
- Tomorrow: “Needs a person” for anyone still staying, and **Previous day** with **Arrivals** for one-night stays.
- First make sure they came. Checking in someone who didn't creates a fake stay.
- If they've already left, check in, then check out, and check the invoice.

To get all the morning lists on paper, carry on with [printable arrivals, departures and housekeeping lists](/blog/little-hotelier-daily-lists).
