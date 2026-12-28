---
title: "Translate your hotel description for Little Hotelier with AI: fix the original first, then the languages"
seoTitle: "Translate your hotel description for Little Hotelier with AI"
description: "Translate your Little Hotelier texts with AI: improve the original, get drafts, check each language and paste them into your booking page."
date: 2026-11-25
updated: 2026-12-28
category: ai
tags: [translation, property description, little hotelier, ai, multilingual, booking page]
keywords: [little hotelier translation, translate hotel description ai, hotel description multiple languages, little hotelier property description, improve hotel description with ai, hotel room description translation, little hotelier language settings, multilingual hotel listing]
feature: ai-assistant
demoPath: /settings/property-details
cover: /images/blog/demo/en/ai-replies-inbox-thread-plan.webp
coverAlt: "Hotelier Tools guest inbox in the demo, with invented guests' messages in Spanish, German, English, Italian and French, and a reply drafted by AI waiting for a person to check it"
faq:
  - q: "Does Little Hotelier translate my hotel description automatically?"
    a: "It translates the generic parts of the booking page: buttons, calendar and property amenities. You write the description, rooms and policies yourself in each language, using the Choose language selector in each section of Direct Booking > Setup, according to its help centre."
  - q: "Does Hotelier Tools publish the translations to Little Hotelier?"
    a: "Not by default. What you save stays in Hotelier Tools, and you copy and paste it into Little Hotelier. The page says so at the top: 'Changes stay in this app'. Direct publishing exists, but it is off by default and we have not yet tested it for real."
  - q: "Which languages does it translate into?"
    a: "The eight Hotelier Tools guest languages: Spanish, English, French, German, Italian, Portuguese, Indonesian and Thai, minus the one your text is already in. For any other language, use your own AI and paste the result into Little Hotelier."
  - q: "Can the AI overwrite a translation I already have?"
    a: "Not on the page: it only fills empty boxes and marks them as AI drafts. Nothing is saved until you press Save changes."
  - q: "Will my Booking.com listing change too?"
    a: "No. On connected channels such as Booking.com or Expedia, the property information is managed on the channel itself. You'll need to check your listing there separately."
  - q: "Is there a button to improve my description?"
    a: "No. The Hotelier Tools AI translates what's there and adds nothing. To improve the original, use your own AI, such as Claude, ChatGPT or Gemini, with the prompt in this guide."
---

If your small hotel or B&B uses Little Hotelier, you can use AI to translate your property description, rooms, policies and extras, then put each text on your booking page. The order matters: fix the original, ask for drafts, check them one language at a time, and only then paste them into Little Hotelier, which is where your guests read them.

The AI does the heavy lifting. Making sure your Spanish *cama de matrimonio* didn't become a "marriage bed" is still your job.

## The problem: guests are reading something you wrote years ago

When did you last read your own description? It may be the one somebody typed in a hurry the day you connected Little Hotelier. It says "cosy", it says "unbeatable location" and it doesn't mention the two flights of stairs with no lift.

Then a German couple arrives with three suitcases and finds out on the staircase.

A weak description is a problem in one language. Translate it as it is and you have the problem in eight. So this guide starts with the text in your own language.

## What does Little Hotelier translate, and what do you write yourself?

According to the [Little Hotelier help centre](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations) (updated in November 2026), the booking page has two kinds of translation:

| Type | What's in it | Who does it |
|---|---|---|
| Generic | Buttons, calendar and property amenities | Little Hotelier, when you switch the language on |
| Custom | Property description, rooms, policies and cancellation terms | You, language by language |

The booking page detects the language of the guest's browser and uses it if you have it switched on. So a French guest can see the buttons in French and your description in English. It looks odd, like a menu with the prices in one language and the dishes in another.

### How to do it by hand in Little Hotelier

1. Go to **My apps > Direct Booking > Setup**, open **Property** and then the **Languages** tab.
2. Choose the default language in **Default Booking Engine Language**, tick the others under **Available translations** and press **Save**.
3. Open each section that holds your own text: **Property > General**, **Property > Policies**, **Rooms & Rates** (with **Edit** on each room), **Extras** and **Cancellations**.
4. In each one, press **Choose language**, pick the language, paste your translation and press **Save**.

It works. The slog is getting the texts. With four room types, your policies and three languages, that's a lot of empty boxes waiting for you.

## Improve the original text first

Hotelier Tools **has no "improve" button**. Its translator is under orders to be faithful: it adds no facts, removes no conditions and slips in no sales talk. If the original is thin, the translation will be just as thin, only in German.

To improve it, use whatever AI you already have, and give it facts. This prompt works for any room:

