---
title: "Hubungkan n8n ke Little Hotelier: tiga resep resepsionis dengan kunci hanya baca"
seoTitle: "Hubungkan n8n ke Little Hotelier: 3 resep resepsionis"
description: "Hubungkan n8n ke Little Hotelier lewat API Hotelier Tools: kunci hanya baca, uji koneksi, tiga resep dengan kode, dan opsi tanpa coding."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, mcp, api, otomatisasi, little hotelier, integrasi, resepsionis, tanpa kode]
keywords: [n8n little hotelier, hubungkan n8n ke little hotelier, integrasi little hotelier n8n, api little hotelier n8n, n8n pms hotel, otomatisasi resepsionis hotel n8n, n8n mcp server hotel, n8n mcp client tool, kunci api hanya baca hotel]
feature: automations
demoPath: /daily/departures
cover: /images/blog/demo/en/daily-lists-departures.webp
coverAlt: "Daftar harian di Hotelier Tools, tab Keberangkatan untuk 7 November 2026: dua tamu demo, keduanya berlabel Belum difakturkan, salah satunya belum mendapat kamar"
faq:
  - q: "Bisakah n8n terhubung langsung ke Little Hotelier?"
    a: "Kami belum menemukan API publik Little Hotelier yang bisa digunakan properti untuk reservasinya sendiri. n8n terhubung ke API atau server MCP Hotelier Tools dengan kunci Anda, lalu Hotelier Tools membaca properti Anda di Little Hotelier."
  - q: "Apakah ada node resmi Little Hotelier atau Hotelier Tools untuk n8n?"
    a: "Belum ada untuk Hotelier Tools. Anda menggunakan node HTTP Request bawaan n8n dengan kredensial Header Auth. Ini bukan integrasi resmi n8n maupun Little Hotelier."
  - q: "Bisakah n8n mengubah sesuatu di Little Hotelier saya?"
    a: "Tidak dengan kunci hanya baca: setiap percobaan perubahan akan mendapat kesalahan 403 dengan kode key_read_only. Dengan kunci akses penuh hal itu bisa terjadi, jadi untuk laporan selalu pilih Hanya baca."
  - q: "Di mana saya meletakkan kunci API di n8n?"
    a: "Di kredensial Header Auth, dengan nama Authorization dan nilai Bearer diikuti kunci htk_ Anda. Semua node memakai kredensial tersebut, jadi jika kunci diganti Anda cukup memperbaruinya di satu tempat."
  - q: "Apakah saya perlu kecerdasan buatan untuk resep-resep ini?"
    a: "Tidak. Ketiga resep ini hanya membaca data, menyaring daftar, dan mengirim email. AI baru diperlukan jika Anda menghubungkan agen lewat MCP, dan itu opsional."
  - q: "Bagaimana jika saya tidak bisa coding?"
    a: "Lihat dulu Daftar harian dan Pemeriksaan otomatis di Hotelier Tools, yang sudah mencakup sebagian besar kebutuhan ini tanpa perlu membangun apa pun. Jika tetap ingin memakai n8n, kodenya hanya satu blok untuk disalin dan ditempel di setiap resep."
---

Jika hotel kecil, penginapan, atau B&B Anda menggunakan Little Hotelier, Anda bisa menghubungkan n8n ke sana, tetapi Anda memerlukan perantara: Hotelier Tools membaca reservasi Anda di Little Hotelier lalu memberikannya ke n8n melalui API. Dalam panduan ini Anda akan mengaturnya dengan kunci yang hanya bisa membaca, ditambah tiga resep yang benar-benar terpakai di resepsionis kecil: kedatangan tanpa kamar, sisa tagihan yang perlu ditagih, dan keberangkatan tanpa faktur.

Anda pasti tahu situasinya. Pukul delapan pagi, ada dua tamu di meja resepsionis, telepon berdering, dan reservasi pukul sebelas belum mendapat kamar. Informasi itu sudah ada di Little Hotelier sejak kemarin. Tidak ada yang melihat, karena bukan tugas siapa pun untuk terus menatap layar hanya untuk berjaga-jaga. Itulah pekerjaan n8n: program yang menjalankan tugas pada jam tertentu dan mengirimkan hasilnya kepada Anda.

Lebih suka tidak menyentuh hal teknis sama sekali? Ada bagian khusus untuk Anda di bawah: sebagian besar masalah ini bisa diselesaikan tanpa n8n.

## Yang Anda perlukan sebelum mulai

