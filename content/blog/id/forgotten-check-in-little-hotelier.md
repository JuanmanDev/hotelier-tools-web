---
title: "Tamu Anda sudah tidur, tapi di Little Hotelier belum datang: apa akibatnya jika Anda lupa melakukan check-in"
seoTitle: "Lupa check-in tamu di Little Hotelier? Ini solusinya"
description: "Dampak lupa menandai check-in di Little Hotelier, cara menemukan reservasi itu malam ini atau besok, dan rutinitas singkat menutup resepsionis."
date: 2026-12-28
category: operations
tags: [check-in, resepsionis, kedatangan, no-show, daftar harian, little hotelier]
keywords: [lupa check-in tamu little hotelier, cara check-in tamu little hotelier, tamu belum check-in, ubah status reservasi little hotelier, reservasi masih confirmed setelah kedatangan, no-show little hotelier, tamu datang belum check-in]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Daftar harian Hotelier Tools di tab Kedatangan untuk Sabtu, 7 November 2026: Emma Berg di kamar 201 dan Onur Marino di kamar 104, keduanya tidak menampilkan “Sudah check-in” di kolom Catatan"
faq:
  - q: "Bagaimana cara check-in tamu di Little Hotelier?"
    a: "Pada versi klasik, buka reservasi dari Front Desk, di menu Reservations atau Calendar, buka tab Details, lalu ubah status dari Confirmed menjadi Checked-in di menu tarik-turun kanan bawah. Perubahan dilakukan satu reservasi per satu waktu."
  - q: "Bisakah saya melakukan check-in tamu keesokan harinya?"
    a: "Bisa, jika tamu tersebut memang benar-benar datang. Laporan INE di Hotelier Tools (survei okupansi hotel di Spanyol) menghitung kedatangan berdasarkan tanggal kedatangan pada reservasi, bukan waktu Anda menekan tombol, jadi menandainya terlambat tidak memindahkan kedatangan ke hari lain."
  - q: "Apakah Hotelier Tools akan memberi peringatan di malam yang sama jika ada check-in yang terlewat?"
    a: "Tidak. Tidak ada peringatan untuk kedatangan hari ini. Anda harus membuka Daftar harian, masuk ke tab Kedatangan, lalu cari nama yang belum memiliki keterangan “Sudah check-in”. Keesokan harinya, blok “Perlu ditangani” akan menampilkan siapa saja yang masih menginap tetapi belum check-in."
  - q: "Apakah Little Hotelier punya status no-show?"
    a: "Kami tidak menemukannya di pusat bantuannya. Filter reservasi pada platform baru hanya menyediakan Confirmed, Checked in, Checked out, dan Cancelled. Jika tamu tidak datang, reservasi tetap berstatus Confirmed sampai ada yang membatalkan atau mengubahnya."
  - q: "Bagaimana jika tamu sudah pulang tetapi saya belum pernah menandai check-in?"
    a: "Pastikan dulu tamu memang menginap di sana, tandai check-in lalu check-out sesuai urutan tersebut. Setelah itu, periksa secara manual apakah fakturnya masih belum dibuat."
  - q: "Apakah Hotelier Tools dibuat oleh Little Hotelier?"
    a: "Tidak. Hotelier Tools bersifat independen: tidak berafiliasi dengan maupun didukung oleh SiteMinder atau Little Hotelier. Aplikasi ini membaca dan mengubah reservasi menggunakan login Little Hotelier milik properti Anda sendiri."
---

Jika hotel kecil, guesthouse, atau B&B Anda memakai Little Hotelier dan Anda lupa menandai check-in, status reservasi akan tetap **Confirmed**, meskipun tamu sudah terlelap selama enam jam. Cara memperbaikinya adalah mengubah status ke **Checked-in**, dan Anda tetap bisa melakukannya keesokan hari. Memperbaikinya mudah. Menyadarinya yang sulit.

Hal ini bisa terjadi pada siapa saja. Tiga pasangan datang bersamaan, telepon berdering, Anda menyerahkan kunci, menjelaskan jadwal sarapan, lalu menunda klik di komputer. Pukul sebelas malam, tamu di kamar 12 sudah mendengkur, sementara menurut sistem, mereka belum datang.

Panduan ini menjelaskan apa saja yang bermasalah, cara menemukan reservasi tersebut secara manual maupun dengan Hotelier Tools, serta langkah menangani tamu yang memang tidak datang. Kami memeriksa langkah-langkah Little Hotelier berdasarkan pusat bantuannya pada Desember 2026. Nama menu ditampilkan dalam bahasa Inggris sesuai pusat bantuan; layar Anda mungkin menampilkannya dalam bahasa lain.

