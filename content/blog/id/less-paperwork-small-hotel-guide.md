---
title: "Kurangi administrasi, fokus ke hotel: panduan untuk hotel kecil pengguna Little Hotelier"
seoTitle: "Kurangi administrasi hotel kecil dengan Little Hotelier"
description: "Sehari dan sebulan di penginapan dengan Little Hotelier: kedatangan, email, harga, faktur, survei INE Spanyol, plus rencana 7 hari mengurangi administrasi."
date: 2026-12-28
category: tips
tags: [administrasi, hotel kecil, penginapan, resepsionis, faktur, ine, little hotelier]
keywords: [kurangi administrasi hotel, administrasi hotel kecil, cara mengelola penginapan kecil, otomatisasi tugas hotel kecil, administrasi resepsionis hotel, panduan little hotelier]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-housekeeping.webp
coverAlt: "Daftar harian Hotelier Tools, tab Housekeeping: setiap kamar, yang perlu dikerjakan, dan tamu yang check-out, datang, atau menginap. Data demo fiktif"
faq:
  - q: "Dari mana saya mulai mengurangi administrasi di hotel kecil?"
    a: "Tandai setiap check-in sebelum Anda menutup resepsionis. Ini gratis, dilakukan langsung di Little Hotelier, dan check-out otomatis, faktur saat check-out, serta survei tingkat hunian INE di Spanyol semuanya bergantung pada langkah ini."
  - q: "Apakah saya harus meninggalkan Little Hotelier untuk memakai Hotelier Tools?"
    a: "Tidak. Reservasi, tarif, dan faktur Anda tetap berada di Little Hotelier. Hotelier Tools membaca data yang ada di sana. Program ini hanya menulis ke Little Hotelier saat Anda memintanya, saat tugas yang Anda aktifkan jatuh tempo, atau saat tamu mengisi formulir yang Anda kirimkan."
  - q: "Apa yang langsung berjalan otomatis begitu saya menghubungkan Little Hotelier?"
    a: "Beberapa tugas yang tidak mengubah apa pun di Little Hotelier. Dua yang paling terasa adalah pemeriksaan Sebelum tamu tiba, yang memberi tahu tim Anda, dan pemeriksaan daftar tunggu, yang memberi tahu orang yang menanyakan tanggal tertentu saat kamar kembali tersedia. Check-out otomatis, faktur saat check-out, pengingat pembayaran, dan autopilot harga dalam keadaan nonaktif sejak awal."
  - q: "Apakah saya membutuhkan kecerdasan buatan (AI)?"
    a: "Tidak. Daftar, pemeriksaan, faktur, daftar tunggu, dan laporan INE berjalan berdasarkan aturan baku. AI bersifat opsional: Anda bisa menggunakannya untuk bertanya dalam bahasa sehari-hari, menerjemahkan teks, atau menyiapkan draf."
  - q: "Apakah ini tetap berguna jika hotel saya tidak berada di Spanyol?"
    a: "Ya, kecuali dua bagian. Survei tingkat hunian INE dan laporan tamu SES.Hospedajes ke kepolisian adalah kewajiban khusus hotel di Spanyol. Selebihnya berfungsi untuk hotel mana pun yang menggunakan Little Hotelier."
---

Untuk mengurangi pekerjaan administrasi di hotel kecil yang memakai Little Hotelier, catat setiap detail satu kali dan tepat waktu: check-in, kamar, dokumen identitas, nama perusahaan, dan provinsi. Panduan ini mengikuti satu hostal (penginapan kecil di Spanyol) sepanjang satu hari dan satu bulan, lalu menunjukkan di tiap langkah apa yang Anda lakukan di Little Hotelier, apa yang bisa diambil alih oleh Hotelier Tools, dan di mana panduan lengkapnya.

Hostal Siete Gatos (“Tujuh Kucing”) adalah tempat fiktif, begitu pula para tamunya. Penginapan ini punya dua belas kamar, seorang pemilik bernama Pilar, dan resepsionis sore bernama Rubén. Kucing, sejauh ini, tidak ada.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan maupun didukung oleh SiteMinder atau Little Hotelier. Program ini terhubung menggunakan login Little Hotelier milik hotel Anda sendiri.
::

## Ke mana habisnya waktu di hotel kecil?

