---
title: "Let the guest do it: invoice details, check-in and waiting list from their own phone"
seoTitle: "Guest portal for small hotels: four self-service pages"
description: "Little Hotelier gives you the booking page. These four pages add a waiting list, invoice details, online check-in and a guest portal."
date: 2026-12-28
category: guests
tags: [self-service, guest portal, online check-in, invoice, waiting list, little hotelier]
keywords: [small hotel guest portal, hotel guest self service, guest self service page for hotels, hotel invoice details form, online check-in for guesthouse, online hotel waiting list, little hotelier guest portal]
feature: waitlist
demoPath: /waitlist/hotel-demo-sol
cover: /images/blog/demo/en/guest-invoice-links-invite.webp
coverAlt: "Guest link settings in Hotelier Tools: the invitation goes on check-out day at 11:00 by email, and on the right What the guest sees shows the Hotel Demo Sol invoice details form"
faq:
  - q: "What is a hotel guest portal?"
    a: "A page belonging to your property where guests ask for what they need themselves. In Hotelier Tools it offers up to four things: their invoice link, their check-in link, the waiting list and your booking page. It doesn't show the booking, and it can't be used to pay or cancel."
  - q: "Doesn't Little Hotelier already do this?"
    a: "Little Hotelier gives you the booking page and, in Guest Engagement, check-in forms of its own; ask whether your plan includes them. If you already use that check-in, leave the Hotelier Tools one off and switch on only the pages you're missing."
  - q: "Do guests need to install an app or create an account?"
    a: "No. They're web pages that open on a phone or computer. On some, the guest confirms who they are with their surname or booking reference."
  - q: "Are these pages switched on by default?"
    a: "No, none of them. The waiting list and the invoice form are in beta; online check-in and the portal are in alpha. You switch each one on separately, and you can stick with just one."
  - q: "What languages are they in?"
    a: "Spanish, English, French, German, Italian, Portuguese, Indonesian and Thai. Text you write yourself isn't translated automatically."
  - q: "Can I put these pages inside my website?"
    a: "Only the waiting list can be embedded in another website, by copying a snippet of code. The others open from a link, which you can put on a button, in an email or on a card."
---

If you use Little Hotelier, you already have the page where guests book. Hotelier Tools can give them four more, so they can do on their phone what usually lands at reception: invoice details, check-in, the waiting list and a portal that brings it all together.

They run on top of your Little Hotelier account and **they all come switched off**. You can switch one on and leave the rest for another day.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It connects with your hotel's own Little Hotelier login.
::

## The problem: questions only the guest can answer

Some details you don't have, and never will until somebody tells you: their company's tax number (in Spain, the CIF), their passport number, which dates would suit them. Asking at the desk means a queue. Asking by email means three messages back and forth.

Today it gets done with a bit of everything:

- A sheet at reception for invoice details, in doctor's handwriting.
- A template email somebody copies, pastes and sometimes forgets to send.
- A notebook of people who asked about August.
- Little Hotelier's check-in form (Guest Engagement), if your plan includes it and you have it switched on.

All of it works. The trouble is that every step goes through your hands.

## The four pages

| Page | What it's for | How the guest gets there | Status |
|---|---|---|---|
| **Invoice form** | Enters company, tax or ID number (CIF or DNI in Spain) and address | A personal link, emailed or copied | Beta |
| **Online check-in** | Fills in each traveller's details before arrival | A personal link, emailed or copied | Alpha |
| **Waiting list** | Asks to be told if a room comes free | A public address, or inside your website | Beta |
| **Guest portal** | Brings together the other three and your booking page | A public, fixed address | Alpha |

In the Hotelier Tools menu they sit together, under **Guest self-service**. None of them needs artificial intelligence. And they share their look, contact details and languages: you set those up once.

## Invoice form: the tax number is typed by the person who knows it

**Where:** **Invoice on Leave > Guest link settings** (`/invoice-on-leave/links/settings`).

