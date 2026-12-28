---
title: "Cara mengunduh semua faktur Little Hotelier sekaligus, dan membuat faktur sebulan penuh dalam sekali jalan"
seoTitle: "Unduh semua faktur Little Hotelier sekaligus"
description: "Buat faktur Little Hotelier sebulan penuh sekaligus tanpa email ke tamu, periksa kesalahannya, lalu kirim faktur kuartalan ke akuntan dalam file ZIP."
date: 2026-10-03
updated: 2026-12-28
category: invoicing
tags: [faktur, akuntansi, little hotelier, pajak kuartalan, zip]
keywords: [unduh semua faktur little hotelier, laporan faktur little hotelier, ekspor faktur little hotelier, faktur little hotelier, tagihan little hotelier, buat semua faktur hotel sebulan, faktur hotel kuartalan untuk akuntan]
feature: invoicing
demoPath: /invoices
cover: /images/blog/demo/en/invoices-by-quarter.webp
coverAlt: "Halaman Faktur di Hotelier Tools dengan total 66 faktur, Q4 dan Q3 2026 yang masing-masing memiliki tombol Pratinjau CSV dan ZIP, serta September 2026 yang terbuka sebagai tabel berisi nomor faktur, nama tamu, ID pajak, tanggal check-out, dan total"
featured: true
faq:
  - q: "Bisakah Little Hotelier mengunduh semua faktur saya sebagai PDF sekaligus?"
    a: "Bisa, untuk faktur yang sudah ada. Buka Front Desk > Reports > Invoices, filter tanggalnya, tekan Download invoice PDFs lalu Download zip. Little Hotelier akan meminta Anda mengonfirmasi dengan autentikasi multifaktor terlebih dahulu."
  - q: "Jika saya membuat faktur untuk satu bulan penuh, apakah tamu menerima email?"
    a: "Tidak. Membuat faktur berdasarkan tanggal di Hotelier Tools hanya membuat dan mengarsipkan faktur, tanpa mengirim apa pun ke siapa pun. Tombol Terbitkan faktur di halaman Kesalahan berbeda: tombol itu memang mengirim faktur lewat email ke tamu."
  - q: "Bisakah saya mengunduh ZIP hanya untuk satu bulan?"
    a: "Di Hotelier Tools, file ZIP dibuat per kuartal berdasarkan tanggal check-out. Untuk satu bulan saja, Anda bisa mengunduh faktur satu per satu dari bulan tersebut, atau menggunakan laporan Invoices di Little Hotelier dengan tanggal yang tepat, yang mencakup faktur yang sudah ada."
  - q: "Apakah Hotelier Tools akan mengubah nomor faktur atau template saya?"
    a: "Tidak. Hotelier Tools meminta Little Hotelier membuat setiap faktur, jadi dokumennya tetap dokumen asli Little Hotelier, dengan penomoran, logo, dan tata letak Anda dari Customize invoices."
  - q: "Apa yang terjadi dengan faktur yang dibatalkan dalam hasil ekspor saya?"
    a: "Di Little Hotelier, faktur final yang dibatalkan pindah ke Older invoices dengan status Cancelled, dan datanya tetap muncul dalam hasil ekspor. Beri tahu akuntan Anda agar pendapatan tidak dihitung dua kali."
  - q: "Bisakah saya mencoba Hotelier Tools tanpa membayar?"
    a: "Bisa. Anda mulai gratis tanpa perlu kartu. Jika hanya ingin melihat-lihat dulu, demo terbuka bisa dipakai tanpa mendaftar dan menggunakan data contoh."
---

Jika hotel kecil, guesthouse, atau B&B Anda menggunakan Little Hotelier, Anda bisa mengunduh setiap faktur yang **sudah ada** dalam satu file ZIP: buka **Front Desk > Reports > Invoices**, filter tanggalnya, lalu tekan **Download invoice PDFs**. Faktur yang belum pernah dibuat tidak ada di dalam ZIP tersebut, dan untuk itulah bagian kedua panduan ini ditulis: membuat faktur satu bulan penuh dalam sekali jalan, tanpa mengirim email ke satu pun tamu, lalu mengirimkan satu kuartal ke akuntan Anda.

