---
title: "Online check-in with Little Hotelier: send the link, see who's done it and prepare the police register"
seoTitle: "Little Hotelier online check-in: links and statuses"
description: "Send an online check-in link to Little Hotelier bookings, see who hasn't checked in yet and, in Spain, prepare the SES.Hospedajes police report."
date: 2026-11-25
updated: 2026-12-28
category: guests
tags: [online check-in, guest register, ses hospedajes, chekin, guests, little hotelier]
keywords: [little hotelier online check in, hotel online check-in link, hotel guest registration online, ses hospedajes online check in, chekin little hotelier, hotel police register online, guest check in link hotel, online check-in form for guesthouse]
feature: guest-inbox
demoPath: /guest-register
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Arrivals list for 7 November 2026 in Hotelier Tools, with an Online check-in column: Emma Berg and Onur Marino both show Invited, so they have their link but haven't filled it in yet"
faq:
  - q: "Does Little Hotelier have its own online check-in?"
    a: "Yes, inside Guest Engagement: check-in forms and a connection to SES.Hospedajes, Spain's police guest-register system, according to its help centre as of November 2026. Ask whether your plan includes it. If you already use it, you don't need a second check-in; pick one route so the report isn't sent twice."
  - q: "What does a guest need to check in online?"
    a: "Their link, their phone and each traveller's ID document. They install nothing and create no account. Before the form opens they confirm the surname or booking reference."
  - q: "Is the report sent to the police as soon as the guest finishes?"
    a: "No, not by default. In Spain, where the report is compulsory, the check-in waits in the Guest register until a person checks it and presses 'Send to the police'. There is an automatic mode, switched off, which only acts once Little Hotelier marks the stay as checked in."
  - q: "What if the guest has lost the link?"
    a: "Press 'Email a new link'. It goes to the booking's email address and the old one stops working. If the booking has no email, create a link to copy and send it yourself."
  - q: "Is the photo of the ID uploaded?"
    a: "No. The guest's phone reads the photo and fills in the details; the photo doesn't leave the phone. The exception is an optional box, unticked and separate, to help improve the scanner. It only appears if the property offers it, and the property never receives those photos."
  - q: "Does it work in Catalonia or the Basque Country?"
    a: "Not for sending the report: they have their own registration systems, and this connection is with SES.Hospedajes, run by Spain's Interior Ministry. The check-in link and the guest's details still work for you, but you'll have to report them your usual way."
---

Online check-in lets guests on your Little Hotelier bookings type their details on their phone before they arrive, instead of at the desk with a suitcase in their hand. With Hotelier Tools you send one link per booking, see which arrivals still have to check in and, if your hotel or guesthouse is in Spain, use those details to prepare the *parte de viajeros* (the police traveller report).

The feature is in **alpha** and is off by default. Here's how to switch it on, what the guest sees, what each status means and what it doesn't do yet.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It connects with your hotel's own Little Hotelier login.
::

## The problem: four travellers, four documents and a queue

It's eight in the evening. A family of four arrives, there's a couple behind them and the phone is ringing. In Spain you must register **every** traveller, children included, and report them within 24 hours of arrival ([guest register guide](/blog/ses-hospedajes-little-hotelier)). Four people means four names, four dates of birth and an address somebody is spelling out over the noise.

If those details arrive typed from home, all that's left at the desk is to check the documents and hand over the key.

## How it's done today

There are three common routes, and none of them is bad:

- **By hand.** You ask for the document, type it in and upload the report to the Ministry's website. It works. The limit is the queue.
- **With Little Hotelier.** Its Guest Engagement module has check-in forms and can send the data to SES.Hospedajes, the Interior Ministry's system for hotels in Spain. As of November 2026 you set it up under **Guest Engagement > Check-in > Settings** ([help centre](https://helpcentre.littlehotelier.com/en/articles/10303885-how-to-connect-automated-compliance-reporting-to-ses-hospedajes-platform)). Ask whether your plan includes it.
- **With a separate service**, such as Chekin, which [connects to Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8674162-connecting-to-chekin).

