---
title: "API REST Hotelier Tools: spesifikasi OpenAPI, setiap grup endpoint dan cara memanggilnya"
seoTitle: "API REST & Spesifikasi OpenAPI Hotelier Tools (2026)"
description: "Spesifikasi API Hotelier Tools: 205 path, 244 operasi dalam 27 grup, autentikasi Bearer dengan key htk_, kode error, batas laju, dan contoh curl."
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, developer, referensi]
keywords: [hotelier tools api, hotelier tools openapi, hotelier tools openapi json, referensi rest api little hotelier, endpoint api little hotelier, little hotelier openapi, spesifikasi openapi api hotel, autentikasi api little hotelier, batas laju api little hotelier]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Halaman referensi REST API di Hotelier Tools yang mencantumkan grup endpoint beserta metode dan path-nya, dengan bagian explorer interaktif di bawahnya"
faq:
  - q: "Di mana spesifikasi OpenAPI Hotelier Tools?"
    a: "Di https://dashboard.hotelier.tools/api/v1/openapi.json. Spesifikasinya OpenAPI 3.0.3, berjudul Hotelier Tools API, versi 1.0.0, dan Anda dapat memuatnya ke Swagger UI, Postman, Insomnia, atau generator kode apa pun."
  - q: "Bagaimana cara autentikasi ke API Hotelier Tools?"
    a: "Kirim Authorization: Bearer htk_YOUR_KEY. Buat key di Developer, API & MCP, API Keys. Sebuah key bertindak pada satu properti, sebagai orang yang membuatnya, dengan peran saat ini dari orang tersebut. Hanya /health, /openapi.json dan GET /methods yang publik."
  - q: "Apa arti kode status?"
    a: "401 berarti key tidak ada atau tidak valid. 403 berarti peran Anda tidak mengizinkan operasi tersebut (data.code adalah permission_denied). 402 berarti paket tidak mencakup fitur itu. 409 account_mismatch berarti key milik properti lain. 429 adalah batas laju. Baca data.code, bukan pesannya."
  - q: "Berapa batas lajunya?"
    a: "100 permintaan per menit per alamat IP. Respons membawa X-RateLimit-Limit, X-RateLimit-Remaining dan X-RateLimit-Reset. Respons 429 juga menyertakan Retry-After."
  - q: "Bisakah saya membuat reservasi lewat API?"
    a: "Bisa, dengan POST /reservations, yang memerlukan reservations.edit. Jika responsnya 502 dengan create_uncertain, reservasi mungkin sudah ada, jadi periksa dulu sebelum mengirim permintaan lagi."
  - q: "Apakah API ini stabil?"
    a: "API ini masih beta. Spesifikasi dan daftar metode bisa berubah, jadi kunci integrasi Anda ke suatu tanggal dan periksa spesifikasinya sebelum setiap rilis. Belum ada key sandbox publik dan belum ada SDK resmi."
---

REST API Hotelier Tools memberi properti Little Hotelier Anda antarmuka JSON melalui HTTPS. Deskripsi OpenAPI publiknya ada di **https://dashboard.hotelier.tools/api/v1/openapi.json**. Deskripsi ini mencantumkan **205 path dan 244 operasi** dalam **27 grup**, dengan 84 tipe data bernama. Halaman ini menjelaskan bagaimana spesifikasi disusun, cara autentikasi, arti setiap error, dan cara melakukan panggilan pertama Anda.

Jika Anda hanya ingin versi singkatnya, baca [apakah Little Hotelier punya API?](/blog/little-hotelier-api) terlebih dahulu. Untuk sisi AI, lihat [apa itu server MCP](/blog/what-is-mcp-server-hotels) dan [panduan pengaturan MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode).

::callout{type="note" title="API independen, bukan API resmi SiteMinder"}
Hotelier Tools tidak berafiliasi dengan atau didukung oleh SiteMinder maupun Little Hotelier. API ini memakai login Little Hotelier milik properti Anda sendiri. Statusnya beta, dan spesifikasi menyatakan bahwa `/api/v1` termasuk fitur API & MCP pada paket Pro. Periksa harga sebelum Anda membangun di atasnya.
::

