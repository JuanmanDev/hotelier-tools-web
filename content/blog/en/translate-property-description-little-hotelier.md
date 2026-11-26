---
title: "Translate your hotel description for Little Hotelier with AI, review it, then publish it to every channel"
seoTitle: "Translate Little Hotelier Descriptions with AI (2026)"
description: "Translate your property and room descriptions into each guest language with AI, check the cost first, review each draft and publish it to Little Hotelier."
date: 2026-11-25
category: ai
tags: [translation, property description, little hotelier, ai, multilingual, channels]
keywords: [little hotelier translation, translate hotel description ai, hotel description multiple languages, little hotelier property description, hotel room description translation, multilingual hotel listing, translate booking.com hotel description, little hotelier language settings]
feature: ai-assistant
demoPath: /settings/property-details
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Hotelier Tools dashboard overview, the starting point for the property settings where hotel texts are kept and translated"
faq:
  - q: "Can Hotelier Tools translate my Little Hotelier descriptions?"
    a: "Yes. Property and room texts are read from Little Hotelier, and AI drafts the missing translations for each guest language you set up. Nothing is saved until you review it."
  - q: "How much will the translation cost?"
    a: "Ask for an estimate first. It lists each call, the worst-case amount it is allowed, and the total in micro-dollars, and it calls no model. If the account cannot pay now, the estimate says so."
  - q: "Do AI translations overwrite my own texts?"
    a: "No, by default. Only missing translations are drafted. Overwriting saved translations is an explicit choice."
  - q: "How do I send the texts to Little Hotelier?"
    a: "Publish one group at a time, such as the general tab, a room type or the rate plans, or publish all pending groups. Each publish is written to a log with what was asked and Little Hotelier's own answer."
  - q: "Does the weekly read undo my changes?"
    a: "A text you change in Hotelier Tools is marked as yours, and the weekly read from Little Hotelier keeps it. Saving Little Hotelier's own value again removes the mark."
---

A guest who reads your hotel in their own language books more often. Little Hotelier stores your descriptions, but it does not translate them for every channel and guest language. This guide shows how Hotelier Tools reads your property and room texts, drafts the translations with AI, lets you check them, and publishes the result back to Little Hotelier.

## What gets translated

**Property & rooms** (`/settings/property-details`) holds the guest-facing texts of the property: the general and policy texts, every room type with its name, description and facts, the rate plans and the extras. Each text shows its source, its translations, and whether the AI reads it. The room types' order is kept too.

The base language is your own. Every other guest language you set up gets its own draft.

## Read first

Press the read action, or let the nightly `refreshPropertySetup` task do it. The read pulls the property facts, room types, rate plans and extras from Little Hotelier, and it keeps each room type's physical rooms. Nothing is written to Little Hotelier during a read.

## Estimate before you spend

Before any AI call, press **Translate the rest with AI** and check the estimate. It lists the calls, each within its per-call limit, and a long text is split by language. It shows the worst case each call is allowed to cost, the sum, and whether your account can pay it now. The estimate calls no model and costs nothing.

::callout{type="tip" title="Estimate, then translate"}
Start with one language and one room type. Check the cost and the quality of the draft, then translate the rest.
::

## Translate, then review

The translation step drafts the missing translations for every text and every language except the base one. By default it does not replace texts you have already saved. If you want that, you have to say so with an explicit overwrite.

The drafts are saved only after you review them. Read each one against the original: check room names, distances, policies and prices, because a translation can get a fact wrong and it will be published under your name.

Every AI draft is paid for from your account. The actual cost is charged, not the worst case, and it is shown with the draft.

## Publish to Little Hotelier

**Publish changes to Little Hotelier** writes what you changed to Little Hotelier. You choose what to send:

- **One group** at a time: the general or policy tab, one room type, one rate plan, one extra, a translation tab, the rooms of a room type, or the order of the room types.
- **All pending groups**, in turn, with a limit per call.

Each publish appears in the log on the same page, newest first, with the group, the outcome and Little Hotelier's own words. Check that log after every publish.

## Keep your changes

A text you change in Hotelier Tools is marked as yours. The weekly read from Little Hotelier keeps that text. If you later want Little Hotelier's value back, save it again there, and the mark is removed.

The property name guests see is set separately, per booking channel and guest language. Every guest message uses it, from payment reminders to check-in links. See [how to use the property name in every channel](/blog/little-hotelier-integrations) for the channel side.

## Good practice

- Keep the base language accurate first. Every translation starts from it.
- Review the first draft for each language with a speaker of that language.
- Publish one group at a time for the first round, so a problem is easy to find in the log.
- Check the booking channels after each publish, because each channel can show the text differently.

## Summary

- Property and room texts are read from Little Hotelier, then drafted into each guest language with AI.
- The estimate shows the cost before anything is spent.
- Existing translations are kept unless you choose to overwrite them.
- Drafts are saved only after your review.
- Publishing writes one group or all pending groups to Little Hotelier, and every publish is logged.
