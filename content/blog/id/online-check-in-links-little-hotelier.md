---
title: "Check-in online dengan Little Hotelier: kirim tautan, lihat siapa yang sudah mengisi, dan siapkan laporan tamu untuk polisi"
seoTitle: "Check-in online Little Hotelier: tautan dan statusnya"
description: "Kirim tautan check-in online untuk reservasi Little Hotelier, pantau tamu yang belum mengisi, dan di Spanyol, siapkan laporan tamu SES.Hospedajes."
date: 2026-11-25
updated: 2026-12-28
category: guests
tags: [check-in online, registrasi tamu, ses hospedajes, chekin, tamu, little hotelier]
keywords: [check-in online little hotelier, tautan check-in online hotel, registrasi tamu hotel online, ses hospedajes check-in online, chekin little hotelier, laporan tamu polisi hotel online, link check-in tamu hotel, formulir check-in online penginapan]
feature: guest-inbox
demoPath: /guest-register
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Daftar kedatangan untuk 7 November 2026 di Hotelier Tools, dengan kolom Check-in online: Emma Berg dan Onur Marino sama-sama berstatus Diundang, artinya mereka sudah menerima tautan tetapi belum mengisinya"
faq:
  - q: "Apakah Little Hotelier punya fitur check-in online sendiri?"
    a: "Ya, di dalam Guest Engagement: ada formulir check-in dan koneksi ke SES.Hospedajes, sistem registrasi tamu polisi Spanyol, menurut pusat bantuannya per November 2026. Pastikan apakah paket Anda sudah mencakupnya. Jika Anda sudah memakainya, Anda tidak perlu check-in kedua; pilih satu jalur saja agar laporan tidak terkirim dua kali."
  - q: "Apa yang dibutuhkan tamu untuk check-in online?"
    a: "Tautan mereka, ponsel, dan dokumen identitas setiap tamu. Mereka tidak perlu memasang aplikasi atau membuat akun. Sebelum formulir terbuka, mereka cukup mengonfirmasi nama belakang atau nomor reservasi."
  - q: "Apakah laporan langsung dikirim ke polisi begitu tamu selesai mengisi?"
    a: "Tidak, bukan secara default. Di Spanyol, yang mewajibkan pelaporan ini, data check-in menunggu di Registrasi tamu sampai staf memeriksanya dan menekan “Laporkan ke polisi”. Ada mode otomatis, yang nonaktif secara default, dan hanya berjalan setelah Little Hotelier menandai masa inap sebagai sudah check-in."
  - q: "Bagaimana jika tamu kehilangan tautannya?"
    a: "Tekan “Kirim tautan baru lewat email”. Tautan akan dikirim ke alamat email reservasi dan tautan lama tidak lagi berlaku. Jika reservasi tidak punya email, buat tautan untuk disalin lalu kirimkan sendiri."
  - q: "Apakah foto kartu identitas ikut diunggah?"
    a: "Tidak. Ponsel tamu membaca foto tersebut dan mengisi kolom datanya; fotonya tidak pernah keluar dari ponsel. Pengecualiannya adalah kotak opsional terpisah yang tidak tercentang secara default untuk membantu meningkatkan pemindai. Kotak ini hanya muncul jika properti menawarkannya, dan properti tidak pernah menerima foto-foto tersebut."
  - q: "Apakah ini berfungsi di Katalonia atau Negara Basque?"
    a: "Tidak untuk pengiriman laporannya: keduanya punya sistem registrasi sendiri, sedangkan koneksi ini terhubung ke SES.Hospedajes milik Kementerian Dalam Negeri Spanyol. Tautan check-in dan pengumpulan data tamu tetap bisa Anda pakai, tetapi Anda harus melaporkannya dengan cara biasa."
---

Check-in online memungkinkan tamu pada reservasi Little Hotelier Anda mengisi data mereka lewat ponsel sebelum tiba, alih-alih di meja resepsionis sambil menenteng koper. Dengan Hotelier Tools, Anda mengirim satu tautan per reservasi, melihat kedatangan mana yang belum check-in, dan jika hotel atau penginapan Anda berada di Spanyol, memakai data itu untuk menyiapkan *parte de viajeros* (laporan tamu untuk polisi).

