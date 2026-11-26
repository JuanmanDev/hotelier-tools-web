---
title: "AI reads your supplier invoices: how the received-invoices API uploads, extracts and exports them"
seoTitle: "AI Supplier Invoice Reading for Hotels (API & Setup, 2026)"
description: "How Hotelier Tools uses AI to read supplier invoices, what the received-invoices API does, how to upload a PDF by code, and the checks a person must keep."
date: 2026-11-26
category: ai
tags: [ai, invoices, supplier invoices, accounting, api, automation, hotel operations]
keywords: [ai supplier invoice hotel, hotel supplier invoices ai, received invoices api, read invoice with ai hotel, hotel accounting automation ai, supplier invoices export accountant hotel, hotelier tools received invoices]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/supplier-invoices-review-iban-warning.webp
coverAlt: "Supplier invoice review in Hotelier Tools with an IBAN warning card that flags a bank account that changed compared with earlier invoices from the same supplier"
faq:
  - q: "What does the AI actually read from a supplier invoice?"
    a: "The supplier name, invoice number, dates, amounts and VAT lines, and the bank details, which are checked against earlier invoices from the same supplier. The extracted fields are shown for review. Nothing is final until a person confirms it."
  - q: "How do I send an invoice to the system by API?"
    a: "Use POST /received-invoices/upload as multipart form data with a file field. It needs received_invoices.manage. Then read the per-file result and the extracted fields. The upload is a write, so check for duplicates first."
  - q: "Can I export supplier invoices for my accountant?"
    a: "Yes. POST /received-invoices/export builds the export for a period. The spec lists the request fields, so check them before you script it."
  - q: "What happens if the bank account on an invoice changes?"
    a: "Hotelier Tools flags it with an IBAN warning. That is the most important check: a changed bank account on an invoice is a common sign of payment fraud."
  - q: "Does the AI replace the accountant?"
    a: "No. It saves typing and sorts documents. The accountant or the owner still decides what is booked, and the export is only as good as the review."
---

Supplier invoices are the paperwork that never ends: hotel linen, cleaning, utilities, booking commissions and software, all arriving by email as PDFs. Hotelier Tools can take those files, read them with AI, show you the fields it found, flag anything odd, and export a clean set for your accountant. This article explains how that flow works, what the received-invoices API adds, and the checks you should keep doing yourself.

If you want the email side of the setup, read [supplier invoices by email](/blog/supplier-invoices-by-email) and [the hotel email address guide](/blog/hotel-email-address).

## The flow in four steps

1. **Invoices arrive.** Suppliers send them to the hotel's invoice address. Each email is kept so the original file can be checked later.
2. **AI reads the PDF.** It extracts the supplier, invoice number, dates, net and VAT amounts, the total and the bank details.
3. **You review.** The fields appear next to the document. You can correct them, and the correction is what the system keeps.
4. **You export.** A period export, such as one quarter, gives the accountant the PDFs and a list with the fields.

::screenshot{src="/images/blog/demo/en/supplier-invoices-review-iban-warning.webp" alt="Supplier invoice review screen with an IBAN warning card stating the bank account differs from earlier invoices for this supplier" caption="A changed bank account is flagged before anything is paid. That check is the reason to keep review in the loop." path="/invoices"}
::

## What the API adds

The received-invoices group of the [REST API](/blog/hotelier-tools-openapi-rest-api-reference) covers the same steps for code:

- **Upload.** `POST /received-invoices/upload` takes up to 10 files per request (PDF, PNG, JPEG, WebP or XML), needs `received_invoices.manage`, and returns one result per file. Each result says whether the file was created, already added, ignored before or refused, with a reason code.
- **Read.** Status and extracted fields come back, so you can see what the AI found.
- **Export.** `POST /received-invoices/export` builds the package for an accountant from the period you choose.

The group has 19 operations in total, including status changes, a bulk status call and the mailbox routes. Check the OpenAPI JSON for exact field names before you write a parser.

## Upload a PDF from code

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/upload" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -F "file=@./supplier-invoice-march.pdf"
```

Use `-F` here because you are sending a real local file. Read the response, save the ID, and check the status before you assume it is processed. Reading an invoice takes a moment, so do not poll faster than once every few seconds.

::callout{type="warning" title="Check before you upload again"}
An upload is a write. If the same PDF goes in twice, you get two records. Before a script uploads, compare the file hash or the invoice number with what you already have, and use the list endpoint to confirm.
::

## What the AI can get wrong

Treat the extracted fields as a first draft:

- **Amounts with several VAT rates.** Lines with different VAT rates are where mistakes cluster. Check the totals against the PDF.
- **Dates and invoice numbers in unusual formats.** A date read as the wrong day in a supplier's format is easy to miss.
- **Handwritten or scanned pages.** Low-quality scans lower accuracy. Re-scan or ask the supplier for a digital copy.
- **Multi-page invoices.** Confirm the page count matches what you see.

## Bank details and fraud

The most valuable check is not the amount. It is the bank account. Scammers send invoices that look genuine but use a new IBAN, and staff pay them. Hotelier Tools compares the account on each invoice with earlier invoices from the same supplier, and shows an IBAN warning when it changes.

When that warning appears:

1. Do not pay yet.
2. Call the supplier on a number you already had, not one printed on the new invoice.
3. Only update the stored bank account after that call.

Read [the scam messages guide](/blog/hotel-scam-messages) for other patterns to watch for.

## Who does what

| Task | AI | Person |
|---|---|---|
| Sort invoices from the mailbox | Yes | Confirm the supplier when it is new |
| Extract fields | Yes | Check totals and VAT |
| Flag bank changes | Yes | Verify by phone |
| Decide what is booked | No | Yes |
| Approve payment | No | Yes |

## Summary

- AI reads supplier PDFs and shows the fields for review; it does not book or pay anything.
- The received-invoices API uploads, reads and exports; uploads are writes, so check for duplicates.
- Always review totals, VAT lines and especially any IBAN warning.
- Export one period at a time for the accountant.

Next: [how AI reviews the emails your hotel receives](/blog/ai-review-hotel-emails-api) and [the API authentication guide](/blog/hotel-api-authentication-api-keys).
