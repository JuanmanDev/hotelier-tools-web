---
title: "Alur kerja n8n: email kedatangan besok dari Little Hotelier setiap pagi (dengan kodenya)"
seoTitle: "n8n + Little Hotelier: Alur Email Kedatangan Harian (2026)"
description: "Buat alur kerja n8n yang memanggil API Hotelier Tools tiap pagi, menyaring kedatangan besok, dan mengirim email ke resepsionis. Setup per node plus kode."
date: 2026-11-26
category: api
tags: [n8n, otomatisasi, alur kerja, little hotelier, api, kedatangan, resepsionis, tanpa kode]
keywords: [n8n little hotelier, otomatisasi hotel n8n, otomatisasi little hotelier n8n, alur kerja api hotel n8n, email kedatangan harian otomatisasi hotel, n8n http request api hotel, otomatisasi resepsionis hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Daftar kedatangan harian di Hotelier Tools yang menampilkan tamu yang dijadwalkan check-in hari ini beserta tipe kamar dan lencana status"
faq:
  - q: "Apakah saya perlu menulis kode untuk memakai n8n dengan Little Hotelier?"
    a: "Tidak banyak. Node HTTP Request melakukan panggilan API tanpa kode. Alur kerja ini memakai node Code pendek untuk filternya, yang juga bisa Anda lakukan dengan node If dan Filter bawaan n8n."
  - q: "Endpoint API mana yang dipanggil alur kerja ini?"
    a: "GET /reservations dengan startDate dan endDate diatur ke besok, ditambah status=confirmed. Memerlukan izin reservations.view pada kunci."
  - q: "Di mana saya menyimpan kunci API di n8n?"
    a: "Di kredensial n8n bertipe Header Auth, dengan nama Authorization dan nilai Bearer diikuti kunci htk_ Anda. Jangan mengetik kunci langsung ke node, karena node terlihat oleh semua orang yang dapat mengedit alur kerja."
  - q: "Apakah alur kerja ini akan mengirim pesan ke tamu?"
    a: "Tidak di versi ini. Alur ini hanya membaca reservasi dan mengirim email ke tim Anda. Menambahkan pesan ke tamu adalah langkah terpisah yang perlu persetujuannya sendiri."
  - q: "Bagaimana jika panggilan API gagal pada pukul 7 pagi?"
    a: "Aktifkan Retry On Fail pada node HTTP Request dengan jeda singkat, dan tambahkan cabang error yang mengirimkan kode error ke email Anda. Alur kerja yang gagal diam-diam lebih buruk daripada yang terlambat."
---

Sebagian besar resepsionis memulai hari dengan pertanyaan yang sama: siapa yang tiba hari ini atau besok, dan apa kebutuhan mereka? Tutorial ini membangun alur kerja di [n8n](https://n8n.io) yang bertanya ke API Hotelier Tools setiap pagi, menyimpan kedatangan terkonfirmasi untuk besok, dan mengirim daftarnya lewat email ke tim. Pengerjaannya sekitar 20 menit, hanya memakai endpoint reservasi, dan berjalan tanpa Anda membuka dasbor.

Anda memerlukan instans n8n (cloud atau hosting sendiri), kunci API Hotelier Tools dengan `reservations.view`, dan node email yang sudah Anda pakai. Untuk kuncinya, ikuti [autentikasi API](/blog/hotel-api-authentication-api-keys).

## Apa yang dilakukan alur kerja ini

1. **Schedule Trigger** aktif pukul 07:00 setiap hari.
2. **HTTP Request** memanggil `GET /reservations` untuk besok dengan `status=confirmed`.
3. **Code** hanya menyimpan baris dengan check-in besok dan menyusun daftar singkat.
4. **Send Email** mengirim daftar itu ke resepsionis.

## Langkah 1: simpan kunci sebagai kredensial

1. Di n8n, buka **Credentials, Create credential**, lalu pilih **Header Auth**.
2. Nama: `Hotelier Tools`.
3. Nama header: `Authorization`.
4. Nilai header: `Bearer htk_YOUR_KEY`.

Menyimpan kunci sebagai kredensial menjaganya tetap di luar node, di luar alur kerja yang diekspor, dan di luar log yang dilihat orang saat mengedit alur.

## Langkah 2: jadwalnya

Tambahkan **Schedule Trigger** dengan aturan "setiap hari pukul 07:00" di zona waktu hotel Anda. Atur juga zona waktu alur kerja di pengaturannya, agar 07:00 berarti waktu setempat.

## Langkah 3: node HTTP Request

Tambahkan node **HTTP Request** setelah trigger:

| Pengaturan | Nilai |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type, lalu Header Auth, lalu **Hotelier Tools** |
| Send Query Parameters | On |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

Di **Settings** pada node ini, aktifkan **Retry On Fail** dengan tiga percobaan dan jeda 60 detik. Gangguan singkat di Little Hotelier lalu tidak menghentikan email pagi.

Jalankan node sekali. Keluarannya memiliki kolom `success`, `count`, dan `data`, dan reservasinya ada di `data`. Setiap reservasi memiliki `guestName`, `status`, `checkIn`, `checkOut`, `roomType`, dan `totalAmount`. Periksa keluaran Anda sendiri, karena skema menyatakan bentuknya bisa bervariasi.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Daftar kedatangan harian di Hotelier Tools dengan nama tamu, tipe kamar, dan lencana status untuk tamu yang dijadwalkan check-in hari ini" caption="Kedatangan yang sama yang akan Anda kirim lewat email dari n8n, ditampilkan di dasbor sehingga Anda bisa membandingkan jumlahnya untuk satu hari." path="/daily-lists"}
::

## Langkah 4: filter di node Code

Tambahkan node **Code** dalam mode "Run Once for All Items", lalu tempel ini:

```js [Code node]
// Keep only reservations whose check-in is tomorrow, and build one text line per guest.
const tomorrow = $now.plus({ days: 1 }).toFormat('yyyy-MM-dd');
const rows = ($input.first().json.data ?? []).filter(r => r.checkIn === tomorrow);

const lines = rows
  .sort((a, b) => String(a.roomType ?? '').localeCompare(String(b.roomType ?? '')))
  .map(r => `- ${r.guestName ?? 'Guest'} | ${r.roomType ?? 'room type not set'} | ${r.status}`);

return [{
  json: {
    date: tomorrow,
    count: rows.length,
    subject: `Arrivals tomorrow (${tomorrow}): ${rows.length}`,
    body: rows.length
      ? `Confirmed arrivals for ${tomorrow}:\n\n${lines.join('\n')}`
      : `No confirmed arrivals for ${tomorrow}.`,
  },
}];
```

Dua detail penting di sini. Filter membandingkan `checkIn` sebagai string `YYYY-MM-DD` biasa, sehingga tidak ada kejutan zona waktu. Dan hari tanpa kedatangan tetap mengirim email, yang memberi tahu tim bahwa alur kerjanya berjalan.

## Langkah 5: kirim emailnya

Tambahkan node **Send Email** (atau Gmail, Outlook, atau Slack, mana pun yang dibaca tim). Petakan:

- **To:** alamat resepsionis Anda
- **Subject:** `{{ $json.subject }}`
- **Text:** `{{ $json.body }}`

Kirim uji coba ke diri Anda sendiri, lalu aktifkan alur kerja.

## Error dan apa yang perlu dipantau

- **401 Unauthorized.** Kredensial salah atau kunci sudah dicabut. Buat kunci baru dan perbarui kredensialnya, bukan node-nya.
- **403 dengan `permission_denied`.** Kunci tidak memiliki `reservations.view`. Baca `data.permission` di body error.
- **429.** Terlalu banyak panggilan dalam semenit. Alur kerja sekali sehari seharusnya tidak pernah mencapainya, jadi pastikan tidak ada skrip lain yang berbagi IP.
- **Nol baris pada hari yang ramai.** Pastikan status reservasi adalah `confirmed` dan bukan yang lain. Pastikan juga rentang tanggal di keluarannya.

Tambahkan alur kerja **Error Trigger** yang mengirim email kepada Anda saat alur ini gagal. Daftar pagi yang tidak pernah datang mudah terlewat.

## Buat lebih baik, tanpa membuatnya berisiko

- Tambahkan email kedua untuk keberangkatan pagi berikutnya, dengan pola yang sama memakai `checkOut`.
- Kirim daftar ke Slack, bukan email, dengan keluaran node Code yang sama.
- Pertahankan alur kerja tetap baca-saja. Pesan ke tamu atau perubahan pada reservasi sebaiknya menjadi langkah terpisah yang disengaja dengan persetujuan seseorang.

Untuk cara lain menghubungkan n8n, baca [n8n dan Little Hotelier: menghubungkan API dan server MCP](/blog/n8n-little-hotelier-api-mcp-connect). Untuk detail panggilannya, lihat [menampilkan reservasi dengan kode](/blog/hotel-api-list-reservations-code).

## Ringkasan

- Schedule, HTTP Request, Code, Email: empat node.
- Kunci disimpan di kredensial Header Auth, bukan di node.
- Filter pada `checkIn` sebagai string tanggal dan kirim email meski daftarnya kosong.
- Aktifkan percobaan ulang dan alur kerja error, lalu pertahankan tetap baca-saja.
