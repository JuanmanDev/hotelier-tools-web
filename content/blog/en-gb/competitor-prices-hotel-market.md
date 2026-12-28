---
title: "Hotel competitor prices: how to see what your neighbours charge without checking every day"
seoTitle: "Hotel competitor prices for Little Hotelier users"
description: "Compare nearby hotels' prices with your Little Hotelier rates, night by night: who to pick, which nights to check and why the figures don't match."
date: 2026-11-25
updated: 2026-12-28
category: pricing
tags: [competitor prices, rate shopping, pricing, channel parity, revenue, little hotelier]
keywords: [hotel competitor prices, compare hotel prices nearby, little hotelier competitor rates, hotel rate shopping, hotel channel parity, booking.com parity check, what do hotels near me charge, competitor rate monitoring hotel]
feature: dynamic-pricing
demoPath: /competitor-prices
cover: /images/blog/demo/en/competitor-prices.webp
coverAlt: "Competitor Prices page in Hotelier Tools for 3 to 17 October 2026, with the Automatic competitor refresh card, filters by vendor, price and distance, and a line chart of the nightly price of demo properties"
faq:
  - q: "Does Little Hotelier show me competitor prices?"
    a: "Yes. Under My Apps > Insights there is the Competitor rates report, which compares your property with up to ten competitors from Booking.com for up to 30 days. Check whether it appears in your account, because the help centre doesn't say which plans include it."
  - q: "How often are prices read in Hotelier Tools?"
    a: "The automatic task runs every day, but it reuses nights read recently: fourteen days unless you change the setting. Each night shows when it was read. For fresher figures, lower that number or force a fresh reading."
  - q: "Why don't I see the same price when I open Booking.com?"
    a: "Because a reading is a snapshot of one moment, for one night, two people and no sign-in. Other dates, a different number of people, a member or mobile discount and taxes all change the figure."
  - q: "How many competitors should I choose?"
    a: "Three to five that a guest would really compare with yours. You can mark more, but a long list of hotels that are nothing like yours gives a benchmark that doesn't describe your guests."
  - q: "What is channel parity?"
    a: "It means comparing your Little Hotelier rate with the price a booking site shows for your own hotel. If the site shows more, there is a markup. If it shows less, a discount, which may be an offer you switched on."
  - q: "Do these prices change my rates by themselves?"
    a: "No. The competitor page only reads and compares. Price recommendations are a separate feature and are not written to Little Hotelier until you confirm them, unless you turn on autopilot."
---

If you use Little Hotelier, you can see your competitors' prices in three ways: by hand on Booking.com, in Little Hotelier's **Competitor rates** report or on the **Competitor Prices** page in Hotelier Tools. Finding next door's figure isn't the hard part. The hard part is comparing like with like and knowing which nights deserve your attention.

## Elena has no time to watch the neighbours

Elena runs a fourteen-room guesthouse on Little Hotelier. She and her guesthouse are made up, but you probably know someone like her.

In May she did it properly. She opened Booking.com, searched for her town, jotted down what three hotels in her street were asking and adjusted her rates. She meant to do it every Monday. The next Monday the boiler broke. The one after, the breakfast assistant was off. By October the notebook was still open at May, and so were the rates.

Elena doesn't need to study the market. She needs to know, now and then, three things:

- which nights in the coming weeks she is far below her neighbours
- which nights she is far above
- what a guest actually pays for her room on Booking.com

The third sounds silly, since she sets the price. It isn't.

## Choose real competitors

Before looking at any figures, choose who you are comparing yourself with. A competitor is the hotel your guest has open in the next tab, not the most famous one in town.

Ask yourself:

1. **Is it in the same area?** A twenty-minute walk is another area to someone arriving with suitcases.
2. **Does it offer something similar?** A guesthouse with shared bathrooms doesn't compete with a four-star hotel, even if they share a pavement.
3. **Is its review score similar?** A point's difference in reviews can justify a difference in price.
4. **Has it taken guests from me?** If someone cancelled and told you where they were going, you have a name already.

Stick to three to five. With two, if one closes for building work you are left with no benchmark. With twenty, you get a benchmark made of hotels your guests never look at.

## How to check by hand

It works, as long as you search the same way every time:

1. Open a private browser window, without signing in. With your account you see discounts others don't.
2. Search your town for **one night** and **two people**.
3. Note your competitors' prices and also **your own**, exactly as it appears there.
4. Repeat for a Friday, a Saturday and a Tuesday.

That is Elena's notebook method. Its only flaw is that it depends on Mondays.

## How to see it in Little Hotelier: the Competitor rates report

