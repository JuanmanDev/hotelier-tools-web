---
title: "Pengingat pembayaran otomatis untuk Little Hotelier: tagih saldo yang belum dibayar sebelum kedatangan"
seoTitle: "Pengingat Pembayaran Little Hotelier (Otomatis, 2026)"
description: "Atur pengingat pembayaran otomatis untuk reservasi Little Hotelier yang belum lunas: pengingat tamu sebelum check-in, ringkasan tim, pratinjau, dan log."
date: 2026-11-25
category: operations
tags: [pembayaran, pengingat, little hotelier, saldo, otomatisasi]
keywords: [pengingat pembayaran little hotelier, pengingat saldo belum dibayar hotel, email pengingat pembayaran hotel, little hotelier reservasi belum dibayar, pengingat pembayaran otomatis hotel, pengingat sebelum check-in belum dibayar, little hotelier saldo jatuh tempo, pengingat deposit hotel]
feature: automations
demoPath: /payments/reminders
cover: /images/blog/demo/en/payment-reminders-rule-editor.webp
coverAlt: "Editor aturan pengingat pembayaran di Hotelier Tools dengan nama aturan, langkah pengingat untuk tamu dan tim, serta sakelar untuk menyalakan aturan"
faq:
  - q: "Dapatkah Little Hotelier mengirim pengingat pembayaran dengan sendirinya?"
    a: "Tidak sebagai aturan pengingat yang bisa Anda kendalikan. Hotelier Tools membaca reservasi yang belum lunas di Little Hotelier dan mengirim pengingat yang Anda atur, pada hari yang Anda pilih. Setiap aturan mati sampai Anda menyalakannya."
  - q: "Pengingat apa yang dimiliki aturan baru?"
    a: "Dua pengingat untuk tamu, 7 dan 2 hari sebelum check-in, ditambah ringkasan tim. Anda bisa mengubah hari, menambah atau menghapus langkah, dan mengganti nama aturan."
  - q: "Bisakah saya melihat apa yang akan dikirim aturan sebelum aktif?"
    a: "Bisa. Pratinjau membaca Little Hotelier dan menunjukkan apa yang akan dilakukan aturan hari ini, termasuk reservasi yang akan dihubungi. Pratinjau tidak mengirim apa pun dan tidak membuat apa pun."
  - q: "Apakah reservasi yang sudah dibayar atau dibatalkan diingatkan?"
    a: "Tidak. Pengingat ditolak untuk reservasi yang dibatalkan atau sudah dibayar, dan pengingat yang sudah dikirim untuk sebuah reservasi tidak dikirim dua kali."
  - q: "Apakah pengingat menagih tamu?"
    a: "Tidak. Pengingat meminta tamu untuk membayar. Pengingat tidak mengambil uang, dan tautan pembayaran yang menyertainya adalah tautan yang sama dengan yang Anda buat di Hotelier Tools."
---

Saldo yang belum dibayar adalah alasan paling umum hotel menelepon tamu sehari sebelum kedatangan. Pengingat pembayaran otomatis mengirim pesan itu untuk Anda, sesuai jadwal yang Anda atur, dan mencatat setiap pengiriman agar Anda bisa melihat siapa yang ditagih dan siapa yang sudah membayar. Panduan ini menjelaskan cara kerja aturan di Hotelier Tools untuk Little Hotelier, cara mengujinya dengan aman, dan apa yang ditampilkan log.

## Mengapa mengotomatiskan pengingat

Sebagian besar saldo yang belum dibayar bukan penolakan. Tamu sudah memesan, berniat membayar, lalu lupa. Pengingat seminggu sebelum kedatangan, dan pengingat yang lebih singkat dua hari sebelumnya, biasanya cukup untuk menyelesaikannya. Jika dilakukan manual, Anda harus memeriksa setiap reservasi, menulis setiap pesan, dan ingat berhenti ketika tamu membayar. Sebuah aturan melakukan ketiganya, dan melakukannya untuk setiap menginap yang memenuhi syarat sekaligus.

## Apa yang dilakukan sebuah aturan

Sebuah **aturan** memilih reservasi yang belum lunas untuk ditagih, lalu mengirim pengingatnya:

- **Pengingat tamu.** Setiap langkah punya waktunya sendiri, misalnya 7 hari dan 2 hari sebelum check-in. Setiap pengingat bisa menyertakan tautan pembayaran, sehingga tamu bisa membayar dalam satu klik.
- **Ringkasan tim.** Pesan untuk tim Anda sendiri yang berisi apa yang masih harus dibayar, sehingga resepsionis bisa menindaklanjuti lewat telepon.
- **Sakelar.** Aturan disimpan dalam keadaan **mati**. Nyalakan saat Anda sudah yakin, dan aturan mulai menulis ke tamu sesuai jadwalnya.