- **Little Hotelier yang sudah terhubung ke Hotelier Tools**, di **Kredensial**.
- **Akun n8n**, baik di cloud milik n8n maupun di server Anda sendiri.
- **Izin untuk membuat kunci** di Hotelier Tools. Pemilik akun sudah memilikinya.
- **Node email** di n8n yang sudah siap dipakai, seperti Send Email, Gmail, atau Outlook.

Secara manual, alurnya begini: Anda membuka Little Hotelier, menyaring kedatangan, membuka reservasi yang meragukan, lalu mengecek satu per satu sisa tagihannya. Cara itu berhasil. Titik lemahnya bukan Little Hotelier, melainkan harus ada orang yang ingat melakukannya. Dan per Desember 2026 kami belum menemukan API publik yang bisa dipakai hotel untuk reservasinya sendiri; kami membahasnya di [apakah Little Hotelier punya API?](/blog/little-hotelier-api)

## Langkah 1: buat kunci hanya baca

1. Di Hotelier Tools, buka **API & MCP > Kunci API** (`/developer/api-keys`).
2. Di bawah **Buat kunci baru**, ketik nama yang masih Anda kenali setahun lagi: `n8n front desk`.
3. Di bawah **Yang boleh dilakukan**, pilih **Hanya baca**.
4. Di bawah **Kedaluwarsa setelah**, pilih **365 hari** jika workflow akan berjalan setiap hari. Catat tanggalnya di kalender Anda: kunci tidak diperpanjang otomatis.
5. Tekan **Buat kunci** lalu salin. Kunci ini tidak akan ditampilkan lagi.

Mengapa hanya baca? Karena laporan tidak butuh izin untuk mengubah apa pun. Jika ada orang yang menyalin kunci tersebut, atau suatu hari Anda menempelkan workflow dari internet ke n8n, setiap percobaan perubahan akan langsung ditolak dengan kesalahan 403 (`key_read_only`).

Dua hal lagi tentang kunci ini. Kunci ini berlaku untuk **satu properti saja**: jika Anda mengelola dua properti, buat dua kunci. Selain itu, kunci ini melihat semua yang bisa dilihat oleh pembuatnya, jadi tetap sensitif: ia memberi akses ke nama tamu dan nominal pembayaran. Jangan mengirimkannya lewat WhatsApp atau menempelkannya di catatan biasa.

## Langkah 2: simpan kunci di n8n dan uji koneksi

1. Di n8n, buat kredensial **Header Auth** dan beri nama `Hotelier Tools`.
2. Untuk nama header, ketik `Authorization`.
3. Untuk nilainya, ketik `Bearer htk_KUNCI_ANDA`, dengan spasi setelah `Bearer`.
4. Di workflow baru, tambahkan node **HTTP Request** dengan pengaturan berikut:

| Pengaturan | Nilai |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/account/context` |
| Authentication (autentikasi) | Generic Credential Type > Header Auth > `Hotelier Tools` |

Jalankan node tersebut. Jika ada balasan, koneksi sudah berhasil. Jika muncul **401**, periksa headernya: cek dulu apakah `Bearer` tertinggal atau spasinya kurang.

## Satu panggilan API di balik ketiga resep

Ketiga resep memakai alamat yang sama dan hanya mengganti tanggalnya:

`GET https://dashboard.hotelier.tools/api/v1/daily/day?date=2027-01-15`

Panggilan ini mengembalikan data satu hari penuh di dalam `data`: `arrivals`, `departures`, `inHouse` (tamu yang masih menginap), dan `housekeeping`. Datanya sama persis dengan yang Anda lihat di **Daftar harian** (`/daily`), sehingga Anda bisa membandingkan email dengan layar. Reservasi yang dibatalkan tidak muncul.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Daftar harian di Hotelier Tools, tab Kedatangan untuk 7 November 2026, dengan dua tamu demo, kamar mereka, jam kedatangan, sisa tagihan, dan label Sisa tagihan pada salah satunya" caption="Inilah data yang diterima n8n, tanpa tampilan layarnya. Bandingkan keduanya saat pertama kali mencoba." path="/daily/arrivals"}
::

Setiap resep terdiri dari empat node, selalu dengan urutan ini:

1. **Schedule Trigger**, diatur ke jam pengiriman email yang Anda inginkan.
2. **HTTP Request**, menggunakan kredensial `Hotelier Tools`, alamat di atas tanpa bagian `?date=`, dan di bawah **Send Query Parameters**, tambahkan parameter bernama `date`. Nilainya ditulis sebagai ekspresi, bukan teks tetap.
3. **Code**, dalam mode **Run Once for All Items**, berisi blok kode resepnya.
4. **Send Email**, dengan `{{ $json.subject }}` sebagai subjek dan `{{ $json.text }}` sebagai isi pesan.

