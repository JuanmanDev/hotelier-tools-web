---
title: "Minta Expedia membayar Anda setiap hari secara otomatis: berhenti menyalin ID reservasi ke Partner Central"
seoTitle: "Otomatiskan permintaan pembayaran Expedia tiap hari"
description: "Berhenti menyalin ID reservasi Expedia ke Partner Central. Hotelier Tools meminta Expedia membayar tiap masa inap setiap pagi agar tak ada yang terlewat."
date: 2026-12-03
category: invoicing
tags: [expedia, expedia collect, pembayaran, partner central, otomatisasi, hostel, tugas terjadwal]
keywords: [otomatiskan permintaan pembayaran expedia, expedia collect payment request otomatis, salin id reservasi expedia partner central, minta pembayaran expedia setiap hari, terima pembayaran expedia otomatis, pembayaran expedia collect hostel hotel, berhenti minta pembayaran expedia manual, otomatisasi tagih expedia partner central]
feature: automated-checks
demoPath: /credentials/expedia-extranet/automatic-requests
cover: /images/blog/demo/en/expedia-collect-preview-run.webp
coverAlt: "Detail eksekusi tugas Request Expedia Collect payments di Hotelier Tools, bertanda Success: dalam mode pratinjau, 1 masa inap akan diminta ke Expedia (54.08 EUR) dan 2 masa inap yang sebelumnya ditolak Expedia diserahkan ke manusia"
faq:
  - q: "Apakah Expedia membayar saya setiap hari jika saya mengotomatiskan permintaannya?"
    a: "Tidak. Yang berjalan setiap hari adalah permintaannya. Expedia tetap membayar setiap permintaan sesuai ketentuan pembayaran Anda, biasanya 30 hari kemudian, ditambah 2 sampai 8 hari bank. Meminta setiap pagi berarti tidak ada masa inap yang menunggu berminggu-minggu dan tidak ada yang terlupa."
  - q: "Apakah saya masih harus menyalin ID reservasi ke Partner Central?"
    a: "Tidak untuk masa inap Expedia Collect yang diminta dari Hotelier Tools. Tugas terjadwal menemukan masa inap yang sudah check-out, mengirim permintaan Create Invoice yang sama seperti Partner Central, dan menyimpan queue ID Expedia untuk masing-masing."
  - q: "Bisakah tugas ini meminta dua kali ke Expedia untuk masa inap yang sama?"
    a: "Tidak. Setiap masa inap diklaim sebelum dikirim, baik diminta oleh manusia, tugas harian, maupun pemeriksaan saat check-out. Masa inap yang ditolak atau tidak dijawab Expedia diserahkan ke manusia untuk ditinjau."
  - q: "Apakah ini sepenuhnya berjalan tanpa campur tangan?"
    a: "Hampir sepenuhnya. Sistem tidak pernah login ke Partner Central sendiri: seseorang login sekali, dan tugas Keep Expedia signed in menjaga sesi tetap hidup. Jika Expedia mengakhiri sesi, seseorang login lagi. Masa inap yang ditolak juga perlu ditangani manusia."
  - q: "Apakah ini menagih kartu virtual Expedia?"
    a: "Tidak. Masa inap yang dibayar dengan kartu virtual muncul sebagai Virtual card dan dilewati. Tagih kartu tersebut di mesin EDC Anda sendiri mulai tanggal check-in."
  - q: "Apakah Hotelier Tools bagian dari Expedia atau Little Hotelier?"
    a: "Bukan. Hotelier Tools independen dan tidak berafiliasi dengan atau didukung oleh Expedia Group, SiteMinder, maupun Little Hotelier. Layanan ini bekerja memakai login Little Hotelier Anda sendiri dan login Partner Central Anda sendiri."
---

