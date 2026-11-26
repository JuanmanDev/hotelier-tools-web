---
title: "Pemeriksaan otomatis untuk reservasi Little Hotelier: temukan kamar, ID, dan saldo yang hilang di setiap tahap menginap"
seoTitle: "Pemeriksaan Otomatis Reservasi Little Hotelier (2026)"
description: "Pemeriksaan otomatis membaca Little Hotelier pada lima momen menginap dan menandai kamar, ID, alamat, saldo, dan tamu daftar jangan pesan ulang."
date: 2026-11-25
category: operations
tags: [pemeriksaan otomatis, reservasi, little hotelier, resepsionis, kepatuhan]
keywords: [little hotelier pemeriksaan otomatis, pemeriksaan reservasi hotel, pemeriksaan kamar hilang hotel, pemeriksaan ID tamu hotel, daftar periksa check-in hotel otomatis, peringatan saldo belum dibayar hotel, pemeriksaan daftar jangan pesan ulang, masalah reservasi little hotelier]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/automated-checks-issues.webp
coverAlt: "Halaman Issues Pemeriksaan Otomatis di Hotelier Tools yang mencantumkan masalah reservasi seperti kamar belum ditetapkan, ID yang hilang, atau saldo belum dibayar, dikelompokkan per pemesanan dengan tombol Verify"
faq:
  - q: "Apa yang diperiksa pemeriksaan otomatis di Little Hotelier?"
    a: "Kamar yang belum ditetapkan, dokumen ID atau alamat yang hilang, saldo yang belum dibayar, dan tamu di daftar jangan pesan ulang Anda. Pemeriksaan mana yang berjalan bergantung pada momen menginap."
  - q: "Apakah pemeriksaan mengubah pemesanan saya?"
    a: "Tidak. Pemeriksaan hanya memberi peringatan. Tidak ada pemeriksaan yang mengedit, membatalkan, atau menagih sebuah pemesanan. Satu-satunya pengecualian adalah check-out otomatis opsional, yang menulis ke Little Hotelier dan nonaktif secara default."
  - q: "Bagaimana cara menutup sebuah isu?"
    a: "Perbaiki pemesanan di Little Hotelier, lalu tekan Verify pada isu tersebut. Pemeriksaan berjalan lagi untuk reservasi itu saja, dan isu ditutup saat masalahnya hilang."
  - q: "Seberapa sering pemeriksaan berjalan?"
    a: "Paling sering sekali per jam untuk setiap tugas, karena setiap run masuk ke Little Hotelier."
  - q: "Pemeriksaan mana yang masih harus saya lakukan secara manual?"
    a: "Kartu Booking.com yang tidak valid, jumlah tamu, dan jam kedatangan. Itu membutuhkan orang untuk membaca pemesanan dan memutuskan."
---

Sebagian besar masalah resepsionis sudah terlihat di Little Hotelier berhari-hari sebelum tamu tiba: menginap tanpa kamar, ID yang hilang, alamat yang kosong, atau saldo yang belum ada yang tagih. Pemeriksaan otomatis membaca reservasi Anda sesuai jadwal dan menempatkan masalah-masalah itu dalam satu daftar, dikelompokkan per pemesanan, sehingga bisa diperbaiki sebelum tamu berada di meja resepsionis. Panduan ini menjelaskan lima momen menginap, cara menyalakannya, dan cara sebuah isu ditutup.

## Lima momen menginap

Setiap momen adalah tugas terjadwal sendiri dan memeriksa sekumpulan hal yang berbeda:

| Momen | Reservasi mana | Yang diperiksa |
|---|---|---|
| Setelah pemesanan dibuat | Dipesan kemarin dan hari ini | Kamar, ID, alamat, dan daftar jangan pesan ulang |
| Sebelum mereka tiba | Check-in dari hari ini hingga 7 hari ke depan (1 sampai 60 hari, bisa diatur) | Kamar, pembayaran, dan daftar jangan pesan ulang |
| Saat mereka tiba | Check-in hari ini | ID, alamat, dan kamar |
| Selama mereka menginap | Check-in dalam 7 hari terakhir (bisa diatur) | ID dan alamat |
| Saat mereka pergi | Check-out hari ini | ID, alamat, dan saldo |

Momen "sebelum mereka tiba" adalah tempat terbaik untuk mulai. Ia menangkap menginap tanpa kamar selagi masih ada waktu untuk menetapkannya.

## Nyalakan sebuah momen