Hampir tidak pernah karena satu pekerjaan besar. Waktu habis untuk mencari lagi dan lagi detail yang lupa dicatat. Berikut yang terhenti di Hotelier Tools saat sebuah detail tidak ada di Little Hotelier:

| Yang kurang dari reservasi | Yang terhenti belakangan |
|---|---|
| **Check-in** | Check-out otomatis melewatinya, faktur saat check-out tidak terkirim, dan di Spanyol laporan INE (survei tingkat hunian badan statistik) belum siap |
| **Kamar** | Kedatangan itu tidak muncul di daftar housekeeping |
| **Pembayaran** | Check-out otomatis membiarkannya ditangani secara manual |
| **Dokumen identitas** | Check-out otomatis juga tidak menutupnya, dan saat pembuatan faktur akhir bulan ia masuk ke **Kesalahan** |
| **CIF (nomor pajak Spanyol) atau alamat perusahaan** | Faktur perusahaan tidak diterbitkan |
| **Negara atau provinsi** | Laporan INE tertunda |

Kami tidak akan memberi tahu berapa jam yang akan Anda hemat, karena kami belum mengukurnya. Ukurlah sendiri: selama seminggu, buat satu coretan di selembar kertas setiap kali Anda membuka reservasi untuk mencari sesuatu yang sebenarnya sudah pernah Anda tanyakan.

## Sebelum tamu tiba: kamar dan sisa tagihan

Jumat, 12 Februari 2027, pukul 09.20. Pilar membuka emailnya sambil menikmati kopi pertama.

**Secara manual**, Anda membuka **Front Desk > Reservations** di Little Hotelier, memfilter berdasarkan tanggal check-in, lalu mencari kekosongan di kolom **Room** dan **Outstanding**. Cara ini berhasil, asalkan ada yang ingat melakukannya setiap hari.

**Dengan Hotelier Tools**, pemeriksaan **Sebelum tamu tiba** mengecek kedatangan untuk 7 hari ke depan setiap pagi dan hanya mengirim email jika ada hal baru atau perubahan. Tugas ini dibuat otomatis saat Anda menghubungkan Little Hotelier, jika Anda belum memiliki pemeriksaan lain. Pastikan di **Pemeriksaan otomatis** (`/automated-checks`, beta).

Belum ada? Aktifkan dengan **Simpan dan aktifkan tugas**, tetapi periksa dulu sakelar-sakelarnya. Jika Anda membuatnya sendiri, **Sesuaikan sen otomatis** dan **Catat pembayaran di muka OTA pada tahap ini** aktif secara bawaan, dan keduanya menulis ke Little Hotelier. (OTA adalah agen perjalanan online, seperti Booking.com.)

Email hari ini memuat dua peringatan:

- Keluarga Duarte memesan semalam, tiba hari ini, dan belum mendapat kamar.
- Ana Ferrer, yang memesan lewat situs web hostal, tiba Jumat tanggal 19 dan masih memiliki sisa tagihan €116,00.

Peringatan sisa tagihan tidak mencakup reservasi yang Anda masukkan manual di Little Hotelier: periksa sendiri reservasi tersebut.

Pilar menetapkan kamar di Little Hotelier lalu menekan **Verifikasi** di bawah **Masalah**. Untuk kasus seperti Ana, tersedia **Pengingat pembayaran**, yang mengirim pesan ke tamu pada hari-hari yang Anda tentukan. Fitur ini nonaktif secara bawaan, dan **Pratinjau hari ini** menampilkan siapa saja yang akan dikirimi pesan tanpa benar-benar mengirim apa pun.

Baca selengkapnya di [8 masalah yang perlu dicegah sebelum tamu tiba](/blog/hotel-front-desk-checklist-automation) dan [tautan serta pengingat pembayaran](/blog/little-hotelier-payment-links).

### Bagaimana dengan data tamu?

Data tersebut bisa tiba lebih dulu daripada koper mereka. Dengan [check-in online](/blog/online-check-in-links-little-hotelier) (alpha, nonaktif secara bawaan), tamu mengisi data seluruh rombongan dari ponselnya. Jika Anda sudah melakukannya lewat Little Hotelier atau Chekin, jangan aktifkan satu lagi: dua formulir justru menambah administrasi, bukan menguranginya.

## Email dan pesan: apakah mereka punya reservasi?