## Di mana menemukan spesifikasinya

- **JSON OpenAPI:** `https://dashboard.hotelier.tools/api/v1/openapi.json`. Versi 3.0.3, judul "Hotelier Tools API", versi 1.0.0, kontak dukungan support@hotelier.tools.
- **Server:** spesifikasi mencantumkan `https://dashboard.hotelier.tools/api/v1` sebagai produksi dan `/api/v1` sebagai server relatif untuk host saat ini.
- **Explorer interaktif:** halaman REST API di Developer, **REST API & Swagger** (`/developer/rest-api`), dengan template kode.

Impor JSON ke Swagger UI, Postman, Insomnia, atau generator kode pilihan Anda. Spesifikasi ini juga merupakan daftar parameter yang paling akurat, karena artikel ini tidak mengulang setiap field.

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="Halaman REST API dan Swagger di demo Hotelier Tools: peringatan instans demo, kotak otorisasi cepat untuk Bearer token, URL dasar https://demo.hotelier.tools/api/v1, dan templat kode untuk cURL, JavaScript, Python dan PowerShell" caption="Halaman REST API di demo: tempel kunci di Otorisasi cepat untuk mencoba explorer, atau salin templat kode." path="/developer/rest-api" width="1568" height="744"}
::

## Autentikasi

Setiap endpoint kecuali `GET /health`, `GET /openapi.json` dan `GET /methods` memerlukan Bearer token. Dua jenis diterima:

- **API key**, diawali `htk_`, dikirim sebagai `Authorization: Bearer htk_xxxxxxxx`. Buat satu di **Developer > API & MCP > API Keys**. Anda boleh memiliki hingga 10 key.
- **JWT Supabase** dari sesi browser, yang dipakai oleh dashboard Hotelier Tools itu sendiri.

Sebuah key terikat pada satu properti dan bertindak sebagai orang yang membuatnya, dengan peran **saat ini** orang tersebut. Tiga konsekuensi penting dalam praktik:

1. Key milik front desk hanya bisa melakukan apa yang boleh dilakukan front desk, tidak lebih.
2. Jika seseorang dikeluarkan dari tim, key miliknya berhenti bekerja pada permintaan berikutnya.
3. Anda tidak mengirim header properti. Key dari properti lain mengembalikan `409 account_mismatch`.

Setiap operasi menyatakan apa yang dibutuhkannya, baik dalam deskripsinya ("Access") maupun dalam ekstensi `x-permission`. Contohnya `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` dan `invoice_links.manage`. Spesifikasi menautkan ke dokumen izin dalam proyek, sehingga Anda bisa melihat peran mana memiliki izin apa.

Simpan key di variabel lingkungan, bukan di file yang Anda commit:

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="Halaman kunci API di demo Hotelier Tools: panduan empat langkah, formulir buat kunci baru dengan kolom nama dan tombol, serta daftar kunci aktif" caption="Beri nama setiap kunci sesuai alat yang memakainya. Kunci hanya ditampilkan sekali, saat dibuat, dan Anda bisa mencabutnya kapan saja." path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Error

Error memakai satu bentuk yang sama:

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

Baca `data.code`, bukan kalimatnya, karena kalimat itu bisa berubah. Kode status yang punya arti:

