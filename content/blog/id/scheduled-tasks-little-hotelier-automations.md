---
title: "Tugas terjadwal untuk Little Hotelier: kapan setiap otomatisasi berjalan, cara mengubahnya, dan mengapa kadang tidak melakukan apa-apa"
seoTitle: "Tugas Terjadwal dan Otomatisasi Little Hotelier (2026)"
description: "Lihat kapan setiap otomatisasi Little Hotelier berjalan, atur jadwal cron-nya, jalankan sekarang, jeda, dan baca log. Perbaiki penyebab umum otomatisasi diam."
date: 2026-11-25
category: operations
tags: [tugas terjadwal, otomatisasi, cron, little hotelier, log, operasional]
keywords: [otomatisasi little hotelier, tugas terjadwal hotel, cron software hotel, otomatisasi hotel tidak berjalan, laporan terjadwal little hotelier, background job software hotel, jadwal faktur otomatis hotel, log otomatisasi hotel]
feature: automations
demoPath: /automations
cover: /images/blog/demo/en/automated-checks-lifecycle.webp
coverAlt: "Siklus pemeriksaan otomatis di Hotelier Tools: momen terjadwal dalam sebuah masa inap, dari pemesanan hingga check-out, masing-masing dengan tugasnya sendiri"
faq:
  - q: "Mengapa sebuah otomatisasi tidak melakukan apa-apa?"
    a: "Penyebab paling umum adalah belum ada tugas terjadwal untuk otomatisasi itu. Fiturnya bisa sudah diatur dengan benar dan tetap tidak pernah berjalan, karena tidak ada yang memanggilnya sesuai jadwal. Periksa tugasnya dulu, baru fiturnya."
  - q: "Bagaimana cara mengatur jadwal?"
    a: "Gunakan ekspresi cron lima bidang. Misalnya, 0 1 * * * berarti setiap malam pukul 01:00. Setiap fungsi memiliki interval minimum, dan jadwal yang lebih pendek dari itu akan ditolak, bukan diubah diam-diam."
  - q: "Bisakah saya menjalankan otomatisasi sekarang?"
    a: "Bisa. Run now menjalankan tugas sebagaimana dikonfigurasi, dengan semua efeknya. Tugas itu bisa menerbitkan faktur, mengirim email ke tamu, atau menulis tarif, jadi periksa konfigurasinya terlebih dahulu dan pastikan Anda memiliki izin untuk menjalankannya."
  - q: "Bisakah saya menjeda tugas tanpa menghapusnya?"
    a: "Bisa. Anda dapat menjeda dan melanjutkan tugas. Jadwalnya tetap tersimpan, sehingga Anda bisa melanjutkannya pada waktu yang sama."
  - q: "Di mana saya bisa melihat apa yang sudah berjalan?"
    a: "Di log eksekusi. Setiap eksekusi tercatat, dan kegagalan akan dikirim ke email Anda."
---

Otomatisasi adalah pekerjaan yang berjalan tanpa Anda: pemeriksaan otomatis, faktur saat check-out, pembaruan harga kompetitor, dan pengecekan kotak masuk. Setiap otomatisasi adalah tugas terjadwal. Panduan ini menjelaskan di mana melihatnya, cara mengatur atau mengubah jadwal, cara menjalankannya secara manual, dan mengapa sebuah otomatisasi kadang tampak tidak melakukan apa-apa.

## Mengapa otomatisasi tampak tidak melakukan apa-apa

Sebagian besar laporan "fiturnya tidak melakukan apa-apa" berasal dari satu penyebab: fiturnya sudah diatur dengan benar, tetapi tidak ada tugas terjadwal yang menjalankannya. Hotelier Tools memeriksa hal ini lebih dulu. Untuk setiap fungsi yang bisa berjalan sesuai jadwal, halaman tugas menampilkan apakah tugasnya ada dan kapan ia berjalan. Lihat di sana sebelum Anda mengubah pengaturan apa pun di fiturnya.

