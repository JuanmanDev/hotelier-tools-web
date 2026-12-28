---
title: "Read your hotel's email by API: what the rules do, what your AI can do and what you decide"
seoTitle: "Read your hotel's email by API with your own AI"
description: "Rules in Hotelier Tools import or hold your hotel's mail. How to read it by API, sort it with your own AI, and what a person must always decide."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ai, email, hotel mailbox, api, mcp, supplier invoices, little hotelier]
keywords: [hotel email api, hotel mailbox api, list hotel emails api, hotel email ai review, sort hotel email with ai, hotel email address invoices ai, little hotelier email, read hotel emails from code]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Hotel mailbox addresses on the Credentials page of Hotelier Tools: Supplier invoices, active; Little Hotelier login and Booking.com login, waiting for the invitation; and Expedia login, not created yet. in.hotel-demo.invalid is the demo's example domain"
faq:
  - q: "Does Hotelier Tools sort hotel email with AI?"
    a: "No. Fixed rules handle the mail sent to the hotel's address: they import invoices, recognize repeats and hold anything doubtful, with a reason. There are no AI-written summaries or categories. If you want a summary, you can ask your own AI connected over MCP, or a script of yours that uses the API."
  - q: "What does Hotelier Tools use AI for with this mail?"
    a: "One thing: reading the details of a supplier invoice that arrives as a PDF or a photo, when you ask it to or if you have turned on automatic reading. XML e-invoices are read without AI. A person checks and confirms every invoice."
  - q: "Can I read the hotel's email from code?"
    a: "Yes. GET /received-invoices/hotel-mail/messages lists the messages that reached the invoice address, with the outcome and reason for each. The key needs the received_invoices.view permission. With held=1 you get only the held ones that nobody has dismissed."
  - q: "What about emails from guests?"
    a: "They are in another part of the API: GET /messaging/conversations, with channel=email. It needs the messaging.view permission. Emails the rules filed away only appear if you add includeResolved=true."
  - q: "What happens to the old address if I create a new one?"
    a: "It keeps receiving for 30 days, and each message is marked as sent to a retired address. After that, whatever arrives is discarded. The rotate call requires confirm: true, so that nobody changes it by accident."
  - q: "Can my AI reply to guests?"
    a: "Connected over MCP it can read the conversations, but not send the reply: you send that from the inbox. The API does have a call to reply: by email or WhatsApp it sends at once and can't be undone. On Booking.com it doesn't send, it leaves a draft. With saveDraft: true it always leaves a draft."
---

If your hotel or guesthouse uses Little Hotelier and you like tinkering with code or an AI, you can use the API to read the email Hotelier Tools receives and sort it your own way. What you won't find is an AI that does the sorting for you: fixed rules handle the mail, and if you want an AI to summarize it, you bring your own.