1. Switch on **Guest links**.
2. For a single booking, go to **Guest links** (`/invoice-on-leave/links`), press **New link** and choose **Create and email to the guest** or **Create and copy link**.
3. To stop doing it by hand, switch on **Send the invitation automatically**, under **Invite every guest**. By default it goes out on check-out day at 11:00, by email, once per stay.

The guest sees a short form: company, ID document, address and invoice language. They can't change their email or phone number.

What happens to what they type? By default, if it only **fills gaps**, it goes straight into Little Hotelier. If it **changes something that was already there**, it waits for your approval. You can also choose **Review everything**.

::callout{type="note" title="Saved details aren't an issued invoice"}
The form collects the details. For the invoice to go out by itself on check-out day you also need the **Invoice on Leave** task. And nobody checks the tax number with the tax office (Hacienda in Spain): if the guest mistypes a digit, it will be wrong.
::

The full guide is in [invoices in a company name](/blog/invoice-in-company-name).

## Online check-in: the details arrive before the suitcase

**Where:** **Guest register > Register settings** (`/guest-register/settings`), the **Online check-in** switch.

The guest gets their link, confirms who they are, scans their ID with the camera or types the details, adds anyone travelling with them and sends it. The photo is read on their own phone and isn't uploaded, unless you offer an optional box to help improve the scanner and the guest ticks it. You see a list of who has done it and who hasn't.

For hotels in Spain, those details are used to prepare the *parte de viajeros* (the traveller report) for SES.Hospedajes, the Interior Ministry's system. By default no report goes anywhere until a person presses the button. This is the newest part: it starts in the test environment, because no real report has yet been sent with it.

If you already do check-in with Little Hotelier or Chekin, you don't need another. Two forms for the same guest is one too many. More in [online check-in with Little Hotelier](/blog/online-check-in-links-little-hotelier).

## Waiting list: for the dates that are full today

**Where:** **Availability Queue > Public page** (`/availability-watch/public`).

1. Switch on **Page open**.
2. Choose **Any future stay** or **Only stays inside these dates**. The second is very handy for August or Easter.
3. Save and press **Copy link**.

Hotelier Tools needs to know your Little Hotelier booking page: that's where the page's address comes from, and the price the guest will see. If the page says it doesn't have an address yet, check your Little Hotelier login under **Credentials**.

The guest picks dates and leaves their email. If those nights **can already be booked**, the page doesn't add them: it shows your website's price and a **Book now** button. If the nights are full, the guest confirms their email and joins the list.

By default the app checks availability every 3 hours. When every night they asked for is free, it writes to them once with a link to book. **It doesn't hold the room or keep a queue order**: it tells everyone who matches, and the first to book gets it.

It's the only one of the four that can sit inside your website: **Share and embed** (`/availability-watch/embed`) gives you the link and the code.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="The waiting list's Share and embed page: optional fields to pre-fill the link (nights, rooms, adults, children, room type, language and promo code) and below them the demo's public link with a Copy link button" caption="The link can already carry the dates of the long weekend you want to fill." path="/availability-watch/embed"}
::

::demo-cta{path="/waitlist/hotel-demo-sol"}
::

More detail in [the waiting list for August, Easter and long weekends](/blog/hotel-waitlist-august-easter-long-weekends).

## Guest portal: one address for everything

**Where:** **Guest portal** (`/settings/guest-portal`).

Invoice and check-in links are personal: one per booking. You can't print them on a card. That's what the portal is for, with a fixed address such as `…/p/example-hotel`.

1. Type the **Page address**: 3 to 40 letters, numbers and hyphens.
2. Under **What the page offers**, tick what you like: **Get my invoice**, **Online check-in**, **Join the waiting list** and **Book directly**.
3. Switch on **Page is on**, save and press **Copy address**.

A button only appears if that feature is already in use. If you haven't switched on check-in, it isn't there.

