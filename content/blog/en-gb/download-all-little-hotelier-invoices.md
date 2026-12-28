---
title: "How to download all your Little Hotelier invoices at once, and create a whole month in one go"
seoTitle: "Download all Little Hotelier invoices at once"
description: "Create a month of Little Hotelier invoices in one run without emailing guests, check the errors and send your accountant the quarter as a ZIP."
date: 2026-10-03
updated: 2026-12-28
category: invoicing
tags: [invoices, accounting, little hotelier, quarterly tax, zip]
keywords: [download all invoices little hotelier, little hotelier invoice report, little hotelier export invoices, little hotelier invoice, little hotelier billing, create all hotel invoices for a month, quarterly hotel invoices for accountant]
feature: invoicing
demoPath: /invoices
cover: /images/blog/demo/en/invoices-by-quarter.webp
coverAlt: "Invoices page in Hotelier Tools with 66 invoices in total, Q4 and Q3 2026 each with Preview CSV and ZIP buttons, and September 2026 open as a table of invoice numbers, guests, tax IDs, check-out dates and totals"
featured: true
faq:
  - q: "Can Little Hotelier download all my invoices as PDFs at once?"
    a: "Yes, the ones that already exist. Go to Front Desk > Reports > Invoices, filter the dates, press Download invoice PDFs and then Download zip. Little Hotelier asks you to confirm with multi-factor authentication first."
  - q: "If I generate a whole month of invoices, do the guests get an email?"
    a: "No. Generating by date in Hotelier Tools creates the invoices and files them, but sends nothing to anyone. The Issue invoice button on the Errors page is different: that one does email the invoice to the guest."
  - q: "Can I download a ZIP for just one month?"
    a: "In Hotelier Tools the ZIP is per quarter, by check-out date. For a single month you can download the invoices one by one from that month, or use Little Hotelier's Invoices report with the exact dates, which includes the invoices that already exist."
  - q: "Will Hotelier Tools change my invoice numbers or template?"
    a: "No. Hotelier Tools asks Little Hotelier to generate each invoice, so it is Little Hotelier's own document, with your numbering, logo and layout from Customise invoices."
  - q: "What happens to cancelled invoices in my export?"
    a: "In Little Hotelier, a cancelled final invoice moves to Older invoices with the status Cancelled, and its data still appears in exports. Tell your accountant so the income is not counted twice."
  - q: "Can I try Hotelier Tools without paying?"
    a: "Yes. You start free and no card is needed. If you only want a look first, the open demo works without sign-up and uses made-up data."
---

If your small hotel, guesthouse or B&B uses Little Hotelier, you can download every invoice that **already exists** in a single ZIP: open **Front Desk > Reports > Invoices**, filter the dates and press **Download invoice PDFs**. The ones nobody ever created are not in that ZIP, which is what the second half of this guide is for: creating a whole month of invoices in one go, without emailing a single guest, and sending the quarter to your accountant.

The problem usually shows up on the 4th of the following month. Reception did all the check-outs, but an invoice was only created when a guest asked for one. Your accountant wants the lot. And opening forty bookings to create forty invoices is nobody's idea of a Monday.

## How to download the invoices that already exist in Little Hotelier

As of December 2026, Little Hotelier's help centre describes three ways to get invoices out. Which one you need depends on what your accountant asks for.

| Method | What you get | The catch |
|---|---|---|
| Invoice report | A ZIP of invoice PDFs, or a CSV list | Only invoices that already exist |
| Accounting report | A CSV meant for importing into accounting software | Only invoices marked as final |
| One booking at a time | One PDF (Print or Save as PDF) | Slow for a whole month |

### The Invoice report (PDFs in a ZIP)

1. Go to **My Apps > Front Desk > Reports** and click **Invoices**.
2. Choose the date range. Check which date the filter means: the help page talks about **Reservation date** for the report and **Stay date** for downloading the PDFs, and the two don't give the same list.
3. If you like, filter by **Invoice status** and **Payment status**, then click **Apply**.
4. Click **Download invoice PDFs**, then **Download zip**.
5. Confirm the multi-factor authentication prompt. The ZIP downloads.

