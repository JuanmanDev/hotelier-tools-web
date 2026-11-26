---
title: "Booking.com dan Little Hotelier: di mana koneksinya putus, dan bagaimana Hotelier Tools memeriksanya untuk Anda"
seoTitle: "Masalah Koneksi Booking.com & Little Hotelier (2026)"
description: "Pemesanan, pembatasan, pesan tamu, dan pembayaran mengalir antara Booking.com dan Little Hotelier. Di mana koneksi putus dan cara Hotelier Tools memeriksanya."
date: 2026-11-26
category: operations
tags: [booking.com, little hotelier, channel manager, sinkronisasi, overbooking, automated checks, operasional]
keywords: [koneksi booking.com little hotelier, sinkronisasi little hotelier booking.com, booking.com tidak sinkron little hotelier, masalah channel manager booking.com, masalah little hotelier booking.com, overbooking booking.com little hotelier, sinkronisasi ketersediaan booking.com hotel, pemeriksaan channel manager hotel]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/ota-missing-calendar-double-booked.webp
coverAlt: "Kalender di Hotelier Tools yang menampilkan kamar dipesan ganda karena reservasi Booking.com tidak sampai ke kalender Little Hotelier tepat waktu"
faq:
  - q: "Apa yang menghubungkan Booking.com dengan Little Hotelier?"
    a: "Little Hotelier berperan sebagai channel manager Anda. Reservasi masuk dari Booking.com, sementara ketersediaan, tarif, dan pembatasan dikirim ke sana. Pesan tamu dan pembayaran berjalan di jalurnya masing-masing, itulah sebabnya satu koneksi bisa berfungsi sementara yang lain gagal."
  - q: "Apa kegagalan koneksi yang paling sering terjadi?"
    a: "Pemesanan yang datang terlambat atau tidak datang sama sekali. Akibatnya kamar masih terjual di tempat lain, dan tanda pertamanya adalah pemesanan ganda atau tamu yang sudah berdiri di depan pintu. Periksa reservasi terhadap Booking.com pada hari yang sama saat reservasi dibuat."
  - q: "Bisakah Hotelier Tools memberi tahu saya saat pemesanan Booking.com hilang?"
    a: "Bisa. Automated checks dan peringatan pemesanan hilang membandingkan apa yang ditampilkan channel dengan apa yang ada di Little Hotelier, sehingga selisihnya ditandai dan tidak baru ditemukan saat check-in. Peringatan ini hanya sebaik jendela pemeriksaan yang Anda tetapkan, jadi tinjau setiap minggu."
  - q: "Apakah Hotelier Tools mengubah ketersediaan Booking.com saya?"
    a: "Pembatasan seperti stop sell, CTA, dan CTD diatur di Little Hotelier lalu sampai ke Booking.com melalui koneksi tersebut. Hotelier Tools dapat menampilkan kebijakan pembatasan dan apa yang dimiliki setiap channel, sehingga Anda bisa melihat saat keduanya berbeda. Periksa setiap perubahan otomatis sebelum Anda mengandalkannya."
  - q: "Apakah Hotelier Tools produk resmi Booking.com atau Little Hotelier?"
    a: "Bukan. Hotelier Tools adalah alat independen yang menggunakan login Little Hotelier Anda sendiri. Alat ini tidak berafiliasi dengan atau didukung oleh Booking.com maupun SiteMinder, dan tidak menggantikan koneksi channel."
---

Kebanyakan hotel menganggap Booking.com sebagai satu hal: sebuah halaman tempat pemesanan muncul. Kenyataannya, itu adalah sebuah rantai. Little Hotelier berada di tengah sebagai channel manager, dan empat aliran berbeda berjalan di sepanjang rantai itu: pemesanan yang masuk, ketersediaan dan tarif yang keluar, pesan tamu yang berjalan dua arah, dan uang yang bergerak sesuai jadwalnya sendiri. Setiap mata rantai bisa gagal tanpa peringatan, dan kegagalannya biasanya baru terlihat di meja resepsionis. Artikel ini menelusuri rantai tersebut, menunjukkan di mana ia putus, dan menjelaskan apa yang diperiksa Hotelier Tools agar Anda menemukan celahnya sebelum tamu.

