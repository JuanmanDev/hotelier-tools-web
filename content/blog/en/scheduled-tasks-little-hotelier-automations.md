---
title: "Scheduled tasks for Little Hotelier: when each automation runs, how to change it and why it sometimes does nothing"
seoTitle: "Little Hotelier Scheduled Tasks and Automations (2026)"
description: "See when each Little Hotelier automation runs, set its cron schedule, run it now, pause it and read the log. Fix the usual reason an automation does nothing."
date: 2026-11-25
category: operations
tags: [scheduled tasks, automations, cron, little hotelier, log, operations]
keywords: [little hotelier automation, hotel scheduled tasks, cron hotel software, hotel automation not running, little hotelier scheduled reports, hotel software background jobs, automatic invoices schedule hotel, hotel automation log]
feature: automations
demoPath: /automations
cover: /images/blog/demo/en/automated-checks-lifecycle.webp
coverAlt: "Automated checks lifecycle in Hotelier Tools: the scheduled moments of a stay, from booking to check-out, each with its own job"
faq:
  - q: "Why does an automation do nothing?"
    a: "The most common reason is that no scheduled task exists for it. The feature can be set up correctly and still never run, because nothing calls it on a schedule. Check the task first, then the feature."
  - q: "How do I set the schedule?"
    a: "Use a five-field cron expression. For example, 0 1 * * * means every night at 01:00. Each function has a minimum interval, and a schedule shorter than that is refused rather than quietly changed."
  - q: "Can I run an automation now?"
    a: "Yes. Run now uses the task as it is configured, with all its effects. It may issue invoices, email guests or write rates, so check its configuration first and make sure you have the permission to run it."
  - q: "Can I pause a task without deleting it?"
    a: "Yes. You can pause and resume a task. The schedule is kept, so you can resume it at the same time."
  - q: "Where can I see what ran?"
    a: "In the run log. Every run is recorded, and a failure reaches your email."
---

Automations are the jobs that run without you: the automated checks, the invoices at check-out, the competitor price refresh and the inbox polling. Each one is a scheduled task. This guide explains where to see them, how to set or change a schedule, how to run one by hand, and why an automation sometimes appears to do nothing.

## Why an automation seems to do nothing

Most "the feature does nothing" reports come from one cause: the feature is set up correctly, but no scheduled task runs it. Hotelier Tools checks this first. For every function that can run on a schedule, the task page shows whether a task exists and when it runs. Look there before you change any settings in the feature.

Examples of scheduled functions include the availability watch, the invoices at check-out, the messaging poll and the competitor price scrape.

## See the tasks

Each feature creates its own task when you save it. For example:

- **Automated checks**: saving and activating a moment sets the recommended schedule, such as every night at 23:30 for new bookings.
- **Invoice at check-out**: the daily task is created for 16:00, after check-out.
- **Automatic check-out**: the daily task is created for 15:05.

The **Automations** page (`/automations`) lists the tasks, their schedules, whether they are paused, and the last runs.

## Set or change a schedule

A schedule is a five-field cron expression, read as minute, hour, day of month, month and day of week. For example:

- `0 1 * * *` runs every night at 01:00.
- `30 23 * * *` runs every night at 23:30.

Each function has its own floor. A task that signs in to Little Hotelier cannot run every minute, so a schedule shorter than the floor is refused. It is not quietly changed, so you always know what will run.

## Pause and resume

You can pause a task and resume it later. The schedule stays the same, so resuming does not mean choosing the time again.

Pause a task when you are changing a setting it depends on, such as the rates or the invoice details. Resume it when the change is saved and checked.

## Run now

**Run now** starts a task as it is configured, with its whole reach. Be sure of what it does before you press it. A task can issue invoices, email guests or write rates to Little Hotelier. Running it needs the permission for that function, and the plan must include its feature.

For a test, look first at what the task will do on the feature's own page, then run it on one reservation, or on a short date range, if the feature offers that.

## Read the log

Each run is recorded in the log with its start, its result and any error. When a run fails, you get an email, so a broken automation does not stay silent for a week.

Check the log after a change to a schedule, and after the first run of a new feature. If a run is missing from the log, the task did not run at all, which points back to the schedule.

## Good practice

- Check that a task exists before you change anything else.
- Use the schedule the feature recommends, and change it only when you know why.
- Pause, do not delete, while you test a change.
- Read the log after every change, not only when something breaks.

## Summary

- Most "does nothing" reports are a missing scheduled task. Check the task first.
- Schedules are five-field cron expressions, and each function has a minimum interval.
- Pause and resume keep the schedule. Run now uses the task as configured, with all its effects.
- The log records every run, and a failure sends you an email.