Sebelum lanjut, buka pengaturan workflow lalu atur zona waktu hotel Anda di **Timezone**. Jika tidak, “besok” bisa mengikuti hari di kota lain.

## Tiga resep berguna untuk resepsionis

### Resep 1: kedatangan besok yang belum mendapat kamar

**Kapan:** setiap sore pukul 18.00. **Nilai `date`:** `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: kedatangan tanpa kamar]
const day = $input.first().json.data;
const rows = day.arrivals.filter(r => r.flags.includes('no_room'));

const lines = rows.map(r =>
  `- ${r.guestName} | ${r.roomTypes.join(', ') || 'tipe tidak terbaca'} | ${r.bookingReference}`);

return [{ json: {
  subject: `Kedatangan tanpa kamar (${day.date}): ${rows.length}`,
  text: rows.length
    ? `Tetapkan kamar ini di Little Hotelier:\n\n${lines.join('\n')}`
    : `Semua kedatangan pada ${day.date} sudah memiliki kamar.`,
} }];
```

Dengan contoh tamu fiktif, emailnya terlihat seperti ini:

> **Kedatangan tanpa kamar (2027-01-15): 2**
>
> Tetapkan kamar ini di Little Hotelier:
>
> - Marino, Onur | Standard double | EXAMPLE-1042
> - Vidal, Clara | Single | EXAMPLE-1057

Reservasi berisi tiga kamar yang salah satunya belum ditetapkan juga akan muncul. Itu memang disengaja.

### Resep 2: keberangkatan hari ini yang masih memiliki sisa tagihan

**Kapan:** setiap pagi pukul 07.30. **Nilai `date`:** `{{ $now.toFormat('yyyy-MM-dd') }}`

```js [Code: sisa tagihan yang harus ditagih]
const day = $input.first().json.data;
const amount = n => (n === null
  ? 'nominal tidak terbaca'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const rows = day.departures.filter(r => r.flags.includes('unpaid'));
const unread = day.departures.filter(
  r => r.balanceDue === null && !r.flags.includes('unpaid'));

const lines = rows.map(r =>
  `- Kamar ${r.rooms.join(', ') || 'belum ditetapkan'} | ${r.guestName} | ${amount(r.balanceDue)}`);
const warning = unread.length
  ? `\n\nSisa tagihan tidak terbaca untuk ${unread.length} keberangkatan: periksa manual.` : '';

return [{ json: {
  subject: `Perlu ditagih sebelum check-out (${day.date}): ${rows.length}`,
  text: (rows.length
    ? lines.join('\n')
    : 'Tidak ada keberangkatan hari ini yang masih memiliki sisa tagihan.') + warning,
} }];
```

Perhatikan bagian `unread`. Jika API tidak berhasil membaca sisa tagihan, nilainya adalah `null`. Artinya “tidak tahu”, bukan “nol”. Laporan yang mencampuradukkan keduanya lebih berbahaya daripada tidak ada laporan sama sekali.

Lebih suka mengeceknya saat kedatangan? Ganti `day.departures` menjadi `day.arrivals` pada kedua baris tersebut, lalu sesuaikan kalimat subjeknya.

### Resep 3: keberangkatan kemarin yang belum difakturkan

**Kapan:** setiap pagi pukul 09.00. **Nilai `date`:** `{{ $now.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`

```js [Code: keberangkatan tanpa faktur]
const day = $input.first().json.data;
const notInvoiced = day.departures.filter(r => r.invoiceStatus === 'not_invoiced');
const noData = day.departures.filter(r => r.invoiceStatus === 'unknown');

const line = r => `- ${r.guestName} | ${r.bookingReference}`;
const parts = [];
if (notInvoiced.length) parts.push(`Belum difakturkan:\n${notInvoiced.map(line).join('\n')}`);
if (noData.length) parts.push(`Tidak ada data, periksa manual:\n${noData.map(line).join('\n')}`);

return [{ json: {
  subject: `Keberangkatan kemarin belum difakturkan (${day.date}): ${notInvoiced.length}`,
  text: parts.join('\n\n') || 'Semua keberangkatan kemarin sudah memiliki faktur.',
} }];
```