Fitur ini masih berstatus **alfa** dan nonaktif secara default. Berikut cara mengaktifkannya, tampilan yang dilihat tamu, arti setiap status, dan apa saja yang belum didukung.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan, maupun didukung oleh, SiteMinder atau Little Hotelier. Alat ini terhubung menggunakan login Little Hotelier milik hotel Anda sendiri.
::

## Masalahnya: empat tamu, empat dokumen, dan antrean panjang

Pukul delapan malam. Satu keluarga berisi empat orang tiba, di belakang mereka ada sepasang tamu lain, dan telepon terus berdering. Di Spanyol Anda wajib mendaftarkan **setiap** tamu, termasuk anak-anak, dan melaporkannya dalam 24 jam sejak kedatangan ([panduan registrasi tamu](/blog/ses-hospedajes-little-hotelier)). Empat orang berarti empat nama, empat tanggal lahir, dan satu alamat yang harus dieja di tengah keramaian.

Jika data itu sudah masuk sejak mereka di rumah, yang tersisa di resepsionis tinggal mencocokkan dokumen dan menyerahkan kunci.

## Cara yang umum dipakai saat ini

Ada tiga jalur yang biasa digunakan, dan semuanya valid:

- **Manual.** Anda meminta dokumen, mengetikkannya, lalu mengunggah laporan ke situs web Kementerian. Cara ini berjalan baik, tetapi batasnya adalah antrean.
- **Dengan Little Hotelier.** Modul Guest Engagement miliknya memiliki formulir check-in dan bisa mengirim data ke SES.Hospedajes, sistem Kementerian Dalam Negeri untuk hotel di Spanyol. Per November 2026 pengaturannya ada di **Guest Engagement > Check-in > Settings** ([pusat bantuan](https://helpcentre.littlehotelier.com/en/articles/10303885-how-to-connect-automated-compliance-reporting-to-ses-hospedajes-platform)). Pastikan apakah paket Anda mencakup fitur ini.
- **Dengan layanan terpisah**, seperti Chekin, yang [terhubung ke Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8674162-connecting-to-chekin).

::callout{type="warning" title="Satu jalur untuk pelaporan"}
Jika Anda sudah mengirim laporan lewat Guest Engagement atau Chekin, jangan aktifkan alat lain yang juga mengirim laporan. Tentukan satu sistem yang melaporkan ke polisi, dan gunakan yang lain hanya untuk mengecek data.
::

## Cara mengaktifkannya di Hotelier Tools

1. Di menu, buka **Registrasi tamu > Pengaturan registrasi** (`/guest-register/settings`).
2. Aktifkan **Check-in online**.
3. Jika Anda berada di Spanyol dan ingin melapor dari sini, isi **Koneksi SES.Hospedajes**: kode pemilik sewa, kode akomodasi, serta pengguna dan kata sandi layanan web. Biarkan **Lingkungan** pada **Uji coba (pruebas)** lalu tekan **Uji koneksi**.
4. Simpan perubahan Anda.

Langkah 3 bisa menyusul. Tanpa kode tersebut, tamu tetap bisa check-in online dan Anda tetap bisa melihat data mereka; satu-satunya hal yang belum bisa dilakukan adalah mengirim laporan dari aplikasi.

## Mengirim tautan

### Satu per satu, atau semua kedatangan sekaligus

Buka **Registrasi tamu** (`/guest-register`). Di bagian atas Anda bisa memilih rentang hari: **Hari ini**, **Besok**, **7 hari ke depan**, atau **7 hari terakhir**. Setiap kedatangan yang belum punya tautan memiliki tombol **Undang**, yang akan mengirimkannya ke email reservasi. Untuk mengirim ke beberapa tamu sekaligus, centang kotak pilihannya lalu tekan, misalnya, **Undang (6)**.

Tidak ada email di reservasi, atau Anda ingin mengirimnya lewat jalur lain? Gunakan **Buat tautan untuk disalin**. Tautan ini hanya ditampilkan sekali, jadi langsung salin saat itu juga.

### Biarkan terkirim otomatis

Di halaman pengaturan, pada bagian **Email ke tamu**, Anda bisa mengaktifkan:

- **Kirim tautan check-in secara otomatis lewat email.** Secara default, terkirim 3 hari sebelum kedatangan mulai pukul 09.00. Anda bisa memilih antara 1 hingga 14 hari. Setiap reservasi hanya menerima satu undangan.
- **Satu pengingat sehari sebelum kedatangan.** Hanya untuk tamu yang belum menyelesaikan check-in. Email ini membawa tautan baru yang menggantikan tautan lama.
- **Pesan untuk tamu.** Maksimal 600 karakter. Misalnya: “Resepsionis tutup pukul 22.00. Jika Anda tiba lebih malam, beri tahu kami.”

Bahasa email diatur **Sesuai negara tamu**, atau Anda bisa menetapkan satu bahasa sendiri. Pesan Anda tidak diterjemahkan secara otomatis: Anda menuliskannya dalam setiap bahasa yang diinginkan.

Dua hal kecil yang sering membuat bingung: undangan otomatis selalu dikirim ke email yang tertera di reservasi. Jika tidak ada email, tidak ada yang dikirim, dan baris kedatangan tersebut akan menampilkan peringatan kuning.

## Tampilan di ponsel tamu

1. Tamu membuka tautan dan **mengonfirmasi identitasnya** dengan nama belakang atau nomor reservasi. Pertanyaan ini aktif secara default dan sebaiknya dibiarkan aktif. Lima jawaban salah akan mengunci tautan, dan Anda yang harus membukanya kembali.
2. Mereka menekan **Pindai dokumen** atau mengetik data secara manual. Ponsel membaca foto dan mengisi kolomnya. Fotonya tidak diunggah.
3. Mereka melengkapi data yang kurang: nomor dokumen, nama depan dan nama belakang, tanggal lahir, jenis kelamin, kewarganegaraan, alamat, serta nomor telepon atau email. Untuk anak-anak, hubungan kekerabatannya.
4. Dengan tombol **Tambah tamu lain**, mereka mengulangi langkah yang sama untuk setiap rekan seperjalanan.
5. Mereka menekan **Kirim check-in** dan melihat pesan “Check-in diterima, terima kasih!”.

Salah ketik satu huruf? Mereka masih bisa masuk kembali dan memperbaikinya selama laporan belum dikirim. Jika Anda lebih memilih setiap tautan hanya bisa dipakai sekali—seperti yang direkomendasikan aplikasi—ubah pengaturannya di **Keamanan tautan**.

Halaman ini tersedia dalam delapan bahasa. Tautan tetap aktif hingga akhir hari setelah check-out, dan tidak pernah kurang dari 48 jam.

::demo-cta{path="/guest-register"}
::

## Arti setiap status dan tindakan yang perlu dilakukan

Di bawah **Kedatangan**, setiap reservasi memiliki status:

| Status | Artinya | Yang perlu Anda lakukan |
|---|---|---|
| **Belum ada tautan** | Belum ada yang mengirim tautan kepada tamu | Tekan **Undang** |
| **Diundang** | Tautan sudah ada dan belum ada yang membukanya | Tunggu, atau kirim tautan baru. Jika tertulis reservasi tidak punya email, kirim lewat cara lain |
| **Tautan dibuka** | Tamu sudah membukanya tetapi belum mengirim data | Pesan singkat biasanya sudah cukup mendorong mereka menyelesaikan |
| **Check-in diterima** | Data sudah masuk | Cocokkan dengan dokumen asli saat kedatangan |
| **Sedang dilaporkan** | Laporan sedang dikirim | Tidak ada |
| **Dilaporkan ke polisi** | Kementerian sudah membalas bahwa laporan diterima | Tidak ada |
| **Ditolak** | Kementerian menolak laporan, atau laporan gagal dikirim | Baca alasannya, perbaiki, lalu kirim ulang |
| **Perlu perhatian** | Laporan belum terkonfirmasi, atau gagal sehingga check-in harus diulang | Mulai dari status ini terlebih dahulu |

Tab **Tautan check-in** menampilkan sudut pandang berbeda: status per tautan, bukan per reservasi. Status di sana adalah **Belum dikirim**, **Terkirim**, **Dibuka**, **Check-in diterima**, **Dilaporkan ke polisi**, **Kedaluwarsa**, **Terkunci**, dan **Dicabut**. Di sinilah tempat memeriksa ketika tamu mengaku tidak menerima apa pun: Anda bisa melihat kapan tautan dikirim dan lewat cara apa.

Jika Anda bekerja dari daftar pagi, **Daftar harian > Kedatangan** (`/daily/arrivals`) memiliki kolom **Check-in online** dengan ringkasan status yang sama: **Belum dikirim**, **Diundang**, **Diterima**, atau **Dilaporkan**.

### Contoh: hari Jumat dengan enam kedatangan

Hostal Ejemplo, penginapan fiktif dengan 12 kamar, memiliki enam kedatangan pada hari Jumat. Undangan sudah terkirim otomatis pada hari Selasa. Pada hari Jumat pukul 10.00, Marta sang resepsionis membuka **Hari ini** dan melihat:

- **Tiga berstatus “Check-in diterima”.** Ia sudah memegang data tujuh tamu. Ia tinggal mencocokkan dokumen mereka di meja resepsionis.
- **Satu berstatus “Tautan dibuka”.** Paul Martin sudah membuka tautan tetapi belum mengirim apa pun. Marta mengirim pesan kepadanya: “Paul, kami lihat Anda sudah membuka halaman check-in tetapi datanya belum masuk. Ada yang bisa kami bantu?”
- **Satu berstatus “Diundang”.** Mereka sudah menerima pengingat pada hari Kamis dan mengabaikannya. Marta akan mencatat data mereka saat tiba menggunakan **Daftarkan di resepsionis**.
- **Satu lagi berstatus “Diundang”, dengan peringatan kuning:** “Pemesanan tidak memiliki email tamu: kirim tautan dengan cara lain.” Itu adalah reservasi lewat telepon: dua malam, €156,00. Marta menekan **Tautan baru untuk disalin** lalu mengirimkannya.

Dari enam kedatangan, Marta hanya perlu menindaklanjuti dua saja. Nama-namanya fiktif, tetapi antrean hari Jumat bukan.

## Di Spanyol: menyiapkan laporan untuk SES.Hospedajes

Setelah data check-in masuk, tekan **Tinjau dan laporkan**. Aplikasi akan memeriksa kelengkapan data dan menampilkan daftar tamu. Secara default, tidak ada data yang dikirim sampai Anda menekan **Laporkan ke polisi**.

Di bawah **Parte terkirim** (`/guest-register/communications`) Anda bisa memantau status setiap laporan: **Diproses**, **Diterima**, **Ditolak**, **Gagal**, **Tidak pasti**, **Sedang dibatalkan**, atau **Dibatalkan**. Yang paling perlu diawasi adalah **Tidak pasti**: artinya koneksi terputus dan tidak diketahui apakah laporan sudah sampai. Aplikasi tidak mengirim ulang secara otomatis. Periksa situs web Kementerian terlebih dahulu sebelum mengirimnya lagi.

Untuk memperbaiki laporan yang sudah diterima, Anda harus **membatalkannya** terlebih dahulu lalu mengirim laporan baru.

::callout{type="warning" title="Mulai di mode Uji coba"}
Koneksi SES.Hospedajes ini masih baru dan **belum ada laporan sungguhan yang pernah dikirim melaluinya**. Gunakan lingkungan uji coba terlebih dahulu, dan saat beralih ke produksi, periksa laporan-laporan pertama di situs web Kementerian. Selama masa transisi, tetap jalankan cara biasa Anda.
::

Ada juga mode bernama **Laporkan otomatis setelah tamu check-in**. Mode ini nonaktif secara default dan hanya mengirim laporan ketika Little Hotelier menandai masa inap sebagai sudah check-in. Saran kami: jangan aktifkan sebelum Anda terbiasa memeriksanya secara manual selama beberapa minggu.

## Jika Anda sudah memakai Chekin

Anda bisa menghubungkan akun Anda di **Kredensial** (`/credentials`), pada kartu Chekin. Hotelier Tools hanya membaca data dan tidak mengubah apa pun di sana. Sebagai gantinya, setiap reservasi akan menampilkan apakah tamu sudah check-in di Chekin dan apakah Chekin sudah mengirim laporan, tanpa perlu membuka tab lain. Jika ada data yang gagal dibaca, sistem akan menyatakannya secara jelas, bukan menganggapnya kosong.

## Siapa yang bisa melihat dokumen

Daftar kedatangan hanya menampilkan status, tidak pernah nomor dokumen. Foto identitas tidak sampai ke hotel Anda: semuanya dibaca langsung di ponsel tamu. Foto hanya keluar dari ponsel jika Anda menampilkan kotak opsional untuk meningkatkan pemindai (nonaktif secara default) dan tamu mencentangnya. Itu pun Hotelier Tools yang menerimanya, bukan Anda. Data tamu hanya bisa dibuka oleh pengguna yang memiliki izin mengelola registrasi. Berikan izin tersebut dengan hati-hati; berikut cara kerja [peran tim dan izin akses](/blog/team-roles-permissions-little-hotelier).

Data disimpan selama 3 tahun setelah check-out, sesuai ketentuan aturan Spanyol untuk registrasi tamu, lalu dihapus. Anda bisa mengubah jangka waktu ini di **Privasi dan pemberitahuan**.

## Yang belum bisa dilakukan

- **Tidak melaporkan data reservasi.** Di Spanyol ada dua laporan: laporan data tamu, dan laporan reservasinya sendiri dalam 24 jam setelah pemesanan dibuat. Di sini baru laporan pertama yang tercakup.
- **Tidak mengumpulkan tanda tangan tamu** pada formulir.
- **Tidak mengirim ke sistem registrasi lain.** Katalonia dan Negara Basque memiliki sistem masing-masing.
- **Tidak menggantikan pemeriksaan dokumen.** Tamu mengetikkan data, dan Anda tetap memeriksa kesesuaiannya dengan dokumen asli.
- **Tidak menjamin kepatuhan hukum Anda.** Alat ini menyiapkan dan mengirim data. Tanggung jawab atas registrasi tetap berada di tangan Anda.

Jika properti Anda berada di luar Spanyol, lihat terlebih dahulu [aturan registrasi tamu di tiap negara](/blog/guest-registration-rules-by-country).

## Ringkasan

- Aktifkan di **Registrasi tamu > Pengaturan registrasi**. Fitur ini berstatus alfa dan nonaktif secara default.
- Satu tautan per reservasi, dikirim ke email reservasi atau disalin. Tautan baru membatalkan tautan lama.
- Tamu mengisinya di ponsel untuk setiap tamu yang menginap. Foto dokumen tidak diunggah.
- Di bawah **Kedatangan**, Anda bisa melihat siapa yang belum check-in. Mulai dari “Perlu perhatian” dan peringatan kuning.
- Di Spanyol, secara default tidak ada yang dilaporkan sampai Anda menekan **Laporkan ke polisi**. Mulailah di lingkungan uji coba.
- Jika Anda sudah mengirim laporan lewat Little Hotelier atau Chekin, cukup gunakan satu jalur saja.

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat dulu [demo terbuka](https://demo.hotelier.tools) tanpa perlu mendaftar.

Panduan terkait: [halaman layanan mandiri tamu](/blog/hotel-guest-self-service-pages), [daftar harian Little Hotelier](/blog/little-hotelier-daily-lists), dan [registrasi tamu SES.Hospedajes](/blog/ses-hospedajes-little-hotelier).