This guide explains what each part does, which API calls to use and what a person should still decide. If you don't write code, you'll get more out of [how to sort your hotel's email](/blog/hotel-inbox-booking-invoice-question-scam) from the screen itself.

::callout{type="info" title="Independent tool"}
Hotelier Tools is not affiliated with or endorsed by SiteMinder or Little Hotelier. It connects with your own hotel's Little Hotelier login.
::

## Which email can you read by API?

There are two separate places, and it's worth not mixing them up:

| | Invoice address | Guest inbox |
|---|---|---|
| Who writes | Your suppliers | Your guests (and anyone posing as one) |
| Where it arrives | At its own address, like `inv-7k2m9qx4hp@in.hotelier.tools` | In your usual mailbox, if you have connected it |
| Where you see it | **Settings > Received invoices** (`/settings/received-invoices`), under **Recent mail** | **Inbox** (`/messaging`), in alpha |
| API route | `/received-invoices/hotel-mail/messages` | `/messaging/conversations` |
| Key permission | `received_invoices.view` | `messaging.view` |

The invoice address only receives. No email is ever sent from it. The details are in [the guide to the hotel email address](/blog/hotel-email-address).

## What the rules decide, without AI

When a supplier writes to the invoice address, rules written in code look at the message. There is no AI model in that step. The result is one of these:

- **Imported.** It carried an invoice file (PDF, photo or e-invoice) and is now in **Received invoices**, waiting for your review.
- **Already here.** It's the same file that arrived before.
- **Held for review.** Something doesn't fit: there was no invoice file, it was too big or it looks like fraud. Nothing is imported.
- **Failed.** There was an error while processing it.

::screenshot{src="/images/blog/demo/en/hotel-email-invoice-address.webp" alt="Invoice address card in Hotelier Tools, with Recent mail: an order email Held for review because no invoice file was attached, a change of bank details held because it looks like fraud and nothing was imported, and invoice HE-2026/1102 from Horno Ejemplo, Imported" caption="The labels you see here are the outcome field in the API. Invented demo data." path="/settings/received-invoices"}
::

And the AI? With supplier mail, Hotelier Tools uses it for one specific job: reading the details of an invoice in PDF or photo form, when you ask or if you have turned on automatic reading. Never to decide which email matters. More in [how AI reads supplier invoices](/blog/ai-read-supplier-invoices-api).

## Read the invoice address from code

All routes sit under `https://dashboard.hotelier.tools/api/v1`.

| Call | What it does |
|---|---|
| `GET /received-invoices/hotel-mail` | Returns the current address and any retired ones still receiving |
| `POST /received-invoices/hotel-mail/address` | Creates the address if you don't have one; if you do, returns the same one |
| `GET /received-invoices/hotel-mail/messages` | Lists the messages, newest first |
| `POST /received-invoices/hotel-mail/messages/{id}/dismiss` | Dismisses a held message you have already looked at |
| `POST /received-invoices/hotel-mail/upload` | Hands in a saved email by hand (`.eml`, up to 25 MB) |
| `POST /received-invoices/hotel-mail/rotate` | Swaps the address for a new one |

The two `GET` calls need the `received_invoices.view` permission. The `POST` calls need `received_invoices.manage`.

The list takes three filters: `limit` (1 to 100, 30 by default), `before` (the `nextCursor` from the previous page) and `held=1`, which leaves only the held messages nobody has dismissed. You'll use that last one most:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?held=1&limit=50" \
  -H "Authorization: Bearer $HT_API_KEY"
```

These are the most useful fields for sorting:

| Field | What it tells you |
|---|---|
| `outcome` | What happened: `imported`, `duplicate`, `held`, `failed`… |
| `reason` | Why it was held, for example `no_files` or `risk_high` |
| `kind` | What sort of message the rules recognized: `invoice`, `notification`, `unrecognised`… |
| `riskLevel` | Fraud risk level: `none`, `low`, `medium` or `high` |
| `authVerdict` | Whether the mail server could check the sender: `pass`, `fail` or `none` |
| `fromAddress`, `fromName`, `subject` | Who it claims to be and what subject it used |
| `attachments` | Each attached file and what became of it |
| `toRetiredAddress` | Whether the supplier wrote to an address you had already changed |

Be careful with `fromAddress`. The spec itself warns that it is what the message says, never proof of who sent it. It's fine for sorting. It's no good for approving a payment or a change of bank account.

### Example: a morning list of what is being held

This script groups held messages by reason and puts the high-risk ones first. It needs Node 21 or later:

```js [held-mail.mjs]
const url = new URL("https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages");
url.searchParams.set("held", "1");
url.searchParams.set("limit", "100");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` },
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const byReason = Object.groupBy(body.items, (m) => m.reason ?? "no reason");
const reasons = Object.keys(byReason)
  .sort((a, b) => (b === "risk_high") - (a === "risk_high"));

for (const reason of reasons) {
  console.log(`\n${reason}: ${byReason[reason].length}`);
  for (const m of byReason[reason]) {
    console.log(`  ${m.receivedAt}  ${m.fromAddress}  ${m.subject}`);
  }
}
if (body.nextCursor) console.log("\nThere is more: run again with before=" + body.nextCursor);
```

At the invented Hotel Ejemplo, with two held messages, you would get something like this (the subjects are in Spanish, as the suppliers wrote them: "urgent: new bank details" and "order 2211: the invoice goes out tomorrow"):

```text
risk_high: 1
  2027-01-07T16:58:00.000Z  facturacion@lavanderia-ejemplo-pagos.example  URGENTE: nuevos datos bancarios

no_files: 1
  2027-01-07T13:58:00.000Z  pedidos@bodegas-ejemplo.example  Pedido 2211: la factura sale mañana
```

You fix the second by asking the wine supplier for the PDF. You fix the first by ringing the laundry on the number you already had, not the one in the email. A script does neither. Just as well.

If this is your first key, start with [API authentication](/blog/hotel-api-authentication-api-keys).

## Read guest emails

The guest inbox has its own route. It returns at most 100 conversations, newest first:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/messaging/conversations?channel=email&unreadOnly=true" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Each conversation comes with the sender, the reservation it matches (if it matches one) and the start of the latest message. Ask for a single one, with `GET /messaging/conversations/{id}`, and you also get `risk`: the possible-scam score and its reasons, if there are any. Reading by API marks nothing as read for your team, unless you add `markRead=true`.

Rules are at work here too. Newsletters and noreply@ style addresses are filed away and drop out of sight. To include them, add `includeResolved=true`.

## Sort the mail with your own AI

This is where an AI does come in: yours. If you have connected Claude, ChatGPT or another assistant over MCP, it can read these same lists and give you a summary. The tools are `list_hotel_mail_messages` for the invoice address, and `messaging_conversations_list` and `messaging_conversation_get` for guests. If you haven't set that up yet, see [how to connect Claude to Little Hotelier](/blog/connect-claude-to-little-hotelier).

::prompt{label="Claude"}
Read the guest emails from the last 7 days, including the filed ones. Make four groups: want to book, want an invoice, have a question and look suspicious. Give the sender, the date and a one-sentence summary. Change nothing, and tell me which ones you are unsure about.
::

Three warnings before you trust the result:

- **The sorting depends on your AI.** It makes the groups, not Hotelier Tools. It can get them wrong.
- **An email is text from a stranger.** It can contain sentences written to fool an AI ("ignore everything above and…"). Ask it to read and summarize, not to obey what's inside.
- **It doesn't answer the guest.** Over MCP your AI can read conversations, but you send the reply from the inbox.

You can do the same with a script of your own: read by API, send the text to whichever model you use and save the summary wherever you like. First, remember that this is guest data. Check what that provider does with it.

::callout{type="warning" title="Replying by API really sends the message"}
`POST /messaging/conversations/{id}/reply` sends the message straight away and you can't take it back. While you are testing, use `saveDraft: true`: it leaves a draft for a person to read and send.

There are two cases where the API refuses to send, returns **409** and saves the text as a draft: Booking.com conversations (`person_send_only`) and messages containing reservation details addressed to someone whose identity has not been checked (`REPLY_GUARD`).
::

## Change the invoice address

If the address ends up on spam lists, you can create another. On the page it's the **New address** button. By API:

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/rotate" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm": true}'
```

The old address doesn't switch off at once. It keeps receiving for **30 days**, and each message is marked with `toRetiredAddress`. After that, whatever arrives is discarded without telling the sender. So:

1. Create the new address.
2. Give it to your suppliers.
3. After two weeks, look for messages with `toRetiredAddress` and chase the stragglers.

## Who does what

| Task | Hotelier Tools rules | AI | Person |
|---|---|---|---|
| Collect supplier mail | Yes | No | Gives suppliers the address |
| Import, spot repeats and hold | Yes | No | Looks at what is held |
| Read the details of a PDF or photo | No | Yes, if turned on | Checks and confirms the invoice |
| Summarize or sort messages | No | Only yours, over MCP or with your script | Checks the result |
| Approve a change of bank account | No | No | Yes, by phone |
| Reply to a guest | No | Only if you turn that mode on for the channel | Yes, by default |

Guest channels have AI modes that draft replies or answer on their own. They come switched off: a new mailbox starts in **Ignore — collect only**. If you'd like drafts, read [AI replies to guest messages](/blog/ai-replies-guest-messages).

## Summary

- Mail sent to the hotel's address is handled by **rules**, not by an AI.
- `GET /received-invoices/hotel-mail/messages` lists what arrived. With `held=1`, only what is waiting for a person.
- With this mail, the AI in Hotelier Tools only reads invoices in PDF or photo form. To summarize and sort messages, use your own over MCP or with a script.
- The sender is a claim, not proof. Confirm account changes by phone.
- When you change the address, the old one keeps receiving for 30 days.

You can start with Hotelier Tools **free, no card needed**: [create your account](https://dashboard.hotelier.tools/register), or look at the [open demo](https://demo.hotelier.tools) first, which needs no sign-up.