Pukul 12.30. Empat email belum dibaca dan empat pekerjaan berbeda:

| Isinya | Punya reservasi? | Yang dilakukan Pilar |
|---|---|---|
| Javier Olmo meminta faktur atas nama perusahaannya | Ya, tiba hari ini | Mengirimkan formulir data faktur |
| Sepasang tamu menanyakan bulan Mei | Tidak | Membalas dengan harga dan tautan pemesanan |
| Irene Soler menanyakan apakah ada lift | Ya, tiba hari ini | Membalas dan mencatat untuk memeriksa deskripsi properti |
| Seseorang menuntut pengembalian dana dan mengirim tautan | Tidak | Tidak mengklik apa pun dan mengeceknya secara terpisah |

Pertanyaan yang memilah semuanya terjawab dengan mencari pengirimnya di Little Hotelier. Dengan kotak surat terhubung, **Kotak masuk** (`/messaging`, alpha) mencarikannya untuk Anda, menampilkan reservasi di sebelah pesan, dan memberi peringatan jika melihat tanda-tanda penipuan. Fitur ini tidak menangkap semuanya, dan tidak mengambil keputusan untuk Anda. Metode lengkapnya ada di [cara memilah email hotel Anda](/blog/hotel-inbox-booking-invoice-question-scam), dan trik yang paling sering muncul ada di [pesan penipuan yang menyasar hotel](/blog/hotel-scam-messages). Jika Anda bisa menulis kode, Anda juga bisa [membaca email hotel lewat API](/blog/ai-review-hotel-emails-api).

Jika orang menanyakan lift setiap minggu, masalahnya ada di halaman pemesanan Anda yang tidak menjelaskannya. Perbaiki sekali saja, dalam semua bahasa: [perbaiki dan terjemahkan deskripsi properti Anda](/blog/translate-property-description-little-hotelier).

## Harga dan tanggal yang sudah penuh

### Apakah harga saya terlalu murah Sabtu depan?

Pukul 17.00. Pilar melihat Sabtu, 20 Februari, untuk dua orang. Kamar double miliknya €54 di Little Hotelier dan tampil €63 di Booking.com. Di situs yang sama, tiga pesaing terdekatnya memasang harga €74, €78, dan €81.

Perbandingan yang adil adalah antar situs pemesanan: €63 dibanding €74, lebih murah €11 dari yang termurah. Ia menaikkan harga kamar double menjadi €60 di **Front Desk > Inventory** dan, dengan markup yang sama di situs tersebut, harganya akan tampil sekitar €70.

Anda bisa mengecek ini di laporan **Competitor rates** milik Little Hotelier, jika akun Anda memilikinya, atau di **Harga pesaing** (`/competitor-prices`, beta), yang menggabungkan beberapa situs pemesanan. Harga tersebut bukan harga real-time, dan halaman ini tidak mengubah tarif apa pun. Selengkapnya di [harga hotel pesaing](/blog/competitor-prices-hotel-market).

### Apa yang harus saya katakan saat kamar penuh?

Pukul 17.40. Carla Nieto menelepon: ia ingin kamar double dari Kamis, 25 hingga Minggu, 28 Maret, pekan Paskah. Tidak ada yang tersisa. Rubén bisa saja mencatatnya di buku catatan, yang sudah berisi tiga nama Carla tanpa nama belakang. Sebagai gantinya, ia memasukkannya ke **Antrean ketersediaan** (`/availability-watch`, beta), yaitu daftar tunggu.

Secara bawaan, ketersediaan diperiksa setiap 3 jam. Jika ketiga malam itu kembali tersedia, Carla akan menerima pesan berisi tautan pemesanan. Daftar ini tidak menahan kamar untuknya, dan mengirim pemberitahuan ke semua orang yang cocok pada saat bersamaan.

- Apa yang perlu disampaikan dan disiapkan: [Agustus, Paskah, dan akhir pekan panjang](/blog/hotel-waitlist-august-easter-long-weekends).
- Langkah-langkahnya: [daftar tunggu untuk tanggal yang penuh](/blog/hotel-waitlist-sold-out-dates).
- Agen dan rombongan: [antrean permintaan](/blog/hotel-availability-requests-queue).

## Hari kedatangan: daftar cetak dan check-in yang ditandai