**Export** on the same report gives you a CSV instead. Source: [How to run an Invoice report](https://helpcentre.littlehotelier.com/en/articles/14390555-how-to-run-an-invoice-report).

If all your invoices have already been created, you need nothing else. Really: this is the short way.

### The Accounting report and single bookings

In **My Apps > Front Desk > Reports > Accounting** you choose the dates, which here are the dates the invoices were created, and press **Export**. You get a CSV with contact, invoice number, dates, amounts and tax codes. Only invoices **marked as final** are included, and you import the file yourself, by hand ([help centre](https://helpcentre.littlehotelier.com/en/articles/8672956-accounting-export-invoices-marked-as-final)).

For a single invoice, open the booking, click **Print**, choose **Invoice** and select **Save as PDF** ([help centre](https://helpcentre.littlehotelier.com/en/articles/8673812-generate-print-and-email-a-guest-invoice)). If you do this often, the free [Extra Invoice Print Button](/tools/ui/extra-invoice-print-button) script puts a direct print link on the booking.

### What the export doesn't do

- **It doesn't create the missing ones.** The help centre describes creating them one at a time (**Invoices** tab > **Generate invoice**). A stay nobody clicked on is not in the ZIP, and the ZIP won't tell you.
- **It doesn't stop duplicates.** Every generate request creates a new document in Little Hotelier. If two people invoice the same stay, your accountant gets two invoices where they expect one.
- **It doesn't stop early invoices.** An invoice issued before check-out is out of date the moment an extra is added. Putting it right means another document: in Spain, a *factura rectificativa* (a corrective invoice).

## How to create a whole month of invoices in one go

Hotelier Tools is a dashboard that connects to Little Hotelier with your own login. Its **Invoice Download** page (`/invoices`) reads the bookings for a set of dates and asks Little Hotelier for the invoice of every stay that meets the conditions. Stays that were already invoiced are not issued again: their PDF is simply filed.

If you don't have an account yet, first sign up and connect Little Hotelier on **Credentials**. Then follow these steps.

### 1. Choose the dates

1. Open **Invoice Download** in the menu and press **Generate invoices**.
2. Under **Dates**, press **Last month**. If you touch nothing, the form suggests the current month up to today.
3. Under **Date type**, leave **Check-out date**. A stay from 30 December to 2 January then counts as January.
4. Under **Invoice language**, check how they will come out. The options are explained further down.

### 2. Check the conditions

Take your time here, because some of these boxes write to Little Hotelier. This is not a report that only looks.

| Tick box | Starts as | What it means for you |
|---|---|---|
| **Auto check-out pending reservations** | Ticked | If a guest is still "checked-in" and their check-out date has arrived, the app checks them out in Little Hotelier |
| **Mark prepaid Expedia/OTA bookings as paid** | Ticked | Records the payment on bookings the booking site (OTA) has already charged |
| **Fix cent rounding mismatches** | Follows your settings | Closes a balance of a few cents left over from rounding |
| **Require a document ID (NIF/passport)** | Ticked | A stay with no ID number is not invoiced and goes to **Errors**. NIF is the Spanish tax number |
| **Recreate existing invoices** | Unticked | Leave it: ticked, it creates new invoices with new numbers |
| **EXPORT ONLY: download a reservations CSV** | Unticked | Leave it: with this on, no invoice is created at all |

If you would rather do the check-outs or record the booking-site payments yourself, untick those two boxes before you start. Any box not in this table can stay as it is.

The document box is the one most likely to catch you out. A private guest's invoice can be issued in their name without an ID number, but the form starts in strict mode. If lots of your private guests have no DNI (the Spanish ID card) or other ID number on file, and your accountant agrees, untick it. A company invoice with no CIF (a Spanish company's tax number) or no registered tax address is never issued.

### 3. Press Start generation

You can close the window: the job carries on and the page shows its progress. Only one run can be going at a time per account, so an impatient second click fixes nothing.

When it finishes you'll see the **Last generation run** card, with the invoices created and the **View all errors** link.

### What this run does not do

- **It doesn't email guests.** Not one. It creates the invoice and files it. If you want every guest to receive theirs, see [how to send the invoice at check-out](/blog/send-invoice-to-guest-at-checkout). For a single one, open the booking and use **Send again**: it sends the same invoice, with no new number.
- **It doesn't invoice stays nobody checked in.** If a guest slept at your place but the booking still says "confirmed", it shows up as "Not checked out". To stop it happening again, read [what to do when a check-in gets forgotten](/blog/forgotten-check-in-little-hotelier).
- **It doesn't invoice future check-outs, cancellations or no-shows.**
- **It doesn't check tax numbers with the Spanish tax office.** It only checks that they look right.
- **It doesn't change your template.** Numbering, logo and the **Customise invoices** layout are Little Hotelier's.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It connects using your own hotel's Little Hotelier login.
::

## The error list: what failed and what to do

Whatever couldn't be invoiced goes to **Errors** (`/invoices/errors`), one row per booking with the reason written out. The page opens on the current quarter. During the first weeks of a new quarter it shows the previous one, which is the one you are closing.

::screenshot{src="/images/blog/demo/en/invoice-failures.webp" alt="Errors & issues page for 1 July to 30 September 2026 with Copy CSV, issue-type filters such as Missing DNI, Pending payment, Not checked out and Download failed, and a table of reservations with their invoice ID, stay dates, total, issue label, reason (in Spanish in this demo data) and actions" caption="Every booking with a problem, with the reason and its actions. The reasons in this demo are in Spanish." path="/invoices/errors"}
::

### An example: December at Hostal Los Tilos

The guesthouse is made up, and so are the guests. On 4 January, Clara runs **Last month**. These are five of the stays:

| Stay | What Clara sees | What she does |
|---|---|---|
| Marta Ruiz, left on the 3rd, €142.00 | Invoice created | Nothing |
| Noah Nilsson, left on the 9th, €96.00 | **Missing DNI** (no ID number) | Asks the guest for their document and adds it to the booking |
| Talleres Ficticios, S.L., left on the 15th, €310.00 | **Missing DNI** | Asks the company for its CIF and registered tax address |
| Camila Berg, left on the 20th, €188.00 | **Not checked out** | Nobody marked her arrival: corrects the booking in Little Hotelier |
| Onur Marino, left on the 28th, €254.00 | **Pending payment** of €68.00 | Finds out whether it was paid in cash and never written down |

The last one has a twist. A stay that is checked out with something still to pay can appear under **Errors** and have an invoice all the same. So don't try to make "invoices created plus errors" add up to the number of stays. It doesn't always, and you haven't miscounted.

### The order that works

1. **Fix the detail in Little Hotelier**: the document, the payment or the check-out.
2. **Press Generate invoices again with the same dates.** Stays already invoiced are not duplicated.
3. **Go through Errors again** and leave only what really gets no invoice, such as a cancellation.

The buttons on the page help, but each does its own job.

- **Check whether it is solved** reads the booking again and closes the row if the detail is now there. Don't make that click your last step: fixing the detail does not create the invoice. On a "Not checked out" row whose date has passed, it can also check the guest out in Little Hotelier.
- **Mark as resolved** is only your own tick. It creates nothing either.
- **Fix cents** closes a rounding balance.
- **Copy CSV** gives you the list to share with a colleague.

::callout{type="warning" title="Issue invoice does email the guest"}
The lightning-bolt button, **Issue invoice**, creates the invoice for that booking and emails it to the guest. Use it when that is exactly what you want. To finish off the month quietly, go back to **Generate invoices**.
::

## How to download the quarter as one ZIP with a CSV summary

Your invoices appear grouped by quarter and month. The **ZIP** button is on the quarter, not the month.

1. Press **Preview CSV** and check the summary: invoice number, check-out date, total, NIF, booking and name.
2. Look for gaps and repeats in the numbers.
3. Press **ZIP**. Inside are the PDFs and the same summary as a CSV. If Excel opens it all in one column, import it and choose tab as the separator.
4. Count: the number of PDFs should match the rows in the CSV. If a PDF couldn't be read, it is left out of the ZIP with no warning. Download that invoice from its month with **Download invoice**.

::screenshot{src="/images/blog/demo/en/invoices-quarter-zip-downloaded.webp" alt="Invoices page grouped by quarter, with Preview CSV and ZIP buttons on Q4 and Q3 2026, the September 2026 invoice table open, and a Pack downloaded notice confirming the invoice pack for Q3 2026 was downloaded" caption="Each quarter has its own ZIP of PDFs and a CSV summary. One click on ZIP downloads the whole quarter." path="/invoices"}
::

Two details that save phone calls:

- **The check-out date decides the quarter**, not the date of issue. If you issue December's invoices in January, they sit in Q4 2026. Ask your accountant whether the invoice date is what counts for them.
- **Only invoices filed in Hotelier Tools go in.** If a stay was invoiced by hand in Little Hotelier and never went through a run, it isn't there. Generating the whole month files those too, except any left in **Errors** because the ID number is missing.

And a single month? Open it inside the quarter and download each PDF with **Download invoice**. If there are lots, use Little Hotelier's **Invoices** report: once the invoices have been created, that ZIP includes them.

::demo-cta{path="/invoices"}
::

## What to send your accountant each quarter

No button sends the invoices to your accountant. You download the ZIP and send it yourself, which gives you a chance to look it over first. This routine heads off a few questions:

1. **Generate each month early in the next one**, when the check-outs are all closed. Three short reviews are easier than one long one.
2. **Empty Errors** until only the stays that get no invoice are left.
3. **Download the ZIP** and compare the PDFs with the CSV.
4. **Mention cancelled invoices.** In Little Hotelier, a cancelled final invoice moves to **Older invoices** with the status Cancelled, and its data stays in the exports ([help centre](https://helpcentre.littlehotelier.com/en/articles/8672961-mark-reservation-invoices-as-final)).
5. **Write three lines** about what the files don't show.

Clara, at our made-up guesthouse, writes this:

> Hi Andrés, I've attached the invoices issued for Q4, grouped by check-out date, with the CSV summary. There is one cancelled and replaced invoice, for the check-out on 12 November. Talleres Ficticios is still outstanding, as they haven't sent us their CIF yet.

For hotels in Spain, this feeds your quarterly IVA (Spanish VAT) return, [modelo 303](https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml). The CSV has totals with no VAT breakdown, so it is an index and not a VAT ledger. If you use VeriFactu (Spain's verified invoicing system), Little Hotelier marks invoices as final by sending them to the AEAT, the Spanish tax agency ([help centre](https://helpcentre.littlehotelier.com/en/articles/15220249-mark-an-invoice-as-final-spain-with-verifactu)). Hotelier Tools has no VeriFactu feature of its own, so that step stays in Little Hotelier. In other countries with compulsory e-invoicing, treat the ZIP as copies for your files and check the rules with your accountant.

Your accountant will also want the other half: the laundry, the electricity, the booking-site commission. That is what [the received invoices page](/blog/supplier-invoices-by-email) is for. And if they want the booking data, see [how to export reservations to Excel](/blog/export-little-hotelier-reservations-excel).

## Which language will the invoices be in?

Your preference is saved in **Settings > Invoices** (`/settings/invoices`):

- **From the guest's country**: each invoice uses the language of the country in the guest's address. If the country is missing or not recognised, your fallback language is used.
- **Always the same language**: every invoice the same, whoever the guest is.

Choose the **Fallback language** and press **Save changes**. The limit for the cent fix is on the same page.

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Little Hotelier's **Invoice report** puts the invoices that already exist into a ZIP. If you have them all, that is the short way.
- To create the missing ones for a month, open **Invoice Download**, press **Generate invoices**, choose **Last month** and check the conditions.
- The run sends no email to guests. **Issue invoice**, on the Errors page, does.
- Fix the detail, generate the same dates again and go back through **Errors**. Stays already invoiced are not duplicated.
- The ZIP is per quarter, by check-out date. Compare the PDFs with the CSV before you send it.
- To stop them piling up, [send each invoice at check-out](/blog/send-invoice-to-guest-at-checkout) or see [how to cut the paperwork in a small hotel](/blog/less-paperwork-small-hotel-guide). Everything the feature does is on the [Invoicing page](/tools/bot/invoicing).
