---
title: "Alat MCP Hotelier Tools: apa yang bisa dibaca dan diubah asisten AI (baca vs tulis)"
seoTitle: "Daftar Alat MCP Hotelier Tools: Baca vs Tulis (2026)"
description: "Jenis alat server MCP Hotelier Tools untuk Claude, ChatGPT, dan Cursor: alat baca, alat tulis, aksi khusus dasbor, dan cara melihat daftar terkini."
date: 2026-11-26
category: ai
tags: [mcp, alat, asisten ai, claude, chatgpt, cursor, little hotelier, izin]
keywords: [alat mcp hotelier tools, daftar alat server mcp hotel, alat mcp little hotelier, claude little hotelier alat, chatgpt little hotelier mcp, alat mcp baca vs tulis hotel, check_availability mcp, list_arrivals alat mcp]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Halaman pengaturan MCP di Hotelier Tools yang menampilkan alamat server, placeholder kunci, dan tab konfigurasi klien"
faq:
  - q: "Berapa banyak alat yang dimiliki server MCP Hotelier Tools?"
    a: "Lebih dari 100 alat hotel, per akhir November 2026. Daftar terkini berubah seiring rilis, jadi minta klien Anda menampilkan alatnya, atau periksa halaman pengaturan MCP."
  - q: "Alat mana yang hanya membaca data?"
    a: "Contohnya list_arrivals, check_availability, list_room_types, list_hotel_mail_messages, list_hotel_mail_addresses, list_expedia_payment_requests, dan get_cancellation_policy. Namanya menjelaskan fungsinya, dan alat-alat ini tidak mengubah apa pun."
  - q: "Alat mana yang mengubah data?"
    a: "Contohnya apply_reservation_changes, apply_price_recommendations, set_channel_stop_sell, create_payment_link, request_expedia_payments, dan rotate_hotel_mail_address. Penulisan berjalan saat alat dipanggil."
  - q: "Bisakah asisten AI mengirim faktur ke tamu?"
    a: "Tidak lewat MCP. Mengirim faktur lewat email ke tamu, pengembalian dana, pengisian survei INE, undangan tim, mengirim tautan tamu lewat email, menjawab pertanyaan Booking.com, dan pemeriksaan daftar tunggu yang mengirim pesan ke tamu hanya bisa lewat dasbor."
  - q: "Bagaimana cara mencegah agen membuat perubahan?"
    a: "Pakai kunci dengan izin baca saja, dan minta agen di instruksinya untuk memakai alat baca. Kunci tidak bisa melakukan lebih dari yang diizinkan bagi orang di baliknya, jadi izin adalah kendali yang sesungguhnya."
---

Saat Anda menghubungkan Claude, ChatGPT, atau Cursor ke Hotelier Tools, asisten mendapat daftar alat. Setiap alat punya nama, deskripsi sederhana, dan input yang diterimanya. Artikel ini menjelaskan jenis-jenis alat di server, memberi contoh alat baca dan tulis, mencantumkan aksi yang dikhususkan untuk dasbor, dan menunjukkan cara memeriksa daftar terkini sendiri.