## Apa yang terjadi jika Anda tidak menandai check-in di Little Hotelier?

Pada malam itu, hampir tidak ada yang terjadi. Tamu tetap tidur nyenyak. Masalahnya baru muncul kemudian, karena banyak proses otomatis melihat status reservasi untuk menentukan langkah berikutnya.

Pusat bantuan Little Hotelier menjelaskan bahwa **Confirmed** berarti tamu belum check-in, dan status ada agar laporan Anda akurat serta Anda tahu kapan kamar siap dibersihkan ([Mengubah status reservasi](https://helpcentre.littlehotelier.com/en/articles/8674163-change-the-status-of-a-reservation)).

| Apa yang bermasalah | Mengapa |
|---|---|
| **Total jumlah tamu Anda** | Little Hotelier memperingatkan bahwa tamu yang menginap tetapi masih berstatus Confirmed tidak ikut terhitung ([panduan ekspor reservasi](https://helpcentre.littlehotelier.com/en/articles/8673668-run-and-export-reservations-information)) |
| **Laporan kedatangan ke otoritas**, jika Anda memakai Guest Engagement dari Little Hotelier | Pusat bantuannya menyebutkan laporan dikirim [setelah check-in](https://helpcentre.littlehotelier.com/en/articles/10066500-automated-compliance-reporting) |
| **Check-out otomatis** di Hotelier Tools, jika fitur ini diaktifkan | Fitur ini hanya menutup masa inap yang sudah check-in. Sisanya dibiarkan apa adanya |
| **Faktur saat check-out** di Hotelier Tools (`/invoice-on-leave`, beta) | Faktur hanya terbit untuk masa inap yang sudah check-out. Jika reservasi masih berstatus Confirmed, tidak ada faktur yang dibuat |
| **Laporan INE** di Hotelier Tools (survei okupansi hotel untuk badan statistik Spanyol; khusus hotel di Spanyol) | Reservasi tanpa check-in tidak menambah angka kedatangan maupun malam inap, dan laporan belum dianggap siap selama ada kedatangan yang telah lewat tanpa kejelasan |
| **Pemeriksaan data yang kurang** di Hotelier Tools (beta) | Pemeriksaan negara dan provinsi hanya melihat reservasi yang sudah ditandai check-in atau check-out. Tidak ada yang meminta data kepada tamu yang tercatat “belum datang” |

Enam hal bergantung pada satu klik.

## Bagaimana cara menemukan tamu hari ini yang belum check-in?

Lakukan pada malam hari, saat Anda hampir tidak lagi menunggu kedatangan tamu lain. Daftarnya pendek dan Anda masih mengingat wajah mereka.

### Di Little Hotelier

Pada versi klasik:

1. Buka **My Apps > Front Desk > Reservations**.
2. Pilih **Check-in** sebagai jenis tanggal, lalu atur ke hari ini.
3. Pilih status **Confirmed** dan tekan **Search**.

Pada platform baru, buka tab **Reservations**: jenis tanggal **Check-in**, status **Confirmed**, pilih hari ini sebagai tanggal awal sekaligus tanggal akhir, lalu tekan **Search** ([panduan platform](https://help-platform.littlehotelier.com/en/articles/10748772-managing-reservations-in-little-hotelier)).

Hasilnya adalah daftar kedatangan hari ini yang belum ditandai siapa pun. Kalender juga membantu: reservasi berstatus Confirmed berwarna oranye atau kuning, sedangkan yang sudah check-in berwarna hijau. Penjelasan lebih lanjut tentang warna tersedia di [panduan kalender reservasi](/blog/little-hotelier-reservation-calendar).

Untuk memperbaiki reservasi di versi klasik, buka reservasinya, masuk ke tab **Details**, lalu ubah status pada menu tarik-turun di kanan bawah. Satu reservasi per satu waktu.

### Di Hotelier Tools: Daftar harian, tab Kedatangan

1. Buka **Daftar harian** lalu masuk ke tab **Kedatangan** (`/daily/arrivals`).
2. Tekan **Muat ulang**. Halaman menyimpan data yang terakhir dibaca selama beberapa menit, dan pada malam hari Anda memerlukan data terbaru.
3. Periksa kolom **Catatan**. Tamu yang sudah check-in akan menampilkan “Sudah check-in”. Sisanya adalah tamu yang perlu Anda periksa.
4. Klik nama tamu. Reservasi akan terbuka di panel samping tanpa meninggalkan daftar.
5. Jika tamu sudah berada di properti, tekan **Check-in** lalu konfirmasi. Perubahan langsung tersimpan ke Little Hotelier.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Tab Kedatangan pada Daftar harian untuk Sabtu, 7 November 2026 di demo Hotelier Tools: Emma Berg di kamar 201 dengan saldo terutang €342,78 dan catatan Saldo terutang, serta Onur Marino di kamar 104; keduanya tidak memiliki catatan Sudah check-in" caption="Dua kedatangan dan tidak satu pun menampilkan “Sudah check-in” di kolom Catatan. Jika mereka sudah berada di kamar, masing-masing kurang satu klik." path="/daily/arrivals"}
::

Jangan tertukar antara dua kolom. **Check-in online** menunjukkan apakah tamu sudah mengisi formulir daring sebelum tiba. “Sudah check-in” di kolom **Catatan** menunjukkan kedatangannya sudah ditandai. Seseorang bisa saja mengisi formulir dengan lengkap tetapi statusnya masih Confirmed.

Jika Anda salah memilih tamu, di panel yang sama tersedia tombol **Batalkan check-in**. Anda memerlukan login dengan izin untuk mengubah reservasi.

### Tampilan tersimpan, agar tidak perlu mengatur filter setiap malam

Tabel **Reservasi** (`/reservations`) melakukan hal yang sama dengan filter. Pilih **Hari ini** pada pilihan tanggal, atur “Tanggal dari” ke **Kedatangan**, dan **Status** ke **Dikonfirmasi**. Yang tersisa adalah kedatangan hari ini yang belum check-in.

Simpan dengan **Simpan sebagai tampilan baru…** dan beri nama yang jelas, misalnya “Belum check-in hari ini”. Dengan **Bagikan dengan tim**, seluruh shift dapat melihatnya. Besok, tampilan tersebut otomatis menampilkan kedatangan besok.

::callout{type="warning" title="Tidak ada peringatan di hari yang sama"}
Tidak satu pun dari daftar ini akan berbunyi pada pukul sebelas malam. Hotelier Tools tidak mengirim peringatan untuk kedatangan hari ini yang belum check-in: Anda harus membuka daftarnya sendiri. Karena itu, cara ini lebih efektif dijadikan kebiasaan saat menutup resepsionis daripada sekadar niat baik.
::

## Bagaimana dengan kemarin? Blok “Perlu ditangani”

Keesokan paginya, buka **Daftar harian** (`/daily`) pada tab **Ringkasan**. Blok **Perlu ditangani** menampilkan baris seperti “Nuria Campos masih belum check-in” untuk setiap tamu yang tiba pada hari sebelumnya, masih menginap, dan belum ditandai check-in. Di tab **Sedang menginap**, reservasi yang sama membawa catatan “Belum check-in”.

Ada satu celah yang perlu Anda ketahui: **masa inap satu malam tidak muncul di sana**. Tamu yang tiba kemarin dan pulang hari ini tidak lagi dihitung sedang menginap. Untuk melihatnya, tekan panah **Hari sebelumnya** lalu buka **Kedatangan**. Siapa pun di daftar kemarin yang tidak memiliki keterangan “Sudah check-in” berarti belum ditandai, baik menginap satu malam maupun sepuluh malam.

| Waktu Anda memeriksa | Di mana | Yang Anda temukan | Yang tidak muncul |
|---|---|---|---|
| Malam ini | **Kedatangan** hari ini | Semua kedatangan hari ini yang belum ditandai | Tidak ada, tetapi Anda harus membukanya sendiri |
| Besok | **Ringkasan**, “Perlu ditangani” | Tamu yang masih menginap tetapi belum check-in | Masa inap satu malam |
| Besok | **Hari sebelumnya** dan **Kedatangan** | Semua kedatangan kemarin yang belum ditandai | Kedatangan dari hari-hari sebelumnya |
| Saat tugas check-out diaktifkan | Email laporannya | Reservasi berstatus Confirmed dalam 30 hari terakhir yang tanggal kedatangannya sudah lewat | Kedatangan hari ini |

Mengenai baris terakhir: tugas **Check-out tamu** di **Pemeriksaan otomatis** (`/automated-checks`) mencatat reservasi tersebut sebagai kemungkinan no-show dan membiarkannya tetap seperti semula. Namun, tugas utamanya berbeda: melakukan check-out di Little Hotelier untuk masa inap yang sudah bisa ditutup. Secara bawaan fitur ini nonaktif. Aktifkan jika Anda menginginkan kedua fungsi tersebut, bukan hanya daftarnya. Fitur ini masih dalam tahap beta, dan kami menjelaskannya di [daftar periksa resepsionis hotel](/blog/hotel-front-desk-checklist-automation).

## Contoh: tiga reservasi belum ditandai, tiga solusi berbeda

Hostal Mirador (hostal adalah penginapan kecil khas Spanyol) adalah contoh fiktif dengan dua belas kamar. Pada Kamis, 14 Januari 2027, ada lima kedatangan yang dijadwalkan. Pukul sebelas malam, di tab **Kedatangan**, dua tamu menampilkan “Sudah check-in” dan tiga lainnya tidak:

| Tamu | Kamar | Masa inap | Total | Kejadian sebenarnya |
|---|---|---|---|---|
| Nuria Campos, 2 orang | 12 | 14 hingga 16 Januari | €138,00 | Tiba pukul enam sore |
| Paul Weber, 1 orang | 7 | 14 hingga 15 Januari | €62,00 | Tiba pukul sembilan malam dan meminta faktur |
| Tomás Rivas, 2 orang | 3 | 14 hingga 17 Januari | €207,00 | Tidak datang |

Jika ada yang membuka daftar itu malam tersebut, cukup dua klik dan satu panggilan telepon ke Tomás.

Jika tidak ada yang membukanya, begini situasinya pada hari Jumat:

- **“Perlu ditangani” menampilkan Nuria dan Tomás.** Keduanya tampak masih menginap karena malam inapnya belum berakhir. Perangkat lunak tidak tahu bahwa yang satu sedang sarapan dan yang lain tidak pernah datang. Hanya Anda yang tahu.
- **Paul tidak masuk daftar.** Ia pulang pada hari Jumat itu juga. Anda harus mencarinya di tab **Kedatangan** hari Kamis.
- **Faktur Paul tidak dibuat.** Tugas pembuatan faktur mencari masa inap yang sudah check-out, sementara reservasinya masih berstatus Confirmed.
- **Jika tidak ada yang memperbaikinya dan penginapan mengisi survei INE, laporannya akan kurang 3 kedatangan dan 5 malam inap.** Nuria terdiri dari 2 orang untuk 2 malam, jadi 4 malam. Paul 1 orang untuk 1 malam, jadi 1 malam.

Perbaikan pada hari Jumat: check-in untuk Nuria; check-in lalu check-out untuk Paul, kemudian periksa fakturnya; dan untuk Tomás, jangan lakukan check-in sama sekali.

## Bagaimana jika tamu tidak datang? Menangani no-show di Little Hotelier

Sebelum menandai apa pun, pastikan apakah orang tersebut benar-benar menginap. **Jangan pernah melakukan check-in untuk tamu yang tidak datang** hanya demi merapikan daftar. Anda akan menciptakan masa inap palsu: datanya ikut masuk ke laporan INE dan bisa berujung pada check-out serta pembuatan faktur.

Kami tidak menemukan status no-show di pusat bantuan Little Hotelier. Tamu yang tidak datang dan tamu yang lupa ditandai terlihat persis sama, jadi sebaiknya putuskan lebih awal selagi staf pada shift tersebut masih ingat.

Tergantung jenis reservasinya:

1. **Reservasi Booking.com:** tandai no-show di Booking.com sebelum batas waktunya habis. Langkah dan tenggat waktunya ada di [kartu tidak valid atau no-show di Booking.com](/blog/booking-com-invalid-card-no-show).
2. **Reservasi langsung atau lewat telepon:** hubungi tamu terlebih dahulu. Setelah itu, terapkan ketentuan Anda dan, jika sesuai, batalkan reservasi di Little Hotelier. Tidak ada tombol pembatalan reservasi di dasbor Hotelier Tools.
3. **Jika Anda mengisi survei INE (Spanyol):** pada laporan Hotelier Tools, Anda bisa menekan **Tidak datang** di samping reservasi agar tidak lagi menahan penyelesaian laporan. Langkah demi langkahnya kami bahas di [panduan survei okupansi hotel INE](/blog/ine-hotel-occupancy-survey).

## Rutinitas singkat sebelum menutup resepsionis

Tempelkan langkah ini di dekat komputer:

1. Buka **Kedatangan** hari ini lalu tekan **Muat ulang**.
2. Untuk setiap nama tanpa keterangan “Sudah check-in”, tanyakan: apakah tamu sudah berada di properti?
3. **Jika sudah:** lengkapi datanya terlebih dahulu, lalu tandai check-in.
4. **Jika belum tetapi masih mungkin datang:** cek perkiraan waktu kedatangan dan tinggalkan catatan untuk shift berikutnya.
5. **Jika belum dan Anda tidak lagi mengharapkan kedatangannya:** telepon tamu, lalu tangani sebagai no-show.
6. Pada pagi hari, tekan **Hari sebelumnya** dan periksa **Kedatangan** kemarin. Dengan begitu, tamu yang tiba dini hari juga tidak terlewat.

Urutan pada langkah ke-3 penting jika Anda memakai Guest Engagement. Little Hotelier meminta Anda melengkapi formulir check-in **sebelum** mengubah status reservasi ke Checked-in, kalau tidak laporan bisa terkirim dengan data yang belum lengkap.

Di Spanyol, data tamu juga wajib dilaporkan dalam waktu 24 jam sejak masa inap dimulai, terlepas dari apakah check-in sudah ditandai atau belum. Detailnya ada di [SES.Hospedajes bersama Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes adalah sistem registrasi tamu Kementerian Dalam Negeri Spanyol).

::demo-cta{path="/daily"}
::

## Anda juga bisa bertanya kepada AI Anda

Jika Anda sudah menghubungkan asisten AI ke Hotelier Tools, asisten tersebut dapat membaca daftar harian. Koneksi ini masih dalam tahap beta, dan tersedia panduan untuk [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier), serta [Gemini, Grok, dan Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Salin perintah ini:

::prompt{label="Claude"}
Siapa saja yang dijadwalkan datang hari ini dan belum check-in? Berikan nama, nomor kamar, kode reservasi, dan perkiraan waktu kedatangan. Periksa juga kedatangan kemarin. Jangan ubah apa pun, cukup berikan daftarnya.
::

Asisten hanya menjawab saat Anda bertanya; ia tidak berjaga di depan pintu. Dan pertahankan kalimat “jangan ubah apa pun”: asisten juga bisa menandai check-in jika Anda memintanya, padahal hanya Anda yang tahu apakah tamu benar-benar ada di kamar.

## Batasan yang perlu diketahui agar tidak kaget

- **Tidak ada peringatan di hari yang sama**, baik lewat email maupun ponsel Anda.
- **Hotelier Tools tidak tahu siapa yang melangkah masuk lewat pintu.** Aplikasi hanya menunjukkan reservasi mana yang belum ditandai. Memastikan tamu benar-benar datang tetap menjadi tugas Anda.
- **Status berjalan berurutan.** Di Hotelier Tools, reservasi yang dikonfirmasi harus melewati status sudah check-in terlebih dahulu sebelum bisa check-out, tanpa melompati tahap.
- **Menandai terlambat hanya memperbaiki status, bukan semuanya.** Jika tamu sudah pulang, periksa faktur dan datanya secara manual. Panduannya tersedia di [cara mengirim faktur ke tamu saat check-out](/blog/send-invoice-to-guest-at-checkout).
- **Dasbor Hotelier Tools berstatus beta.** Fitur registrasi tamunya masih dalam tahap alfa, dan pengiriman otomatis hanya mengambil reservasi yang sudah check-in.

Hotelier Tools adalah aplikasi independen. Aplikasi ini tidak berafiliasi dengan maupun didukung oleh SiteMinder atau Little Hotelier. Penggunaannya memakai login Little Hotelier milik properti Anda sendiri.

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.

## Ringkasan

- Tanpa check-in, reservasi tetap berstatus Confirmed, padahal total tamu, proses check-out, faktur, dan laporan INE (di Spanyol) semuanya bergantung padanya.
- Malam ini: buka **Daftar harian > Kedatangan** (`/daily/arrivals`) dan lihat siapa yang tidak memiliki keterangan “Sudah check-in”. Di Little Hotelier, buka Reservations berdasarkan tanggal check-in dengan status Confirmed.
- Besok: cek “Perlu ditangani” untuk tamu yang masih menginap, dan **Hari sebelumnya** di **Kedatangan** untuk masa inap satu malam.
- Pastikan dulu tamu benar-benar datang. Melakukan check-in untuk tamu yang tidak datang menciptakan masa inap palsu.
- Jika tamu sudah pulang, tandai check-in, lalu check-out, kemudian periksa fakturnya.

Untuk mendapatkan seluruh daftar pagi dalam bentuk cetak, lanjutkan membaca [daftar kedatangan, keberangkatan, dan housekeeping siap cetak](/blog/little-hotelier-daily-lists).