For the invoice and check-in, the guest types their **booking reference** and **surname**. Never their email. If the details match, the link goes to the address already on the booking. The page always gives the same answer, whether the booking exists or not: "Check your email. If we find that booking, we email the link to the address on it." So nobody can use it to find out who's sleeping at your hotel.

### What the portal doesn't do

- **It doesn't show the booking**, or let anyone change, cancel or pay for it.
- **It doesn't send a second link.** If that stay has already had one, no other goes out, and the guest sees the same message as ever. In your **Requests** list it shows as **Already sent**, and sending a new link is up to you. This happens, for instance, to someone who already got the automatic invitation on check-out day.
- **With no email on the booking, nothing arrives.** You'll see that in **Requests** too.
- **It doesn't make a QR code.** It gives you the address, and you can make the code with any generator. If you change the address later, the printed code stops working.

## Your colours and your details on all four

A page that looks nothing like your hotel makes people wary, and rightly so. In **Public web settings** (`/settings/guest-profile`) you decide once:

- **The look.** Seven themes: Classic, Nordic, Coastal, Heritage, Plaza, Midnight and **Like my booking page**, which copies your booking page's colours once imported.
- **The contact details.** Name, address, phone and email, exactly as the guest will see them.
- **Hours and the map.**

Under **Preview what guests see** (`/settings/guest-profile/preview`) you can open the invoice form, check-in and waiting list in your theme, at phone and computer size. Look before you send the first link.

The pages come in eight languages. Anything you write yourself, such as a welcome message, isn't translated for you.

## What you ask for, and how the link is protected

A personal link is a key. These are the protections, and what's down to you:

| | Invoice form | Online check-in |
|---|---|---|
| Does it ask who you are? | Yes on links that work more than once; on single-use ones, if you switch it on | Yes, by default |
| Wrong answers | The fifth one locks it | The fifth one locks it |
| Can two links work at once for one booking? | No: the new one cancels the old | No: the new one cancels the old |

Only ask for what you'll use. You don't need the children's passports for an invoice. And check the privacy notice shown on each page: your property is the one responsible for that data. There's just one exception: Hotelier Tools answers for the photos from the optional scanner box.

## Example: a Friday with all four switched on

The Example Hotel has 14 rooms and one person at reception.

- **11:00.** Nuria Prat has just left: three nights, €267.00. She gets the invitation and types her company name and its CIF (Spanish tax number) from the taxi. Those fields were empty, so they go into the booking.
- **12:30.** Tom Becker arrives on Monday and has already done the online check-in for his party of four. The **Guest register** shows **Check-in received**.
- **16:00.** A couple want to come at Easter and the hotel is full. They join the waiting list from the hotel's website. On Saturday a room comes free for all those nights, and at the next check they get the alert with the booking link.
- **19:00.** Iván Soto, who's staying until Sunday, sees the card with the portal address in his room. He wants the invoice sorted. He types his reference and surname, and gets the link at the email on the booking.

Reception still has things to do: check Tom's documents and make sure Nuria's CIF looks right. What it no longer does is copy them out.

## Which one to start with

One at a time. This order usually makes sense:

1. **If you invoice companies**, the invoice form. It's useful from the first check-out.
2. **If you fill up in season**, the waiting list. First load the rates and availability for those dates into Little Hotelier.
3. **If you get a queue at arrival**, online check-in. It's alpha: try it on a few bookings first.
4. **The portal, last.** Without the others switched on it has hardly anything to offer.

Try each page as if you were the guest. If you don't understand it on your phone first time, neither will they.

## Summary

- Little Hotelier gives you the booking page. Hotelier Tools adds invoice details, check-in, a waiting list and a portal that brings them together.
- They all come switched off. The waiting list and invoice form are in beta; check-in and portal in alpha.
- The portal never asks for an email or says whether a booking exists. The link goes to the email address on the booking.
- The waiting list tells guests; it doesn't book. The form saves details; it doesn't issue the invoice.
- If you already use Little Hotelier's check-in or Chekin, don't switch on another.

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.
