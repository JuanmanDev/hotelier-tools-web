---
title: "n8n dan Little Hotelier: terima email kedatangan besok setiap hari (lengkap dengan kode)"
seoTitle: "n8n + Little Hotelier: workflow email kedatangan harian"
description: "Buat workflow n8n yang membaca kedatangan besok dari Little Hotelier dan mengirim email ke resepsionis. Langkah demi langkah, dengan kode siap salin."
date: 2026-11-26
updated: 2026-12-28
category: api
tags: [n8n, otomatisasi, workflow, little hotelier, api, kedatangan, resepsionis, no-code]
keywords: [n8n little hotelier, otomatisasi little hotelier n8n, otomatisasi hotel n8n, workflow api hotel n8n, email kedatangan harian hotel, n8n http request api hotel, otomatisasi resepsionis hotel n8n, hotelier tools n8n]
feature: automations
demoPath: /daily/arrivals
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Daftar harian di Hotelier Tools, tab Kedatangan untuk 7 November 2026: dua tamu demo beserta kamar, jam kedatangan, sisa tagihan, dan label Saldo terutang"
faq:
  - q: "Apakah saya harus menulis kode sendiri untuk menggunakan n8n dengan Little Hotelier?"
    a: "Menulis sendiri, tidak: cukup salin. Node HTTP Request melakukan panggilan tanpa kode, dan node Code dalam workflow ini hanyalah satu blok yang bisa langsung Anda tempel apa adanya. Jika ingin mengubah kalimat di dalam email, cukup ganti teks di dalam tanda kutip."
  - q: "Endpoint API mana yang dipanggil oleh workflow ini?"
    a: "GET /api/v1/daily/day, dengan tanggal besok pada parameter date. Endpoint ini mengembalikan daftar kedatangan, keberangkatan, dan tamu yang sedang menginap pada hari tersebut. Kunci API memerlukan izin reservations.view, dan akses hanya baca sudah cukup."
  - q: "Di mana saya menyimpan kunci API di n8n?"
    a: "Di kredensial n8n bertipe Header Auth, dengan nama Authorization dan nilai Bearer diikuti kunci htk_ Anda. Jangan mengetikkannya langsung di dalam node, karena siapa pun yang dapat membuka workflow akan melihatnya di sana."
  - q: "Apakah workflow ini akan mengirim pesan ke tamu?"
    a: "Tidak. Workflow ini hanya membaca daftar kedatangan dan mengirim email ke tim Anda. Dengan kunci hanya baca, workflow ini juga tidak bisa mengubah reservasi mana pun."
  - q: "Bagaimana jika panggilan API gagal pada pukul 7 pagi?"
    a: "Aktifkan Retry On Fail pada node HTTP Request dan buat workflow kedua dengan Error Trigger untuk memberi tahu Anda. Jika tidak ada email yang masuk sama sekali, bahkan email dengan nol kedatangan, berarti workflow tersebut gagal berjalan."
---

