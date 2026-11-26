---
title: "Faktur hotel lewat API: baca ringkasan, buat faktur, dan unduh PDF-nya (dengan kode)"
seoTitle: "Faktur Hotel via API: Buat & Unduh PDF (Kode)"
description: "Baca ringkasan faktur reservasi, buat faktur dengan aman, dan unduh PDF-nya lewat API Hotelier Tools. Termasuk kode curl dan Node.js."
date: 2026-11-26
category: api
tags: [api, faktur, pdf, reservasi, kode, little hotelier, akuntansi]
keywords: [api faktur hotel, api faktur little hotelier, unduh pdf faktur hotel api, buat faktur api hotel, otomatisasi faktur hotel, endpoint pdf faktur reservasi, api faktur hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "Faktur saat check-out di Hotelier Tools yang menampilkan langkah penerbitan faktur untuk sebuah reservasi dengan data tamu dan opsi unduh faktur"
faq:
  - q: "Endpoint mana yang menampilkan faktur sebuah reservasi?"
    a: "GET /reservations/{id}/invoices mengembalikan ringkasan faktur untuk reservasi itu. Baca dulu sebelum Anda membuat apa pun."
  - q: "Bagaimana cara membuat faktur lewat API?"
    a: "POST /reservations/{id}/invoices. Endpoint ini memerlukan izin invoicing.issue. Setiap panggilan bisa membuat faktur lagi, jadi baca ringkasannya terlebih dahulu."
  - q: "Bagaimana cara mengunduh PDF-nya?"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download mengembalikan PDF satu faktur. Kirim header Authorization Anda dan simpan byte respons ke sebuah berkas."
  - q: "Apa fungsi flag send?"
    a: "Flag itu mengirim faktur lewat email ke tamu. Biarkan tetap mati saat pengujian dan di skrip kecuali tamu memang harus langsung menerima dokumennya."
  - q: "Untuk apa flag force?"
    a: "Flag itu mengabaikan peringatan yang ditampilkan server, misalnya kemungkinan duplikat. Gunakan hanya setelah seseorang membaca peringatannya."
---

Faktur adalah tempat kesalahan API paling mahal. Panggilan yang diulang bisa membuat dokumen kedua, dan flag `send` mengirim email ke tamu. Panduan ini menunjukkan cara membaca ringkasan faktur, membuatnya, dan mengunduh PDF-nya, lengkap dengan pemeriksaan yang menjaga prosesnya tetap aman. Contohnya memakai curl dan Node.js 22+.

Mulailah dengan kunci yang memiliki izin `invoicing.issue` untuk membuat faktur, dan `reservations.view` untuk membaca. Lihat [autentikasi API](/blog/hotel-api-authentication-api-keys).

## Langkah 1: baca ringkasan dulu

Selalu baca sebelum menulis. Ringkasan menunjukkan apa yang sudah ada untuk reservasi tersebut.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Jika reservasi sudah memiliki faktur, berhentilah di situ kecuali Anda punya alasan membuat yang lain. Endpoint tulis tidak memeriksanya untuk Anda.

## Langkah 2: buat faktur, tanpa mengirimnya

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

Body menerima flag `force` dan `send`. Biarkan keduanya mati di skrip. Gunakan `send: true` hanya saat tamu harus menerima faktur sekarang, dan hanya setelah seseorang menyetujui alur kerja itu.

## Langkah 3: unduh PDF-nya

Pengunduhan memerlukan `invoicing.view`. Gunakan ID faktur dari ringkasan atau dari respons pembuatan. Simpan byte ke berkas, jangan dicetak.

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

Jika berkas berisi JSON, berarti panggilan gagal. Buka di editor teks dan baca `data.code`.

## Ekspor massal untuk akuntan

Untuk faktur satu bulan, lakukan perulangan pada reservasi yang sudah Anda ketahui, bukan pada semua pemesanan di properti. Beri jeda antar panggilan dan simpan log apa yang Anda buat, agar menjalankan ulang tidak menduplikasi dokumen.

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

Buat dulu folder `invoices`, atau penulisan akan gagal.

## Hal-hal yang bisa salah

- **Faktur ganda.** Dua skrip, atau skrip dan seseorang, membuat faktur untuk menginap yang sama. Baca ringkasan sebelum setiap panggilan pembuatan.
- **Email ke tamu tanpa sengaja.** Membiarkan `send` aktif saat pengujian. Uji pada reservasi milik Anda sendiri, dengan `send` false.
- **Penerbit yang salah.** Jika Anda memakai penerbit faktur untuk perusahaan lain, periksa dulu penerbit pada reservasi. Endpoint penerbit faktur terpisah dari jalur ini.
- **Error paket dan peran.** 402 berarti paket tidak menyertakan fitur ini. 403 berarti peran Anda tidak memiliki `invoicing.issue`. Keduanya bukan bug di kode Anda.

## Ringkasan

- Baca ringkasan sebelum menulis apa pun.
- `POST /reservations/{id}/invoices` membuat dokumen setiap kali; biarkan `send` dan `force` mati di skrip.
- `GET .../download` mengembalikan PDF; periksa tipe berkas setelah menyimpan.
- Proses massal dengan jeda dan log agar pengulangan tidak menduplikasi.

Terkait: [batas permintaan dan percobaan ulang](/blog/hotel-api-rate-limits-retries-errors), dan [panduan faktur saat check-out](/blog/send-invoice-to-guest-at-checkout) untuk alur di dasbor.
