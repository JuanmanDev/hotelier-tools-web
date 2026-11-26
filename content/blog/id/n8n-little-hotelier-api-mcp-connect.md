---
title: "Hubungkan n8n ke Little Hotelier: REST API, server MCP, dan pengaturan yang aman (dengan contoh)"
seoTitle: "Hubungkan n8n ke Little Hotelier: Setup API & MCP (2026)"
description: "Hubungkan n8n ke Little Hotelier lewat REST API atau server MCP Hotelier Tools: kredensial, panggilan uji, retry, paginasi, dan setup yang aman."
date: 2026-11-26
category: api
tags: [n8n, mcp, api, otomatisasi, little hotelier, integrasi, developer, tanpa kode]
keywords: [n8n little hotelier api, hubungkan n8n pms hotel, n8n server mcp hotel, integrasi n8n little hotelier, little hotelier n8n, koneksi api hotel n8n, n8n mcp client tool, setup hotelier tools n8n]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Halaman pengaturan MCP di Hotelier Tools dengan alamat server, placeholder kunci Bearer, dan tab konfigurasi klien untuk menghubungkan klien AI"
faq:
  - q: "Bisakah n8n terhubung langsung ke Little Hotelier?"
    a: "Little Hotelier tidak menyediakan API publik untuk pemilik properti. n8n terhubung lewat REST API Hotelier Tools atau server MCP-nya, memakai kunci API Hotelier Tools Anda, yang bertindak atas properti Little Hotelier Anda dengan izin Anda."
  - q: "Apa perbedaan koneksi REST dan koneksi MCP di n8n?"
    a: "Koneksi REST memakai node HTTP Request dan endpoint tetap yang Anda pilih, sehingga alur kerjanya dapat diprediksi. Koneksi MCP memungkinkan agen AI di dalam n8n memilih alat. Gunakan REST untuk tugas terjadwal dan MCP untuk alur bergaya agen yang Anda tinjau dengan cermat."
  - q: "Di mana saya menaruh kunci API di n8n?"
    a: "Di kredensial Header Auth dengan nama Authorization dan nilai Bearer htk_... Pakai ulang kredensial itu di setiap node HTTP Request, sehingga Anda mengganti kunci di satu tempat saja."
  - q: "Bisakah agen n8n membuat perubahan di Little Hotelier?"
    a: "Bisa, jika kunci memiliki izin tulis dan agen memanggil alat tulis. Alat tulis langsung berjalan begitu dipanggil, tanpa kartu persetujuan, jadi biarkan agen memakai alat baca kecuali seseorang meninjau setiap langkah."
  - q: "Bagaimana cara menguji koneksinya lebih dulu?"
    a: "Panggil GET /account/context dengan node HTTP Request. Endpoint ini mengembalikan sebagai siapa kunci bertindak dan apakah akun dalam kondisi baik, dan tidak memerlukan data lain."
---

n8n adalah alat yang banyak dipilih tim hotel saat menginginkan otomatisasi tanpa developer siaga: sebuah jadwal, beberapa node, dan email atau spreadsheet di ujungnya. Panduan ini menunjukkan cara menghubungkan n8n ke Little Hotelier lewat Hotelier Tools, baik dengan REST API untuk tugas terjadwal yang dapat diprediksi maupun dengan server MCP untuk alur bergaya agen. Isinya mencakup kredensial, panggilan uji pertama, percobaan ulang, dan kesalahan yang menyebabkan kegagalan diam-diam.

Baca [autentikasi API](/blog/hotel-api-authentication-api-keys) terlebih dahulu untuk membuat kunci. Little Hotelier sendiri tidak menawarkan API kepada pemilik, jadi jalur inilah yang dipakai. Lihat [apakah Little Hotelier punya API?](/blog/little-hotelier-api) untuk latar belakangnya.

## Pilih REST atau MCP

| | REST dengan HTTP Request | MCP dengan node klien MCP |
|---|---|---|
| Terbaik untuk | Jadwal, laporan, sinkronisasi ke spreadsheet atau basis data | Agen yang menjawab pertanyaan atau memilih langkah |
| Siapa yang menentukan panggilan | Anda, di alur kerja | Agen, dari alat yang ditawarkan server |
| Keterprediksian | Tinggi: endpoint sama, kolom sama | Lebih rendah: agen bisa memilih alat berbeda |
| Risiko tulis | Anda mengendalikan setiap penulisan | Penulisan langsung berjalan begitu agen memanggilnya |
| Mulai dengan | [Menampilkan reservasi](/blog/hotel-api-list-reservations-code) | [Daftar alat](/blog/hotelier-tools-mcp-tools-list) |

Mulailah dengan REST. Tambahkan MCP setelah Anda tahu pertanyaan mana yang ingin dijawab oleh agen.

## Opsi 1: REST dengan node HTTP Request

### Buat kredensial

Di n8n, buat kredensial **Header Auth** bernama `Hotelier Tools`:

- Nama header: `Authorization`
- Nilai header: `Bearer htk_YOUR_KEY`

Setiap node HTTP Request memakai kredensial ini. Jika kunci berubah, Anda memperbarui satu tempat saja.

### Uji dengan endpoint akun

