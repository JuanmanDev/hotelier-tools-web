---
title: "Enam cara mengendalikan Little Hotelier dengan AI dan kode: dasbor, REST API, MCP, WebMCP, n8n, dan ekstensi Chrome dibandingkan"
seoTitle: "Kendalikan Little Hotelier dengan AI: 6 Cara (2026)"
description: "Enam cara bekerja dengan Little Hotelier lewat Hotelier Tools: dasbor, REST API, MCP, n8n, WebMCP, dan ekstensi Chrome, dibandingkan beserta risikonya."
date: 2026-11-26
category: ai
tags: [ai, mcp, api, webmcp, n8n, otomatisasi, little hotelier, integrasi, operasional hotel]
keywords: [kendalikan little hotelier dengan ai, little hotelier ai, cara memakai api little hotelier, otomatisasi little hotelier, alat ai perangkat lunak hotel, little hotelier mcp webmcp n8n, integrasi ai pms hotel, integrasi hotelier tools]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Ikhtisar dasbor Hotelier Tools dengan kedatangan hari ini, tugas yang terbuka, dan tautan cepat ke modul utama properti"
faq:
  - q: "Apa cara termudah mengendalikan Little Hotelier dengan AI?"
    a: "Hubungkan Claude, ChatGPT, atau Cursor ke server MCP Hotelier Tools dengan kunci API Anda, lalu ajukan pertanyaan dengan bahasa sehari-hari. Mulailah dengan pertanyaan baca-saja seperti tamu mana yang tiba besok."
  - q: "Apakah saya harus seorang developer?"
    a: "Tidak untuk dasbor, koneksi MCP, dan templat n8n. REST API dan WebMCP memerlukan sedikit kode, tetapi contoh di situs ini tinggal disalin dan disesuaikan."
  - q: "Opsi mana yang paling aman?"
    a: "Dasbor, karena setiap penulisan menunggu kartu persetujuan. MCP dan API menjalankan penulisan begitu dipanggil, jadi pakai kunci dengan izin yang benar-benar Anda butuhkan saja."
  - q: "Bisakah browser tamu memakai alat-alat ini?"
    a: "Hanya dengan WebMCP, dan hanya di halaman yang Anda bangun dan kendalikan. Alat WebMCP berada di dalam halaman. Ini standar rancangan, jadi anggap sebagai eksperimen untuk saat ini."
  - q: "Bisakah saya memakai lebih dari satu metode sekaligus?"
    a: "Bisa. Banyak tim memakai dasbor untuk pekerjaan harian, MCP untuk pertanyaan, API untuk laporan, dan n8n untuk tugas terjadwal. Pakai kunci terpisah untuk masing-masing."
---

Kini tidak ada satu cara tunggal untuk bekerja dengan perangkat lunak hotel. Pertanyaan yang sama, "siapa yang tiba besok dan belum membayar?", bisa dijawab oleh orang yang mengeklik dasbor, oleh Claude di jendela obrolan, oleh skrip yang berjalan setiap pagi, atau oleh alur kerja n8n yang mengirim daftarnya lewat email. Setiap metode cocok untuk pekerjaan berbeda dan membawa risiko berbeda. Artikel ini memetakan enam metode yang didukung Hotelier Tools, agar Anda bisa memilih yang tepat untuk setiap tugas.

Versi singkatnya: pakai dasbor untuk pertimbangan, MCP untuk pertanyaan, REST API untuk kode yang andal, n8n untuk jadwal, WebMCP untuk alat di situs web Anda sendiri, dan ekstensi browser untuk layar Little Hotelier itu sendiri.

## Enam cara sekilas

| Metode | Siapa yang memakai | Tugas umum | Menulis? | Mulai di sini |
|---|---|---|---|---|
| Dasbor | Resepsionis, pemilik | Pekerjaan harian dengan persetujuan | Ya, dengan kartu persetujuan | [Panduan Hotelier Tools](/blog/little-hotelier-tips) |
| Server MCP | Klien AI: Claude, ChatGPT, Cursor, VS Code | Pertanyaan dan bantuan multi-langkah | Ya, berjalan saat dipanggil | [Pengaturan MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) |
| REST API | Developer, spreadsheet, dasbor | Laporan, sinkronisasi, ekspor | Ya, berjalan saat dipanggil | [Autentikasi API](/blog/hotel-api-authentication-api-keys) |
| n8n | Siapa pun yang nyaman dengan node | Pesan dan laporan terjadwal | Hanya jika Anda menambahkan node tulis | [Alur kerja kedatangan harian](/blog/n8n-daily-arrivals-email-little-hotelier) |
| WebMCP | Developer dengan situs web hotel | Alat untuk agen di halaman Anda | Tergantung kode Anda | [Penjelasan WebMCP](/blog/webmcp-explained-ai-agents-websites) |
| Ekstensi Chrome | Staf yang memakai Little Hotelier setiap hari | Perbaikan kecil pada layar Little Hotelier | Tidak, hanya mengubah tampilan | [Ekstensi Chrome](/blog/little-hotelier-chrome-extensions) |