Dengan Expedia Collect, Expedia menahan uang tamu sampai Anda memintanya. Bagi sebagian besar hotel kecil dan hostel, itu berarti pekerjaan rutin: buka Partner Central, cari rentang tanggal, salin ID reservasi, centang masa inap, buat faktur, catat queue ID. Jika terlambat dilakukan, uangnya masuk terlambat. Jika satu masa inap terlupa, Expedia tidak pernah membayarnya. Hotelier Tools (beta) menjalankan rutinitas itu untuk Anda setiap pagi: menemukan masa inap yang sudah check-out, meminta Expedia membayarnya, dan menyimpan catatan setiap jawaban. Anda berhenti mengejar Expedia dan kembali fokus ke tamu.

Untuk mekanisme lengkapnya (kartu virtual, payment request, automatic payouts, dan batas 365 hari), baca [Expedia Collect: cara dibayar lewat kartu virtual atau payment request](/blog/expedia-collect-payment-requests).

## Pekerjaan rutin yang bisa Anda lepas

Meminta pembayaran Expedia Collect secara manual selalu tampak seperti ini:

1. Login ke Partner Central lalu buka **Payments > Request a payment from Expedia Group**.
2. Cari **By Date Range** (maksimal 31 hari) atau tempel hingga 200 ID di **By Reservation ID**.
3. Cari masa inap mana yang masih belum dibayar dan belum diminta, biasanya dengan membandingkannya dengan daftar Little Hotelier Anda.
4. Centang semuanya, periksa jumlahnya, lalu tekan **Create Invoice**.
5. Salin **Transmission Queue ID** ke suatu tempat agar Anda bisa melacak pembayarannya nanti.

Tidak ada bagian yang sulit. Hanya saja mudah ditunda, dan setiap minggu Anda menundanya berarti seminggu lebih lambat Expedia memulai hitungan waktu pembayarannya. Di bulan yang sibuk, mudah juga terlewat satu reservasi di antara puluhan lainnya.

## Sebelum dan sesudah

| | Manual di Partner Central | Dengan Hotelier Tools |
|---|---|---|
| Menemukan masa inap untuk diminta | Cari tanggal, bandingkan dengan PMS Anda | Setiap masa inap Expedia sudah menampilkan status pembayarannya |
| ID reservasi | Disalin dan ditempel, per 31 hari | Tidak pernah disalin: tugas mengambilnya otomatis |
| Kapan dilakukan | Saat ada yang ingat | Setiap hari, default pukul 09:30 |
| Meminta dua kali karena salah klik | Mungkin terjadi | Diblokir: setiap masa inap diklaim satu kali |
| Queue ID dan jawaban | Di buku catatan atau spreadsheet | Tersimpan di tiap masa inap, beserta siapa yang meminta |
| Masa inap yang terlupa | Hangus setelah 365 hari | Tetap terlihat sebagai **To request** sampai ada yang menangani |

Uangnya tidak datang lebih cepat daripada ketentuan Expedia, biasanya 30 hari setelah tiap permintaan. Yang berubah adalah setiap permintaan keluar sehari setelah check-out, bukan saat ada orang sempat mengerjakannya.

## Cara kerjanya di Hotelier Tools

### 1. Hubungkan Partner Central sekali saja

Di **Credentials > Expedia Partner Central** (`/credentials/expedia-extranet`) Anda login dengan akun Partner Central Anda, atau lebih baik lagi dengan pengguna Partner Central terpisah yang Anda undang untuk Hotelier Tools. Pertama kali Expedia mungkin mengirim kode lewat email; Anda ketikkan kodenya. Setelah itu, tugas **Keep Expedia signed in** menjaga sesi tetap aktif setiap 20 menit.

Halaman yang sama mencantumkan setiap masa inap Expedia yang check-out pada tanggal pilihan Anda, beserta posisi uangnya: **To request**, **Requested**, **Refused by Expedia**, **Reconciled by Expedia**, **Paid by Expedia**, **Virtual card**, dan lainnya.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-states.webp" alt="Kartu Expedia Collect payments di Hotelier Tools: chip All 7, To request 2 (€224.08), Refused by Expedia 1, Check in Partner Central 1, Requested 1, Reconciled by Expedia 1 dan Cancelled 1, serta tujuh masa inap demo dengan jumlah, status, siapa yang meminta dan queue ID Expedia" caption="Setiap masa inap Expedia dengan posisi uangnya. Tidak ada ID reservasi yang perlu disalin: masa inap yang perlu diminta sudah ditandai." path="/credentials/expedia-extranet"}
::

