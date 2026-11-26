---
title: "Tempat tidur tambahan dan box bayi untuk Little Hotelier: ketahui siapa yang membutuhkannya sebelum tiba"
seoTitle: "Tempat Tidur Tambahan & Box Bayi di Little Hotelier (2026)"
description: "Temukan setiap kedatangan yang butuh tempat tidur tambahan atau box bayi di Little Hotelier, lihat tipe kamar yang kurang, dan beri tahu tim tepat waktu."
date: 2026-11-25
category: operations
tags: [tempat tidur tambahan, box bayi, little hotelier, resepsionis, kamar, kedatangan]
keywords: [little hotelier tempat tidur tambahan, little hotelier box bayi, manajemen tempat tidur tambahan hotel, permintaan box bayi hotel, kapasitas tempat tidur tambahan kamar hotel, jumlah anak dalam tempat tidur hotel, pengingat tempat tidur tambahan hotel, kapasitas kamar little hotelier]
feature: automations
demoPath: /extra-beds/upcoming
cover: /images/blog/demo/en/extra-beds-upcoming.webp
coverAlt: "Kedatangan mendatang di Hotelier Tools yang membutuhkan tempat tidur tambahan atau box bayi, diurutkan menurut tanggal dengan tipe kamar dan jumlah tempat tidur tambahan"
faq:
  - q: "Bagaimana sistem memutuskan bahwa sebuah menginap membutuhkan tempat tidur tambahan?"
    a: "Sistem membandingkan tamu dalam reservasi dengan tempat tidur yang termasuk di setiap tipe kamar. Anak yang berbagi tempat tidur, dan bayi yang membutuhkan box, dihitung sesuai dengan yang Anda atur di pengaturan tempat tidur tambahan."
  - q: "Bagaimana jika jumlah tempat tidur kamar tidak diketahui?"
    a: "Kedatangan itu dicantumkan secara terpisah sebagai kedatangan yang tempat tidur kamarnya tidak diketahui. Tidak pernah ditebak. Ketik jumlah tempat tidur untuk tipe kamar tersebut, atau biarkan Hotelier Tools membaca ulang tipe kamar dari Little Hotelier."
  - q: "Siapa yang diberi tahu tentang tempat tidur tambahan?"
    a: "Orang yang Anda pilih di pengaturan, lewat kanal yang Anda pilih, sesuai jadwal tugas notifyExtraBeds. Penerima harus alamat Anda sendiri, dan nomor WhatsApp harus dalam format internasional."
  - q: "Apakah ini mengubah sesuatu di Little Hotelier?"
    a: "Tidak. Membaca tipe kamar dan kedatangan mendatang tidak mengubah apa pun di Little Hotelier, dan pemberitahuan hanya dikirim ke tim Anda atau alamat Anda sendiri."
  - q: "Apa yang terjadi ketika login Little Hotelier dijeda?"
    a: "Pembacaan kamar ditolak dengan pesan yang jelas, dan tidak ada yang dicoba. Perbaiki login di Little Hotelier, lalu baca ulang tipe kamar."
---

Tempat tidur tambahan dan box bayi adalah salah satu kejutan paling umum di resepsionis. Sebuah keluarga memesan kamar double standar, reservasinya berisi tiga tamu, dan tidak ada yang menyiapkan tempat tidur. Panduan ini menjelaskan cara Hotelier Tools menemukan kedatangan yang membutuhkan tempat tidur tambahan atau box bayi, memberi tahu orang yang menyiapkan kamar, dan apa yang dilakukan ketika tipe kamar tidak menyebutkan berapa tempat tidurnya.

## Apa yang dihitung sebagai tempat tidur tambahan atau box bayi

Little Hotelier menyimpan tamu dari sebuah reservasi, tetapi tidak selalu menyimpan tempat tidur yang sebenarnya dimiliki tipe kamar. Hotelier Tools menghitungnya dengan dua aturan yang Anda atur:

- **Anak dalam satu tempat tidur.** Anak yang berbagi tempat tidur dihitung sebagai tamu yang membutuhkan tempat, sehingga kamar dengan dua tamu termasuk dan seorang anak menjadi menginap dengan tempat tidur tambahan.
- **Bayi dalam box.** Bayi yang membutuhkan box dicantumkan secara terpisah, sehingga resepsionis bisa menyiapkannya walaupun kamar punya cukup tempat tidur.