Saat Anda membuat aturan, aturan itu sudah berisi dua pengingat tamu dan ringkasan tim. Anda bisa mengganti namanya, mengubah harinya, mengganti pengaturannya secara keseluruhan, atau menghapusnya. Menghapus aturan juga menghapus jadwalnya, tetapi pesan yang sudah dikirim tetap ada di log.

## Uji sebelum aktif

Gunakan **pratinjau** pada aturan mana pun sebelum Anda menyalakannya. Pratinjau membaca Little Hotelier dan menunjukkan apa yang akan dilakukan aturan hari ini: reservasi mana yang akan dihubungi, langkah pengingat mana yang berlaku untuk masing-masing, dan berapa yang harus dibayar. Pratinjau tidak mengirim apa pun dan tidak membuat apa pun. Anda juga bisa mempratinjau pengaturan yang belum disimpan, sehingga Anda bisa mencoba sebuah perubahan sebelum memutuskannya.

::prompt{label="Claude"}
Tamu mana minggu ini yang masih berutang, dan apa yang akan dikirim aturan pengingat kepada mereka hari ini?
::

Jika pratinjau mencantumkan reservasi yang tidak Anda duga, perbaiki di Little Hotelier sebelum Anda menyalakan aturan. Begitu aturan aktif, ia menulis ke tamu dengan sendirinya.

## Apa yang menghentikan pengingat

Pengingat berhati-hati tentang apa yang dikirim:

- Reservasi yang **dibatalkan** tidak pernah diingatkan.
- Reservasi yang **sudah dibayar** tidak diingatkan.
- Pengingat yang **sudah dikirim** untuk sebuah reservasi tidak dikirim lagi.
- **Pengingat tunggal** juga bisa dikirim sekarang, di luar jadwalnya, untuk satu reservasi. Ini ditolak untuk reservasi yang dibatalkan, sudah dibayar, atau sudah diingatkan.

Pemeriksaan ini berjalan pada reservasi yang aktif, bukan salinannya, sehingga tamu yang membayar setelah pratinjau tidak ditagih secara keliru.

## Baca log

Log mencantumkan setiap pengingat, dari yang terbaru. Untuk setiap baris, Anda melihat:

- reservasinya, dan apakah pesan dikirim ke tamu atau ke tim,
- apakah terkirim, gagal, atau dilewati, dan alasannya jika tidak terkirim,
- jumlah yang masih harus dibayar saat pesan ditulis,
- apakah tautan pembayaran yang menyertainya sudah dibayar.

Periksa log setelah beberapa hari pertama. Deretan kegagalan biasanya menunjukkan alamat tamu yang memantul, dan Anda bisa memperbaikinya di Little Hotelier sebelum langkah berikutnya.

## Pengingat dan pengaturan Anda yang lain

Pengingat pembayaran bekerja bersama alat lain yang sudah membaca reservasi Anda:

- **Pemeriksaan otomatis** menandai saldo yang belum dibayar saat kedatangan, sehingga resepsionis melihatnya walaupun pengingat tidak sampai ke tamu. Lihat [pemeriksaan reservasi otomatis](/blog/hotel-front-desk-checklist-automation).
- **Tautan pembayaran** adalah tautan yang bisa dibawa pengingat. Buat satu untuk satu reservasi di [tautan pembayaran untuk Little Hotelier](/blog/little-hotelier-payment-links).
- Run terjadwal memakai sistem tugas yang sama dengan otomatisasi lainnya, lengkap dengan log dan email saat gagal.

## Praktik yang baik

- Mulai dengan satu aturan untuk satu tipe kamar atau satu kanal, dan periksa log selama seminggu sebelum menambah lagi.
- Pastikan pengingat pertama cukup awal agar tamu masih bisa membayar sebelum kedatangan.
- Jangan gunakan pengingat untuk menagih sengketa. Serahkan itu kepada orang.
- Tinjau ringkasan tim setiap pagi; itu cara termudah untuk menangkap apa yang tidak dijawab tamu.

## Ringkasan

- Aturan pengingat membaca reservasi Little Hotelier yang belum lunas dan mengirim pengingat yang Anda atur, pada hari yang Anda pilih.
- Aturan baru dimulai dengan dua pengingat tamu (7 dan 2 hari sebelum check-in) dan ringkasan tim, dan dimulai dalam keadaan mati.
- Pratinjau menunjukkan apa yang akan dilakukan aturan tanpa mengirim atau membuat apa pun.
- Reservasi yang dibatalkan, sudah dibayar, dan sudah diingatkan dilewati.
- Log menampilkan setiap pengiriman, kegagalan, dan yang dilewati, beserta jumlah yang masih harus dibayar.