Masalah ini biasanya muncul pada tanggal 4 bulan berikutnya. Resepsionis sudah menyelesaikan semua check-out, tetapi faktur hanya dibuat saat tamu memintanya. Akuntan Anda meminta semuanya. Dan membuka empat puluh reservasi untuk membuat empat puluh faktur jelas bukan cara yang menyenangkan untuk memulai hari Senin.

## Cara mengunduh faktur yang sudah ada di Little Hotelier

Per Desember 2026, pusat bantuan Little Hotelier menjelaskan tiga cara untuk mengeluarkan faktur. Cara mana yang Anda perlukan tergantung pada apa yang diminta akuntan Anda.

| Metode | Yang Anda dapatkan | Catatannya |
|---|---|---|
| Laporan Invoice | File ZIP berisi PDF faktur, atau daftar CSV | Hanya faktur yang sudah ada |
| Laporan Accounting | File CSV untuk diimpor ke software akuntansi | Hanya faktur yang ditandai final |
| Per reservasi, satu per satu | Satu PDF (Print atau Save as PDF) | Lambat untuk satu bulan penuh |

### Laporan Invoice (PDF dalam satu ZIP)

1. Buka **My Apps > Front Desk > Reports** lalu klik **Invoices**.
2. Pilih rentang tanggal. Perhatikan tanggal mana yang dimaksud filter: halaman bantuan menyebut **Reservation date** untuk laporan dan **Stay date** untuk mengunduh PDF, dan keduanya tidak menghasilkan daftar yang sama.
3. Jika mau, filter berdasarkan **Invoice status** dan **Payment status**, lalu klik **Apply**.
4. Klik **Download invoice PDFs**, lalu **Download zip**.
5. Konfirmasi permintaan autentikasi multifaktor. File ZIP akan terunduh.