Resep ini hanya memberi peringatan, tidak menerbitkan faktur. Dengan kunci hanya baca hal itu memang tidak mungkin, dan itu justru lebih aman: faktur dengan data keliru lebih repot diperbaiki daripada diterbitkan dari awal. Untuk menerbitkan faktur yang tertinggal, baca [cara membuat faktur satu bulan sekaligus](/blog/download-all-little-hotelier-invoices).

Halaman **Kesalahan** di Hotelier Tools, yang menjelaskan alasan setiap faktur gagal diterbitkan, saat ini belum bisa dibaca melalui API v1. Halaman itu perlu Anda periksa langsung di layar.

### Mengapa tetap mengirim email meski hasilnya nol

Ketiga resep tetap mengirim email walaupun tidak ada yang perlu ditindaklanjuti. Email bertuliskan “0” memastikan workflow berjalan normal. Jika email hanya dikirim saat ada masalah, sunyi bisa berarti dua hal—dan salah satunya adalah workflow Anda sudah mati selama seminggu.

## Jika Anda tidak bisa coding

Anda punya tiga pilihan, dari yang paling praktis sampai yang paling banyak pekerjaannya.

**1. Gunakan fitur yang sudah tersedia.** Di Hotelier Tools, **Daftar harian** (`/daily`) menampilkan kedatangan, keberangkatan, tamu yang sedang menginap, dan housekeeping untuk tanggal mana pun, serta bisa mencetak semuanya. **Pemeriksaan otomatis** menelusuri reservasi mendatang dan mengirim email tentang hal yang kurang, seperti kamar yang belum ditetapkan atau pembayaran yang belum lunas. Fitur ini masih dalam tahap beta. Bagi banyak resepsionis, ini sudah cukup: lihat [daftar harian](/blog/little-hotelier-daily-lists) dan [daftar periksa resepsionis](/blog/hotel-front-desk-checklist-automation).