| Status | Arti |
|---|---|
| 400 | Permintaan tidak valid atau parameter hilang |
| 401 | Kredensial tidak ada atau tidak valid. Hanya status ini yang berarti demikian. |
| 402 | Paket tidak mencakup ini (`plan_blocked`), atau semua kursi sudah terisi (`seat_limit`). Hanya berlaku di tempat server menerapkan paket. |
| 403 | Peran Anda tidak memiliki izin (`permission_denied`, dengan `data.permission`), atau tindakan itu hanya untuk pemilik |
| 404 | Tidak ditemukan. Catatan dari properti lain mendapat jawaban yang sama. |
| 409 | Keadaan saat ini menolaknya, misalnya `already_member` atau `link_closed`, atau `account_mismatch` untuk key dari properti lain |
| 422 | Parameter query tidak valid |
| 423 | Login Little Hotelier dijeda untuk properti ini setelah gagal login (`lh_frozen`). Tidak ada yang dicoba. |
| 429 | Dibatasi laju. Patuhi `Retry-After`. |
| 500 | Error server yang tidak terduga |
| 502 | Little Hotelier tidak menjawab (`lh_unavailable`), atau email gagal (`email_failed`, tidak ada yang berubah). Untuk `POST /reservations`, `create_uncertain` berarti reservasi mungkin ada, jadi periksa sebelum mengirim ulang. |
| 503 | Server tidak bisa melakukan ini sekarang, misalnya layanan email sedang tidak tersedia (`invite_email_failed`) |

Spesifikasi mendefinisikan ini sebagai respons bersama: BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway dan ServiceUnavailable.

## Batas laju

Batasnya adalah **100 permintaan per menit per alamat IP**. Setiap respons membawa:

- `X-RateLimit-Limit`: batas maksimum Anda
- `X-RateLimit-Remaining`: panggilan yang tersisa dalam jendela waktu
- `X-RateLimit-Reset`: kapan jendela waktu direset

Jika Anda mencapainya, Anda mendapat `429` dengan `Retry-After`. Gabungkan pembacaan Anda, misalnya satu `GET /reservations` per rentang tanggal, bukan satu panggilan per pemesanan.

## Grup endpoint

Tabel ini mencantumkan setiap grup dalam spesifikasi, jumlah operasinya, dan cakupannya. Jumlah dihitung dalam operasi, bukan path.

| Grup | Op | Cakupan |
|---|---|---|
| Reservasi | 24 | Membuat daftar, membuat, membaca dan mengubah reservasi, invoice, dan hari front desk |
| Metode | 26 | Metode Little Hotelier yang ditemukan otomatis, dijalankan dengan nama |
| Invoice diterima | 19 | Invoice supplier: unggah, baca dengan AI, status, ekspor untuk akuntan |
| Tautan invoice tamu | 23 | Tautan yang memungkinkan tamu mengisi detail invoice, dan peninjauan atas apa yang mereka kirim |
| Tim | 12 | Anggota, undangan, peran kustom, dan log audit tim |
| Properti | 13 | Detail properti, nama, profil tamu dan terjemahan AI, dipublikasikan ke Little Hotelier |
| Survei INE | 13 | Catatan establishment, laporan okupansi tersimpan, validasi dan pengajuan ke INE |
| Invoice otomatis | 8 | Invoicing otomatis: pendaftaran, tugas harian dan ringkasannya |
| Pengingat pembayaran | 8 | Aturan pengingat, pratinjau, pengiriman dan log |
| Kode promo | 11 | Kode promo situs web, pratinjau, penulisan dengan log, jeda dan lanjutkan |
| Penerbit invoice | 11 | Penerbit invoice, logo, dan penagihan menginap atas nama perusahaan lain |
| Buku tamu | 10 | Kedatangan, status pendaftaran polisi, dan tautan check-in |
| Email yang Anda terima | 5 | Email tim, tinjauan AI atasnya dan langganan |
| Pesan tamu | 6 | Kotak masuk tamu, percakapan reservasi dan balasan |
| Antrean ketersediaan | 6 | Menunggu tanggal yang sudah habis: antrean, jalankan sekarang dan pengaturan |
| Pemeriksaan otomatis | 5 | Masalah yang ditemukan pemeriksaan, selesaikan, periksa ulang dan hapus |
| Daftar jangan-pesan-ulang | 5 | Daftar pantau tamu dan pemeriksaan terhadap reservasi |
| Kotak surat hotel | 6 | Alamat invoice yang menerima email dari supplier |
| Pembayaran | 7 | Tautan pembayaran, pengaturan prepayment OTA |
| Pembayaran Expedia | 5 | Menginap Expedia Collect dan permintaan pembayaran |
| Rekomendasi harga | 4 | Harga yang direkomendasikan, hitung ulang, terapkan dan log harga |
| Harga pesaing | 4 | Harga pesaing, paritas channel dan permintaan scrape |
| Harga | 3 | Aturan harga dan harga dengan inventaris |
| Tempat tidur tambahan | 4 | Pengaturan tempat tidur tambahan dan kedatangan yang butuh tempat tidur atau boks bayi |
| Tugas terjadwal | 3 | Tugas latar belakang: periksa, jadwalkan, jeda dan jalankan sekarang |
| Tamu | 1 | Cari tamu berdasarkan nama, telepon, email, atau referensi pemesanan |
| Akun | 1 | Siapa yang bertindak sebagai key dan dari mana |
| Sistem | 1 | Pemeriksaan kesehatan (publik) |