Jika hotel, guesthouse, atau B&B Anda menggunakan Little Hotelier, workflow [n8n](https://n8n.io) ini akan mengirim email berisi daftar kedatangan besok setiap hari: nama, kamar, jam kedatangan, dan sisa tagihan yang masih harus dibayar. Workflow ini membaca data melalui API Hotelier Tools, menggunakan empat node, dan tidak mengubah apa pun pada reservasi Anda.

Di sebagian besar resepsionis, daftar ini masih dibuat secara manual. Seseorang membuka Little Hotelier, menyaring kedatangan, mencatat siapa yang datang larut malam, dan memeriksa pembayaran yang belum lunas. Hampir setiap hari semuanya berjalan lancar. Hari ketika terjadi kesalahan biasanya tepat saat ada keluarga yang tiba pukul sebelas malam dan belum ada yang menentukan kamarnya.

Sebelum Anda membangun apa pun, ada satu alternatif: jika Anda hanya ingin melihat atau mencetak daftarnya, **Daftar harian** (`/daily`) sudah menyediakannya tanpa perlu n8n. Penjelasannya ada di [daftar harian Little Hotelier](/blog/little-hotelier-daily-lists). Workflow ini cocok saat Anda ingin daftar tersebut datang sendiri ke kotak masuk Anda.

## Yang Anda perlukan

- Little Hotelier yang sudah terhubung ke Hotelier Tools di menu **Kredensial**.
- Akun n8n, baik di cloud mereka maupun di server Anda sendiri.
- Node email yang sudah berfungsi: Send Email, Gmail, atau Outlook.
- Kunci Hotelier Tools. Di **API & MCP > Kunci API** (`/developer/api-keys`), pilih **Hanya baca** pada **Yang boleh dilakukan** dan **365 hari** pada **Kedaluwarsa setelah**. Klik **Buat kunci** lalu salin, karena kunci tidak akan ditampilkan lagi.

## Cara kerja workflow ini

1. **Schedule Trigger** berjalan pada pukul 07.00.
2. **HTTP Request** meminta daftar kedatangan besok dari Hotelier Tools.
3. **Code** menyusun isi email berisi daftar kedatangan.
4. **Send Email** mengirimkannya ke resepsionis.

## Langkah 1: simpan kunci sebagai kredensial

1. Di n8n, buat kredensial baru bertipe **Header Auth**.
2. Beri nama `Hotelier Tools`.
3. Nama header: `Authorization`.
4. Nilai header: `Bearer htk_YOUR_KEY`, dengan satu spasi setelah `Bearer`.

Dengan cara ini, kunci tidak tertulis di dalam node, tempat siapa pun yang membuka workflow bisa melihatnya.

## Langkah 2: atur jam dan zona waktu

Tambahkan **Schedule Trigger** yang berjalan setiap hari pada pukul 07.00.

Setelah itu, buka pengaturan workflow dan pilih zona waktu hotel Anda di **Timezone**, misalnya `Europe/London`. Bagian ini mudah terlupa. Tanpanya, pukul 07.00 bisa berarti pukul 07.00 di New York, dan begitu pula makna “besok”.

## Langkah 3: ambil daftar kedatangan besok

Tambahkan node **HTTP Request** setelah pemicu:

| Pengaturan | Nilai |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/daily/day` |
| Authentication | Generic Credential Type > Header Auth > `Hotelier Tools` |
| Send Query Parameters | On |
| Parameter name | `date` |
| Parameter value, sebagai ekspresi | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |

Di bawah **Settings**, aktifkan **Retry On Fail** dengan 3 kali percobaan. Jeda terlama antar percobaan di n8n adalah 5 detik: cukup untuk gangguan koneksi sesaat, tetapi tidak untuk gangguan layanan yang lama.

Jalankan node tersebut. Dalam responsnya, daftar kedatangan berada di `data.arrivals`, dan masing-masing memiliki kolom berikut:

| Kolom | Keterangan | Yang perlu diperhatikan |
|---|---|---|
| `guestName` | Nama belakang dan nama depan | |
| `rooms` | Kamar yang sudah ditetapkan | Kosong jika belum ada |
| `roomTypes` | Tipe kamar | |
| `nights` | Jumlah malam menginap | |
| `adults`, `children`, `infants` | Jumlah tamu | `null` jika tidak terbaca |
| `eta` | Jam kedatangan, sesuai data dari Little Hotelier | `null` jika tamu tidak menyebutkan |
| `balanceDue` | Jumlah yang masih harus dibayar | `null` berarti “tidak terbaca”, bukan nol |
| `flags` | Peringatan, seperti `no_room` atau `unpaid` | |

Reservasi yang dibatalkan tidak masuk dalam daftar ini.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Daftar harian di Hotelier Tools, tab Kedatangan untuk 7 November 2026, dengan kolom Tamu, Kamar, Tamu, Masa inap, Kanal, Perkiraan tiba, Saldo terutang, Check-in online, dan Catatan" caption="Daftar kedatangan yang sama di Hotelier Tools. Buka tanggal besok dan bandingkan dengan data yang diterima n8n." path="/daily/arrivals"}
::

## Langkah 4: susun isi email

Tambahkan node **Code** dalam mode **Run Once for All Items** dan tempelkan kode ini:

```js [Code: kedatangan besok]
const day = $input.first().json.data;
const [year, month, number] = day.date.split('-');
const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const date = `${Number(number)} ${months[Number(month) - 1]} ${year}`;

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const money = n => (n === null
  ? 'tidak terbaca, cek di Little Hotelier'
  : `${n.toFixed(2)} ${day.currency ?? ''}`.trim());

const people = r => {
  if (r.adults === null) return 'jumlah tamu tidak terbaca';
  const parts = [count(r.adults, 'dewasa', 'dewasa')];
  if (r.children) parts.push(count(r.children, 'anak', 'anak'));
  if (r.infants) parts.push(count(r.infants, 'bayi', 'bayi'));
  return parts.join(', ');
};

const room = r => {
  const parts = [...r.rooms];
  if (r.flags.includes('no_room')) parts.push('BELUM DITENTUKAN');
  return parts.join(' + ') || 'tidak terbaca';
};

const cards = day.arrivals.map(r => [
  r.guestName || 'Tamu tanpa nama',
  `  Kamar: ${room(r)} (${r.roomTypes.join(', ') || 'tipe tidak terbaca'})`,
  `  Masa inap: ${r.nights === null ? 'jumlah malam tidak terbaca' : count(r.nights, 'malam', 'malam')}, ${people(r)}`,
  `  Jam kedatangan: ${r.eta ?? 'tidak disebutkan'}`,
  `  Sisa tagihan: ${money(r.balanceDue)}`,
  `  Reservasi: ${r.bookingReference}`,
].join('\n'));

const total = day.arrivals.length;

return [{ json: {
  subject: `Kedatangan besok (${date}): ${total}`,
  text: total
    ? `Selamat pagi,\n\nBesok, ${date}, ada ${count(total, 'kedatangan', 'kedatangan')}.\n\n${cards.join('\n\n')}`
    : `Selamat pagi,\n\nBesok, ${date}, tidak ada kedatangan.`,
} }];
```

Kode ini tidak menebak apa pun. Jika ada data yang tidak tersedia, email akan menyatakannya secara langsung. Dan jika tidak ada tamu yang datang, email tetap dikirim agar Anda tahu workflow telah berjalan.

## Langkah 5: kirim email ke resepsionis

Tambahkan node **Send Email** (atau Gmail, atau Outlook) dan isi kolom berikut:

- **To Email:** alamat email resepsionis
- **Subject:** `{{ $json.subject }}`
- **Email Format:** teks biasa, bukan HTML, agar jeda baris tetap terjaga
- **Text:** `{{ $json.text }}`

### Contoh email yang akan Anda terima

Nama tamu di bawah ini hanya fiktif.

**Subjek:** Kedatangan besok (15 Januari 2027): 3

```text [Contoh email]
Selamat pagi,

Besok, 15 Januari 2027, ada 3 kedatangan.

Berg, Emma
  Kamar: 201 (Standard double)
  Masa inap: 5 malam, 1 dewasa
  Jam kedatangan: 17:00
  Sisa tagihan: 342.78 EUR
  Reservasi: EXAMPLE-1031

Marino, Onur
  Kamar: 104 (Single)
  Masa inap: 2 malam, 1 dewasa
  Jam kedatangan: tidak disebutkan
  Sisa tagihan: 0.00 EUR
  Reservasi: EXAMPLE-1036

Vidal, Clara
  Kamar: BELUM DITENTUKAN (Family)
  Masa inap: 3 malam, 2 dewasa, 1 anak
  Jam kedatangan: 23:00
  Sisa tagihan: 96.00 EUR
  Reservasi: EXAMPLE-1042
```

Dengan daftar itu, pukul tujuh lewat lima Anda sudah tahu tiga hal: Clara perlu diberi kamar, Onur perlu dihubungi untuk menanyakan jam kedatangannya, dan harus ada staf yang berjaga pada pukul sebelas malam.

## Cara menguji workflow sebelum dipublikasikan

1. Masukkan alamat email Anda sendiri di kolom **To Email**.
2. Tekan **Execute workflow**.
3. Buka **Daftar harian > Kedatangan** pada tanggal besok lalu bandingkan: jumlah kedatangan sama, kamar sama, nominal sama.
4. Uji juga pada hari tanpa kedatangan: ketikkan tanggal tetap di parameter `date`.
5. Kembalikan ekspresinya, ganti alamat email ke alamat resepsionis, lalu publikasikan workflow tersebut. Pada versi n8n yang lebih lama, tombolnya berupa sakelar bernama **Active**.

Kami menyusun workflow ini berdasarkan dokumentasi API dan n8n, tetapi belum menjalankannya di instalasi n8n yang sebenarnya. Jangan lewatkan pengujian ini.

## Error dan hal yang perlu diwaspadai

- **401.** Kunci salah salin, sudah kedaluwarsa, atau telah dicabut. Buat kunci baru lalu perbarui kredensialnya.
- **403 dengan `permission_denied`.** Kunci tidak memiliki izin `reservations.view`. Periksa peran pengguna yang membuatnya.
- **409 dengan `lh_not_connected`.** Little Hotelier masih perlu dihubungkan di menu **Kredensial**.
- **423 dengan `lh_frozen`.** Akses ke Little Hotelier dijeda sementara setelah beberapa kali gagal masuk. Selesaikan dulu di Hotelier Tools sebelum menjalankan workflow lagi.
- **502 dengan `lh_unavailable`.** Little Hotelier tidak merespons. Biasanya hanya sementara: jalankan kembali workflow beberapa saat lagi.
- **Nol kedatangan di hari yang ramai.** Periksa tanggal yang dikirim pada parameter `date` dan zona waktu yang digunakan workflow.

Buat workflow kedua yang diawali dengan **Error Trigger** dan mengirim email ke Anda, lalu pilih workflow tersebut sebagai error workflow di pengaturan workflow pertama.

## Pengembangan mudah tanpa risiko

- **Jadwal kedua pada hari yang sama.** Reservasi yang masuk siang hari untuk esok hari belum tercatat di email pukul tujuh pagi. Tambahkan jam lain di Schedule Trigger, misalnya pukul 20.00.
- **Keberangkatan.** Datanya sudah ada di respons yang sama, di `data.departures`. [Tiga resep n8n untuk resepsionis](/blog/n8n-little-hotelier-api-mcp-connect) memuat kode untuk sisa tagihan yang belum dibayar dan keberangkatan tanpa faktur.
- **Saluran lain.** Ganti Send Email dengan node aplikasi pesan apa pun yang biasa dibaca tim Anda. Teksnya tetap sama.

Pertahankan workflow ini dalam mode hanya baca. Mengirim pesan ke tamu atau mengubah reservasi tetap harus menjadi keputusan manusia. Dan karena email ini memuat nama serta nominal tagihan, kirimkan hanya ke alamat email internal hotel.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan maupun didukung oleh SiteMinder, Little Hotelier, atau n8n. Tidak ada node n8n resmi: workflow ini menggunakan node HTTP Request biasa. Portal pengembang masih dalam tahap alfa dan dapat berubah.
::

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.

## Ringkasan

- Empat node: Schedule Trigger, HTTP Request, Code, dan Send Email.
- Panggilannya adalah `GET /api/v1/daily/day` dengan tanggal besok, dan daftar kedatangan ada di `data.arrivals`.
- Gunakan kunci hanya baca yang disimpan dalam kredensial Header Auth.
- Atur zona waktu workflow. Tanpanya, “besok” bisa mengacu pada hari yang berbeda.
- Tetap kirim email meskipun ada nol kedatangan, dan buat error workflow untuk memberi tahu Anda jika terjadi kegagalan.
- Bandingkan email pertama dengan **Daftar harian** sebelum Anda mempublikasikannya.