**2. Tanya ke AI.** **Chat AI** di Hotelier Tools (beta) memahami pertanyaan seperti “siapa yang tiba besok tanpa kamar?”. Anda juga bisa [menghubungkan Gemini, Grok, atau Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Praktis untuk pertanyaan sesekali, tetapi Anda tetap harus ingat untuk bertanya.

**3. Minta orang lain membangunnya.** Salin brief berikut lalu berikan kepada staf IT, keponakan, atau asisten AI Anda:

::prompt{label="Brief untuk pembuat workflow"}
Saya butuh workflow n8n dengan empat node: Schedule Trigger setiap hari pukul 18.00 (zona waktu hotel saya), HTTP Request GET ke https://dashboard.hotelier.tools/api/v1/daily/day dengan parameter date diisi tanggal besok (YYYY-MM-DD), Code, dan Send Email. Kuncinya disimpan di kredensial Header Auth, jangan di dalam node, dan sifatnya hanya baca. Node Code membaca data.arrivals, mengambil reservasi yang kolom flags-nya berisi “no_room”, lalu menyusun email dalam bahasa Indonesia berisi nama tamu, tipe kamar, dan referensi reservasi. Email tetap harus dikirim meski jumlahnya nol. Jika gagal, saya ingin diberi tahu.
::

Jangan sertakan kunci di dalam brief. Buat sendiri kuncinya dan ketik sendiri ke dalam kredensial n8n. Jika tidak memungkinkan, buat kunci khusus untuk orang tersebut lalu tekan **Cabut** setelah selesai.

## Cara menghubungkan agen n8n melalui MCP

Resep-resep di atas selalu melakukan hal yang sama. Jika Anda ingin agen yang memutuskan sendiri apa yang perlu dicari sesuai pertanyaan, n8n menyediakan node **MCP Client Tool**. MCP adalah cara standar untuk memberikan alat kepada AI.

| | API dengan HTTP Request | MCP dengan agen |
|---|---|---|
| Cocok untuk | Laporan pada jam tertentu | Pertanyaan yang berubah-ubah setiap saat |
| Siapa yang menentukan panggilan | Anda | Agen |
| Hasil | Daftar yang selalu sama | Bisa bervariasi |
| Perlu AI | Tidak | Ya, dengan model Anda sendiri di n8n |

Berikut pengaturannya:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Server Transport:** HTTP Streamable
- **Authentication:** Bearer Auth, dengan kunci `htk_` Anda
- **Tools to Include:** pilih **Selected** lalu centang hanya alat yang bersifat membaca

::callout{type="warning" title="Melalui MCP tidak ada kartu persetujuan"}
Di dalam dasbor Hotelier Tools, perubahan akan menunggu sampai ada orang yang menyetujuinya. Melalui MCP, alat yang menulis langsung dijalankan begitu dipanggil agen. Gunakan kunci hanya baca di sini juga: jadi, kalaupun agen keliru, ia tidak bisa mengubah apa pun.
::

Koneksi MCP masih dalam tahap beta. [Daftar alat MCP](/blog/hotelier-tools-mcp-tools-list) menjelaskan fungsi masing-masing alat.

## Percobaan ulang, kesalahan, dan data tamu Anda

Pada node HTTP Request, buka **Settings**:

- **Retry On Fail:** aktifkan dengan 3 kali percobaan. n8n menunggu maksimal 5 detik di antara percobaan, jadi ini mengatasi gangguan sesaat, bukan pemadaman panjang.
- **On Error:** biarkan di **Stop Workflow**. Workflow yang terus berjalan tanpa data pada akhirnya akan mengirim laporan palsu “semua aman”.

Buat juga workflow yang diawali **Error Trigger** untuk mengirim pemberitahuan kepada Anda, lalu pilih workflow tersebut sebagai error workflow di pengaturan setiap resep.

| Kesalahan | Penyebab umum | Yang harus dilakukan |
|---|---|---|
| 401 | Kunci salah salin, kedaluwarsa, atau dicabut | Buat kunci baru dan perbarui kredensialnya |
| 403 `permission_denied` | Kunci tidak memiliki izin | Periksa peran orang yang membuat kunci |
| 409 `lh_not_connected` | Little Hotelier belum terhubung | Hubungkan di **Kredensial** |
| 423 `lh_frozen` | Login dijeda setelah beberapa kali gagal masuk | Periksa login di **Kredensial** sebelum mencoba lagi |
| 429 | Lebih dari 100 panggilan per menit dari IP Anda | Sebarkan jadwal workflow |
| 502 `lh_unavailable` | Little Hotelier tidak merespons | Coba lagi beberapa saat lagi |

Kode pastinya ada di `data.code`, di dalam respons. Penjelasan lebih rinci ada di [panduan batas dan percobaan ulang](/blog/hotel-api-rate-limits-retries-errors).

Soal data: n8n menyimpan data yang melewati setiap workflow, dan di sini itu berarti nama tamu serta nominal pembayaran. Di pengaturan workflow, ubah **Save successful production executions** menjadi **Do not save**. Kirim email hanya ke alamat email hotel.

## Batasan yang perlu diketahui

- **n8n yang bertanya, bukan diberi tahu.** Hotelier Tools belum mengirim notifikasi ke program lain saat reservasi masuk. Karena itulah resep-resep ini berjalan sesuai jadwal.
- **Resep memakai kolom API yang terdokumentasi, tetapi belum kami jalankan di n8n sungguhan.** Tekan **Execute workflow** dan bandingkan hasilnya dengan **Daftar harian** sebelum dipublikasikan. Nama pengaturan sedikit berubah antar versi n8n.
- **Data bisa tertinggal beberapa menit.** Data harian disimpan sementara agar Little Hotelier tidak diminta ulang pada setiap panggilan.
- **Portal pengembang masih dalam tahap alpha.** Fitur masih dapat berubah.
- **Belum ada node atau template resmi** di katalog n8n.

::callout{type="info" title="Alat independen"}
Hotelier Tools adalah produk independen. Layanan ini tidak terafiliasi dengan, bukan bagian dari, dan tidak didukung oleh SiteMinder, Little Hotelier, maupun n8n.
::

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat dulu [demo terbuka](https://demo.hotelier.tools) yang tidak memerlukan pendaftaran.

## Ringkasan

- Buat kunci di **API & MCP > Kunci API** dengan **Hanya baca** lalu simpan di kredensial Header Auth n8n.
- Satu panggilan, `GET /daily/day`, memberi Anda data kedatangan, keberangkatan, dan sisa tagihan untuk satu hari.
- Tiga resep: kedatangan tanpa kamar, sisa tagihan hari ini, dan keberangkatan kemarin yang belum difakturkan.
- `null` dan `unknown` berarti “tidak tahu”. Tangani secara terpisah.
- Jika tidak bisa coding, mulai dari **Daftar harian** dan **Pemeriksaan otomatis**.
- Melalui MCP, gunakan kunci hanya baca dan pilih alatnya secara manual.

Langkah berikutnya: [email harian berisi kedatangan besok](/blog/n8n-daily-arrivals-email-little-hotelier), dijelaskan node demi node.
