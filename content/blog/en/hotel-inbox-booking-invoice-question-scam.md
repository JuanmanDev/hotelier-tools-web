---
title: "Booking, invoice, question or scam? How to sort your hotel's email"
seoTitle: "How to organize hotel email into four piles"
description: "Bookings, invoices, questions and scams land in one inbox. A four-pile method for small hotels, guesthouses and B&Bs that use Little Hotelier."
date: 2026-12-28
category: operations
tags: [hotel email, inbox, scams, invoices, front desk, little hotelier]
keywords: [how to organise hotel email, hotel inbox management, managing hotel emails, front desk email, gmail filters for hotels, hotel email scam, guest invoice request, little hotelier email]
feature: guest-inbox
demoPath: /messaging
cover: /images/blog/demo/en/hotel-email-invoice-address.webp
coverAlt: "Invoice address card in Hotelier Tools with recent mail from three suppliers already sorted: an order email held because no invoice file was attached, an urgent change of bank details held because it looks like fraud, and an imported invoice. Made-up demo data"
faq:
  - q: "How do I organize the email of a small hotel?"
    a: "Use four piles: wants to come, wants an invoice, has a question and I don't trust it. Give each one a sign, an action and a person. Then use mail rules to clear away the repetitive stuff, and leave anything involving money or data to a person."
  - q: "Does Hotelier Tools sort emails by itself?"
    a: "It doesn't label them booking, invoice, question or scam. It files away newsletters and automatic notices, scores each email for scam risk and looks up the sender's reservation in Little Hotelier. With those clues, you decide."
  - q: "Does it catch every scam?"
    a: "No. It gives you warning signs with a percentage and the reasons. There are scams it doesn't recognize, and a genuine guest who sends a passport through a link can be flagged. If in doubt, check the booking and pick up the phone."
  - q: "Do I need artificial intelligence for this?"
    a: "No. The newsletter filter, the scam score, the reservation lookup and the detection of billing details all run on fixed rules. AI is only needed to draft replies or to read invoices that arrive as a PDF or a photo."
  - q: "A guest emails asking for an invoice. Is it issued automatically?"
    a: "No. If the sender matches a reservation and has written their company details, you can save them to Little Hotelier with one button. You issue the invoice yourself, or it goes out on departure day if you have set up the Invoice on Leave task."
  - q: "Does it work with my usual Gmail or Outlook?"
    a: "Yes, once you connect that mailbox. Google and Microsoft use their own sign-in, if it is available on your installation; other providers use IMAP and SMTP. Your mail stays where it is and you can read it where you always have."
---

Organizing a hotel's email takes just four piles: people who want to book, people who want an invoice, people with a question and people trying to scam you. If you use Little Hotelier you already have half the answer, because the question that best separates one pile from another is always the same: does this sender have a reservation?

Here is the whole method. It works with paper and patience, gets better with Gmail or Outlook rules and gets quicker with the Hotelier Tools inbox.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It connects with your own hotel's Little Hotelier login.
::

## The problem: everything lands in one place

Monday, 8:10. There are fourteen unread emails in `reservas@`, your bookings address. A couple are asking about May. A company wants its invoice "at your earliest convenience". The laundry says it has changed banks. Someone wants to know if you have parking. And a very polite gentleman has sent you his card through a link, so that you can charge it.

They all wear the same envelope, and none of them says what it is. Open them in order of arrival and the urgent one will always be last.

## The four piles

This is a method for you, not a set of labels that some program sticks on. Each pile has a sign, an action and a person:

| Pile | How to spot it | What you do | Who |
|---|---|---|---|
| **Wants to come** | Gives dates and asks about price or availability. Has no reservation | Reply today, with a price and a booking link | Front desk |
| **Wants an invoice** | Already has a reservation. Writes company, tax number and address | Save the details to the reservation before departure | Front desk or admin |
| **Has a question** | Has a reservation. Arrival time, parking, breakfast | Reply, ideally with an answer you wrote earlier | Front desk |
| **I don't trust it** | Rushes you, brings odd links or talks about money | Click nothing. Check another way | One named person, always the same |

There is a fifth group that isn't guests at all: **supplier invoices**. Get them out of this inbox as soon as you can. More on how below.

### The question that sorts the piles

Before replying, look up the sender's email in Little Hotelier. There are three possible answers:

1. **They have a reservation.** It's a question or an invoice.
2. **No reservation, and they ask about dates.** They want to come.
3. **No reservation, and they talk about a past stay, a refund or a payment.** Careful. It might be an agency, a relative writing from another address, or someone trying their luck.

The third case isn't always a scam. It is always worth two minutes.

Watch out with Booking.com: its reservations usually carry a forwarding address, like `…@guest.booking.com`. If that guest writes from their personal email, it will look as though they have no booking. Search by name too.

## With Gmail or Outlook rules

The rules in your email are good for repetitive things, and you already have them.