### 2. Nyalakan permintaan harian

Di **Automatic Expedia payment requests** (`/credentials/expedia-extranet/automatic-requests`), tekan **Every day at 09:30**. Itu membuat tugas terjadwal **Request Expedia Collect payments**. Tugas dimulai dalam mode **Preview**: setiap eksekusi mencatat masa inap mana yang akan diminta tanpa mengirim apa pun, jadi Anda bisa mengeceknya beberapa pagi dulu. Jika daftarnya sudah pas, ubah **What a run does** ke **Request: ask Expedia to pay**.

Pengaturan bawaannya cocok untuk kebanyakan properti: meminta setelah check-out berumur 1 hari, melihat 30 hari ke belakang, dan mengirim paling banyak 20 masa inap per eksekusi. Anda juga bisa membatasi nominal per masa inap agar nominal yang luar biasa besar menunggu pemeriksaan manusia.

::screenshot{src="/images/blog/demo/en/expedia-collect-preview-run.webp" alt="Detail eksekusi tugas Request Expedia Collect payments, bertanda Success: Preview, nothing sent: 1 stay would be requested from Expedia (54.08 EUR). 2 stays Expedia refused or did not answer before are left for a person" caption="Dalam mode pratinjau, eksekusi tiap pagi mencatat apa yang akan diminta. Ubah ke Request setelah Anda percaya pada daftarnya." path="/credentials/expedia-extranet/automatic-requests"}
::

### 3. Atau minta saat tamu berangkat

Jika Anda sudah menjalankan pemeriksaan **When they leave**, pemeriksaan **Expedia Collect payment** di dalamnya bisa mengirim permintaan saat check-out. Keduanya boleh aktif bersamaan: satu masa inap hanya pernah diklaim satu kali.

::screenshot{src="/images/blog/demo/en/expedia-collect-checkout-check.webp" alt="Halaman pemeriksaan When they leave dengan pemeriksaan Expedia Collect payment, yang memperingatkan jumlah yang belum diminta dan, dengan perbaikannya aktif, meminta ke Expedia sekali per masa inap" caption="Pemeriksaan saat check-out bisa meminta ke Expedia untuk tiap masa inap begitu tamu berangkat." path="/automated-checks/moment/at_checkout"}
::

### 4. Lihat pengecualiannya saja

**Expedia payments** (`/automated-checks/expedia-payments`) menyimpan setiap permintaan: siapa yang meminta (manusia, tugas harian, pemeriksaan check-out, asisten, atau API), queue ID, dan jawaban Expedia. Hampir setiap hari tidak ada yang perlu dikerjakan. Saat Expedia menolak satu masa inap, misalnya karena nominalnya tidak cocok, item itu muncul di sini dengan alasannya dan tombol **Ask again**.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-history.webp" alt="Halaman riwayat Expedia payments dengan filter, chip Requested 12, Refused by Expedia 1 dan Check in Partner Central 1, tombol Ask again, serta daftar permintaan lengkap dengan siapa yang meminta dan jawaban Expedia" caption="Buku catatan setiap permintaan. Anda cukup membukanya untuk beberapa masa inap yang ditolak atau tidak dijawab Expedia." path="/automated-checks/expedia-payments"}
::

## Apa yang Anda dapatkan kembali

- **Waktu.** Tidak ada sesi mingguan di Partner Central, tidak ada ID yang disalin, tidak ada spreadsheet queue ID.
- **Uang yang seharusnya terlewat.** Masa inap yang belum diminta siapa pun tetap terlihat sebagai **To request**, alih-alih hangus diam-diam setelah 365 hari.
- **Arus kas lebih stabil.** Permintaan keluar setiap hari, sehingga pembayaran Expedia masuk tersebar sepanjang bulan, bukan menumpuk telat dalam satu kali transfer.
- **Ketenangan pikiran.** Setiap permintaan punya penanggung jawab, queue ID, dan jawaban yang bisa Anda tunjukkan ke akuntan.
- **Perhatian untuk tamu.** Resepsionis menghabiskan waktunya untuk kedatangan dan pesan tamu, bukan mengurus ekstranet.