::prompt{label="Your AI: improve a room description"}
Rewrite this description of a room in my hotel for my booking page. 70 words maximum, short sentences, no "cosy", "charming" or "unbeatable". Use only the facts I give you and invent nothing. If something a guest would ask about is missing (bed size, room size, floor, lift, noise, bathroom), ask me those questions in a list first. Current text: [paste your text here]
::

The last part is the one that matters: make it ask. An AI with no facts fills the gaps with adjectives, and no adjective tells anyone whether the cot will fit.

### An example: the Patio Double at Hostal Las Tinajas

Hostal Las Tinajas is an invented guesthouse in Spain, but you'll recognise the style. Its text is in Spanish; here it is in English:

> Cosy double room with a double bed, bathroom and every comfort. A haven of peace in the heart of the city.

The AI asks about the bed, the size, the floor, the bathroom and the noise. Marta, the owner, answers, and adds the Wi-Fi and air conditioning, which were missing too. It ends up like this:

> 16 m² double room with one double bed (150 x 190 cm) and a private bathroom with shower. It faces the inner courtyard and is one of our quietest. It is two floors up from the street and there is no lift. Free Wi-Fi and air conditioning.

It's less poetic, but the guest now knows how they'll sleep and how far they'll climb. Note "two floors up from the street": it's written with translation in mind, and you'll see why below.

### Save the original in Little Hotelier before you translate