Pada pagi hari, Pilar sudah mencetak **Daftar harian** (`/daily`): kedatangan, keberangkatan, tamu yang sedang menginap, dan housekeeping, menggunakan **Cetak semua daftar**. Little Hotelier juga memiliki [laporan paginya sendiri](/blog/little-hotelier-daily-lists). Berikut daftar kedatangannya:

| Tamu | Kamar | Malam | Sisa tagihan | Yang perlu dilakukan |
|---|---|---|---|---|
| Keluarga Duarte, 4 orang | 11, baru ditetapkan | 3 | €0,00 | Beri tahu housekeeping |
| Javier Olmo | 5 | 1 | €0,00 | Buat faktur untuk perusahaannya |
| Irene Soler, 2 orang | 3 | 2 | €0,00 | Tidak ada |
| Lukas Brandt | 9 | 1 | €58,00 | Tagih pembayaran saat tiba |

Lukas tiba pukul 21.40, saat telepon sedang berdering. Rubén menerima pembayarannya, mencatatnya, menyerahkan kunci, dan menjelaskan soal sarapan. Ia lupa menandai check-in.

Sebenarnya hal itu terlihat di tab **Kedatangan**, tempat Lukas menjadi satu-satunya tamu tanpa status “Sudah check-in”. Namun harus ada yang membukanya: **tidak ada peringatan yang masuk pada malam yang sama**. Rubén mengunci pintu dan pulang. Ingat nama Lukas.

Rutinitas agar hal ini tidak terjadi pada Anda ada di [apa yang terjadi jika Anda lupa menandai check-in](/blog/forgotten-check-in-little-hotelier).

## Check-out dan faktur

Sabtu tanggal 13. Javier berangkat pagi-pagi dan fakturnya terkirim otomatis. Inilah yang terjadi di balik layar:

1. **Ia mengetik sendiri datanya.** Pada hari Jumat, di **Tautan tamu** (`/invoice-on-leave/links`, nonaktif sampai Anda mengaktifkannya), Pilar menekan **Tautan baru** lalu memilih **Buat dan kirim ke tamu**. Javier memasukkan nama perusahaan, CIF, dan alamatnya. Karena kolom-kolom itu kosong, datanya langsung masuk ke reservasi.
2. **Pilar memeriksanya dan menandai masa inap itu.** Di bawah **Faktur saat check-out > Tambah reservasi** (`/invoice-on-leave/add`), ia mengaktifkan **Faktur otomatis**.
3. **Pukul 15.05**, tugas check-out menutup masa inapnya. Ia sudah check-in, memiliki dokumen identitas tercatat, dan tidak punya sisa tagihan.
4. **Pukul 16.00**, tugas faktur meminta Little Hotelier membuat faktur dan mengirimkannya lewat email.

Kedua tugas itu nonaktif sejak awal, karena yang satu mengubah reservasi dan yang lainnya mengirim pesan ke tamu Anda. Anda membuatnya di **Faktur saat check-out** (`/invoice-on-leave`, beta). Tanpa tugas faktur, formulir hanya menyimpan data dan berhenti sampai di situ.

**Secara manual**, di Little Hotelier, caranya adalah **Invoices > Generate invoice** lalu **Email > Invoice** pada setiap reservasi. Untuk dua keberangkatan, cara itu sudah sangat memadai.

Bagaimana dengan Lukas? Ia juga sudah pergi. Reservasinya masih berstatus **Confirmed**, jadi tidak ada yang menutupnya. Email dari tugas check-out mencantumkannya sebagai kemungkinan no-show pada hari itu dan hari-hari berikutnya, tetapi tidak ada yang sempat membacanya.

::screenshot{src="/images/blog/demo/en/daily-lists-departures.webp" alt="Tab Keberangkatan di Daftar harian pada demo: dua tamu yang check-out, masing-masing dengan sisa tagihan €0,00 dan label Belum difakturkan" caption="Keberangkatan hari itu, beserta sisa tagihan dan status fakturnya." path="/daily/departures"}
::

Baca selengkapnya di [mengirim faktur saat check-out](/blog/send-invoice-to-guest-at-checkout), [faktur atas nama perusahaan](/blog/invoice-in-company-name), dan [halaman layanan mandiri untuk tamu](/blog/hotel-guest-self-service-pages).