::callout{type="warning" title="One route for the report"}
If you already send reports with Guest Engagement or Chekin, don't switch on another tool that sends them too. Decide which one files the report and use the others only to look things up.
::

## How to switch it on in Hotelier Tools

1. In the menu, open **Guest register > Register settings** (`/guest-register/settings`).
2. Switch on **Online check-in**.
3. If you're in Spain and plan to report from here, fill in **SES.Hospedajes connection**: landlord code, establishment code, and the web service username and password. Leave **Environment** on **Test (pruebas)** and press **Test connection**.
4. Save your changes.

Step 3 can wait. Without those codes, guests can still check in and you can see their details; the only thing you can't do is send the report from the app.

## Send the link

### One at a time, or all the arrivals at once

Open **Guest register** (`/guest-register`). At the top you choose the days: **Today**, **Tomorrow**, **Next 7 days** or **Last 7 days**. Each arrival without a link has an **Invite** button, which sends it to the booking's email. For several at once, tick the boxes and press, for example, **Invite (6)**.

No email on the booking, or you'd rather send it some other way? Use **Create link to copy**. It's shown only once, so copy it there and then.

### Let it send itself

In the settings, under **Guest emails**, you can switch on:

- **Email the check-in link automatically.** By default, 3 days before arrival from 9:00. You can choose between 1 and 14 days. Each booking gets one invitation only.
- **One reminder the day before arrival.** Only for those who haven't checked in. It carries a new link that replaces the old one.
- **Message for the guest.** Up to 600 characters. For example: "Reception closes at 22:00. If you're arriving later, drop us a line."

The email's language is set **From the guest's country**, or you can fix one yourself. Your message isn't translated for you: you write it in each language you want.

Two details that save some head-scratching. Automatic invitations always go to the booking's email. If there's no email, nothing is sent, and the arrival shows a yellow warning.

## What the guest sees on their phone

1. They open the link and **confirm it's them** with the surname or booking reference. This question is on by default and it's best left that way. Five wrong answers lock the link, and you unlock it.
2. They press **Scan the document** or type the details by hand. The phone reads the photo and fills in the fields. The photo isn't uploaded.
3. They complete anything missing: document, first name and surnames, date of birth, sex, nationality, address and a phone number or email. For children, the relationship.
4. With **Add another traveller** they repeat it for each companion.
5. They press **Send check-in** and see "Check-in received, thank you!".

Did they get a letter wrong? They can go back in and fix it until the report is sent. If you'd rather each link worked only once, which is what the app itself recommends, change it under **Link security**.

The page comes in eight languages. The link works until the end of the day after check-out, and never for less than 48 hours.

::demo-cta{path="/guest-register"}
::

## The statuses, and what to do about each

Under **Arrivals** every booking has a status:

| Status | What it means | What you do |
|---|---|---|
| **No link yet** | Nobody has sent them anything | Press **Invite** |
| **Invited** | There's a link and nobody has opened it | Wait, or send a new one. If it says the booking has no email, send it another way |
| **Link opened** | They've opened it but sent nothing | A short message usually does it |
| **Check-in received** | The details are here | Compare them with the document on arrival |
| **Being filed** | The report is on its way | Nothing |
| **Filed with the police** | The Ministry has replied that it accepts it | Nothing |
| **Rejected** | The Ministry didn't accept it, or it couldn't be sent | Read the reason, fix it and file again |
| **Needs attention** | The report was left unconfirmed, or it failed and check-in has to be redone | Start with these |

The **Check-in links** tab tells a different story: that of each link, not each booking. The statuses there are **Not sent**, **Sent**, **Opened**, **Check-in received**, **Filed with the police**, **Expired**, **Locked** and **Revoked**. It's the place to look when a guest swears nothing arrived: you can see when it went and how.

If you work from the morning list, **Daily lists > Arrivals** (`/daily/arrivals`) has an **Online check-in** column with the same thing in brief: **Not sent**, **Invited**, **Received** or **Filed**.

### Example: a Friday with six arrivals

