---
title: "Spain's INE hotel occupancy survey: how to fill it in from Little Hotelier"
seoTitle: "INE hotel occupancy survey from Little Hotelier (Spain)"
description: "Spain's INE hotel survey with Little Hotelier: what it asks, where the province comes from, why a single week is rejected and when to send it."
date: 2026-10-03
updated: 2026-12-28
category: compliance
tags: [ine, spain, compliance, reports, little hotelier]
keywords: [ine hotel occupancy survey, ine survey spain hotel, encuesta ocupacion hotelera ine, iria ine survey, is the ine survey mandatory, ine survey fine, iria rejects xml file, little hotelier guest province]
feature: ine-reports
demoPath: /reports/guest-origins
cover: /images/blog/demo/en/ine-guest-origins-report.webp
coverAlt: "Guest Origin Statistics (the INE report) in Hotelier Tools for 27 September to 3 October 2026: 8 arrivals, 24 overnight stays, 3.4 guests a day and 3 with missing data, above the Daily summary, By guest origin, Rooms, ADR by client and Data quality tabs"
faq:
  - q: "Is the INE occupancy survey mandatory for a small hostal (Spanish guesthouse) or B&B?"
    a: "Yes, if the INE, Spain's statistics office, has selected your establishment. The survey covers every hotel-type property in Spain, including hostales and pensiones, and the INE questionnaire says answering is compulsory. If you have had a letter or email from the INE with an order number and password, you must answer."
  - q: "How much is the fine for not answering the INE survey?"
    a: "Spain's public statistics law sets €60.11 to €300.51 for minor infringements, €300.52 to €3,005.06 for serious ones and €3,005.07 to €30,050.61 for very serious ones. Answering late or not at all is minor if it does not seriously harm the statistic. Sending false data or refusing again and again is very serious."
  - q: "Does the INE survey use the guest's nationality or where they live?"
    a: "Where they live. You need the country of residence for every guest and, for those who live in Spain, the province too. A German citizen who lives in Valencia counts as a Valencia resident."
  - q: "Can I send the INE only the week it asks for?"
    a: "On the IRIA web form, yes: you type just those days. In an XML file, no: the INE explains that the XML carries the days of the month, and a single week on its own is rejected. Hotelier Tools prepares it from day 1 to the last day the email asks for. We do not yet have an INE receipt for an XML like that; for the web form, we do."
  - q: "What do I do with a booking for someone who never came?"
    a: "Do not check them in. Cancel the booking in Little Hotelier if appropriate or, in the Hotelier Tools report, press “Did not arrive” next to it. It adds no travellers and no nights, and stops blocking the report."
  - q: "Does it work for tourist apartments or rural houses?"
    a: "Apartments, campsites, rural houses and hostels answer their own INE questionnaires. Hotelier Tools builds the hotel occupancy survey (EOH) for hotel-type establishments: hotels, hostales and pensiones."
---