Tombol **Export** pada laporan yang sama memberi Anda file CSV. Sumber: [Cara menjalankan laporan Invoice](https://helpcentre.littlehotelier.com/en/articles/14390555-how-to-run-an-invoice-report).

Jika semua faktur Anda sudah dibuat, Anda tidak perlu hal lain. Sungguh: inilah jalan tercepat.

### Laporan Accounting dan reservasi tunggal

Di **My Apps > Front Desk > Reports > Accounting**, Anda memilih tanggal—yang di sini berarti tanggal pembuatan faktur—lalu menekan **Export**. Anda mendapat file CSV berisi kontak, nomor faktur, tanggal, jumlah, dan kode pajak. Hanya faktur yang **ditandai final** yang disertakan, dan Anda mengimpor filenya sendiri secara manual ([pusat bantuan](https://helpcentre.littlehotelier.com/en/articles/8672956-accounting-export-invoices-marked-as-final)).

Untuk satu faktur saja, buka reservasinya, klik **Print**, pilih **Invoice**, lalu pilih **Save as PDF** ([pusat bantuan](https://helpcentre.littlehotelier.com/en/articles/8673812-generate-print-and-email-a-guest-invoice)). Jika Anda sering melakukannya, skrip gratis [Extra Invoice Print Button](/tools/ui/extra-invoice-print-button) menambahkan tautan cetak langsung pada reservasi.

### Yang tidak dilakukan fitur ekspor

- **Tidak membuat faktur yang belum ada.** Pusat bantuan menjelaskan pembuatannya satu per satu (tab **Invoices** > **Generate invoice**). Masa inap yang tidak pernah diklik siapa pun tidak masuk ke ZIP, dan ZIP tidak akan memberi tahu Anda.
- **Tidak mencegah duplikat.** Setiap permintaan pembuatan faktur menciptakan dokumen baru di Little Hotelier. Jika dua orang membuat faktur untuk masa inap yang sama, akuntan Anda menerima dua faktur padahal seharusnya hanya satu.
- **Tidak mencegah faktur terlalu awal.** Faktur yang diterbitkan sebelum check-out langsung tidak akurat begitu ada biaya tambahan yang dimasukkan. Memperbaikinya membutuhkan dokumen lain: di Spanyol, disebut *factura rectificativa* (faktur koreksi).

## Cara membuat faktur sebulan penuh dalam sekali jalan

Hotelier Tools adalah dasbor yang terhubung ke Little Hotelier dengan login Anda sendiri. Halaman **Unduh faktur** (`/invoices`) membaca reservasi pada rentang tanggal tertentu dan meminta Little Hotelier membuatkan faktur untuk setiap masa inap yang memenuhi syarat. Masa inap yang sudah memiliki faktur tidak diterbitkan ulang: PDF-nya cukup diarsipkan.

Jika Anda belum punya akun, daftar dulu lalu hubungkan Little Hotelier di halaman **Kredensial**. Setelah itu ikuti langkah-langkah berikut.

### 1. Pilih tanggal

1. Buka **Unduh faktur** di menu dan tekan **Buat faktur**.
2. Di bawah **Tanggal**, tekan **Bulan lalu**. Jika tidak diubah, formulir akan menyarankan bulan berjalan sampai hari ini.
3. Di bawah **Jenis tanggal**, biarkan pada **Tanggal check-out**. Dengan begitu, masa inap dari 30 Desember sampai 2 Januari masuk ke bulan Januari.
4. Di bawah **Bahasa faktur**, periksa bahasa yang akan dipakai. Pilihannya dijelaskan di bawah.

### 2. Periksa ketentuannya

Luangkan waktu di bagian ini, karena beberapa kotak centang menulis perubahan ke Little Hotelier. Ini bukan laporan yang hanya membaca data.

| Kotak centang | Status awal | Artinya bagi Anda |
|---|---|---|
| **Check-out otomatis reservasi tertunda** | Dicentang | Jika tamu masih berstatus “checked-in” dan tanggal check-out-nya sudah tiba, aplikasi akan melakukan check-out untuk mereka di Little Hotelier |
| **Tandai pemesanan Expedia/OTA prabayar sebagai lunas** | Dicentang | Mencatat pembayaran pada reservasi yang sudah ditagih oleh situs pemesanan (OTA) |
| **Perbaiki selisih pembulatan sen** | Mengikuti pengaturan Anda | Menutup saldo beberapa sen yang tersisa akibat pembulatan |
| **Wajib ID dokumen (NIF/paspor)** | Dicentang | Masa inap tanpa nomor identitas tidak dibuatkan faktur dan masuk ke **Kesalahan**. NIF adalah nomor pajak Spanyol |
| **Buat ulang faktur yang sudah ada** | Tidak dicentang | Biarkan saja: jika dicentang, sistem membuat faktur baru dengan nomor baru |
| **HANYA EKSPOR: unduh CSV reservasi** | Tidak dicentang | Biarkan saja: jika aktif, tidak ada faktur yang dibuat sama sekali |

Jika Anda lebih suka melakukan check-out atau mencatat pembayaran dari situs pemesanan sendiri, hapus centang pada dua kotak tersebut sebelum mulai. Kotak lain yang tidak ada di tabel ini bisa dibiarkan seperti semula.

Kotak dokumen adalah yang paling sering mengejutkan pengguna. Faktur untuk tamu perorangan bisa diterbitkan atas nama mereka tanpa nomor identitas, tetapi formulir dimulai dalam mode ketat. Jika banyak tamu perorangan Anda tidak memiliki data DNI (kartu identitas Spanyol) atau nomor identitas lain, dan akuntan Anda setuju, hapus centangnya. Faktur perusahaan tanpa CIF (nomor pajak perusahaan di Spanyol) atau tanpa alamat pajak terdaftar tidak pernah diterbitkan.

### 3. Tekan Mulai pembuatan

Anda boleh menutup jendela: proses tetap berjalan dan halaman akan menampilkan kemajuannya. Hanya satu proses yang bisa berjalan pada satu waktu per akun, jadi mengklik kedua kali karena tidak sabar tidak membantu apa-apa.

Saat selesai, Anda akan melihat kartu **Pembuatan terakhir**, lengkap dengan faktur yang berhasil dibuat dan tautan **Lihat semua kesalahan**.

### Yang tidak dilakukan proses ini

- **Tidak mengirim email ke tamu.** Tidak satu pun. Proses ini hanya membuat faktur dan mengarsipkannya. Jika Anda ingin setiap tamu menerima fakturnya, baca [cara mengirim faktur saat check-out](/blog/send-invoice-to-guest-at-checkout). Untuk satu tamu saja, buka reservasinya dan gunakan **Kirim ulang**: tombol ini mengirim faktur yang sama, tanpa nomor baru.
- **Tidak membuat faktur untuk masa inap yang tidak pernah di-check-in.** Jika tamu menginap di tempat Anda tetapi reservasinya masih berstatus “confirmed”, maka akan muncul sebagai “Belum check-out”. Agar tidak terulang, baca [apa yang harus dilakukan jika check-in terlupa](/blog/forgotten-check-in-little-hotelier).
- **Tidak membuat faktur untuk check-out di masa mendatang, pembatalan, atau no-show.**
- **Tidak memverifikasi nomor pajak ke kantor pajak Spanyol.** Sistem hanya memeriksa apakah formatnya terlihat benar.
- **Tidak mengubah template Anda.** Penomoran, logo, dan tata letak **Customize invoices** tetap milik Little Hotelier.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan atau didukung oleh SiteMinder maupun Little Hotelier. Aplikasi ini terhubung menggunakan login Little Hotelier milik hotel Anda sendiri.
::

## Daftar kesalahan: apa yang gagal dan apa yang harus dilakukan

Semua yang gagal dibuatkan faktur masuk ke **Kesalahan** (`/invoices/errors`), satu baris per reservasi lengkap dengan alasannya. Halaman terbuka pada kuartal berjalan. Pada minggu-minggu pertama kuartal baru, halaman menampilkan kuartal sebelumnya, yaitu kuartal yang sedang Anda tutup.

::screenshot{src="/images/blog/demo/en/invoice-failures.webp" alt="Halaman Kesalahan & masalah untuk 1 Juli hingga 30 September 2026 dengan tombol Salin CSV, filter jenis masalah seperti DNI tidak ada, Pembayaran tertunda, Belum check-out, dan Unduhan gagal, serta tabel reservasi berisi ID faktur, tanggal menginap, total, label masalah, alasan (dalam bahasa Spanyol pada data demo ini), dan tindakan" caption="Setiap reservasi yang bermasalah, lengkap dengan alasan dan tindakannya. Alasan pada demo ini berbahasa Spanyol." path="/invoices/errors"}
::

### Contoh: Desember di Hostal Los Tilos

Guesthouse ini fiktif, begitu pula para tamunya. Pada 4 Januari, Clara menjalankan **Bulan lalu**. Berikut lima dari masa inap tersebut:

| Masa inap | Yang dilihat Clara | Yang dilakukannya |
|---|---|---|
| Marta Ruiz, check-out tanggal 3, €142,00 | Faktur dibuat | Tidak perlu apa-apa |
| Noah Nilsson, check-out tanggal 9, €96,00 | **DNI tidak ada** (tidak ada nomor identitas) | Meminta dokumen tamu dan menambahkannya ke reservasi |
| Talleres Ficticios, S.L., check-out tanggal 15, €310,00 | **DNI tidak ada** | Meminta CIF dan alamat pajak terdaftar perusahaan |
| Camila Berg, check-out tanggal 20, €188,00 | **Belum check-out** | Tidak ada yang menandai kedatangannya: memperbaiki reservasi di Little Hotelier |
| Onur Marino, check-out tanggal 28, €254,00 | **Pembayaran tertunda** sebesar €68,00 | Mengecek apakah sudah dibayar tunai tetapi belum dicatat |

Yang terakhir punya catatan khusus. Masa inap yang sudah check-out tetapi masih ada sisa tagihan bisa muncul di **Kesalahan** sekaligus tetap memiliki faktur. Jadi jangan memaksa jumlah “faktur dibuat ditambah kesalahan” sama dengan jumlah masa inap. Tidak selalu cocok, dan Anda tidak salah hitung.

### Urutan kerja yang efektif

1. **Perbaiki datanya di Little Hotelier**: dokumen, pembayaran, atau status check-out.
2. **Tekan Buat faktur lagi dengan tanggal yang sama.** Masa inap yang sudah dibuatkan faktur tidak akan diduplikasi.
3. **Periksa Kesalahan sekali lagi** dan sisakan hanya yang memang tidak mendapat faktur, seperti pembatalan.

Tombol-tombol di halaman ini membantu, tetapi masing-masing punya fungsi berbeda.

- **Periksa apakah sudah teratasi** membaca ulang reservasi dan menutup baris tersebut jika datanya kini sudah lengkap. Jangan jadikan klik ini langkah terakhir Anda: melengkapi data tidak otomatis membuat faktur. Pada baris “Belum check-out” yang tanggalnya sudah lewat, tombol ini juga bisa melakukan check-out tamu di Little Hotelier.
- **Tandai terselesaikan** hanyalah penanda untuk Anda sendiri. Tombol ini juga tidak membuat faktur.
- **Perbaiki sen** menutup selisih pembulatan.
- **Salin CSV** memberi Anda daftar untuk dibagikan ke rekan kerja.

::callout{type="warning" title="Terbitkan faktur mengirim email ke tamu"}
Tombol ikon petir, **Terbitkan faktur**, membuat faktur untuk reservasi tersebut dan mengirimkannya lewat email ke tamu. Gunakan hanya jika itu memang yang Anda inginkan. Untuk merampungkan bulan tanpa mengirim email, kembali ke **Buat faktur**.
::

## Cara mengunduh satu kuartal dalam satu ZIP beserta ringkasan CSV

Faktur Anda tampil dikelompokkan berdasarkan kuartal dan bulan. Tombol **ZIP** ada di tingkat kuartal, bukan bulan.

1. Tekan **Pratinjau CSV** dan periksa ringkasannya: nomor faktur, tanggal check-out, total, NIF, reservasi, dan nama.
2. Cari celah atau duplikasi pada nomor faktur.
3. Tekan **ZIP**. Di dalamnya ada semua PDF dan ringkasan yang sama dalam format CSV. Jika Excel membukanya dalam satu kolom saja, impor file tersebut lalu pilih tab sebagai pemisah.
4. Hitung jumlahnya: jumlah PDF harus sama dengan jumlah baris di CSV. Jika ada PDF yang tidak terbaca, file itu tidak ikut masuk ke ZIP, dan tidak ada peringatan apa pun. Unduh faktur tersebut dari bulannya menggunakan **Unduh faktur**.

::screenshot{src="/images/blog/demo/en/invoices-quarter-zip-downloaded.webp" alt="Halaman Faktur yang dikelompokkan per kuartal, dengan tombol Pratinjau CSV dan ZIP pada Q4 dan Q3 2026, tabel faktur September 2026 yang terbuka, serta pemberitahuan bahwa paket faktur untuk Q3 2026 telah diunduh" caption="Setiap kuartal memiliki ZIP PDF dan ringkasan CSV sendiri. Satu klik pada ZIP mengunduh seluruh kuartal." path="/invoices"}
::

Dua detail yang menghemat banyak telepon:

- **Tanggal check-out menentukan kuartalnya**, bukan tanggal penerbitan. Jika Anda menerbitkan faktur Desember pada bulan Januari, faktur itu tetap masuk ke Q4 2026. Tanyakan kepada akuntan Anda apakah bagi mereka tanggal faktur yang menjadi patokan.
- **Hanya faktur yang terarsip di Hotelier Tools yang masuk.** Jika sebuah masa inap dibuatkan faktur secara manual di Little Hotelier dan tidak pernah melewati proses pembuatan, faktur itu tidak ada di sini. Menjalankan pembuatan untuk satu bulan penuh akan mengarsipkan faktur tersebut juga, kecuali yang tertahan di **Kesalahan** karena nomor identitasnya kosong.

Bagaimana jika hanya butuh satu bulan? Buka bulan tersebut di dalam kuartalnya lalu unduh tiap PDF dengan **Unduh faktur**. Jika jumlahnya banyak, gunakan laporan **Invoices** di Little Hotelier: begitu faktur-fakturnya sudah dibuat, ZIP dari sana akan menyertakannya.

::demo-cta{path="/invoices"}
::

## Yang perlu dikirim ke akuntan Anda setiap kuartal

Tidak ada tombol yang mengirim faktur langsung ke akuntan Anda. Anda mengunduh ZIP-nya dan mengirimkannya sendiri, sehingga Anda sempat memeriksanya lebih dulu. Rutinitas ini mencegah banyak pertanyaan susulan:

1. **Buat faktur tiap bulan di awal bulan berikutnya**, saat semua check-out sudah selesai. Tiga pemeriksaan singkat jauh lebih mudah daripada satu pemeriksaan panjang.
2. **Kosongkan Kesalahan** hingga yang tersisa hanya masa inap yang memang tidak mendapat faktur.
3. **Unduh ZIP** lalu bandingkan jumlah PDF dengan CSV.
4. **Sebutkan faktur yang dibatalkan.** Di Little Hotelier, faktur final yang dibatalkan pindah ke **Older invoices** dengan status Cancelled, dan datanya tetap muncul di hasil ekspor ([pusat bantuan](https://helpcentre.littlehotelier.com/en/articles/8672961-mark-reservation-invoices-as-final)).
5. **Tulis tiga baris catatan** tentang hal-hal yang tidak terlihat di dalam file.

Clara, di guesthouse fiktif kita, menulis seperti ini:

> Halo Andrés, saya lampirkan faktur yang diterbitkan untuk Q4, dikelompokkan berdasarkan tanggal check-out, beserta ringkasan CSV-nya. Ada satu faktur yang dibatalkan dan diganti, untuk check-out tanggal 12 November. Talleres Ficticios masih tertunda karena mereka belum mengirimkan CIF.

Bagi hotel di Spanyol, paket ini menjadi bahan pelaporan IVA (PPN Spanyol) kuartalan, [modelo 303](https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml). File CSV hanya memuat total tanpa rincian PPN, jadi fungsinya sebagai indeks, bukan buku besar PPN. Jika Anda menggunakan VeriFactu (sistem faktur terverifikasi di Spanyol), Little Hotelier menandai faktur sebagai final dengan mengirimkannya ke AEAT, otoritas pajak Spanyol ([pusat bantuan](https://helpcentre.littlehotelier.com/en/articles/15220249-mark-an-invoice-as-final-spain-with-verifactu)). Hotelier Tools tidak memiliki fitur VeriFactu sendiri, sehingga langkah tersebut tetap dilakukan di Little Hotelier. Di negara lain yang mewajibkan e-faktur, perlakukan ZIP ini sebagai salinan arsip Anda dan pastikan aturannya bersama akuntan Anda.

Akuntan Anda juga akan membutuhkan sisi satunya: laundry, listrik, komisi situs pemesanan. Untuk itulah ada [halaman faktur masuk](/blog/supplier-invoices-by-email). Dan jika mereka meminta data reservasi, lihat [cara mengekspor reservasi ke Excel](/blog/export-little-hotelier-reservations-excel).

## Bahasa apa yang akan dipakai pada faktur?

Preferensi Anda disimpan di **Pengaturan > Faktur** (`/settings/invoices`):

- **Sesuai negara tamu**: setiap faktur menggunakan bahasa negara yang tertera pada alamat tamu. Jika negaranya kosong atau tidak dikenali, bahasa cadangan Anda yang akan dipakai.
- **Selalu bahasa yang sama**: semua faktur menggunakan bahasa yang sama, siapa pun tamunya.

Pilih **Bahasa cadangan** lalu tekan **Simpan perubahan**. Batas untuk perbaikan sen juga ada di halaman yang sama.

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.

## Ringkasan

- **Invoice report** di Little Hotelier menggabungkan faktur yang sudah ada ke dalam satu ZIP. Jika semuanya sudah dibuat, itulah jalan tercepat.
- Untuk membuat faktur yang belum ada selama satu bulan, buka **Unduh faktur**, tekan **Buat faktur**, pilih **Bulan lalu**, lalu periksa ketentuannya.
- Proses ini tidak mengirim email ke tamu. Tombol **Terbitkan faktur** di halaman Kesalahan yang mengirim email.
- Perbaiki datanya, jalankan pembuatan untuk tanggal yang sama lagi, lalu periksa kembali **Kesalahan**. Masa inap yang sudah dibuatkan faktur tidak akan diduplikasi.
- File ZIP dibuat per kuartal berdasarkan tanggal check-out. Bandingkan PDF dengan CSV sebelum Anda mengirimkannya.
- Agar faktur tidak menumpuk, [kirim setiap faktur saat check-out](/blog/send-invoice-to-guest-at-checkout) atau baca [cara mengurangi pekerjaan administrasi di hotel kecil](/blog/less-paperwork-small-hotel-guide). Semua kemampuan fitur ini ada di [halaman Faktur](/tools/bot/invoicing).
