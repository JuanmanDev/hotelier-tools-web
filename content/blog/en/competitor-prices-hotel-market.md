---
title: "Competitor prices for your hotel: see what nearby hotels charge each night, and where your channels stand"
seoTitle: "Competitor Prices for Hotels: Nightly Rate Check (2026)"
description: "Track what nearby hotels charge each night, see how fresh every price is, weight your real rivals and check your rates on each channel against Little Hotelier."
date: 2026-11-25
category: pricing
tags: [competitor prices, rate shopping, pricing, channel parity, revenue]
keywords: [competitor prices hotel, hotel rate shopping, compare hotel prices nearby, competitor rate monitoring hotel, hotel channel parity, booking.com parity check hotel, hotel price comparison tool, little hotelier competitor prices]
feature: dynamic-pricing
demoPath: /competitor-prices
cover: /images/blog/demo/en/competitor-prices.webp
coverAlt: "Competitor Prices page in Hotelier Tools showing nightly prices of nearby hotels next to the property's own rate, with the date of the last reading for each night"
faq:
  - q: "How often are competitor prices read?"
    a: "Each night has a freshness date, the last time it was read. A refresh queues a scrape only for nights older than the freshness setting, and a window with nothing stale is not read again unless you force it."
  - q: "Can I see what the refresh would do before it runs?"
    a: "Yes. A dry run only says which nights would be read, and sends no scrape."
  - q: "Which competitors count in the price?"
    a: "The city and the direct competitors you pin decide the market median. Each pinned competitor has a weight from 0 to 5: 0 shows the hotel but does not count it, 3 is the default for a pinned hotel, and other comparable hotels count at 1."
  - q: "What is channel parity?"
    a: "Parity compares your price on each channel with your Little Hotelier base rate, night by night for up to 28 nights. It shows parity, a discount such as a mobile or member deal, or a markup."
  - q: "Do competitor prices change my rates by themselves?"
    a: "Not unless you turn on autopilot. Recommendations are written to Little Hotelier only after you confirm them."
---

A rate is only good if you know what the market is charging for the same night. Competitor prices show you what the hotels around you ask, night by night, next to your own rate. Hotelier Tools keeps the readings, shows how fresh each one is and tells you where each sales channel stands against your base rate. This guide explains what the page shows, how to choose the rivals that count, and how to read channel parity.

## Set the market first

Competitor prices only make sense for the right market. In the pricing settings, choose your city and the real rivals: the hotels a guest would compare you with, not the whole district. Pinned rivals are the ones that matter most, because they keep their own weight in the median.

## Read the page

**Competitor Prices** (`/competitor-prices`) shows the latest scraped price for each channel, each hotel and each night of a window you choose. Three things help you read it:

- **Freshness.** Every night shows when it was last read. A reading from last week is not the same as one from this morning.
- **Coverage.** The page shows which windows have data at all, so you can see a gap before you trust the average.
- **Your own public rates.** Your prices from your booking widget appear next to the others. If the widget does not answer in time, the page says so rather than showing an old number.

## Refresh only what is stale

A refresh queues a scrape of the nights that are older than your freshness setting. It answers at once and runs in the background; follow the job on the same page. A window where every night is fresh is not queued again unless you force it. If you are not sure what a refresh will cost in time, run a **dry run** first. It tells you which nights would be read and sends nothing.

::prompt{label="ChatGPT"}
For the next 14 nights, where am I more than 10% above the median of my direct competitors?
::

## Choose the rivals that count

Each direct competitor can be tuned:

- **Weight** from 0 to 5 controls how much the hotel counts in the market median. A pinned hotel starts at 3, and any other comparable hotel starts at 1. A weight of 0 keeps the hotel on the page without letting it move your price.
- **Undercut** lets you price a set amount below a rival's OTA price. The result always ends just under it after rounding, and never below your minimum price.
- **Unpin** removes a hotel and drops its settings with it.

Start with three to five real competitors. A long list of loosely comparable hotels gives you an average that looks precise but does not describe your guests.

## Read channel parity

Guests see your rate on several channels, and each channel may show a different price. **Channel parity** (`/competitor-prices/parity`) compares your price on each channel with your Little Hotelier base rate, night by night for up to 28 nights from today. Each night is one of three things:

- **Parity.** The channel shows the same price as your base rate.
- **Discount.** The channel shows less, for example a mobile or member deal.
- **Markup.** The channel shows more.

A discount is not always a mistake. It is a mistake when it is larger than the one you planned, or when a channel quietly undercuts your direct rate for the same room. Parity shows you which one it is.

## What stays in your control

Competitor data informs your decisions. Recommendations come with the reason behind each number, and nothing is written to Little Hotelier until you confirm it, unless you have turned autopilot on yourself. Read the reasons first, especially after a big change in the market.

## Good practice

- Refresh before a pricing review, not every hour.
- Check freshness before you act on a gap in the data.
- Review parity weekly, because a channel can drift away from your base rate without any change on your side.
- Keep your minimum price realistic, so an undercut never sells below cost.

## Summary

- Competitor Prices shows nightly prices from the rivals you choose, with a freshness date for every night.
- A refresh queues only stale nights, and a dry run shows what it would do.
- Weights from 0 to 5 decide how much each competitor moves the median, and 0 shows a hotel without counting it.
- Channel parity compares each channel with your base rate: parity, discount or markup, up to 28 nights.
- Nothing changes in Little Hotelier until you confirm a recommendation.