### Beberapa panggilan untuk memulai

- `GET /reservations?startDate=&endDate=&status=&limit=`: jendela check-in, hingga 100 per panggilan (default 50). Memerlukan `reservations.view`.
- `GET /reservations/{id}`: satu reservasi berdasarkan ID numerik atau UUID.
- `GET /reservations/{id}/invoices` dan `POST /reservations/{id}/invoices`: membaca ringkasan invoice, atau membuat satu. Membuat memerlukan `invoicing.issue`, dan body-nya menerima flag `force` dan `send`. `send` mengirim email ke tamu, jadi gunakan dengan hati-hati.
- `GET /reservations/{id}/invoices/{invoiceId}/download`: PDF dari satu invoice.
- `GET /prices?startDate=&endDate=`: harga dan inventaris untuk rentang tanggal (keduanya wajib).
- `GET /guests?query=`: cari di nama, telepon, email dan referensi pemesanan, dengan paging.
- `GET /room-types?startDate=`: tipe kamar dan inventarisnya dari tanggal mulai.
- `GET /methods` dan `POST /methods/{methodName}`: menemukan dan menjalankan metode Little Hotelier. `GET /methods` bersifat publik, sehingga klien AI bisa mendaftarnya tanpa key.

Skema `Reservation` digambarkan sebagai "shape may vary" dan memuat `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` atau `no_show`), `checkIn`, `checkOut`, `roomType` dan `totalAmount`. Periksa respons langsung untuk setiap field yang Anda butuhkan.

## Penulisan dan hal yang perlu diwaspadai

Panggilan baca tidak mengubah apa pun. Panggilan tulis mengubah data nyata di Little Hotelier:

- Membuat invoice bisa diulang: setiap `POST /reservations/{id}/invoices` dapat membuat invoice lain. Baca ringkasannya dulu.
- Email ke tamu dan ke tim itu nyata. Operasi `send`, `email` dan `submit-ine` menyampaikan pesan atau pengajuan.
- Penulisan harga, seperti `POST /price-recommendations/apply`, mengubah apa yang dibayar tamu.
- Tautan pembayaran dan pengingat bisa sampai ke tamu.

Gunakan endpoint `preview` jika tersedia (pengingat pembayaran, kode promo, penawaran tautan invoice), dan simpan flag `force` untuk kasus ketika manusia sudah membaca peringatannya.

## Pemeriksaan cepat dalam kode

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## Ringkasan

- Spesifikasinya ada di `https://dashboard.hotelier.tools/api/v1/openapi.json`: OpenAPI 3.0.3, 205 path, 244 operasi, 27 grup.
- Autentikasi dengan `Authorization: Bearer htk_...`. Key bertindak sebagai pembuatnya, dengan peran terkininya.
- Baca `data.code` pada error. 401 adalah autentikasi, 403 adalah izin, 402 adalah paket.
- Batasnya 100 permintaan per menit per IP, dengan `Retry-After` pada 429.
- Penulisan mengubah data nyata, jadi gunakan langkah pratinjau dan konfirmasi.
- API ini masih beta. Kunci kode Anda ke suatu tanggal dan periksa ulang spesifikasi sebelum setiap rilis.