If your small hotel or guesthouse in Spain uses Little Hotelier and the INE (Spain's National Statistics Institute) has picked you for its occupancy survey, you have to answer, and nearly all the figures are already in your bookings. You can type them by hand into **IRIA**, the INE's web portal, or send an XML file, which Hotelier Tools prepares and checks using those bookings.

This guide, for hotels in Spain, explains what the INE asks for and spends most of its time on the three places where it's easy to get stuck: the province nobody wrote down, the file that only holds the requested week, and the booking for someone who never came.

::callout{type="info" title="Last checked"}
We checked the legal facts, the questionnaire and the XML file behaviour in December 2026 against the BOE (Spain's official gazette), the INE's [2025 hotel survey methodology](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf) and its [hotel questionnaire](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) (both in Spanish). The letter or email the INE sends you always has the last word on dates and deadlines.
::

## What is the INE hotel occupancy survey?

Its official name is the **Encuesta de Ocupación en Alojamientos Turísticos** (tourist accommodation occupancy survey). The hotel part is the **Encuesta de Ocupación Hotelera (EOH)**. The INE uses it to publish monthly figures on travellers, overnight stays, occupancy and hotel jobs in Spain.

It covers every *establecimiento hotelero* (hotel-type establishment): hotel, aparthotel, motel, **hostal**, **pensión**, fonda and casa de huéspedes. Tourist apartments, campsites, rural tourism and hostels (*albergues*) have their own questionnaires ([INE: hospitality and tourism statistics](https://www.ine.es/dyngs/INEbase/en/categoria.htm?c=Estadistica_P&cid=1254735576863)).

### Who has to answer it?

Not every hotel. The INE draws a random sample by province, category and size. Five-star hotels and the largest in each group are always in. A selected hotel usually stays in the sample for four years ([methodology, section 6](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)).

If you're selected, the INE writes to you with an **order number** (the “NOrden”) and a password for its portal. That message is your sign that the survey now applies to you.

## Is the INE survey mandatory? What is the fine?

Yes, from the moment you're selected. Spain's public statistics law (Ley 12/1989, LFEP) says respondents must answer “truthfully, accurately, completely and within the deadline” (article 10.4; the INE's questionnaire still quotes 10.2, its old number). These are the fines in article 51:

| Infringement | Example in the law | Fine |
|---|---|---|
| Minor | Data late, missing or incomplete, without serious harm | €60.11 to €300.51 |
| Serious | The same, with serious harm to the statistic | €300.52 to €3,005.06 |
| Very serious | False data or repeated refusal | €3,005.07 to €30,050.61 |

The examples come from article 50. You can read them in [Ley 12/1989 (BOE, in Spanish)](https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767). Your answers are protected by statistical secrecy (article 13).

## What data does the INE survey ask for?

| What the INE asks (Spanish term) | What you report | Where you find it |
|---|---|---|
| *Viajeros entrados* | Guests arriving, by place of residence | Bookings and guest addresses |
| *Pernoctaciones* | Nights stayed, by place of residence | Stay dates and number of guests |
| *Habitaciones ocupadas* | Rooms occupied (double or single use) | Room assignments |
| *Camas supletorias* | Extra beds and cots used | Your own records |
| *Personal ocupado* | Unpaid, paid permanent and paid temporary staff | Payroll, not Little Hotelier |
| *ADR por tipo de cliente* | Average daily rate and share of rooms by client type | Rates and booking channel |

Two details that are easy to get wrong:

- **The ADR (average daily rate) has strict rules.** The INE wants the rate for a double room, room only, with commissions included and without IVA (Spanish VAT).
- **Cots are extra beds.** Declare them, or your overnight stays can exceed your number of beds.

The survey asks for no names or ID numbers. The guest reports you send to the police are a separate duty in Spain: see [SES.Hospedajes with Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes is the Interior Ministry's guest register).

## Which dates does it cover, and how do you send it?

The basic questionnaire covers **seven consecutive days of each month, chosen at random**. Three-, four- and five-star hotels are also asked for totals for the whole month ([methodology, sections 7 and 8](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)). Your deadline is the one in your request. For staff and ADR, the [INE form](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) gives the five calendar days after the end of the month.

There are two ways to answer, and they don't use the dates the same way:

1. **IRIA web form.** Sign in at [iria.ine.es](https://iria.ine.es/iriaPortal/contents/index.jsf) with the order number and password from the message, and type the figures for **the requested days only**. When you submit, IRIA issues a receipt with a unique number ([IRIA help](https://iria.ine.es/iriaPortal/contents/static/varios/ayuda.jsf), in Spanish).
2. **XML file.** Management software builds it and nobody retypes figures. The file holds **the days of the month from the 1st**, even if the email asks for one week.

By hand, it means going through every booking and counting guests and nights by country and province.

## Country and province: where each guest's origin comes from

The INE groups travellers by where they live, not by nationality. You need two things:

- **The country, for every guest.**
- **The province, only for those who live in Spain.**

A guest from Lyon needs only the country, France. A guest from Gijón needs Spain and Asturias. A French citizen who lives in Málaga counts as Málaga.

### In Little Hotelier

Open the booking, go to the **Guests** tab and fill in **Country** and **Province/Region**. The country list is in English (“Spain”, “France”). Bookings from Booking.com and other channels usually arrive without an address, so those fields are empty. The best moment is check-in, with the guest in front of you. Two weeks later you'd have to ring them to ask where they live, which sounds odd.

Enter the province, not the town. A town or a misspelt province ends up under **Missing/Unknown**. Names in two languages are understood: Vizcaya or Bizkaia, Gerona or Girona.

The free script [Easy Save Province and Country](/tools/ui/easy-save-province-country) adds the list of provinces to that field. When you pick one, it sets Spain as the country. It installs in your computer's browser, and you still have to press **Save** yourself.

::screenshot{src="/images/scripts/easy-save-province-country/to.webp" alt="Guests tab of a Little Hotelier booking, shown in Spanish, with the Easy Save Province and Country userscript's list of Spanish provinces open under the Provincia/Región field" caption="The free script turns the province field into a pick list and sets the country (Little Hotelier in Spanish here)."}
::

### In Chekin, if you already use it

If your guests register with Chekin, they may already have entered where they live. Connect your own account at `/credentials/chekin`. Then, on the report's **Data quality** tab:

1. Press **Look up in Chekin**.
2. Check each suggestion. “Check it: taken from another guest of the booking” asks you to look before you accept.
3. Press **Save in Little Hotelier**, or **Save** on a single row.

Only empty fields are filled. If Chekin says one thing and Little Hotelier another, it shows you and changes nothing.

### What Hotelier Tools fills in, and what's left to you

| Item | Who provides it |
|---|---|
| Arrivals and nights by origin | Hotelier Tools, from your bookings |
| Rooms occupied | Hotelier Tools, from assigned rooms |
| Extra beds | Hotelier Tools counts the people above the number included in the rate. Check it |
| ADR by client type | Hotelier Tools, from rates and channel |
| Country and province | You, in Little Hotelier. By default, they aren't filled in for you |
| Staff for the period | You, in the report |
| IRIA access and establishment details | You |

One limit: every traveller on a booking is counted under the main guest's origin. If someone from Bordeaux and someone from Bilbao travel together, the report puts them in the same place.

The [automated checks](/tools/bot/automated-checks) (beta) also look for guests with no country or province. You have to switch them on under **When they arrive**, **While they are here** or **When they leave**, and they only look at bookings already checked in or checked out.

## How to do the INE survey with Hotelier Tools, step by step

As of December 2026 we found no export for this survey in Little Hotelier's help centre. Hotelier Tools reads your bookings with your own login and prepares the report. The feature is marked as stable.

### 1. Set up your establishment

Open **INE Setup** (`/ine-setup`). Enter the **NOrden** and password, press **Test IRIA connection** and fill in the address, capacity, type and category. You enter the establishment details once. The password changes: use the one in the INE's latest message. It is stored encrypted.

::screenshot{src="/images/blog/demo/en/ine-establishment-setup.webp" alt="INE setup, Establishment page in Hotelier Tools: a Read-only in the demo notice, the IRIA access card with the NOrden field, the hidden IRIA password stored encrypted and the Test IRIA connection button, then the establishment details with registered business name and address" caption="IRIA access and establishment details." path="/ine-setup"}
::

### 2. Generate the report from day 1 of the month

Open **Guest Origins** (`/reports/guest-origins`). Choose from **day 1 of the month to the last day the INE asks for** and press **Generate report**. If the email asks for 18 to 24 January, the report runs from the 1st to the 24th. **Reference week (from the INE email)** takes the email's dates, 18 to 24.

If the mailbox that receives the INE's emails is connected to the Hotelier Tools Inbox (alpha), you'll see the request with a **Generate the report** button that already sets the right dates.

::screenshot{src="/images/blog/demo/en/ine-guest-origins-by-origin.webp" alt="By guest origin tab of the Guest Origins report: arrivals and stays for each night from 27/9 to 3/10, grouped under Other countries (Irlanda, Países Bajos and Reino Unido, named in Spanish) and Missing/Unknown for guests with no Spanish province, above the start of the INE submission card" caption="Arrivals and nights by origin in the demo, with guests missing a province listed apart. It is a sample week: to answer the INE, the report starts on day 1." path="/reports/guest-origins"}
::

### 3. Fix guests with no origin

The **Data quality** tab lists bookings without a country or province. Correct them in Little Hotelier and press **Refresh** on that row. You don't need to redo the whole report.

### 4. Validate, preview and send

Under **Staff employed during the period**, fill in **Unpaid (owners)**, **Paid, permanent (full-time equivalent)** and **Paid, temporary**. Press **Validate for the INE**, then **Preview XML** to see what will be sent. **Send to the INE** sends it to IRIA. There is no going back: a sent report is locked.

### 5. Keep the receipt

The INE's receipt (*justificante*) is stored with the report. **Saved Reports** (`/reports/list`) shows each report with its period and status.

::demo-cta{path="/reports/guest-origins"}
::

The demo is a made-up hotel and nothing is sent to the INE from it. Don't type your IRIA password into it.

## Why does the INE reject an XML file with just one week?

Because it expects the month from the beginning. The INE says the questionnaire collects seven days, and adds: “The XML file collects information about every day of the month”. It also says the XML is validated when you send it and, if it fails, it isn't loaded ([INE methodology report, section 18](https://www.ine.es/dynt3/metadatos/en/RespuestaPrint.htm?oper=238)).

One of those checks is front desk arithmetic: tonight's overnight stays are last night's, plus arrivals, minus departures. With the made-up Hostal Mirador:

| Day | Arrive | Leave | Sleeping |
|---|---|---|---|
| 17 January | 2 | 1 | 10 |
| 18 January | 4 | 3 | 11 |
| 19 January | 1 | 5 | 7 |

The 18th adds up: 10 + 4 − 3 = 11. If the file starts on the 18th, the 17th isn't there and counts as zero: 0 + 4 − 3 = 1, while you're declaring 11. Rejected, even though your figures are right.

That's why Hotelier Tools prepares the file from day 1 to the last requested day. Anything after that day is left out. If your report is shorter, it offers **Generate the report from day 1 of the month to the end of these dates**.

And something you should know: the INE has already accepted a weekly questionnaire sent with Hotelier Tools through the IRIA web form. For an XML file that ends on the last requested day, we don't have a receipt yet. That file passes the sum above, but if IRIA rejects it, type the figures for the requested days into the web form.

Other causes of rejection, collected by the developers of an open-source hotel system ([commitsun/pms, pull request 233](https://github.com/commitsun/pms/pull/233)): using the hotel questionnaire for apartments, dates that cross two months, undeclared extra beds or cots, and a guest from a country with no standard code.

## When is the report ready to send?

When the period is over and every booking is accounted for. At the top of the report you'll see **Ready to send to the INE** or **Not ready to send yet**, with the reasons. All of this has to be true:

- The last requested day has passed. For a request for 18 to 24 January, that means from the 25th.
- The data was read after that day. If not, press **Refresh report**.
- No past arrival is still without a check-in, and no past departure without a check-out.
- No booking is still provisional (unconfirmed).
- Every stay has a room, a country and, where needed, a province.

While anything is missing, **Send to the INE** is blocked. **Send anyway** only appears when the deadline is about to run out or isn't known. Use it only if you're sure of the figures, because what's sent can't be corrected.

### And the guest who never came?

Their booking stays “Confirmed” in Little Hotelier, just like that of someone who came and was never checked in. The report can't tell them apart, so it asks you.

- **They didn't come:** press **Did not arrive** next to the booking and confirm with **Guest did not arrive**. The figures don't change, because they weren't counted. It is recorded with your name and can be undone. You can also cancel the booking in Little Hotelier, if appropriate.
- **They did come:** mark the check-in and check-out in Little Hotelier and refresh the report. They count on their arrival date, even if you mark it late.

To stop these piling up, go through the arrivals every evening: [what happens if you forget to mark the check-in](/blog/forgotten-check-in-little-hotelier).

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- The INE survey is compulsory once the INE selects your establishment, and fines go up to €30,050.61 for false data.
- Country for every guest; province for those who live in Spain. Record them in Little Hotelier, ideally at check-in, with the free [province script](/tools/ui/easy-save-province-country).
- On the IRIA form you type the requested days. The XML file runs from day 1 of the month.
- Send it when the period is over and every booking is accounted for, including the one who never came.
- [Hotelier Tools INE reports](/tools/bot/ine-reports) generate and validate the report, send it through IRIA when you ask and keep the receipts. Hotelier Tools is independent: it is not affiliated with or endorsed by SiteMinder, Little Hotelier or the INE.

For police guest reports and other countries' rules, read [guest registration rules by country](/blog/guest-registration-rules-by-country).