Untuk kasus rinci pemesanan yang tidak pernah sampai, baca [Reservasi Booking.com atau Expedia tidak muncul di Little Hotelier](/blog/ota-bookings-missing-little-hotelier). Untuk aturan pembatasan, baca [CTA, CTD, minimum menginap, dan stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## Empat aliran

| Aliran | Arah | Apa yang bisa salah | Apa akibatnya bagi Anda |
|---|---|---|---|
| Pemesanan | Booking.com ke Little Hotelier | Reservasi terlambat, hilang, atau terduplikasi | Overbooking, tamu tanpa kamar, atau kamar terjual dua kali |
| Ketersediaan, tarif, pembatasan | Little Hotelier ke Booking.com | Stop sell atau tanggal tertutup tidak diperbarui, atau tarif yang berbeda | Penjualan yang tidak Anda inginkan, atau penjualan yang hilang |
| Pesan tamu | Dua arah, sering melalui extranet | Pesan terlihat terlambat atau dijawab di tempat yang salah | Tamu kecewa, pertanyaan check-in terlewat |
| Uang | Booking.com ke hotel, sesuai jadwalnya sendiri | Kartu ditolak atau biaya no-show tidak tertagih | Malam menginap tidak terbayar, waktu terbuang untuk menagih |

Setiap baris punya tanda peringatannya sendiri. Tabel ini adalah hal pertama yang perlu diperiksa saat ada yang terasa janggal.

## Di mana rantai ini putus dalam praktik

**Pemesanan datang terlambat.** Kamar masih dijual selama beberapa menit setelah tamu membayar. Jika channel lain memesannya dalam jeda itu, Anda mendapat pemesanan ganda. Solusinya adalah memeriksa pemesanan baru terhadap kalender pada hari yang sama, bukan di akhir pekan.

**Pembatasan tidak sampai ke channel.** Anda menutup sebuah tanggal di Little Hotelier, tetapi Booking.com tetap menjualnya. Atau sebaliknya: Anda membuka kembali satu malam dan channel tidak pernah menerimanya. Bagaimanapun, kalender dan channel tidak sepakat, dan hanya tamu yang menyadarinya.

**Dua sistem mengedit kamar yang sama.** Tarif diubah di extranet Booking.com, lalu diubah lagi di Little Hotelier. Yang tertulis terakhir yang menang, dan itu belum tentu yang Anda inginkan. Pilih satu tempat untuk mengedit harga dan pembatasan, dan perlakukan yang lain sebagai tampilan saja.

**Pesan tertahan di extranet.** Seorang tamu menulis di Booking.com tentang check-in larut malam. Tidak ada yang di resepsionis melihatnya, karena pesan itu berada di layar yang tidak dibuka oleh resepsionis. Pesan yang menunggu sehari menjadi keluhan.

**Kartu gagal, atau tamu tidak datang.** Pemesanan Booking.com dengan kartu tidak valid atau no-show memerlukan tindakan yang berbeda dari menginap biasa: penagihan, catatan, atau pembatalan, tergantung kebijakannya. [Kartu tidak valid atau no-show di Booking.com: apa yang harus dilakukan](/blog/booking-com-invalid-card-no-show) membahas langkah-langkahnya.

## Mengapa ini terus terjadi

Rantai ini punya empat pemilik: Booking.com, SiteMinder (yang menjalankan koneksi channel di balik Little Hotelier), Little Hotelier, dan Anda. Tidak satu pun melihat gambaran utuhnya, sehingga tidak ada yang mengawasi celahnya. Koneksi juga bekerja paling baik dengan ritme yang teratur. Jika kata sandi berubah, koneksi diotorisasi ulang, atau paket dijeda, aliran berhenti secara diam-diam.

::screenshot{src="/images/blog/demo/en/ota-missing-checks-issues.webp" alt="Daftar isu Automated checks di Hotelier Tools yang menandai pemesanan yang ada di satu channel tetapi hilang dari Little Hotelier" caption="Selisih antara channel dan Little Hotelier muncul sebagai isu, lengkap dengan reservasi dan nama channelnya, sehingga tidak baru ditemukan saat check-in." path="/automated-checks/issues"}
::

## Apa yang diperiksa Hotelier Tools untuk Anda

Hotelier Tools tidak menggantikan koneksi. Alat ini mengawasi hasil dari koneksi tersebut, dari tempat kedua:

- **Pemesanan hilang.** Pemeriksaan OTA membandingkan apa yang ditampilkan Booking.com dengan apa yang ada di Little Hotelier, dan memunculkan peringatan untuk setiap selisih. Lihat [panduan automated checks](/blog/automated-checks-little-hotelier-reservations).
- **Pemesanan ganda.** Pemeriksaan kalender menunjukkan di mana dua menginap bertumpukan pada satu kamar, sehingga Anda melihat benturannya pada hari yang sama.
- **Pembatasan.** Kebijakan pembatasan memungkinkan Anda melihat pengaturan stop sell, CTA, dan CTD, sehingga bisa dibandingkan dengan apa yang dimiliki setiap channel. Baca [panduan pembatasan](/blog/little-hotelier-cta-ctd-stop-sell) untuk cara kerja masing-masing.
- **Pesan.** Pesan Booking.com dibaca di kotak masuk yang sama dengan WhatsApp dan email, sehingga resepsionis melihatnya tanpa membuka extranet. Lihat [cara mengelola pesan tamu Booking.com](/blog/booking-com-guest-messages).
- **Uang.** Tampilan komisi menunjukkan apa yang ditahan Booking.com, sehingga nilai bersih yang Anda harapkan sama dengan yang Anda terima. Lihat [berapa komisi yang diambil Booking.com](/blog/booking-com-commission).

::screenshot{src="/images/blog/demo/en/ota-missing-calendar-double-booked.webp" alt="Kalender reservasi di Hotelier Tools dengan satu kamar tampil dua kali pada malam yang sama, ditandai sebagai pemesanan ganda" caption="Pemesanan ganda terlihat di kalender pada hari yang sama saat terjadi, bukan saat check-in." path="/reservations/calendar"}
::

## Rutinitas harian lima menit

1. **Buka daftar isu.** Selesaikan setiap isu OTA atau kalender dari 24 jam terakhir.
2. **Periksa pemesanan baru.** Pastikan setiap pemesanan dari Booking.com ada di Little Hotelier dengan tanggal dan kamar yang sama.
3. **Lirik kalender.** Cari kamar mana pun dengan dua pemesanan pada malam yang sama.
4. **Baca pesan Booking.com.** Balas, atau atur agar resepsionis menanganinya sebelum check-in berikutnya.
5. **Catat setiap error koneksi.** Gagal masuk atau koneksi yang dijeda diteruskan ke pemilik akun pada hari yang sama.

## Yang sebaiknya tidak dilakukan

- Jangan mengedit harga atau pembatasan yang sama di dua tempat.
- Jangan menganggap channel benar hanya karena terlihat meyakinkan; periksa kalender.
- Jangan membatalkan pemesanan Booking.com untuk memperbaiki masalah sinkronisasi sebelum Anda memastikan itu duplikat.
- Jangan berbagi login agar koneksi lebih mudah diperbaiki. Gunakan login dan peran Team seperti yang dijelaskan di [peran dan izin tim](/blog/team-roles-permissions-little-hotelier).

## Ringkasan

- Tautan Booking.com adalah empat aliran, bukan satu: pemesanan, pembatasan, pesan, dan uang.
- Setiap aliran bisa gagal secara diam-diam, dan tanda pertamanya biasanya muncul di meja resepsionis.
- Little Hotelier tetap menjadi channel manager; Hotelier Tools memeriksa hasilnya dari tempat kedua.
- Rutinitas harian lima menit menangkap sebagian besar celah sebelum tamu tiba.

Panduan terkait: [pemesanan OTA yang hilang](/blog/ota-bookings-missing-little-hotelier), [pembatasan dan stop sell](/blog/little-hotelier-cta-ctd-stop-sell), dan [automated checks](/blog/automated-checks-little-hotelier-reservations).