**In Gmail** ([Google help](https://support.google.com/mail/answer/6579?hl=en)):

1. In the search box at the top, click **Show search options**.
2. Enter the condition. For example, your laundry's address in **From**.
3. Click **Create filter**.
4. Choose what to do (apply a label, archive, forward and so on) and click **Create filter** again.

**In Outlook** ([Microsoft help](https://support.microsoft.com/en-us/outlook/mail/manage-email-messages-by-using-rules-in-outlook)): in the new Outlook, right-click a message from that sender, choose **Rules > Create rule**, pick the folder and confirm. In the web version you can also go to **Settings > Mail > Rules > Add new rule**.

Three useful rules to start with:

- Your regular suppliers go to a **Suppliers** folder.
- Newsletters you never read stay out of the inbox. Better still, unsubscribe.
- Emails with "invoice" in the subject get a label. Be aware that this lumps together guests asking for one and suppliers sending one.

The limit is clear. A mail rule knows who is writing and which words they use. It doesn't know whether that person is asleep in room 204.

## With the Hotelier Tools inbox

The **Inbox** (`/messaging`) brings guest email together with WhatsApp and Booking.com messages. It is in **alpha**. What it adds to your usual email is clues: the scam warning, the sender's reservation and any billing details they wrote. It doesn't put them in a pile. You do that, but with the facts in front of you.

### Connect the mailbox

1. Open **Credentials > Guest mailbox** (`/credentials/messaging-email`) and press **Add a connection**.
2. Choose how to sign in: **Connect with Google**, **Connect with Microsoft** (if they appear on your screen) or **Other (IMAP/SMTP)**. Outlook and Microsoft 365 don't accept the normal password.
3. Press **Read every 5 minutes**. Skip this step and nobody reads the mailbox.

The mailbox starts in **Ignore — collect only**. It sounds like very little, but it's the sensible choice: it collects the mail, warns you about scams and looks for the reservation. It replies to nobody.

### What disappears from view

Fixed rules, with no AI, file away newsletters, bounced mail and automatic senders such as noreply@. You no longer see them in the inbox, but they are still in your usual email.

You can add your own under **Channels** (`/messaging/channels`), in the **Which emails are guests?** section. In **Never analyse mail from**, type something like `@yoursupplier.com` and press **Save changes**.

### Guest questions

When you open an email, the reservation panel answers the big question:

- **Identity verified.** The address matches just one guest. You see their reservation alongside.
- **Ambiguous — refused.** It matches two. The app won't pick for you.
- **No reservation match.** No reservation carries that address. If the text has dates and a name, it suggests reservations that could be theirs, with a warning that the sender is not verified.

You reply in the same place and press **Send**. To stop typing the parking answer every week, see [how to teach the AI your usual answers](/blog/teach-hotel-ai-your-faq-and-house-notes).

### Invoice requests

Laura Gil, with a two-night reservation worth €148.00, writes from the same address she gave when booking:

```text
Hello, I need the invoice for my stay.
Company: Talleres Ejemplo S.L.
CIF: B12345678
Address: Calle Inventada 7, 28000 Madrid
```

The hotel is in Spain, so the company gives its CIF, the Spanish tax number. Because the sender matches a reservation and each detail is labeled (Company, CIF, Address), the inbox shows **Invoice billing details found** and two buttons: **Save to reservation** and **Save and enrol**. The first fills in the missing details in Little Hotelier, without touching those already there. The second also enrolls the stay so the invoice goes out on departure day, and it only works if you have the **Invoice on Leave** task (beta) running.

Neither button issues the invoice there and then, and nobody checks the CIF with the Spanish tax office. Check it yourself. If this happens often, it pays to have the guest fill in a form instead: see [invoices in a company name](/blog/invoice-in-company-name).

### Supplier invoices

The electricity and laundry bills have no business among your guests. They go to **Received invoices** (`/received-invoices`, beta), by one of these two routes, under **Settings > Received invoices**:

- Turn on **Read for invoices** on your mailbox. A daily read picks up the attachments without marking, moving or deleting anything.
- Create an address just for invoices, if the option appears on your screen, and give it to your suppliers.

There is an important check here. If an invoice carries **a different IBAN** (bank account number) from that supplier's earlier ones, you can't confirm it until you tick **I checked this supplier through a known channel**. For this it needs to have read the IBAN and to have at least one earlier invoice confirmed or paid.

::screenshot{src="/images/blog/demo/en/scam-received-invoice-iban-changed.webp" alt="Received invoice from Electra Norte marked To review, with the red box Check this invoice before you confirm it: the bank account (IBAN) is not the one on this supplier's earlier invoices, the checkbox I checked this supplier through a known channel and the Acknowledge button" caption="The supplier 'changes' bank and the invoice stays put until somebody phones. Made-up demo data." path="/received-invoices"}
::

The step-by-step is in [supplier invoices by email](/blog/supplier-invoices-by-email).

### The weekly INE request (hotels in Spain)

If your hotel is in Spain and takes part in the hotel occupancy survey run by the INE (the national statistics office), its email is recognized and shown with the deadline and a button to generate the report. Nothing is sent by itself. We explain it in [the INE occupancy survey](/blog/ine-hotel-occupancy-survey).

### Possible scams

When you open an email with warning signs, a notice appears at the top with a percentage and the reasons spelled out:

| Notice | Percentage |
|---|---|
| **Likely a scam** | 70% or more |
| **Check before answering** | 40 to 69% |
| **Low scam risk** | 15 to 39% |

Below 15% nothing appears, unless the email mentions a complaint, a refund or lawyers. Then you see **Handle with care**, with no percentage. The notice is inside the email, not in the list.

## One email, two stories: a worked example

This email is made up, but the style will ring a bell:

> Good afternoon, do you have availability for a double room on 14 and 15 May? The documents and the photo of the card are at this Drive link. Please charge the card immediately. I am also still waiting for the refund for my stay in March.

They want to come in May and, in the same breath, want March refunded. With the current rules, these are the reasons that add up:

- It asks whether a room is free **and** asks for a refund: two stories that don't fit together.
- It links to a file-sharing service instead of attaching anything.
- It says it is sending documents and a card, but what arrives is a link.
- It asks you to charge a card sent through a link.
- It asks for a refund, but the sender matches no reservation.
- It rushes you.

The result is around 89%. As that is over 75%, the AI prepares no reply, even if you have it switched on: the email waits for a person.

What you do:

1. Don't open the link. Not even "just to have a look".
2. Search Little Hotelier for a stay in March under that name.
3. If there isn't one, open the notice, press **Mark as scam** and confirm with **File as junk**.

The email goes to your mailbox's junk folder and the app stops analyzing anything that address sends. Only that address: if the scammer creates another, you have to mark it again.

::screenshot{src="/images/blog/demo/en/scam-inbox-file-as-junk.webp" alt="File this email as junk dialog with Spam (unwanted mail) and Scam / phishing (selected), Move it to the mailbox's junk folder ticked, Ignore future mail from the sender's address ticked, and the File as junk button" caption="The last step before filing it. The email behind the dialog is just another demo example, not a scam." path="/messaging"}
::

We pull these tricks apart in [scam messages sent to hotels](/blog/hotel-scam-messages).

## What a rule decides and what you decide

| Decision | Rule | You |
|---|---|---|
| Set aside a newsletter | Yes | Only if something is missing |
| Look up the sender's reservation | Yes | If it says "Ambiguous" or "No reservation match" |
| Flag signs of a scam | Yes | You decide whether it is one |
| Save billing details | Suggests them | You check them and press |
| Reply to the guest | Not by default | Yes |
| Pay into a new account | Never | After a call to the number you already had |

The last row is not up for negotiation. If an email asks you to move money, the answer doesn't go by email.

## A five-minute routine

Twice a day, say at 9:00 and 17:00:

1. **First, senders you don't know.** Open the email and see whether there is a notice at the top. File away whatever is obvious.
2. **Next, people who want to come.** Yours is probably not the only hotel they have written to.
3. **Then, invoices for people leaving today.** Tomorrow they will be back at the office, asking again.
4. **And the questions.** With your usual answers to hand, they go quickly.
5. **On Fridays, suppliers.** One pass through **Received invoices** and you're done.

If there are several of you, agree who looks at the fourth pile. Scams work best when everyone thinks somebody else checked.

## Limits worth knowing

- **It is in alpha.** Use it alongside your email, not instead of it.
- **It doesn't recognize every scam.** Many of the phrases it watches for are in English. An "I'll overpay and you send me back the difference" written in Spanish can slip through without a warning.
- **It also gets it wrong the other way.** A real guest who sends their passport through a Drive link scores 55%.
- **It doesn't warn you about fake Booking.com emails** that arrive from a noreply@ address: they are filed away like the real ones. Get into the extranet by typing the address yourself, never from a link.
- **Filed mail doesn't show in the inbox.** Look for it in your usual email. Addresses such as billing@ or invoices@ are filed away too, which is another reason to move suppliers to **Received invoices**.
- **It doesn't create reservations** from an email.
- **It is not an antivirus.** It looks at the sender, the links and the text, not at what is inside attachments.

## Summary

- Four piles: wants to come, wants an invoice, has a question, I don't trust it. Suppliers go somewhere else.
- The key question is whether the sender has a reservation in Little Hotelier.
- Gmail or Outlook rules clear away the repetitive stuff.
- The Hotelier Tools **Inbox** adds the reservation alongside, the billing details it found and a possible-scam notice with its reasons. It doesn't label emails or decide for you.
- A change of bank account gets confirmed by phone. Always.

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

Related guides: [answering Booking.com messages](/blog/booking-com-guest-messages), [AI replies to guest messages](/blog/ai-replies-guest-messages) and [reading hotel email by API](/blog/ai-review-hotel-emails-api).