Tambahkan node **HTTP Request** dengan:

- Method: `GET`
- URL: `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication: Generic Credential Type, Header Auth, `Hotelier Tools`

Jalankan. Respons yang sehat menyebutkan sebagai siapa kunci bertindak. Jika Anda mendapat 401, nilai header salah. Jika Anda mendapat 403, kunci tidak memiliki izin untuk langkah berikutnya.

### Panggil endpoint reservasi

Gunakan `GET /reservations` dengan `startDate` dan `endDate` di parameter query, seperti ditunjukkan di [alur kerja kedatangan n8n](/blog/n8n-daily-arrivals-email-little-hotelier). Jaga rentang tetap pendek. Endpoint mengembalikan hingga 100 baris per panggilan, dan barisnya ada di `data`.

### Buat node tahan terhadap gangguan

Pada node HTTP Request, buka **Settings** dan atur:

- **Retry On Fail:** aktif, tiga percobaan, berjarak 60 detik
- **Continue On Fail:** hanya jika node berikutnya memeriksa error, jika tidak biarkan mati

Coba ulang pembacaan dengan bebas. Jangan menambahkan percobaan ulang pada node yang membuat reservasi atau mengirim pesan, karena percobaan ulang bisa menduplikasi tindakannya. [Panduan batas permintaan dan percobaan ulang](/blog/hotel-api-rate-limits-retries-errors) menjelaskan kasus `create_uncertain`.

### Bagi periode panjang dengan node Loop

Untuk menarik data sebulan, gunakan node **Split In Batches** atau **Loop Over Items** dengan daftar rentang mingguan, dan node **Wait** singkat di antara panggilan. API mengizinkan 100 permintaan per menit per IP, jadi satu panggilan per rentang masih jauh di dalamnya.

Berikut node Code yang membuat rentang tersebut, yang bisa Anda tempel sebelum loop:

```js [Code node: weekly windows]
// Produces one item per 7-day window starting from a date, for a month or more.
const start = new Date($json.startDate + 'T00:00:00Z');
const weeks = Number($json.weeks ?? 4);
const items = [];
for (let i = 0; i < weeks; i++) {
  const s = new Date(start); s.setUTCDate(s.getUTCDate() + i * 7);
  const e = new Date(s);     e.setUTCDate(e.getUTCDate() + 7);
  items.push({ json: {
    startDate: s.toISOString().slice(0, 10),
    endDate: e.toISOString().slice(0, 10),
  }});
}
return items;
```

Petakan `startDate` dan `endDate` dari setiap item ke parameter query node HTTP Request.

## Opsi 2: MCP di n8n

Versi n8n terbaru menyertakan node klien MCP. Labelnya tepatnya berubah antar rilis, jadi periksa dokumentasi versi Anda untuk node MCP Client Tool. Pengaturan yang Anda butuhkan sama di mana-mana:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Transport:** HTTP streamable (halaman pengaturan MCP menampilkan nilai terkini)
- **Autentikasi:** header bernama `Authorization` dengan `Bearer htk_YOUR_KEY`

Hubungkan ke node AI Agent, dan beri agen instruksi yang jelas, misalnya: "Jawab pertanyaan tentang kedatangan dan kamar. Gunakan hanya alat baca. Jangan pernah mengubah reservasi."

::callout{type="warning" title="Alat tulis berjalan tanpa kartu persetujuan"}
Di dalam dasbor Hotelier Tools, sebuah perubahan menunggu persetujuan manusia. Lewat MCP, alat tulis langsung berjalan begitu agen memanggilnya. Berikan agen kunci dengan izin baca saja, kecuali seseorang meninjau setiap langkah sebelum agen bertindak.
::

## Daftar periksa keamanan

- Simpan kunci di kredensial, jangan pernah di parameter node atau di catatan.
- Buat satu kunci untuk n8n dan beri nama `n8n-production`, agar bisa dicabut sendiri.
- Berikan kunci itu hanya izin yang dibutuhkan alur kerja.
- Gunakan kunci terpisah untuk pengujian, dengan properti uji jika Anda punya.
- Ekspor alur kerja tanpa kredensial, dan periksa setiap ekspor sebelum Anda membagikannya.

## Pemecahan masalah

- **Node berfungsi di editor tetapi tidak sesuai jadwal.** Periksa zona waktu alur kerja dan pastikan alur kerjanya aktif.
- **Hasil kosong.** Cetak respons lengkap sekali dan periksa rentang tanggal serta filter `status`.
- **Error yang tidak bisa Anda jelaskan.** Baca `data.code` di body respons. Itu lebih dapat diandalkan daripada pesannya.

## Ringkasan

- Gunakan kredensial Header Auth dengan `Authorization: Bearer htk_...`.
- Uji dengan `GET /account/context` sebelum hal lain.
- Gunakan REST untuk pekerjaan terjadwal dan coba ulang hanya pembacaan.
- Gunakan MCP untuk agen, dengan izin baca kecuali seseorang menyetujui setiap penulisan.

Berikutnya: [alur kerja kedatangan harian](/blog/n8n-daily-arrivals-email-little-hotelier), atau [daftar lengkap alat MCP](/blog/hotelier-tools-mcp-tools-list).