Hostal Ejemplo, an invented guesthouse with 12 rooms, has six arrivals on Friday. The invitations went out by themselves on Tuesday. On Friday at 10:00, Marta, the receptionist, opens **Today** and sees this:

- **Three on "Check-in received".** She already has the details of seven travellers. She'll check the documents at the desk.
- **One on "Link opened".** Paul Martin opened the link and hasn't sent anything. Marta writes to him: "Paul, we can see you opened the check-in but it hasn't reached us. Can I help with anything?"
- **One on "Invited".** They got the reminder on Thursday and ignored it. Marta will take their details when they arrive, with **Register at the desk**.
- **Another on "Invited", with a yellow warning:** "The booking has no guest email: send the link another way." It was a phone booking: two nights, €156.00. Marta presses **New link to copy** and sends it.

Out of six arrivals, Marta only has to chase two. The names are invented. The Friday queue, not so much.

## In Spain: preparing the report for SES.Hospedajes

Once the check-in is in, press **Review and file**. The app checks that the details are complete and shows you the travellers. By default, nothing goes anywhere until you press **Send to the police**.

Under **Partes sent** (`/guest-register/communications`) you see what happened to each report: **Processing**, **Accepted**, **Rejected**, **Failed**, **Uncertain**, **Cancelling** or **Cancelled**. The one to watch is **Uncertain**: it means the connection dropped and nobody knows whether the report arrived. The app doesn't resend it by itself. Check the Ministry's website before you send it again.

To correct a report that has already been accepted you have to **cancel** it first and send another.

::callout{type="warning" title="Start in Test"}
The SES.Hospedajes connection is new and **no real report has yet been sent with it**. Use the test environment and, when you move to production, check the first reports on the Ministry's website. In the meantime, keep your usual method going.
::

There is a mode called **File automatically once the guest is checked in**. It is off by default and only sends when Little Hotelier marks the stay as checked in. Our advice: don't switch it on until you've spent a few weeks checking by hand.

## If you already use Chekin

You can connect your account under **Credentials** (`/credentials`), on the Chekin card. Hotelier Tools only reads: it changes nothing there. In return, each booking shows whether the guests checked in on Chekin and whether Chekin sent the report, without opening another tab. If something couldn't be read, it says so, rather than assuming it's missing.

## Who can see the documents

The lists show the status, never a document number. The photos don't reach your hotel: they're read on the guest's phone. They only leave it if you offer the optional box to improve the scanner (off by default) and the guest ticks it. Then Hotelier Tools receives them, not you. Travellers' details can only be opened by someone with permission to manage the register. Hand that permission out carefully; this is how [team roles and permissions](/blog/team-roles-permissions-little-hotelier) work.

The data is kept for 3 years after check-out, which is what Spanish rules require for the register, and then deleted. You can change the period under **Privacy and notices**.

## What it doesn't do yet

- **It doesn't report the booking.** In Spain there are two reports: the travellers', and the booking's own, within 24 hours of it being made. Only the first is covered here.
- **It doesn't collect the guest's signature** on the form.
- **It doesn't send to other registers.** Catalonia and the Basque Country have their own systems.
- **It doesn't replace looking at the document.** The guest types the details and you check they're theirs.
- **It doesn't promise you're compliant.** It prepares and sends data. You're still the one responsible for the register.

If your property is outside Spain, first see [what each country asks for](/blog/guest-registration-rules-by-country).

## Summary

- Switch it on under **Guest register > Register settings**. It's in alpha and off by default.
- One link per booking, emailed to the booking's address or copied. A new one cancels the old.
- The guest fills it in on their phone, for every traveller. The photo of the document isn't uploaded.
- Under **Arrivals** you see who still has to check in. Start with "Needs attention" and the yellow warnings.
- In Spain, by default, nothing is reported until you press **Send to the police**. Start in the test environment.
- If you already send reports with Little Hotelier or Chekin, stick with one route.

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

Related guides: [guest self-service pages](/blog/hotel-guest-self-service-pages), [Little Hotelier daily lists](/blog/little-hotelier-daily-lists) and [the SES.Hospedajes guest register](/blog/ses-hospedajes-little-hotelier).