Setiap tipe kamar punya jumlah tempat tidurnya sendiri: tamu yang termasuk menurut Little Hotelier, dan angka yang Anda ketik jika berbeda. Halaman pengaturan menampilkan keduanya, sehingga Anda bisa melihat dari mana angka sebuah tipe kamar berasal.

## Lihat kedatangan yang membutuhkannya

**Upcoming** (`/extra-beds/upcoming`) mencantumkan kedatangan yang membutuhkan tempat tidur tambahan atau box, dari hari ini sampai tanggal yang Anda pilih. Defaultnya 14 hari ke depan dan maksimumnya 31. Setiap baris menampilkan tanggal kedatangan, kamar, tamu, dan apa yang dibutuhkan. Daftar terpisah menampilkan kedatangan yang jumlah tempat tidur kamarnya tidak diketahui, sehingga tidak ada yang ditebak.

::callout{type="tip" title="Periksa yang belum diketahui lebih dulu"}
Kedatangan yang jumlah tempat tidur kamarnya belum diketahui bukan sebuah kesalahan. Artinya tipe kamar itu belum punya jumlah tempat tidur. Isi tipe kamar itu sekali, dan setiap kedatangan di kamar tersebut ke depannya akan diputuskan secara otomatis.
::

## Beri tahu tim tepat waktu

Tugas **notifyExtraBeds** mengirim pemberitahuan kepada orang yang Anda pilih, sesuai jadwal yang Anda atur. Tugas ini juga mencatat kapan terakhir kali berjalan, sehingga Anda bisa melihat bahwa tim sudah diberi tahu. Anda memilih:

- siapa yang menerima pemberitahuan, hanya dari alamat Anda sendiri,
- kanalnya, misalnya email atau WhatsApp; nomor WhatsApp harus dalam format internasional.

Periksa pemberitahuan terhadap halaman upcoming untuk beberapa run pertama, supaya Anda tahu keduanya cocok untuk properti Anda.

## Jaga tipe kamar tetap benar

Halaman tipe kamar di Little Hotelier mencantumkan jumlah tamu dan maksimum untuk setiap kamar. Hotelier Tools membaca halaman itu saat Anda memintanya, dan tugas notifyExtraBeds melakukan hal yang sama pada setiap run. Jika Anda mengubah kamar di Little Hotelier, baca ulang tipe kamar agar keputusan memakai angka yang baru. Jika Anda memerlukan angka yang berbeda untuk aturan rumah Anda sendiri, ketik angkanya ke dalam tipe kamar. Anda juga bisa mengirim `null` secara eksplisit untuk kembali ke angka Little Hotelier.

Beberapa pengaturan ditolak alih-alih diperbaiki diam-diam: angka di luar rentang, alamat yang bukan milik Anda, atau nomor WhatsApp tanpa awalan internasional. Pesannya menjelaskan apa yang harus diubah, sehingga Anda tidak pernah tertinggal dengan nilai yang salah tanpa tanda apa pun.

## Saat login Little Hotelier dijeda

Jika Little Hotelier menjeda login setelah percobaan masuk yang gagal, Hotelier Tools memberi tahu hal itu dan tidak mencoba pembacaan sama sekali. Perbaiki login di Little Hotelier terlebih dahulu, lalu baca ulang tipe kamar.

## Daftar periksa praktis

- Atur jumlah tempat tidur untuk setiap tipe kamar sekali, dan periksa lagi setelah sebuah kamar direnovasi.
- Putuskan siapa yang menerima pemberitahuan dan seberapa jauh ke depan ia melihat.
- Biarkan daftar upcoming terbuka di shift pagi selama minggu pertama.
- Untuk keluarga dengan bayi, konfirmasi box dengan tamu; pemberitahuan adalah pengingat, bukan pemesanan.

## Ringkasan

- Daftar upcoming menampilkan setiap kedatangan yang membutuhkan tempat tidur tambahan atau box, dengan daftar terpisah untuk tempat tidur kamar yang tidak diketahui.
- Anak yang berbagi tempat tidur dan bayi yang membutuhkan box dihitung menurut aturan yang Anda atur.
- Tugas notifyExtraBeds memberi tahu tim sesuai jadwal, lewat kanal yang Anda pilih.
- Tidak ada yang berubah di Little Hotelier; pemberitahuan dikirim ke alamat Anda sendiri.
- Login yang dijeda menghentikan pembacaan kamar dengan pesan yang jelas. Perbaiki login, lalu baca ulang tipe kamar.