Jika Anda belum terhubung, ikuti [panduan pengaturan MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Untuk perbedaan antara server dan panggilan REST biasa, baca [apa itu server MCP](/blog/what-is-mcp-server-hotels).

## Berapa banyak alatnya?

Server MCP Hotelier Tools menawarkan lebih dari 100 alat hotel. Angka itu berubah seiring fitur ditambahkan, jadi jangan mengandalkannya untuk rencana jangka panjang. Minta klien Anda menampilkan alatnya, atau buka halaman pengaturan MCP di dasbor, yang menunjukkan apa yang bisa dipakai kunci Anda.

## Alat baca: aman ditanyakan dengan bebas

Alat baca mengembalikan informasi dan tidak mengubah apa pun. Gunakan untuk pertanyaan, laporan, dan pemeriksaan. Contoh:

| Alat | Apa yang bisa didapat asisten |
|---|---|
| `list_arrivals` | Tamu yang dijadwalkan check-in dalam rentang tanggal, beserta status dan status pembayaran |
| `check_availability` | Apakah tipe kamar kosong untuk rentang tanggal |
| `list_room_types` | Tipe kamar dan namanya |
| `list_hotel_mail_messages` | Pesan yang masuk ke alamat faktur properti |
| `list_hotel_mail_addresses` | Alamat yang menerima email hotel |
| `list_expedia_payment_requests` | Permintaan pembayaran Expedia Collect dan statusnya |
| `get_cancellation_policy` | Kebijakan pembatalan yang berlaku untuk sebuah pemesanan |

Alat baca adalah default yang tepat untuk asisten. Tanyakan hal seperti "kedatangan minggu ini mana yang belum punya kamar?" dan periksa jawabannya dengan dasbor beberapa kali pertama.

## Alat tulis: berjalan saat dipanggil

Alat tulis mengubah data di Little Hotelier atau mengirim sesuatu ke tamu. Contoh:

| Alat | Apa yang diubah |
|---|---|
| `propose_reservation_changes` | Menampilkan kondisi sebelum dan sesudah sebuah reservasi. Alat ini sendiri tidak mengubah apa pun. |
| `apply_reservation_changes` | Menerapkan perubahan yang diusulkan. Memerlukan `confirmed: true`. |
| `apply_price_recommendations` | Menulis harga rekomendasi ke Little Hotelier |
| `set_channel_stop_sell` | Menghentikan atau membuka kembali penjualan di sebuah kanal |
| `create_payment_link` | Membuat tautan pembayaran yang bisa dipakai tamu |
| `request_expedia_payments` | Meminta Expedia menagih pembayaran |
| `rotate_hotel_mail_address` | Mengganti alamat faktur properti |

Alur reservasi sengaja dibuat dua langkah. Minta usulan, baca kondisi sebelum dan sesudahnya, lalu terapkan dengan konfirmasi. Jadikan ini kebiasaan untuk alat apa pun yang menulis.

::callout{type="warning" title="Tidak ada kartu persetujuan di luar dasbor"}
Di dasbor, sebuah perubahan menunggu persetujuan manusia. Saat Claude, ChatGPT, atau Cursor memanggil alat tulis, alat itu langsung berjalan. Konfirmasi di dalam aplikasi AI Anda adalah satu-satunya pemeriksaan, jadi biarkan tetap aktif dan jangan pakai mode jalan otomatis dengan server ini.
::

## Aksi khusus dasbor

Beberapa aksi sengaja dikeluarkan dari server MCP, karena menjangkau tamu atau otoritas dan memerlukan manusia yang menekan tombolnya. Saat artikel ini ditulis, aksi tersebut adalah:

- mengirim faktur lewat email ke tamu
- pengembalian dana
- mengisi survei INE
- undangan tim
- mengirim tautan tamu lewat email
- menjawab pertanyaan Booking.com
- pemeriksaan daftar tunggu yang mengirim pesan ke tamu

Jika Anda membutuhkan salah satunya dari kode, REST API punya aturannya sendiri. Baca [panduan API faktur](/blog/hotel-api-invoices-pdf-download) sebelum Anda mengotomatiskan apa pun yang mengirim ke tamu.

## Izin menentukan apa yang bisa dilakukan alat

Alat bukanlah izin. Kunci membawa izin orang yang membuatnya, pada satu properti. Kunci resepsionis bisa menampilkan kedatangan, tetapi tidak bisa menerapkan harga jika perannya tidak mengizinkan. Jadi pengaturan yang paling aman:

1. Buat kunci untuk asisten, diberi nama sesuai aplikasinya, seperti `claude-desk`.
2. Berikan kepada orang di baliknya hanya peran yang dibutuhkan tugas asisten.
3. Pastikan asisten mendapat error izin yang jelas saat mencoba sesuatu di luar peran itu.

## Cara melihat daftar terkini

- Di klien AI Anda, minta untuk menampilkan alat yang tersedia dari server Hotelier Tools. Setiap klien MCP menampilkannya.
- Buka halaman pengaturan MCP di dasbor untuk alamat terkini dan placeholder kunci.
- Baca deskripsi setiap alat sebelum memakainya untuk pertama kali.

## Ringkasan

- Lebih dari 100 alat; baca daftar terkini, jangan percaya pada jumlahnya.
- Alat baca aman untuk pertanyaan. Alat tulis berjalan begitu dipanggil.
- Perubahan reservasi dua langkah: usulkan, lalu terapkan dengan `confirmed: true`.
- Beberapa aksi sengaja tetap di dasbor.
- Izin kunci adalah batas yang sesungguhnya, jadi batasi.

Berikutnya: [contoh prompt untuk asisten AI](/blog/ai-prompts-little-hotelier-recipes) dan [perbandingan MCP dan REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
