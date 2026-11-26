---
title: "Tinjauan AI atas email yang diterima hotel Anda: kotak surat hotel, API, dan apa yang harus Anda periksa sendiri"
seoTitle: "Tinjauan AI Email Hotel: Panduan Kotak Surat & API (2026)"
description: "Cara kerja kotak surat hotel di Hotelier Tools, bagaimana AI menyortir email masuk, cara membaca pesan lewat API, dan apa yang tetap harus diputuskan manusia."
date: 2026-11-26
category: ai
tags: [ai, email, kotak surat hotel, operasional, api, otomatisasi, operasional hotel]
keywords: [tinjauan email hotel ai, api kotak surat hotel, triase email ai hotel, otomatisasi inbox hotel, daftar email hotel api, alamat email hotel faktur ai, email yang diterima hotelier tools]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Daftar alamat email hotel di Hotelier Tools yang menampilkan alamat penerima email pemasok dan tim, masing-masing dengan status dan menu aksi"
faq:
  - q: "Apa itu kotak surat hotel di Hotelier Tools?"
    a: "Alamat khusus untuk properti Anda yang menerima faktur pemasok dan email lainnya. Hotelier Tools menampilkan pesan lewat API dan dasbornya, dan setiap pesan mendapat hasil seperti imported, duplicate, atau held."
  - q: "Apa yang dilakukan tinjauan AI atas sebuah email?"
    a: "AI membaca pesan dan memberikan ringkasan serta kategori yang disarankan, sehingga tim melihat email penting lebih dulu. Manusia tetap memutuskan apa yang terjadi padanya."
  - q: "Bisakah saya membaca email hotel dari kode?"
    a: "Bisa. GET /received-invoices/hotel-mail/messages menampilkan pesan yang diterima, dengan paginasi lewat nextCursor. Kunci memerlukan received_invoices.view."
  - q: "Bisakah saya mengganti alamat email hotel?"
    a: "Bisa, dengan POST /received-invoices/hotel-mail/rotate. Ini adalah penulisan, dan pemasok yang masih memakai alamat lama tidak akan lagi menjangkau kotak surat Anda, jadi beri tahu tim dan pemasok Anda terlebih dahulu."
  - q: "Apakah AI membalas email-email ini secara otomatis?"
    a: "Tidak. Tinjauan dan saran bukan balasan. Mengirim email ke pemasok atau tamu adalah tindakan terpisah yang disetujui manusia."
---

Hotel menerima lebih banyak email daripada yang ingin dibaca siapa pun: faktur pemasok, pemberitahuan pemesanan, pertanyaan dari perusahaan yang ingin menjual sesuatu, dan sesekali keadaan darurat yang sungguhan. Hotelier Tools memberi setiap properti alamat penerimaannya sendiri, membaca apa yang masuk dengan AI, dan menyediakan kotak surat lewat dasbor dan API. Panduan ini menjelaskan bagaimana bagian-bagiannya saling terkait, cara membaca email dari kode, dan di mana manusia tetap harus memutuskan.

Pengaturan terkait: [panduan alamat email hotel](/blog/hotel-email-address) dan [faktur pemasok lewat email](/blog/supplier-invoices-by-email).

## Tiga bagian

1. **Alamatnya.** Alamat khusus properti yang Anda berikan kepada pemasok dan pengirim faktur. Ini adalah alamat penerima, jadi Anda memakainya untuk email yang masuk.
2. **Kotak suratnya.** Daftar pesan yang masuk, dengan statusnya dan pemasok atau pengirim asalnya.
3. **Tinjauan AI.** Untuk email tim, sistem membaca setiap pesan dan memberikan ringkasan singkat serta kategori yang disarankan. Kategori membantu Anda menyortir; ia tidak bertindak.

## Membaca kotak surat dari kode

Rute kotak surat hotel berada di bawah `received-invoices/hotel-mail` dalam spesifikasi dan memerlukan `received_invoices.view`.