Contoh fungsi terjadwal antara lain pemantauan ketersediaan, faktur saat check-out, pengecekan pesan, dan pengambilan data harga kompetitor.

## Lihat tugasnya

Setiap fitur membuat tugasnya sendiri saat Anda menyimpannya. Misalnya:

- **Automated checks**: menyimpan dan mengaktifkan sebuah momen akan mengatur jadwal yang direkomendasikan, misalnya setiap malam pukul 23:30 untuk pemesanan baru.
- **Invoice at check-out**: tugas harian dibuat untuk pukul 16:00, setelah check-out.
- **Automatic check-out**: tugas harian dibuat untuk pukul 15:05.

Halaman **Automations** (`/automations`) mencantumkan tugas, jadwalnya, apakah tugas itu dijeda, dan eksekusi terakhirnya.

## Atur atau ubah jadwal

Jadwal adalah ekspresi cron lima bidang, dibaca sebagai menit, jam, tanggal, bulan, dan hari dalam seminggu. Misalnya:

- `0 1 * * *` berjalan setiap malam pukul 01:00.
- `30 23 * * *` berjalan setiap malam pukul 23:30.

Setiap fungsi memiliki batas minimumnya sendiri. Tugas yang masuk ke Little Hotelier tidak bisa berjalan setiap menit, jadi jadwal yang lebih pendek dari batas minimum akan ditolak. Jadwal itu tidak diubah diam-diam, sehingga Anda selalu tahu apa yang akan berjalan.

## Jeda dan lanjutkan

Anda bisa menjeda tugas dan melanjutkannya nanti. Jadwalnya tetap sama, jadi melanjutkan tidak berarti memilih waktunya lagi.

Jeda tugas saat Anda sedang mengubah pengaturan yang dibutuhkannya, misalnya tarif atau detail faktur. Lanjutkan saat perubahan sudah disimpan dan diperiksa.

## Jalankan sekarang

**Run now** memulai tugas sebagaimana dikonfigurasi, dengan seluruh jangkauannya. Pastikan Anda tahu apa yang akan dilakukannya sebelum menekan tombol ini. Tugas bisa menerbitkan faktur, mengirim email ke tamu, atau menulis tarif ke Little Hotelier. Menjalankannya memerlukan izin untuk fungsi tersebut, dan paket Anda harus menyertakan fiturnya.

Untuk uji coba, lihat dulu apa yang akan dilakukan tugas itu di halaman fitur, lalu jalankan pada satu reservasi, atau pada rentang tanggal yang singkat, jika fiturnya menyediakan pilihan itu.

## Baca log

Setiap eksekusi dicatat di log dengan waktu mulai, hasilnya, dan kesalahan jika ada. Saat eksekusi gagal, Anda menerima email, sehingga otomatisasi yang rusak tidak diam selama seminggu.

Periksa log setelah mengubah jadwal, dan setelah eksekusi pertama fitur baru. Jika sebuah eksekusi tidak ada di log, berarti tugasnya memang tidak berjalan, dan itu kembali menunjuk ke jadwalnya.

## Praktik yang baik

- Pastikan tugasnya ada sebelum Anda mengubah hal lain.
- Gunakan jadwal yang direkomendasikan fitur, dan ubahlah hanya jika Anda tahu alasannya.
- Jeda, jangan hapus, saat Anda menguji perubahan.
- Baca log setelah setiap perubahan, bukan hanya saat ada yang rusak.

## Ringkasan

- Sebagian besar laporan "tidak melakukan apa-apa" disebabkan tugas terjadwal yang tidak ada. Periksa tugasnya lebih dulu.
- Jadwal berupa ekspresi cron lima bidang, dan setiap fungsi memiliki interval minimum.
- Jeda dan lanjutkan mempertahankan jadwal. Run now menjalankan tugas sebagaimana dikonfigurasi, dengan semua efeknya.
- Log mencatat setiap eksekusi, dan kegagalan mengirim email kepada Anda.
