---
title: "AI membaca faktur pemasok Anda: cara API faktur masuk mengunggah, mengekstrak, dan mengekspornya"
seoTitle: "AI Baca Faktur Pemasok untuk Hotel (API & Setup, 2026)"
description: "Cara Hotelier Tools memakai AI membaca faktur pemasok, fungsi API faktur masuk, unggah PDF lewat kode, dan pemeriksaan yang tetap dilakukan manusia."
date: 2026-11-26
category: ai
tags: [ai, faktur, faktur pemasok, akuntansi, api, otomatisasi, operasional hotel]
keywords: [ai faktur pemasok hotel, faktur pemasok hotel ai, api faktur masuk, baca faktur dengan ai hotel, otomatisasi akuntansi hotel ai, ekspor faktur pemasok akuntan hotel, faktur masuk hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/supplier-invoices-review-iban-warning.webp
coverAlt: "Peninjauan faktur pemasok di Hotelier Tools dengan kartu peringatan IBAN yang menandai rekening bank berubah dibandingkan faktur sebelumnya dari pemasok yang sama"
faq:
  - q: "Apa sebenarnya yang dibaca AI dari faktur pemasok?"
    a: "Nama pemasok, nomor faktur, tanggal, jumlah dan baris pajak, serta data bank, yang dicocokkan dengan faktur sebelumnya dari pemasok yang sama. Kolom hasil ekstraksi ditampilkan untuk ditinjau. Tidak ada yang final sampai seseorang mengonfirmasinya."
  - q: "Bagaimana cara mengirim faktur ke sistem lewat API?"
    a: "Gunakan POST /received-invoices/upload sebagai multipart form data dengan kolom file. Memerlukan received_invoices.manage. Lalu baca hasil per berkas dan kolom yang diekstrak. Pengunggahan adalah penulisan, jadi periksa duplikat terlebih dahulu."
  - q: "Bisakah saya mengekspor faktur pemasok untuk akuntan saya?"
    a: "Bisa. POST /received-invoices/export membuat ekspor untuk satu periode. Spesifikasi mencantumkan kolom permintaannya, jadi periksa dulu sebelum Anda membuat skripnya."
  - q: "Apa yang terjadi jika rekening bank di faktur berubah?"
    a: "Hotelier Tools menandainya dengan peringatan IBAN. Itu pemeriksaan terpenting: rekening bank yang berubah pada faktur adalah tanda umum penipuan pembayaran."
  - q: "Apakah AI menggantikan akuntan?"
    a: "Tidak. AI menghemat pengetikan dan mengurutkan dokumen. Akuntan atau pemilik tetap memutuskan apa yang dibukukan, dan hasil ekspor hanya sebaik tinjauannya."
---

Faktur pemasok adalah dokumen yang tidak ada habisnya: linen hotel, kebersihan, utilitas, komisi pemesanan, dan perangkat lunak, semuanya datang lewat email sebagai PDF. Hotelier Tools dapat mengambil berkas-berkas itu, membacanya dengan AI, menampilkan kolom yang ditemukan, menandai hal yang janggal, dan mengekspor set yang rapi untuk akuntan Anda. Artikel ini menjelaskan cara kerja alurnya, apa yang ditambahkan API faktur masuk, dan pemeriksaan yang sebaiknya tetap Anda lakukan sendiri.

Jika Anda ingin sisi email dari pengaturannya, baca [faktur pemasok lewat email](/blog/supplier-invoices-by-email) dan [panduan alamat email hotel](/blog/hotel-email-address).

## Alurnya dalam empat langkah

1. **Faktur masuk.** Pemasok mengirimnya ke alamat faktur hotel. Setiap email disimpan agar berkas aslinya bisa diperiksa nanti.
2. **AI membaca PDF.** AI mengekstrak pemasok, nomor faktur, tanggal, jumlah bersih dan pajak, total, serta data bank.
3. **Anda meninjau.** Kolom-kolom muncul di samping dokumen. Anda bisa mengoreksinya, dan koreksi itulah yang disimpan sistem.
4. **Anda mengekspor.** Ekspor per periode, misalnya satu kuartal, memberi akuntan PDF dan daftar berisi kolom-kolomnya.

::screenshot{src="/images/blog/demo/en/supplier-invoices-review-iban-warning.webp" alt="Layar peninjauan faktur pemasok dengan kartu peringatan IBAN yang menyatakan rekening bank berbeda dari faktur sebelumnya untuk pemasok ini" caption="Rekening bank yang berubah ditandai sebelum apa pun dibayar. Pemeriksaan itulah alasan untuk tetap melibatkan peninjauan manusia." path="/invoices"}
::

## Apa yang ditambahkan API

Grup faktur masuk di [REST API](/blog/hotelier-tools-openapi-rest-api-reference) mencakup langkah-langkah yang sama untuk kode:

- **Unggah.** `POST /received-invoices/upload` menerima hingga 10 berkas per permintaan (PDF, PNG, JPEG, WebP, atau XML), memerlukan `received_invoices.manage`, dan mengembalikan satu hasil per berkas. Setiap hasil menyebutkan apakah berkas dibuat, sudah ditambahkan, diabaikan sebelumnya, atau ditolak, beserta kode alasannya.
- **Baca.** Status dan kolom hasil ekstraksi dikembalikan, sehingga Anda bisa melihat apa yang ditemukan AI.
- **Ekspor.** `POST /received-invoices/export` membuat paket untuk akuntan dari periode yang Anda pilih.

Grup ini memiliki total 19 operasi, termasuk perubahan status, panggilan status massal, dan rute kotak surat. Periksa OpenAPI JSON untuk nama kolom yang tepat sebelum Anda menulis parser.

## Unggah PDF dari kode

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/upload" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -F "file=@./supplier-invoice-march.pdf"
```

Gunakan `-F` di sini karena Anda mengirim berkas lokal yang sebenarnya. Baca responsnya, simpan ID-nya, dan periksa statusnya sebelum menganggapnya sudah diproses. Membaca faktur butuh waktu sebentar, jadi jangan melakukan polling lebih cepat dari sekali setiap beberapa detik.

::callout{type="warning" title="Periksa sebelum mengunggah lagi"}
Pengunggahan adalah penulisan. Jika PDF yang sama masuk dua kali, Anda mendapat dua rekaman. Sebelum skrip mengunggah, bandingkan hash berkas atau nomor faktur dengan yang sudah Anda miliki, dan gunakan endpoint daftar untuk memastikan.
::

## Apa yang bisa salah dibaca AI

Perlakukan kolom hasil ekstraksi sebagai draf pertama:

- **Jumlah dengan beberapa tarif pajak.** Baris dengan tarif PPN berbeda adalah tempat kesalahan menumpuk. Periksa total terhadap PDF.
- **Tanggal dan nomor faktur dengan format tidak biasa.** Tanggal yang terbaca sebagai hari yang salah dalam format pemasok mudah terlewat.
- **Halaman tulisan tangan atau hasil pindai.** Pindaian berkualitas rendah menurunkan akurasi. Pindai ulang atau minta salinan digital dari pemasok.
- **Faktur multi-halaman.** Pastikan jumlah halaman sesuai dengan yang Anda lihat.

## Data bank dan penipuan

Pemeriksaan paling berharga bukan jumlahnya. Melainkan rekening banknya. Penipu mengirim faktur yang tampak asli tetapi memakai IBAN baru, dan staf membayarnya. Hotelier Tools membandingkan rekening di setiap faktur dengan faktur sebelumnya dari pemasok yang sama, dan menampilkan peringatan IBAN saat berubah.

Saat peringatan itu muncul:

1. Jangan bayar dulu.
2. Telepon pemasok ke nomor yang sudah Anda miliki, bukan nomor yang tercetak di faktur baru.
3. Perbarui rekening bank yang tersimpan hanya setelah telepon itu.

Baca [panduan pesan penipuan](/blog/hotel-scam-messages) untuk pola lain yang perlu diwaspadai.

## Siapa mengerjakan apa

| Tugas | AI | Manusia |
|---|---|---|
| Menyortir faktur dari kotak surat | Ya | Konfirmasi pemasok saat baru |
| Mengekstrak kolom | Ya | Periksa total dan pajak |
| Menandai perubahan bank | Ya | Verifikasi lewat telepon |
| Memutuskan apa yang dibukukan | Tidak | Ya |
| Menyetujui pembayaran | Tidak | Ya |

## Ringkasan

- AI membaca PDF pemasok dan menampilkan kolomnya untuk ditinjau; AI tidak membukukan atau membayar apa pun.
- API faktur masuk mengunggah, membaca, dan mengekspor; pengunggahan adalah penulisan, jadi periksa duplikat.
- Selalu tinjau total, baris pajak, dan terutama setiap peringatan IBAN.
- Ekspor satu periode per kali untuk akuntan.

Berikutnya: [cara AI meninjau email yang diterima hotel Anda](/blog/ai-review-hotel-emails-api) dan [panduan autentikasi API](/blog/hotel-api-authentication-api-keys).