| Panggilan | Fungsinya |
|---|---|
| `GET /received-invoices/hotel-mail` | Mengembalikan alamat properti, apakah sudah dikonfigurasi, dan apakah alamat lama sudah dipensiunkan |
| `POST /received-invoices/hotel-mail/address` | Membuat alamat untuk properti |
| `GET /received-invoices/hotel-mail/messages` | Menampilkan pesan yang diterima, terbaru lebih dulu, dengan filter `limit` (hingga 100), `before`, dan `held` serta `nextCursor` untuk paginasi |
| `POST /received-invoices/hotel-mail/rotate` | Mengganti alamat (lihat di bawah) |

Setiap pesan memiliki kolom `receivedAt`, `source`, `purpose` (`inv`, `lh`, `bk`, atau `ex`), `fromAddress`, `fromName`, `subject`, `kind`, `outcome` (`imported`, `duplicate`, `held`, `failed`, `accepted`, `read`, atau `forwarded`), dan `reason` bila berlaku.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=30"   -H "Authorization: Bearer $HT_API_KEY"
```

Kolom `fromAddress`, dalam kata-kata spesifikasi sendiri, adalah "klaim, bukan bukti siapa pengirimnya". Sebuah pesan bisa menampilkan nama pemasok namun berasal dari siapa saja. Gunakan pengirim hanya untuk menyortir email, jangan pernah untuk memutuskan bahwa pembayaran atau perubahan rekening bank itu asli.

Skrip triase kecil dapat mengelompokkan halaman pesan terakhir menurut pengirim, agar tim melihat sumber terbesar lebih dulu:

```js [triage.mjs]
const res = await fetch(
  "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?limit=100",
  { headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` } }
);
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const bySender = new Map();
for (const m of body.items) {
  const key = m.fromAddress ?? "unknown";
  bySender.set(key, (bySender.get(key) ?? 0) + 1);
}
console.log([...bySender].sort((a, b) => b[1] - a[1]).slice(0, 10));
if (body.nextCursor) console.log("More pages: pass before=" + body.nextCursor);
```

## Untuk apa tinjauan AI berguna

- **Menyortir.** Faktur, pemberitahuan pemesanan, dan spam masuk ke tumpukan yang berbeda.
- **Meringkas.** Email pemasok yang panjang menjadi dua baris.
- **Menangkap urgensi.** Pesan tentang pembayaran yang gagal atau jalan yang ditutup bisa naik ke atas.

Untuk apa ia tidak berguna: mengambil keputusan untuk Anda. Ringkasan bisa keliru, dan kategori yang disarankan hanyalah tebakan. Jaga pesan aslinya tetap satu klik jauhnya.

::callout{type="note" title="Tinjauan bukan balasan"}
Tinjauan AI tidak pernah mengirim pesan. Membalas pemasok atau tamu adalah tindakan terpisah yang dimulai dan diperiksa oleh manusia.
::

## Mengganti alamat

Endpoint rotate membuat alamat baru. Pemasok yang masih memakai alamat lama tidak akan lagi menjangkau kotak surat Anda, jadi perlakukan seperti mengganti alamat pos:

1. Beri tahu tim terlebih dahulu.
2. Berikan alamat baru kepada pemasok utama dan pengirim faktur Anda.
3. Jalankan rotasi hanya setelah langkah 2 berjalan, dan pertahankan alamat lama beberapa waktu jika bisa.

## Siapa mengerjakan apa

| Tugas | AI | Manusia |
|---|---|---|
| Mengumpulkan email masuk | Ya | Membagikan alamat |
| Meringkas dan mengategorikan | Ya | Memeriksa yang penting |
| Memutuskan tindakan | Tidak | Ya |
| Membalas pemasok atau tamu | Tidak | Ya |
| Mengganti alamat | Tidak | Ya |

## Ringkasan

- Setiap properti memiliki alamat penerima; email masuk ke satu kotak surat.
- API menampilkan alamat dan pesan; periksa spesifikasi untuk jalur dan izin yang tepat.
- AI memberikan ringkasan dan kategori hanya sebagai saran.
- Balasan dan perubahan alamat adalah keputusan manusia.

Berikutnya: [cara AI membaca faktur pemasok](/blog/ai-read-supplier-invoices-api), atau [autentikasi API](/blog/hotel-api-authentication-api-keys) untuk menyiapkan kunci Anda.