This step is easy to forget. If you only improve the text in Hotelier Tools, people booking will still read the old one. Change it in Little Hotelier first. The property record is under **Front Desk > Setup > Property & Room Settings > Property Details** ([official guide](https://helpcentre.littlehotelier.com/en/articles/13000076-add-property-details)) and the rooms are under **Rooms & Rates**. Check **Direct Booking > Setup** too, because the booking page has its own record there.

## How to translate the texts with Hotelier Tools, step by step

Hotelier Tools reads your texts from Little Hotelier, shows you what's missing in each language and writes the drafts. It needs the dashboard's AI to be switched on, and it uses your account's AI balance. If you don't have that available, there's a version with your own AI further down.

1. Open **Settings > Property & rooms** (`/settings/property-details`).
2. On the **Little Hotelier** card, press **Read from Little Hotelier**. It can take a minute. It only reads: nothing changes in Little Hotelier.
3. Under **Translations**, choose the **Language of the Little Hotelier texts** and press **Save changes**.
4. Look at the list of languages. Each shows how much is translated, and when you click one you see only the texts it's missing.
5. Start with a short text. Open **Translations** below it and press **Draft missing with AI**.
6. Read what it wrote. Each new box is marked **AI draft — review it**.
7. Correct anything that needs it and press **Save changes**. Nothing is saved until then.
8. If you're happy, press **Translate the rest with AI**. You'll see how many translations are missing and a button with that number on it, for example **Draft 12 translations**.

This covers the description, directions, cancellation and payment policies, terms and conditions, room types, rates and extras. It doesn't cover house notes or FAQs. The inbox AI reads those in your language, as [the guide to FAQs and house notes](/blog/teach-hotel-ai-your-faq-and-house-notes) explains.

::callout{type="tip" title="Does a text say 'Typed here'?"}
It means somebody changed it in Hotelier Tools, and a read from Little Hotelier won't replace it. If Little Hotelier has the right one, press **Use Little Hotelier's text** and save before you translate.
::

### What the translation costs

Pressing **Translate the rest with AI** opens a window before anything is spent, with the line **The most it can cost**. That's the worst case. You're then charged for what the AI actually uses, which is usually a fair bit less. It comes out of your account's monthly AI allowance or your credit.

If you draft a single text with **Draft missing with AI**, that window doesn't appear. Another reason to start with a short one.

## What to check in each language

You don't need to speak eight languages to catch the usual mistakes. Check the numbers first, then these words:

| What to check | Why it goes wrong | What to confirm |
|---|---|---|
| Beds | In English, *double* is one large bed and *twin* is two. Some languages, such as Spanish with *habitación doble*, use one term for both | That the size and number of beds are written down |
| Floors | Two floors up is the *second floor* in the UK and the *third floor* in the United States | Better to say "two floors up from the street" |
| Times | 12:00 and 00:00 get muddled when turned into *am* and *pm* | Check-in, check-out and the time reception closes |
| Amounts | €1,200 in English is 1.200 € in Spanish | Commas and full stops in every price, and who pays the tourist tax |
| Dates | 05/06 is 5 June to you and May 6 to an American | The month, written in words |
| Meal plans | Each language has its own exact term | *Half board*, *demi-pension*, *Halbpension* |
| Forms of address | German and French have a formal and an informal "you" | *Sie* and *vous*, the same in every text |
| Proper names | A street name isn't translated | That your street hasn't turned into a different one |

For the Patio Double, Marta's check looks like this:

| Language | Phrase | Verdict |
|---|---|---|
| English | *one double bed (150 x 190 cm)* | Correct: one bed and its size |
| English | *two floors up from the street, no lift* | Right for a Brit and for an American |
| French | *au deuxième étage, sans ascenseur* | Correct: France counts floors the way Spain does |
| German | *ein Doppelbett (150 x 190 cm)* | Correct, and the size avoids surprises |

### If nobody at your hotel reads that language

Ask another AI to turn it back into your language and compare the facts. A back-translation won't tell you whether it sounds good, but it will tell you if "no lift" has vanished.

::prompt{label="Your AI: check a translation"}
Translate this text into English, word for word and without improving it. Then compare it with my original and list any differences in numbers, measurements, times, prices, conditions and services. Original: [paste]. Translation: [paste]
::

For cancellation and payment policies, find a person who reads the language. That's the text a guest will show you the day they dispute a charge.

## Publish or copy and paste: how the translation reaches the guest

At the top of **Property & rooms**, look for the notice **Changes stay in this app**. That's normal: direct publishing to Little Hotelier is off by default and we have not yet tested it for real. With that notice showing, you copy and paste:

1. Copy the checked translation from its language box.
2. In Little Hotelier, go to **Direct Booking > Setup** and open the right section.
3. Press **Choose language**, paste the text and press **Save**.
4. Open your booking page in a private window, switch language and read it as if you were about to book.

Under each translation you may also see a link such as **Edit the German translation in Little Hotelier**, which opens Little Hotelier's editor in that language. Whichever door you use, step 4 is the real test.

### Where does each text show up?

| Where the guest reads | Which text they see | Where you change it |
|---|---|---|
| Your booking page | The one saved in Little Hotelier | **Direct Booking > Setup** |
| Confirmation email | Goes out in the chosen language, if there's a translation | Little Hotelier |
| Booking.com, Expedia | The channel's own listing | The channel's extranet, or its support team |
| Replies from the Hotelier Tools inbox (**alpha**) | The translation saved in Hotelier Tools | **Property & rooms** |

That last row is the bonus of saving in Hotelier Tools too. When somebody writes in French, the AI prepares the reply using your French description, already checked. See [how to reply to guest messages with AI](/blog/ai-replies-guest-messages).

## The other route: your own AI

If you already use Claude or ChatGPT, you can do this without spending your Hotelier Tools AI balance:

- **By hand.** Paste the original and ask for a translation that is "faithful, with no facts added or removed". Check it and paste it into Little Hotelier. This works for any language, including Dutch, which isn't one of the eight.
- **Connected.** If you [connect your AI to Hotelier Tools](/blog/connect-claude-to-little-hotelier), it can read your texts and tell you which translations are missing. With full access it saves them too, but in Hotelier Tools. You still carry them over to Little Hotelier.

::prompt{label="Claude or ChatGPT, with Hotelier Tools connected"}
Using Hotelier Tools, which of my property and room texts have no German translation? Make me a table with the original text and a suggested faithful translation. Don't save anything.
::

What else a connected AI can and can't touch is covered in [set up Little Hotelier with your AI](/blog/configure-little-hotelier-with-ai).

::demo-cta{path="/settings/property-details"}
::

In the demo you can see the page and try the buttons, but the drafts are sample copies with a mark such as `[EN]`. Don't judge the translation quality there.

## Limits worth knowing

- A translation is a draft, and it can get a fact wrong while sounding perfect.
- A text that's too long is left out, and the window tells you.
- Translating doesn't change prices, availability or bookings.
- If you change the original, go back over its translations, because saved ones don't update themselves. For a fresh draft, empty the box, save and draft again.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It connects with your hotel's own Little Hotelier login.
::

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.

## Summary

- Little Hotelier translates the buttons on your booking page. You write your descriptions and policies in each language.
- Improve the original first with your own AI and real facts: beds, size, floor, lift and noise. Save it in Little Hotelier.
- In **Property & rooms**, read the texts, ask for drafts, check them and press **Save changes**.
- Check numbers, beds, floors, times and amounts in every language. For policies, find someone who reads it.
- Paste each translation into Little Hotelier and open it on your booking page. Booking.com and Expedia are separate jobs.
- More texts scattered about? See [how to put your other hotel texts into your guests' languages](/blog/translate-hotel-setup-ai-every-guest-language).
