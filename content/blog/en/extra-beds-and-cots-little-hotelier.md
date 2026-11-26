---
title: "Extra beds and cots for Little Hotelier: know who needs one before they arrive"
seoTitle: "Extra Beds and Cots in Little Hotelier (Automatic, 2026)"
description: "Find every arrival that needs an extra bed or a baby cot in Little Hotelier, see which room types are short, and tell the front desk and the guest in time."
date: 2026-11-25
category: operations
tags: [extra beds, cots, little hotelier, front desk, rooms, arrivals]
keywords: [little hotelier extra bed, little hotelier cot, hotel extra bed management, hotel baby cot request, extra bed room capacity hotel, children in bed hotel count, hotel extra bed reminder, little hotelier room capacity]
feature: automations
demoPath: /extra-beds/upcoming
cover: /images/blog/demo/en/extra-beds-upcoming.webp
coverAlt: "Upcoming arrivals in Hotelier Tools that need an extra bed or a cot, listed by date with the room type and the number of extra beds"
faq:
  - q: "How does the system decide that a stay needs an extra bed?"
    a: "It compares the guests in the reservation with the beds each room type includes. Children sharing a bed, and infants who need a cot, are counted the way you set them in the extra-bed settings."
  - q: "What if the room's bed count is not known?"
    a: "The arrival is listed separately as one whose room beds are not known. It is never guessed. Type the number of beds for that room type, or let Hotelier Tools read the room types from Little Hotelier again."
  - q: "Who is told about extra beds?"
    a: "The people you choose in the settings, by the channels you choose, on the schedule of the notifyExtraBeds task. Recipients must be your own addresses, and a WhatsApp number must be in international form."
  - q: "Does this change anything in Little Hotelier?"
    a: "No. Reading the room types and the upcoming arrivals changes nothing in Little Hotelier, and the notices only go to your team or your own addresses."
  - q: "What happens when the Little Hotelier sign-in is paused?"
    a: "The room read is refused with a clear message, and nothing is tried. Fix the sign-in in Little Hotelier, then read the room types again."
---

Extra beds and baby cots are one of the most common surprises at the front desk. A family books a standard double, the reservation has three guests, and nobody has prepared a bed. This guide shows how Hotelier Tools finds the arrivals that need an extra bed or a cot, tells the people who prepare the room, and what to do when the room type does not say how many beds it has.

## What counts as an extra bed or a cot

Little Hotelier stores the guests of a reservation, but not always the bed a room type actually has. Hotelier Tools works it out with two rules that you set:

- **Children in a bed.** A child who shares a bed is counted as a guest who needs a place, so a room with two included guests and a child becomes an extra-bed stay.
- **Infants in a cot.** An infant who needs a cot is listed on its own, so the desk can prepare one even when the room has enough beds.

Each room type has its own number of beds: the guests Little Hotelier includes, and the number your property typed when that differs. The settings page shows both, so you can see where a room type's number came from.

## See the arrivals that need one

**Upcoming** (`/extra-beds/upcoming`) lists the arrivals that need an extra bed or a cot, from today to a date you choose. The default is the next 14 days and the maximum is 31. Each row shows the arrival date, the room, the guests and what is needed. A separate list shows arrivals whose room beds are not known, so nothing is guessed.

::callout{type="tip" title="Check the unknown ones first"}
An arrival whose room beds are unknown is not an error. It means the room type has no bed count yet. Fill in that room type once, and every future arrival of that room is decided automatically.
::

## Tell the team in time

The **notifyExtraBeds** task sends the notice to the people you choose, on the schedule you set. It also records when it last ran, so you can see that the team was told. You choose:

- who receives the notice, from your own addresses only,
- the channels, such as email or WhatsApp; a WhatsApp number must be in international form.

Check the notice against the upcoming page for the first few runs, so you know the two agree for your property.

## Keep room types right

The room types page in Little Hotelier includes a guest count and a maximum for each room. Hotelier Tools reads that page when you ask it to, and the notifyExtraBeds task does the same on each run. If you change a room in Little Hotelier, read the room types again so the decision uses the new numbers. If you need a different number for your own house rules, type it into the room type. You can also send an explicit `null` to go back to Little Hotelier's number.

Some settings are refused rather than fixed silently: a number out of range, an address that is not your own, or a WhatsApp number without the international prefix. The message says what to change, so you are never left with a quiet wrong value.

## When Little Hotelier sign-in is paused

If Little Hotelier pauses the sign-in after failed logins, Hotelier Tools says so and does not try the read at all. Fix the sign-in in Little Hotelier first, then read the room types again.

## Practical checklist

- Set the bed count for every room type once, and check it after a room is renovated.
- Decide who gets the notice and how far ahead it looks.
- Keep the upcoming list open on the morning shift for the first week.
- For a family with a baby, confirm the cot with the guest; the notice is a reminder, not a booking.

## Summary

- The upcoming list shows every arrival that needs an extra bed or a cot, with a separate list for unknown room beds.
- Children sharing a bed and infants needing a cot are counted by the rules you set.
- The notifyExtraBeds task tells your team on schedule, by the channels you choose.
- Nothing changes in Little Hotelier; the notices go to your own addresses.
- A paused sign-in stops the room read with a clear message. Fix the sign-in, then read the room types again.