## Akhir bulan: survei INE dan faktur

### Survei INE, di Spanyol

Senin, 22 Februari. INE, Institut Statistik Nasional Spanyol, memilih Siete Gatos untuk survei tingkat huniannya (khusus hotel di Spanyol) dan meminta data pekan 15 hingga 21 Februari. Secara manual, Pilar harus menghitung tamu dan malam inap per negara dan provinsi lalu mengetikkannya ke situs web INE. Di **Asal tamu** (`/reports/guest-origins`), ia membuat laporan dari tanggal 1 hingga 21, karena file laporan dimulai dari tanggal 1 bulan tersebut.

Layar menampilkan **Belum siap dikirim**, karena dua alasan: tiga reservasi tidak memiliki provinsi, dan seseorang bernama Lukas Brandt, yang tiba tanggal 12, masih belum check-in.

Rubén mengingatnya: ia datang, menginap, dan meninggalkan tip yang besar. Pilar menandai check-in dan check-out-nya di Little Hotelier, melengkapi data provinsi, lalu memuat ulang laporan, yang kini bertambah satu kedatangan dan satu malam. Jika Lukas tidak datang, ia tinggal menekan **Tidak datang**.

Satu klik yang terlewat di hari Jumat muncul dampaknya sepuluh hari kemudian. Selengkapnya di [survei INE dari Little Hotelier](/blog/ine-hotel-occupancy-survey).

### Faktur bulanan

Senin, 1 Maret. Pilar membuka **Unduh faktur** (`/invoices`), menekan **Buat faktur**, dan memilih **Bulan lalu**. Sebelum memulai, ia memeriksa kotak-kotak centangnya, karena beberapa sudah tercentang dan menulis ke Little Hotelier: menyelesaikan check-out yang tertunda, menandai lunas reservasi yang sudah ditagih situs pemesanan, serta, tergantung pengaturan Anda, memperbaiki selisih beberapa sen.

Hostal itu memiliki 43 keberangkatan pada Februari. Di akhir proses, 41 mendapat faktur dan 2 masuk ke **Kesalahan** dengan keterangan “DNI tidak ada” (DNI adalah kartu identitas Spanyol), karena formulir mewajibkan dokumen identitas kecuali Anda menghapus centang kotak tersebut. Faktur Javier sudah ada dan tidak dibuat ulang. Tidak ada yang dikirim ke tamu.

File ZIP berisi semua PDF disusun per kuartal, bukan per bulan, jadi Pilar akan mengunduh salinan untuk akuntan pada bulan April. Langkah-langkah dan kotak centangnya ada di [mengunduh dan menerbitkan faktur Little Hotelier](/blog/download-all-little-hotelier-invoices). Sisi lainnya, seperti laundry dan listrik, ada di [faktur pemasok lewat email](/blog/supplier-invoices-by-email).

## Dengan AI Anda sendiri

Anda juga bisa bertanya langsung tanpa membuka layar demi layar. Hubungkan [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier), atau [Grok, Codex, dan opsi dari Google](/blog/connect-gemini-grok-codex-to-little-hotelier), pilih **Hanya baca**, lalu coba pertanyaan ini saat jam tutup:

::prompt{label="Sebelum menutup resepsionis"}
Dengan Hotelier Tools: siapa yang dijadwalkan tiba hari ini dan masih belum check-in? Siapa yang tiba besok tanpa kamar yang ditetapkan? Siapa yang check-out besok dan masih punya sisa tagihan? Beri tahu tanggal mana yang Anda periksa dan jangan ubah apa pun.
::

Pertanyaan pertama tadi seharusnya sudah menemukan kasus Lukas. Perlu diingat, AI menjawab saat Anda bertanya; ia tidak berjaga sendiri. Dan apa pun yang dibacanya, termasuk nama dan nominal, dikirim ke perusahaan penyedia AI tersebut.

- Prompt lainnya: [25 prompt untuk resepsionis](/blog/ai-prompts-little-hotelier-recipes).
- Tanpa menghubungkan AI lain: [Chat AI di dasbor](/blog/ai-assistant-hotel-front-desk) (beta).
- Untuk mengubah harga atau penutupan kamar: [mengatur Little Hotelier dengan AI Anda](/blog/configure-little-hotelier-with-ai).
- Untuk menerimanya lewat email tanpa perlu bertanya: [tiga resep n8n](/blog/n8n-little-hotelier-api-mcp-connect) dan [kedatangan besok](/blog/n8n-daily-arrivals-email-little-hotelier).