Little Hotelier has its own report under **My Apps > Insights > Competitor rates**. As of December 2026, [its help centre](https://helpcentre.littlehotelier.com/en/articles/8673694-competitor-rates-report) explains that:

- you choose up to **ten** competitors, and it recommends at least three
- you see up to **30 days** ahead
- prices come from **Booking.com** and update every 24 hours, or when you press **Refresh**
- you can filter by nights and number of guests

If it appears in your account and that's enough for you, use it. It's where you already work and it updates itself. The help page doesn't say which plans include it.

## How to see it in Hotelier Tools

Hotelier Tools is an independent product that works on top of your Little Hotelier. Its **Competitor Prices** page (`/competitor-prices`), in beta, brings several booking sites together and puts the prices from your own Little Hotelier booking website right at the top, as **Direct (LH)**.

| | By hand | Little Hotelier's Competitor rates | Hotelier Tools Competitor Prices |
|---|---|---|---|
| Where it looks | Wherever you do | Booking.com | Booking, Expedia, Google, Hostelworld and Agoda |
| Who you are compared with | Whoever you write down | Up to 10 | Whoever the sites show in your town; you mark your direct ones |
| Days ahead | As many as you can bear | Up to 30 | Up to 60 per reading |
| Updates | When you remember | Every 24 hours | Daily task, which reuses nights read recently |

### Set it up the first time

1. Open **Pricing settings > Competitors & market** (`/pricing/settings/market`).
2. Under **Where to look**, type your **Market (city)**. With no city, nothing is read.
3. Under **Your own property's names on the OTAs**, type yours exactly as it appears on Booking or Expedia. That way it finds you and doesn't count you as your own competitor. OTAs are online travel agencies, the booking sites.
4. Under **Direct competitors**, type the names of the ones you chose. If some data has already been read, **Suggested competitors** offers similar properties that you can add with one click.
5. Save.

A name that doesn't match the one the site shows doesn't count. Copy and paste it, accents and all.

### Read the prices

On **Competitor Prices**, press **Scrape data…**, pick the dates and press **Queue scrape**. It is a slow job and runs in the background, so you can close the page and look after whoever has just walked in. The **Refresh** button is something else: it only reloads what had already been read.

So that it doesn't depend on your memory, there is the **Automatic competitor refresh** card, with a daily task at 05:00. Check that it isn't paused.

::callout{type="tip" title="The setting that decides whether a price is recent"}
The daily task looks at the next 14 nights and reuses any it read less than 14 days ago. With those values, a night can keep its first reading until the day arrives. If you want fresher prices, lower **Reuse scraped prices for** to 2 or 3 days under **Competitors & market**. For a one-off, tick **Force re-scrape all days** when you scrape.
::

### Look only at what matters to you

The page can show you half the town. Trim it:

- Press the **star** next to a property to mark it as a direct competitor, and filter by **Direct competitors only**.
- Pick a single **Vendor**, for example Booking. Comparing your Expedia price with next door's on Booking is mixing things up.
- Look at the **Fr–Sa** and **Sun** columns separately. An average for the whole week hides Saturdays.
- Watch for the **amber dots** on the dates: they mark nights with an out-of-date reading.

Under **How much each one counts** you give each competitor a weight from 0 to 5. The ones you mark start at 3, and other comparable properties count 1. At 0, it shows but doesn't count. That weight only affects price recommendations; the table always shows the price as it is.

## What Elena found out about a Friday

Elena looks at Friday 12 March 2027, for two people. In Little Hotelier, her cheapest room, a double, is **€70**. She knows that Hostal El Faro next door is asking €78. She relaxes: she is the cheapest in the street.

Then she filters by Booking, without ticking **Direct competitors only**, because that filter would hide her own listing too. And she sees this (made-up hotels and prices):

| Property | Price on Booking, Friday 12 March |
|---|---|
| Hostal El Faro | €78 |
| **Elena's guesthouse** | **€82** |
| Pensión Las Palmeras | €84 |
| Hotel Miramar | €95 |

She isn't €8 cheaper than El Faro. She is €4 dearer. The €70 is her Little Hotelier rate, and someone searching on Booking.com never sees it: there her double comes out at €82, **17% more** (82 ÷ 70 = 1.17). The gap may come from an adjustment somebody made on the channel to cover commission, which everyone has since forgotten.

What does Elena do? She doesn't rush to cut the price. She asks herself three questions:

1. **Do I want that markup?** If she added it to cover commission, it may make sense. It's worth [doing the sums on Booking.com commission](/blog/booking-com-commission).
2. **Is my room worth €4 more than El Faro's?** With a better score and breakfast, perhaps it is.
3. **What happens if I go down?** With the same markup, to show at about €77 on Booking.com she would have to put €66 in Little Hotelier. And €66 would also be the price for anyone who phones.

That night she leaves the price alone and makes a note to review the markup. Deciding took her less time than finding the notebook.

### The card that does that comparison for you

On the same page, **Channel parity — your property on the OTAs** does that sum night by night, for up to 28 nights. Press **Analyze** and you will see **LH rate**, **Shown** and a verdict:

| Verdict | What it means | What to check |
|---|---|---|
| **parity** | The site shows almost the same as your rate, within 3% | Nothing |
| **markup** | The site shows more | A channel adjustment, commission or taxes |
| **discount** | The site shows less | An offer you switched on, or one you had forgotten |
| **per bed** | Hostelworld shows the price of a bed | Don't compare it with a room |
| **unknown** | Not enough data | Read that date again |

It uses your base rate, the one for the cheapest room. If your property doesn't appear, check how you typed its name under **Competitors & market**.

## Which nights to check first

Don't give thirty nights the same attention. Start with these:

1. **Next Friday and next Saturday.** They leave you the least time to put things right.
2. **Nights when you are by far the cheapest.** You may still be on your low-season rate.
3. **Nights when you are the dearest and still empty.** Here it does make sense to come down, or to drop a minimum stay. See [what CTA, CTD and stop sell do](/blog/little-hotelier-cta-ctd-stop-sell).
4. **Long weekends, local festivals and August.** The daily task only reaches 14 nights ahead, so read these yourself with **Scrape data…**, in batches of up to 60 days. If you're already full, don't lose the people who ask: put them on [a waiting list](/blog/hotel-waitlist-august-easter-long-weekends).
5. **Nights when a neighbour disappears.** It may be full. It may also be that the site didn't show it in that search. Check before you put your price up.

One fixed look a week is worth more than looking daily for a week and then giving up. If you'd rather ask, an assistant connected to Hotelier Tools can read the same data:

::prompt{label="Ask your assistant"}
Over the next 14 nights, on which nights is my property more expensive on Booking than my direct competitors? Tell me the difference in euros and when each price was read.
::

## Why the price doesn't match the one you see

You open your neighbour's link and it says something else. It is almost always for one of these reasons:

- **It's a snapshot.** Booking sites change prices at any hour, and the page shows those from the last reading.
- **It's for two people and one night.** That is what Hotelier Tools compares unless you change the setting. The site's link may open with other dates and other guests.
- **You see discounts others don't.** Signed in to Booking.com or on your phone, you get member or mobile prices. The reading is anonymous.
- **Taxes.** Some sites include them in the results and others add them at checkout.
- **Cancellation.** The cheapest offer is usually non-refundable. The one you see highlighted may be the flexible one.
- **Hostelworld sells beds.** A €24 dorm bed is not a €24 room.

So use these figures to get your bearings, not to argue over a euro.

## And if you want it to suggest a price?

Hotelier Tools also has price recommendations, in alpha, under **Price config** (`/price-recommendations`). They start from your own rate and use your competitors as a reference, each with its weight. You can also ask to stay one euro below a particular competitor, only with your cheapest room and never below your minimum price.

Nothing is written to Little Hotelier until you confirm it, unless you turn on the autopilot yourself (it comes switched off). There is more detail in [dynamic pricing with Little Hotelier](/blog/dynamic-pricing-little-hotelier).

## Limits worth knowing

- **The feature is in beta.** It reads the public pages of booking sites, and when a site changes its website a reading can fail.
- **Not every hotel is there.** Only those each site shows for your town. Not every site has prices in every town.
- **It doesn't know whether your neighbour is full.** It sees public prices, not their occupancy.
- **It compares each property's cheapest offer**, not your family room with theirs.
- **It doesn't know what your guesthouse is worth.** The view, the breakfast and someone remembering the guest's name appear in no table. You add those.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder, Little Hotelier, Booking.com or the other booking sites.
::

::demo-cta{path="/competitor-prices"}
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Choose three to five competitors your guest would really compare.
- Little Hotelier has its own report, **Competitor rates**: up to ten competitors and 30 days, with data from Booking.com.
- **Competitor Prices** in Hotelier Tools brings several sites together and puts your prices alongside. Always check when each night was read.
- Compare site with site. Your Little Hotelier rate is not what the guest sees: check **Channel parity**.
- Start with next weekend and the nights where you are out of line.
- The page changes no price. You decide. More on the feature under [dynamic pricing](/tools/bot/dynamic-pricing).
