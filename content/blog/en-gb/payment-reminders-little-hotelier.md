---
title: "Automatic payment reminders for Little Hotelier: chase unpaid balances before arrival"
seoTitle: "Payment Reminders for Little Hotelier (Automatic, 2026)"
description: "Set up automatic payment reminders for unpaid Little Hotelier bookings: guest reminders before check-in, a team summary, a preview and a log of every send."
date: 2026-11-25
category: operations
tags: [payments, reminders, little hotelier, balance, automation]
keywords: [little hotelier payment reminders, unpaid balance reminder hotel, hotel payment reminder email, little hotelier unpaid bookings, automatic payment reminder hotel, reminder before check in unpaid, little hotelier balance due, hotel deposit reminder]
feature: automations
demoPath: /payments/reminders
cover: /images/blog/demo/en/payment-reminders-rule-editor.webp
coverAlt: "Payment reminder rule editor in Hotelier Tools with a rule name, the reminder steps for guests and the team, and the switch to turn the rule on"
faq:
  - q: "Can Little Hotelier send payment reminders by itself?"
    a: "Not as a reminder rule you control. Hotelier Tools reads the unpaid bookings in Little Hotelier and sends the reminders you set, on the days you choose. Each rule is off until you switch it on."
  - q: "What reminders does a new rule start with?"
    a: "Two guest reminders, 7 and 2 days before check-in, plus a team summary. You can change the days, add or remove steps, and rename the rule."
  - q: "Can I see what a rule would send before it goes live?"
    a: "Yes. Preview reads Little Hotelier and shows what the rule would do today, including the bookings it would contact. It sends nothing and creates nothing."
  - q: "Are paid or cancelled bookings reminded?"
    a: "No. A reminder is refused for a cancelled or paid booking, and a reminder that was already sent to a booking is not sent twice."
  - q: "Does a reminder charge the guest?"
    a: "No. A reminder asks the guest to pay. It does not take money, and the payment link that goes with it is the same one you create in Hotelier Tools."
---

Unpaid balances are the most common reason a hotel calls a guest the day before arrival. Automatic payment reminders send that message for you, on a schedule you control, and log every send so you can see who was chased and who paid. This guide explains how the rules work in Hotelier Tools for Little Hotelier, how to test one safely, and what the log shows.

## Why automate the reminder

Most unpaid balances are not refusals. The guest booked, meant to pay, and forgot. A reminder a week before arrival, and a shorter one two days before, usually clears them. Doing it by hand means checking each booking, writing each message and remembering to stop when the guest pays. A rule does all three, and it does it for every stay that qualifies at the same time.

## What a rule does

A **rule** chooses which unpaid bookings it chases, and then sends its reminders:

- **Guest reminders.** Each step has its own moment, for example 7 days and 2 days before check-in. Each reminder can include a payment link, so the guest pays in one click.
- **Team summary.** A message to your own team listing what is still owed, so the front desk can follow up on a call.
- **A switch.** A rule is saved **off**. Switch it on when you are happy with it, and it starts writing to guests on its schedule.

When you create a rule, it starts with the two guest reminders and the team summary already set. You can rename it, change the days, replace its settings as a whole, or delete it. Deleting a rule removes it and its schedule, but the messages it already sent stay in the log.

## Test before it goes live

Use the **preview** on any rule before you switch it on. Preview reads Little Hotelier and shows what the rule would do today: which bookings it would contact, which reminder step each one falls into, and how much is owed. It sends nothing and creates nothing. You can also preview unsaved settings, so you can try a change before you commit to it.

::prompt{label="Claude"}
Which of this week's arrivals still owe money, and what would a reminder rule send them today?
::

If the preview lists a booking you did not expect, fix it in Little Hotelier before you switch the rule on. Once a rule is on, it writes to guests on its own.

## What stops a reminder

Reminders are careful about what they send:

- A **cancelled** booking is never reminded.
- A **paid** booking is not reminded.
- A reminder that was **already sent** for a booking is not sent again.
- A **single reminder** can also be sent now, outside its schedule, for one booking. This is refused for a cancelled, paid or already reminded booking.

These checks run on the live booking, not on a copy, so a guest who pays after the preview is not chased by mistake.

## Read the log

The log lists every reminder, newest first. For each one you see:

- the booking, and whether the message went to the guest or to the team,
- whether it was sent, failed or skipped, and the reason when it was not sent,
- the amount still owed when it was written,
- whether the payment link that went with it was paid.

Check the log after the first few days. A string of failures usually points to a guest address that bounces, and you can fix it in Little Hotelier before the next step.

## Reminders and the rest of your setup

Payment reminders work alongside the other tools that already read your bookings:

- The **automated checks** flag an unpaid balance on arrival, so the front desk sees it even if the reminder did not reach the guest. See [automated reservation checks](/blog/hotel-front-desk-checklist-automation).
- **Payment links** are the link a reminder can carry. Create one for a single reservation in [payment links for Little Hotelier](/blog/little-hotelier-payment-links).
- Scheduled runs use the same task system as the other automations, with a log and an email on failure.

## Good practice

- Start with one rule for one room type or channel, and check the log for a week before you add more.
- Keep the first reminder early enough that the guest can still pay before arrival.
- Do not use a reminder to chase a dispute. Send those to a person.
- Review the team summary every morning; it is the easiest way to catch what the guest did not answer.

## Summary

- A reminder rule reads unpaid Little Hotelier bookings and sends the reminders you set, on your days.
- New rules start with two guest reminders (7 and 2 days before check-in) and a team summary, and they start switched off.
- Preview shows what a rule would do without sending or creating anything.
- Cancelled, paid and already-reminded bookings are skipped.
- The log shows every send, failure and skip, with the amount owed.