## Yang tetap menjadi tugas Anda

- **Mengetahui siapa yang benar-benar datang.** Tidak ada perangkat lunak yang melihat Lukas masuk.
- **Memeriksa detailnya.** Tidak ada yang mengecek CIF ke Hacienda (kantor pajak Spanyol), dan Andalah yang melihat kartu identitas tamu.
- **Mengambil keputusan.** Harga, pengembalian dana, email yang mencurigakan, dan pengiriman laporan INE tetap diputuskan oleh manusia.
- **Memantau fitur baru.** Dasbor masih dalam tahap beta, sementara Kotak masuk, check-in online, dan portal tamu masih alpha. Pertahankan cara lama Anda sampai Anda yakin dengan fitur-fitur tersebut.

## Minggu pertama Anda, hari demi hari

Satu hal per hari, sesuai urutan ini:

| Hari | Yang Anda lakukan | Cara tahu fitur sudah berjalan |
|---|---|---|
| **1** | Hubungkan Little Hotelier di **Kredensial** (`/credentials`), sebaiknya dengan **Akun lanjutan**. Pilih siapa yang menerima peringatan di **Pengaturan > Penerima laporan** | Di bawah **Reservasi**, reservasi yang Anda kenal menampilkan tanggal menginap dan kamarnya |
| **2** | Cetak **Daftar harian** dan gunakan berdampingan dengan daftar biasa Anda. Pada malam hari, periksa **Kedatangan** | Kedua daftar menampilkan hal yang sama, dan semua orang yang menginap malam itu berstatus “Sudah check-in” |
| **3** | Buka **Masalah** dan bereskan apa yang ditemukan **Sebelum tamu tiba** | Saat Anda menekan **Verifikasi**, peringatan tertutup |
| **4** | Buat tugas **Faktur saat check-out** dan aktifkan **Faktur otomatis** untuk satu reservasi saja yang memiliki alamat email. Lakukan check-out sendiri sebelum pukul 16.00 | Tamu menerima satu faktur, satu kali, dengan datanya |
| **5** | Masukkan seseorang yang menanyakan tanggal penuh ke **Antrean ketersediaan** | Kartu **Pemeriksaan antrean** menampilkan **Berjalan** |
| **6** | Di **Pesaing & pasar**, masukkan kota Anda, nama hotel Anda, dan nama tiga hingga lima pesaing terdekat, persis seperti yang tampil di situs pemesanan. Simpan, lalu di **Harga pesaing**, tekan **Ambil data…** dan **Antrekan pengambilan data** | Anda melihat harga Anda dan harga mereka untuk malam yang sama |
| **7** | Hubungkan AI Anda sebagai **Hanya baca** dan tanyakan kedatangan besok | Jawabannya sama dengan **Daftar harian** |

**Biarkan nonaktif minggu ini:** check-out otomatis (di **Faktur saat check-out** Anda akan melihat pemberitahuan merah yang menyarankannya; itu bisa menunggu), pengingat pembayaran, autopilot harga, dan **Akses penuh** untuk AI. **Untuk minggu kedua:** kotak surat, formulir faktur, dan, jika Anda membutuhkannya, check-in online.

Pengaturan layar demi layar ada di [panduan hari pertama](/blog/hotelier-tools-first-day-setup-guide).

::demo-cta{path="/daily"}
::

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat dulu [demo terbuka](https://demo.hotelier.tools) yang tidak memerlukan pendaftaran.

## Ringkasan

- Pekerjaan administrasi di hotel kecil sebagian besar adalah mencari detail yang terlewat. Catat sekali saja, saat tamu berada di depan Anda.
- Yang pertama adalah check-in: tanpanya, check-out otomatis, faktur saat check-out, dan di Spanyol laporan INE semuanya berhenti.
- Pada pagi hari, **Sebelum tamu tiba** dan **Daftar harian**. Pada malam hari, **Kedatangan**. Pada awal bulan, **Buat faktur** dan kosongkan **Kesalahan**.
- Aktifkan satu fitur per hari dan periksa masing-masing sebelum lanjut ke langkah berikutnya.