Buka momen tersebut di **Automated Checks** (`/automated-checks`), nyalakan atau matikan pemeriksaannya, lalu tekan **Save and activate task**. Hotelier Tools membuat tugas dengan jadwal. Sebelum Anda mengandalkannya, periksa jadwalnya di halaman tugas terjadwal, supaya Anda tahu kapan ia berjalan.

Anda memerlukan Little Hotelier yang sudah terhubung di **Credentials**, dan penerima laporan yang diatur di **Settings > Notifications**. Setiap run mengirim email laporan ke penerima tersebut.

::callout{type="note" title="Beta, dan hanya memberi peringatan"}
Pemeriksaan otomatis masih beta. Ia membaca Little Hotelier dan memunculkan isu, tetapi tidak mengubah, membatalkan, atau menagih sebuah pemesanan. Periksa daftar isu sebelum Anda bertindak, dan pertahankan proses Anda sendiri untuk menghubungi tamu.
::

## Kerjakan isunya

Isu muncul di **Issues** (`/automated-checks/issues`), dikelompokkan per reservasi, sehingga satu pemesanan dengan dua masalah tampil sebagai satu entri. Untuk setiap isu:

1. Buka pemesanan dan perbaiki di Little Hotelier: tetapkan kamar, tambahkan ID, lengkapi alamat, atau catat pembayaran.
2. Kembali ke isu, lalu tekan **Verify**. Pemeriksaan berjalan lagi untuk reservasi itu saja, dan isu ditutup jika masalahnya sudah hilang.

Jika sebuah masalah bukan tanggung jawab Anda untuk diperbaiki, seperti tamu yang belum mengirim ID, biarkan isu tetap terbuka dan catat langkah berikutnya di pemesanan. Laporan akan terus menampilkannya sampai terselesaikan.

## Daftar jangan pesan ulang

**Do-not-rebook list** (`/automated-checks/watchlist`) menyimpan tamu yang Anda tandai. Setiap malam, pemeriksaan membandingkan pemesanan baru dan kedatangan mendatang dengan daftar itu. Kecocokan menjadi isu dan satu baris di laporan.

Kecocokan tidak pernah menolak tamu. Ia memberi tahu tim Anda bahwa sebuah pemesanan membutuhkan keputusan. Cara menjaga daftar seperti itu tetap sah, dan apa yang dimasukkan ke dalamnya, dibahas dalam [panduan daftar jangan sewa](/blog/hotel-do-not-rent-list).

## Yang tidak dilakukan pemeriksaan

Beberapa masalah membutuhkan orang, dan pemeriksaan tidak berpura-pura sebaliknya:

- **Kartu Booking.com yang tidak valid** membutuhkan keputusan tentang apa yang harus dilakukan terhadap tamu.
- **Jumlah tamu dan jam kedatangan** tidak diperiksa secara otomatis; tetap menjadi pemeriksaan manual.
- **Pembayaran** ditandai sebagai saldo yang belum dibayar, tetapi pengingat dan percakapannya tetap di tangan Anda. Untuk pengingat, lihat [pengingat pembayaran otomatis](/blog/payment-reminders-little-hotelier).

Untuk rutinitas di balik pemeriksaan, baca [daftar periksa resepsionis](/blog/hotel-front-desk-checklist-automation).

## Batas yang perlu diketahui

- **Frekuensi.** Paling sering sekali per jam untuk setiap tugas, karena setiap run masuk ke Little Hotelier.
- **Login.** Jika kata sandi Little Hotelier Anda kedaluwarsa, tugas dijeda alih-alih mencoba ulang, sampai Anda menyimpan yang baru.
- **Hanya peringatan.** Tidak ada yang diedit di Little Hotelier kecuali Anda menyalakan check-out otomatis opsional, yang nonaktif secara default.

## Ringkasan

- Pemeriksaan berjalan pada lima momen menginap, masing-masing dengan tugas dan daftar pemeriksaannya sendiri.
- Isu dikelompokkan per reservasi, sehingga pemesanan dengan beberapa masalah menjadi satu item.
- Perbaiki pemesanan di Little Hotelier, lalu tekan Verify untuk menutup isu.
- Daftar jangan pesan ulang dibandingkan setiap malam, dan kecocokan adalah keputusan untuk tim Anda, bukan penolakan otomatis.
- Pemeriksaan hanya memberi peringatan, dan tiga kasus tetap manual: kartu Booking.com yang tidak valid, jumlah tamu, dan jam kedatangan.