## Apa yang tidak dilakukannya

Jujur tentang batasan lebih penting daripada janji:

- **Beta.** Fitur permintaan pembayaran Expedia dirilis pada November 2026.
- **Tidak pernah login sendiri.** Jika Expedia mengakhiri sesi, seseorang harus login lagi sebelum permintaan berikutnya bisa keluar.
- **Tidak pernah menagih kartu virtual.** Masa inap itu ditandai **Virtual card**; tagih di mesin EDC Anda.
- **Tidak pernah meminta ulang sendiri** untuk masa inap yang ditolak atau tidak dijawab Expedia. Seseorang memeriksa Partner Central lebih dulu, karena meminta dua kali bisa berarti dibayar dua kali.
- **Memakai pengguna Partner Central Anda sendiri.** Ketentuan mitra Expedia membatasi akses otomatis ke Partner Central, sehingga Hotelier Tools bertindak hanya sebagai pengguna yang Anda pakai untuk login, dan tidak ada yang dibagikan antarproperti.

## Expedia hanyalah satu bagian

Permintaan pembayaran adalah salah satu dari banyak pekerjaan yang diambil alih Hotelier Tools dari meja resepsionis hotel kecil atau hostel yang memakai Little Hotelier. Dashboard yang sama juga:

- **Memantau reservasi Expedia dan Booking.com** dan memperingatkan jika ada yang hilang dari Little Hotelier. Lihat [reservasi OTA yang tidak masuk ke Little Hotelier](/blog/ota-bookings-missing-little-hotelier).
- **Menghimpun pesan tamu Expedia** ke satu kotak masuk bersama WhatsApp, Booking.com, dan email. Lihat [pesan tamu Expedia](/blog/expedia-guest-messages).
- **Memeriksa setiap reservasi** di lima momen masa inap: kamar, pembayaran, identitas, dan alamat. Lihat [pemeriksaan otomatis](/blog/automated-checks-little-hotelier-reservations).
- **Menerbitkan faktur saat check-out** dan menyimpannya siap untuk akuntan Anda. Lihat [halaman Invoicing](/tools/bot/invoicing).
- **Menyusun balasan tamu dengan AI** yang Anda setujui sebelum dikirim. Lihat [halaman Guest inbox](/tools/bot/guest-inbox).

Daftar lengkapnya ada di [apa yang bisa dilakukan Hotelier Tools](/what-hotelier-tools-can-do). Dashboard gratis untuk setiap hotel sampai penagihan dimulai pada 10 Januari 2027.

::demo-cta{path="/credentials/expedia-extranet/automatic-requests"}
::

::callout{type="info" title="Tool independen"}
Hotelier Tools tidak berafiliasi dengan atau didukung oleh Expedia Group, SiteMinder, maupun Little Hotelier. Layanan ini terhubung memakai login Little Hotelier hotel Anda sendiri dan login Expedia Partner Central Anda sendiri.
::

## Ringkasan

- Uang Expedia Collect baru dibayarkan setelah Anda memintanya, masa inap demi masa inap.
- Hotelier Tools meminta ke Expedia setiap pagi untuk masa inap yang sudah check-out, tanpa ID reservasi yang perlu disalin.
- Tugas dimulai dalam pratinjau, tidak pernah meminta dua kali, tidak pernah menagih kartu virtual, dan tidak pernah login sendiri.
- Expedia tetap membayar sesuai ketentuannya sendiri, biasanya 30 hari setelah tiap permintaan; bedanya tidak ada permintaan yang terlambat atau terlupa.
- Anda hanya melihat beberapa masa inap yang ditolak Expedia, dan memakai sisa waktu Anda untuk melayani tamu.