## 1. Dasbor

Dasbor adalah cara paling aman untuk bertindak. Di Hotelier Tools, apa pun yang mengubah pemesanan, harga, atau pesan ke tamu menunggu kartu persetujuan yang dibaca manusia sebelum dijalankan. Gunakan untuk pekerjaan yang membutuhkan pertimbangan.

## 2. Server MCP

MCP menghubungkan klien AI ke Hotelier Tools dengan kunci Anda. Klien dapat menampilkan alat yang tersedia, memanggilnya, dan menjawab dengan bahasa sehari-hari. Ini cara tercepat untuk mengajukan pertanyaan di seluruh properti: kedatangan, tipe kamar, faktur, email. Ingat bahwa di luar dasbor, alat tulis langsung berjalan begitu agen memanggilnya. Baca [daftar alat](/blog/hotelier-tools-mcp-tools-list) sebelum Anda memberi agen akses tulis.

## 3. REST API

REST API untuk kode yang harus berjalan dengan cara yang sama setiap saat. Setiap endpoint punya tujuan tetap, izin yang terdokumentasi, dan kode error yang dapat diprediksi. Cocok untuk laporan, ekspor, dan sinkronisasi. Mulailah dengan [menampilkan reservasi](/blog/hotel-api-list-reservations-code) dan ingat [batas permintaan dan percobaan ulang](/blog/hotel-api-rate-limits-retries-errors).

## 4. n8n

n8n memberi Anda jadwal, percabangan, dan notifikasi tanpa harus menulis server. Email kedatangan harian, ringkasan okupansi mingguan, atau peringatan Slack untuk pembayaran yang gagal adalah tugas yang umum. Hubungkan dengan node HTTP Request, memakai kredensial Header Auth. Baca [menghubungkan n8n](/blog/n8n-little-hotelier-api-mcp-connect) untuk pengaturannya.

## 5. WebMCP

WebMCP adalah API browser berstatus rancangan yang memungkinkan halaman web mempublikasikan alatnya sendiri kepada agen yang berjalan di browser pengunjung. Untuk hotel, itu bisa berarti "cek ketersediaan" di situs pemesanan. Ini belum menjadi standar W3C, dan dukungan browser masih awal. Gunakan sebagai eksperimen, biarkan formulir pemesanan biasa tetap berfungsi, dan jangan pernah membiarkan alat menerima pembayaran atau membatalkan pemesanan tanpa konfirmasi tamu. Penjelasan lengkapnya ada di [penjelasan WebMCP](/blog/webmcp-explained-ai-agents-websites), dan panduan keputusannya ada di [WebMCP, MCP, atau REST: mana yang dipakai](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).

## 6. Ekstensi Chrome

Ekstensi Chrome Hotelier Tools mengubah tampilan dan perilaku layar Little Hotelier bagi staf: kalender ringkas, tabel yang lebih baik, tata letak ramah sentuhan, dan tampilan komisi. Ini bukan antarmuka AI. Gunakan saat masalahnya ada pada layar itu sendiri.

## Mana yang sebaiknya Anda pilih?

- **"Siapa yang check-in besok?"** Tanyakan ke server MCP, atau baca daftar kedatangan di dasbor.
- **"Kirimi saya daftar itu setiap pagi."** Gunakan n8n.
- **"Ekspor reservasi kuartal lalu ke spreadsheet."** Gunakan REST API dengan skrip.
- **"Biarkan tamu mengecek tanggal di situs web saya."** Bangun alat WebMCP sebagai eksperimen, dan biarkan formulir biasa tetap ada.
- **"Kalendernya sulit dibaca di tablet."** Gunakan ekstensi Chrome.

## Aturan keamanan yang berlaku untuk keenamnya

1. Satu kunci per alat, diberi nama sesuai alatnya, agar Anda bisa mencabut satu kunci saja.
2. Izin baca dulu. Tambahkan izin tulis hanya untuk tugas tertentu.
3. Jaga alat tulis di balik persetujuan manusia, atau di dalam alur kerja yang sudah Anda uji.
4. Jangan pernah meng-commit kunci atau menempelkannya di obrolan bersama.

## Ringkasan

- Dasbor untuk pertimbangan, MCP untuk pertanyaan, REST untuk kode yang andal, n8n untuk jadwal, WebMCP untuk situs web Anda, ekstensi untuk layar.
- Gunakan izin terkecil yang cukup untuk pekerjaan itu.
- Penulisan di luar dasbor langsung berjalan; rencanakan hal itu.

Berikutnya: [daftar alat MCP](/blog/hotelier-tools-mcp-tools-list) dan [contoh prompt untuk asisten AI](/blog/ai-prompts-little-hotelier-recipes).
