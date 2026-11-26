---
title: "Hotel invoices through the API: read the summary, generate an invoice and download the PDF (with code)"
seoTitle: "Hotel Invoices via API: Generate & Download PDF (Code)"
description: "Read a reservation's invoice summary, generate an invoice safely and download its PDF with the Hotelier Tools API. Curl and Node.js code included."
date: 2026-11-26
category: api
tags: [api, invoices, pdf, reservations, code, little hotelier, accounting]
keywords: [hotel invoice api, little hotelier invoice api, download hotel invoice pdf api, generate invoice api hotel, hotel invoicing automation, reservation invoice pdf endpoint, hotelier tools invoices api]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "Invoice at checkout in Hotelier Tools showing the invoice issue step for a reservation with the guest details and the invoice download option"
faq:
  - q: "Which endpoint shows the invoices of a reservation?"
    a: "GET /reservations/{id}/invoices returns the invoice summary for that reservation. Read it before you generate anything."
  - q: "How do I generate an invoice through the API?"
    a: "POST /reservations/{id}/invoices. It needs the invoicing.issue permission. Each call can create another invoice, so read the summary first."
  - q: "How do I download the PDF?"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download returns the PDF of one invoice. Send your Authorization header and save the response bytes to a file."
  - q: "What does the send flag do?"
    a: "It emails the invoice to the guest. Leave it off in tests and scripts unless the guest should receive the document right away."
  - q: "What is the force flag for?"
    a: "It overrides a warning the server shows, such as a possible duplicate. Use it only after a person has read the warning."
---

Invoices are where an API mistake costs the most. A repeated call can create a second document, and a `send` flag emails a guest. This guide shows how to read an invoice summary, generate one, and download the PDF, with the checks that keep the process safe. Examples use curl and Node.js 22+.

Start with a key that has the `invoicing.issue` permission for generating, and `reservations.view` for reading. See [API authentication](/blog/hotel-api-authentication-api-keys).

## Step 1: read the summary first

Always read before you write. The summary shows what already exists for the reservation.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

If the reservation already has an invoice, stop there unless you have a reason to create another. The write endpoint does not check for you.

## Step 2: generate an invoice, without sending it

```js [generate-invoice.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = {
  Authorization: `Bearer ${process.env.HT_API_KEY}`,
  "Content-Type": "application/json",
};
const reservationId = process.argv[2];
if (!reservationId) throw new Error("Usage: node generate-invoice.mjs <reservationId>");

// 1. Read the summary.
const summaryRes = await fetch(`${BASE}/reservations/${reservationId}/invoices`, { headers: H });
const summary = await summaryRes.json();
if (!summaryRes.ok) throw new Error(`summary ${summaryRes.status} ${summary.data?.code ?? ""}`);
console.log("Existing invoices:", JSON.stringify(summary).slice(0, 500));

// 2. Generate, without sending the guest an email.
const res = await fetch(`${BASE}/reservations/${reservationId}/invoices`, {
  method: "POST",
  headers: H,
  body: JSON.stringify({ send: false }),
});
const body = await res.json();
if (res.status === 402) throw new Error(`Plan does not include invoicing: ${body.data?.code}`);
if (res.status === 403) throw new Error(`Role lacks ${body.data?.permission}`);
if (!res.ok) throw new Error(`generate ${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`);
console.log("Created:", JSON.stringify(body).slice(0, 500));
```

The body accepts `force` and `send` flags. Keep both off in scripts. Use `send: true` only when the guest must get the invoice now, and only after a person has agreed to that workflow.

## Step 3: download the PDF

The download needs `invoicing.view`. Use the invoice ID from the summary or from the generate response. Save the bytes to a file rather than printing them.

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

If the file contains JSON, the call failed. Open it in a text editor and read `data.code`.

## Batch export for an accountant

For a month of invoices, loop over reservations you already know about, not over every booking in the property. Pause between calls and keep a log of what you created, so a rerun does not duplicate documents.

```js [batch-download.mjs]
import { writeFile } from "node:fs/promises";

const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = { Authorization: `Bearer ${process.env.HT_API_KEY}` };

async function downloadInvoice(reservationId, invoiceId) {
  const res = await fetch(`${BASE}/reservations/${reservationId}/invoices/${invoiceId}/download`, { headers: H });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`${reservationId}/${invoiceId}: ${res.status} ${body.data?.code ?? ""}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  await writeFile(`invoices/${reservationId}-${invoiceId}.pdf`, bytes);
}

// Example pairs; in practice load them from the summary calls above.
const pairs = [["123", "456"]];
for (const [r, i] of pairs) {
  await downloadInvoice(r, i);
  await new Promise((resolve) => setTimeout(resolve, 700)); // stay well under 100 requests per minute
}
```

Create the `invoices` folder first, or the write fails.

## Things that go wrong

- **Duplicate invoices.** Two scripts, or a script and a person, generated for the same stay. Read the summary before every generate call.
- **Guest emails by accident.** Leaving `send` on in a test. Test against a reservation you own, with `send` false.
- **Wrong issuer.** If you use invoice issuers for another company, check the issuer on the reservation first. The invoice-issuers endpoints are separate from this path.
- **Plan and role errors.** 402 means the plan does not include the feature. 403 means your role lacks `invoicing.issue`. Neither is a bug in your code.

## Summary

- Read the summary before any write.
- `POST /reservations/{id}/invoices` creates a document every time; keep `send` and `force` off in scripts.
- `GET .../download` returns the PDF; check the file type after saving.
- Batch with pauses and a log so reruns do not duplicate.

Related: [rate limits and retries](/blog/hotel-api-rate-limits-retries-errors), and the [invoice at checkout guide](/blog/send-invoice-to-guest-at-checkout) for the dashboard flow.
