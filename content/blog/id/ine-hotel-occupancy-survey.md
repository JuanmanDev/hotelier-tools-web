---
title: "Survei okupansi hotel INE Spanyol: cara mengisinya dari Little Hotelier"
seoTitle: "Survei okupansi hotel INE dari Little Hotelier (Spanyol)"
description: "Survei hotel INE Spanyol dengan Little Hotelier: data yang diminta, asal provinsi tamu, alasan file satu minggu ditolak, dan waktu pengirimannya."
date: 2026-10-03
updated: 2026-12-28
category: compliance
tags: [ine, spanyol, kepatuhan, laporan, little hotelier]
keywords: [survei okupansi hotel ine, survei ine hotel spanyol, encuesta ocupacion hotelera ine, survei iria ine, apakah survei ine wajib, denda survei ine, iria menolak file xml, provinsi tamu little hotelier]
feature: ine-reports
demoPath: /reports/guest-origins
cover: /images/blog/demo/en/ine-guest-origins-report.webp
coverAlt: "Statistik asal tamu (laporan INE) di Hotelier Tools untuk 27 September hingga 3 Oktober 2026: 8 kedatangan, 24 malam inap, 3,4 tamu per hari, dan 3 tamu dengan data tidak lengkap, di atas tab Ringkasan harian, Menurut asal tamu, Kamar, ADR per klien, dan Kualitas data"
faq:
  - q: "Apakah survei okupansi INE wajib untuk hostal kecil (guesthouse Spanyol) atau B&B?"
    a: "Ya, jika INE, badan statistik Spanyol, telah memilih properti Anda. Survei ini mencakup setiap properti sejenis hotel di Spanyol, termasuk hostales dan pensiones, dan kuesioner INE menyatakan bahwa menjawabnya bersifat wajib. Jika Anda telah menerima surat atau email dari INE yang berisi nomor urut dan kata sandi, Anda wajib menjawabnya."
  - q: "Berapa denda jika tidak menjawab survei INE?"
    a: "Undang-undang statistik publik Spanyol menetapkan €60,11 hingga €300,51 untuk pelanggaran ringan, €300,52 hingga €3.005,06 untuk pelanggaran berat, dan €3.005,07 hingga €30.050,61 untuk pelanggaran sangat berat. Menjawab terlambat atau tidak menjawab sama sekali termasuk pelanggaran ringan jika tidak merugikan statistik secara serius. Mengirim data palsu atau menolak berulang kali termasuk pelanggaran sangat berat."
  - q: "Apakah survei INE menggunakan kewarganegaraan tamu atau tempat tinggalnya?"
    a: "Tempat tinggalnya. Anda perlu negara tempat tinggal setiap tamu dan, bagi yang tinggal di Spanyol, provinsinya juga. Warga negara Jerman yang tinggal di Valencia dihitung sebagai penduduk Valencia."
  - q: "Bisakah saya mengirim ke INE hanya minggu yang diminta?"
    a: "Di formulir web IRIA, bisa: Anda cukup mengetik hari-hari tersebut. Dalam file XML, tidak: INE menjelaskan bahwa XML memuat hari-hari dalam bulan tersebut, dan satu minggu saja akan ditolak. Hotelier Tools menyiapkannya dari tanggal 1 hingga hari terakhir yang diminta email. Kami belum memiliki tanda terima INE untuk file XML semacam itu; untuk formulir web, kami sudah memilikinya."
  - q: "Apa yang harus saya lakukan untuk reservasi tamu yang tidak pernah datang?"
    a: "Jangan lakukan check-in untuk mereka. Batalkan reservasi di Little Hotelier jika sesuai atau, di laporan Hotelier Tools, tekan “Tidak datang” di sampingnya. Reservasi itu tidak menambah jumlah tamu maupun malam inap, dan tidak lagi memblokir laporan."
  - q: "Apakah ini berlaku untuk apartemen wisata atau rumah pedesaan?"
    a: "Apartemen, perkemahan, rumah pedesaan, dan hostel menjawab kuesioner INE mereka sendiri. Hotelier Tools menyusun survei okupansi hotel (EOH) untuk properti sejenis hotel: hotel, hostales, dan pensiones."
---

Jika hotel kecil atau guesthouse Anda di Spanyol menggunakan Little Hotelier dan INE (Institut Statistik Nasional Spanyol) memilih Anda untuk survei okupansinya, Anda wajib menjawabnya, dan hampir semua angkanya sudah ada di reservasi Anda. Anda dapat mengetikkannya secara manual ke **IRIA**, portal web INE, atau mengirim file XML yang disiapkan dan diperiksa oleh Hotelier Tools dari reservasi tersebut.

Panduan untuk hotel di Spanyol ini menjelaskan apa saja yang diminta INE dan berfokus pada tiga hal yang paling sering membuat macet: provinsi yang tidak pernah dicatat, file yang hanya memuat minggu yang diminta, dan reservasi dari tamu yang tidak pernah datang.

::callout{type="info" title="Terakhir diperiksa"}
Kami memeriksa ketentuan hukum, kuesioner, dan perilaku file XML pada Desember 2026 terhadap BOE (lembaran negara resmi Spanyol), [metodologi survei hotel 2025](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf) dari INE, dan [kuesioner hotelnya](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) (keduanya dalam bahasa Spanyol). Surat atau email yang dikirim INE kepada Anda selalu menjadi acuan akhir untuk tanggal dan tenggat waktu.
::

## Apa itu survei okupansi hotel INE?

Nama resminya adalah **Encuesta de Ocupación en Alojamientos Turísticos** (survei okupansi akomodasi wisata). Bagian hotelnya adalah **Encuesta de Ocupación Hotelera (EOH)**. INE menggunakannya untuk menerbitkan angka bulanan mengenai jumlah wisatawan, malam inap, okupansi, dan lapangan kerja hotel di Spanyol.

Survei ini mencakup setiap *establecimiento hotelero* (properti sejenis hotel): hotel, aparthotel, motel, **hostal**, **pensión**, fonda, dan casa de huéspedes. Apartemen wisata, perkemahan, wisata pedesaan, dan hostel (*albergues*) memiliki kuesioner sendiri ([INE: statistik perhotelan dan pariwisata](https://www.ine.es/dyngs/INEbase/en/categoria.htm?c=Estadistica_P&cid=1254735576863)).

### Siapa yang harus menjawabnya?

Tidak semua hotel. INE mengambil sampel acak berdasarkan provinsi, kategori, dan ukuran. Hotel bintang lima dan yang terbesar di setiap kelompok selalu masuk. Hotel yang terpilih biasanya tetap berada dalam sampel selama empat tahun ([metodologi, bagian 6](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)).

Jika Anda terpilih, INE akan mengirim pesan berisi **nomor urut** (“NOrden”) dan kata sandi untuk portalnya. Pesan itulah tanda bahwa survei ini kini berlaku bagi Anda.

## Apakah survei INE wajib? Berapa dendanya?

Ya, sejak saat Anda terpilih. Undang-undang statistik publik Spanyol (Ley 12/1989, LFEP) menyatakan bahwa responden wajib menjawab “dengan jujur, akurat, lengkap, dan tepat waktu” (pasal 10.4; kuesioner INE masih mengutip 10.2, nomor lamanya). Berikut denda dalam pasal 51:

| Pelanggaran | Contoh dalam undang-undang | Denda |
|---|---|---|
| Ringan | Data terlambat, hilang, atau tidak lengkap, tanpa kerugian serius | €60,11 hingga €300,51 |
| Berat | Sama seperti di atas, dengan kerugian serius terhadap statistik | €300,52 hingga €3.005,06 |
| Sangat berat | Data palsu atau penolakan berulang kali | €3.005,07 hingga €30.050,61 |

Contoh-contoh tersebut berasal dari pasal 50. Anda dapat membacanya di [Ley 12/1989 (BOE, dalam bahasa Spanyol)](https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767). Jawaban Anda dilindungi oleh kerahasiaan statistik (pasal 13).

## Data apa saja yang diminta survei INE?

| Yang diminta INE (istilah Spanyol) | Yang Anda laporkan | Tempat menemukannya |
|---|---|---|
| *Viajeros entrados* | Tamu yang tiba, berdasarkan tempat tinggal | Reservasi dan alamat tamu |
| *Pernoctaciones* | Malam inap, berdasarkan tempat tinggal | Tanggal menginap dan jumlah tamu |
| *Habitaciones ocupadas* | Kamar yang terisi (pemakaian ganda atau tunggal) | Penempatan kamar |
| *Camas supletorias* | Tempat tidur tambahan dan ranjang bayi yang digunakan | Catatan Anda sendiri |
| *Personal ocupado* | Staf tidak dibayar, staf tetap yang dibayar, dan staf sementara yang dibayar | Penggajian, bukan Little Hotelier |
| *ADR por tipo de cliente* | Tarif harian rata-rata dan porsi kamar per jenis tamu | Tarif dan kanal pemesanan |

Dua detail yang mudah keliru:

- **ADR (tarif harian rata-rata) punya aturan ketat.** INE meminta tarif untuk kamar double, kamar saja, termasuk komisi dan tanpa IVA (PPN Spanyol).
- **Ranjang bayi dihitung sebagai tempat tidur tambahan.** Laporkan penggunaannya, jika tidak, malam inap Anda bisa melebihi jumlah tempat tidur yang Anda miliki.

Survei ini tidak meminta nama atau nomor identitas. Laporan tamu yang Anda kirim ke polisi adalah kewajiban terpisah di Spanyol: lihat [SES.Hospedajes dengan Little Hotelier](/blog/ses-hospedajes-little-hotelier) (SES.Hospedajes adalah sistem registrasi tamu milik Kementerian Dalam Negeri Spanyol).

## Tanggal apa saja yang dicakup, dan bagaimana cara mengirimnya?

Kuesioner dasar mencakup **tujuh hari berturut-turut setiap bulan, yang dipilih secara acak**. Hotel bintang tiga, empat, dan lima juga diminta melaporkan total untuk satu bulan penuh ([metodologi, bagian 7 dan 8](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)). Tenggat waktu Anda adalah yang tertera pada permintaan Anda. Untuk staf dan ADR, [formulir INE](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) memberi waktu lima hari kalender setelah akhir bulan.

Ada dua cara untuk menjawab, dan keduanya memperlakukan tanggal secara berbeda:

1. **Formulir web IRIA.** Masuk ke [iria.ine.es](https://iria.ine.es/iriaPortal/contents/index.jsf) dengan nomor urut dan kata sandi dari pesan tersebut, lalu ketik angka untuk **hari-hari yang diminta saja**. Saat dikirim, IRIA menerbitkan tanda terima dengan nomor unik ([bantuan IRIA](https://iria.ine.es/iriaPortal/contents/static/varios/ayuda.jsf), dalam bahasa Spanyol).
2. **File XML.** Perangkat lunak manajemen yang menyusunnya sehingga tidak ada yang perlu mengetik ulang angka. File ini memuat **hari-hari dalam bulan tersebut mulai tanggal 1**, meskipun email hanya meminta satu minggu.

Jika dilakukan manual, artinya Anda harus memeriksa setiap reservasi lalu menghitung tamu dan malam inap berdasarkan negara dan provinsi.

## Negara dan provinsi: dari mana data asal tamu diambil

INE mengelompokkan wisatawan berdasarkan tempat tinggalnya, bukan kewarganegaraannya. Anda memerlukan dua hal:

- **Negara, untuk setiap tamu.**
- **Provinsi, hanya untuk mereka yang tinggal di Spanyol.**

Tamu dari Lyon hanya memerlukan negara, Prancis. Tamu dari Gijón memerlukan Spanyol dan Asturias. Warga negara Prancis yang tinggal di Málaga dihitung sebagai Málaga.

### Di Little Hotelier

Buka reservasi, masuk ke tab **Guests**, lalu isi **Country** dan **Province/Region**. Daftar negaranya berbahasa Inggris (“Spain”, “France”). Reservasi dari Booking.com dan kanal lain biasanya masuk tanpa alamat, sehingga kolom-kolom itu kosong. Waktu terbaik untuk mengisinya adalah saat check-in, ketika tamu berada di depan Anda. Dua minggu kemudian Anda harus menelepon mereka untuk menanyakan tempat tinggalnya, dan itu terasa canggung.

Masukkan provinsinya, bukan kotanya. Nama kota atau provinsi yang salah eja akan masuk ke **Tidak ada/Tidak diketahui**. Nama dalam dua bahasa dikenali: Vizcaya atau Bizkaia, Gerona atau Girona.

Skrip gratis [Easy Save Province and Country](/tools/ui/easy-save-province-country) menambahkan daftar provinsi ke kolom tersebut. Saat Anda memilih salah satu, skrip otomatis mengatur Spain sebagai negaranya. Skrip ini dipasang di browser komputer Anda, dan Anda tetap harus menekan **Save** sendiri.

::screenshot{src="/images/scripts/easy-save-province-country/to.webp" alt="Tab Guests pada reservasi Little Hotelier dalam bahasa Spanyol, dengan daftar provinsi Spanyol dari skrip Easy Save Province and Country terbuka di bawah kolom Provincia/Región" caption="Skrip gratis ini mengubah kolom provinsi menjadi daftar pilihan dan mengatur negaranya (di sini Little Hotelier dalam bahasa Spanyol)."}
::

### Di Chekin, jika Anda sudah menggunakannya

Jika tamu Anda mendaftar lewat Chekin, mereka mungkin sudah mengisi tempat tinggalnya. Hubungkan akun Anda sendiri di `/credentials/chekin`. Kemudian, di tab **Kualitas data** pada laporan:

1. Tekan **Cari di Chekin**.
2. Periksa setiap saran. “Periksa: diambil dari tamu lain dalam reservasi” meminta Anda mengecek dulu sebelum menyetujuinya.
3. Tekan **Simpan ke Little Hotelier**, atau **Simpan** pada satu baris saja.

Hanya kolom kosong yang diisi. Jika Chekin menunjukkan satu nilai dan Little Hotelier nilai lain, sistem menampilkannya kepada Anda tanpa mengubah apa pun.

### Apa yang diisi Hotelier Tools, dan apa yang tetap menjadi tugas Anda

| Item | Siapa yang menyediakan |
|---|---|
| Kedatangan dan malam inap per asal | Hotelier Tools, dari reservasi Anda |
| Kamar terisi | Hotelier Tools, dari penempatan kamar |
| Tempat tidur tambahan | Hotelier Tools menghitung jumlah orang di atas batas yang termasuk dalam tarif. Periksa kembali |
| ADR per jenis tamu | Hotelier Tools, dari tarif dan kanal |
| Negara dan provinsi | Anda, di Little Hotelier. Secara bawaan, kolom ini tidak diisi otomatis |
| Staf selama periode | Anda, di dalam laporan |
| Akses IRIA dan detail usaha | Anda |

Satu batasan: semua tamu dalam satu reservasi dihitung di bawah asal tamu utama. Jika seseorang dari Bordeaux dan seseorang dari Bilbao bepergian bersama, laporan menempatkan keduanya di lokasi yang sama.

[Pemeriksaan otomatis](/tools/bot/automated-checks) (beta) juga mencari tamu tanpa negara atau provinsi. Anda harus mengaktifkannya di bawah **Saat tamu tiba**, **Selama tamu menginap**, atau **Saat tamu pergi**, dan pemeriksaan ini hanya melihat reservasi yang sudah check-in atau check-out.

## Cara mengerjakan survei INE dengan Hotelier Tools, langkah demi langkah

Per Desember 2026 kami tidak menemukan fitur ekspor untuk survei ini di pusat bantuan Little Hotelier. Hotelier Tools membaca reservasi Anda menggunakan login Anda sendiri lalu menyiapkan laporannya. Fitur ini berstatus stabil.

### 1. Siapkan properti Anda

Buka **Pengaturan INE** (`/ine-setup`). Masukkan **NOrden** dan kata sandi, tekan **Uji koneksi IRIA**, lalu isi alamat, kapasitas, jenis, dan kategori. Detail usaha cukup diisi sekali. Kata sandi bisa berubah: gunakan yang ada di pesan terbaru INE. Kata sandi disimpan dalam bentuk terenkripsi.

::screenshot{src="/images/blog/demo/en/ine-establishment-setup.webp" alt="Halaman Pengaturan INE — Usaha di Hotelier Tools: pemberitahuan hanya baca pada demo, kartu akses IRIA dengan kolom NOrden, kata sandi IRIA tersembunyi yang disimpan terenkripsi, dan tombol Uji koneksi IRIA, lalu Detail usaha berisi nama usaha terdaftar dan alamat" caption="Akses IRIA dan detail usaha." path="/ine-setup"}
::

### 2. Buat laporan dari tanggal 1 bulan itu

Buka **Asal tamu** (`/reports/guest-origins`). Pilih dari **tanggal 1 bulan itu hingga hari terakhir yang diminta INE**, lalu tekan **Buat laporan**. Jika email meminta 18 hingga 24 Januari, laporan berjalan dari tanggal 1 hingga 24. **Minggu acuan (dari email INE)** diisi dengan tanggal dari email tersebut, yaitu 18 hingga 24.

Jika kotak surat yang menerima email INE terhubung ke **Kotak masuk** Hotelier Tools (alfa), Anda akan melihat permintaan tersebut beserta tombol **Buat laporan** yang sudah mengatur tanggalnya dengan tepat.

::screenshot{src="/images/blog/demo/en/ine-guest-origins-by-origin.webp" alt="Tab Menurut asal tamu pada laporan Asal tamu: kedatangan dan malam inap setiap malam dari 27/9 hingga 3/10, dikelompokkan dalam Negara lain (Irlanda, Países Bajos, dan Reino Unido dalam bahasa Spanyol) serta Tidak ada/Tidak diketahui untuk tamu tanpa provinsi Spanyol, di atas bagian awal kartu pengiriman INE" caption="Kedatangan dan malam inap per asal di demo, dengan tamu tanpa provinsi dicantumkan terpisah. Ini contoh satu minggu: untuk menjawab INE, laporan dimulai dari tanggal 1." path="/reports/guest-origins"}
::

### 3. Lengkapi tamu tanpa asal

Tab **Kualitas data** mencantumkan reservasi tanpa negara atau provinsi. Perbaiki di Little Hotelier, lalu tekan **Muat ulang** pada baris tersebut. Anda tidak perlu membuat ulang seluruh laporan.

### 4. Validasi, pratinjau, dan kirim

Di bawah **Staf yang dipekerjakan selama periode**, isi **Tidak dibayar (pemilik)**, **Dibayar, tetap (setara penuh waktu)**, dan **Dibayar, sementara**. Tekan **Validasi untuk INE**, lalu **Pratinjau XML** untuk memeriksa apa yang akan dikirim. **Kirim ke INE** mengirimkannya ke IRIA. Langkah ini tidak bisa dibatalkan: laporan yang sudah dikirim akan terkunci.

### 5. Simpan tanda terimanya

Tanda terima INE (*justificante*) tersimpan bersama laporan. **Laporan tersimpan** (`/reports/list`) menampilkan setiap laporan beserta periode dan statusnya.

::demo-cta{path="/reports/guest-origins"}
::

Demo ini adalah hotel fiktif dan tidak ada yang dikirim ke INE dari sana. Jangan masukkan kata sandi IRIA Anda di dalamnya.

## Mengapa INE menolak file XML yang hanya berisi satu minggu?

Karena sistemnya mengharapkan data bulan tersebut dari awal. INE menyatakan bahwa kuesioner mengumpulkan tujuh hari, lalu menambahkan: “File XML mengumpulkan informasi tentang setiap hari dalam bulan tersebut”. INE juga menyatakan bahwa XML divalidasi saat Anda mengirimnya dan, jika gagal, file tidak dimuat ([laporan metodologi INE, bagian 18](https://www.ine.es/dynt3/metadatos/en/RespuestaPrint.htm?oper=238)).

Salah satu pemeriksaan itu adalah hitung-hitungan resepsionis: malam inap malam ini sama dengan malam sebelumnya, ditambah kedatangan, dikurangi keberangkatan. Dengan hotel fiktif Hostal Mirador:

| Hari | Tiba | Pergi | Menginap |
|---|---|---|---|
| 17 Januari | 2 | 1 | 10 |
| 18 Januari | 4 | 3 | 11 |
| 19 Januari | 1 | 5 | 7 |

Tanggal 18 cocok: 10 + 4 − 3 = 11. Jika file dimulai pada tanggal 18, tanggal 17 tidak ada dan dihitung nol: 0 + 4 − 3 = 1, padahal Anda melaporkan 11. Ditolak, meskipun angka Anda benar.

Itulah sebabnya Hotelier Tools menyiapkan file dari tanggal 1 hingga hari terakhir yang diminta. Hari setelah tanggal itu tidak disertakan. Jika laporan Anda lebih pendek, sistem menawarkan **Buat laporan dari tanggal 1 bulan itu hingga akhir tanggal ini**.

Hal lain yang perlu Anda ketahui: INE sudah pernah menerima kuesioner mingguan yang dikirim dengan Hotelier Tools melalui formulir web IRIA. Untuk file XML yang berakhir pada hari terakhir yang diminta, kami belum memiliki tanda terima. File tersebut lolos penjumlahan di atas, tetapi jika IRIA menolaknya, ketik angka untuk hari-hari yang diminta ke formulir web.

Penyebab penolakan lain, yang dihimpun oleh pengembang sistem hotel open-source ([commitsun/pms, pull request 233](https://github.com/commitsun/pms/pull/233)): memakai kuesioner hotel untuk apartemen, tanggal menginap yang melintasi dua bulan, tempat tidur tambahan atau ranjang bayi yang tidak dilaporkan, serta tamu dari negara tanpa kode standar.

## Kapan laporan siap dikirim?

Ketika periode sudah berakhir dan semua reservasi sudah jelas statusnya. Di bagian atas laporan Anda akan melihat **Siap dikirim ke INE** atau **Belum siap dikirim**, beserta alasannya. Semua syarat berikut harus terpenuhi:

- Hari terakhir yang diminta telah lewat. Untuk permintaan 18 hingga 24 Januari, berarti mulai tanggal 25.
- Data dibaca setelah hari tersebut. Jika belum, tekan **Muat ulang laporan**.
- Tidak ada kedatangan yang sudah lewat tanpa check-in, dan tidak ada keberangkatan yang sudah lewat tanpa check-out.
- Tidak ada reservasi yang masih sementara (belum dikonfirmasi).
- Setiap masa inap memiliki kamar, negara, dan jika diperlukan, provinsi.

Selama ada yang masih kurang, **Kirim ke INE** diblokir. **Tetap kirim** hanya muncul jika tenggat waktu hampir habis atau tidak diketahui. Gunakan hanya jika Anda yakin dengan angkanya, karena yang sudah terkirim tidak dapat diperbaiki.

### Bagaimana dengan tamu yang tidak pernah datang?

Reservasinya tetap berstatus “Confirmed” di Little Hotelier, persis seperti tamu yang datang tetapi lupa di-check-in. Laporan tidak bisa membedakannya, sehingga menanyakannya kepada Anda.

- **Mereka tidak datang:** tekan **Tidak datang** di samping reservasi, lalu konfirmasi dengan **Tamu tidak datang**. Angkanya tidak berubah, karena memang tidak dihitung. Tindakan ini dicatat dengan nama Anda dan bisa dibatalkan. Anda juga bisa membatalkan reservasi di Little Hotelier jika sesuai.
- **Mereka datang:** tandai check-in dan check-out di Little Hotelier, lalu muat ulang laporan. Mereka tetap dihitung pada tanggal kedatangannya, meskipun Anda menandainya terlambat.

Agar kasus seperti ini tidak menumpuk, periksa daftar kedatangan setiap malam: [apa yang terjadi jika Anda lupa menandai check-in](/blog/forgotten-check-in-little-hotelier).

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat dulu [demo terbuka](https://demo.hotelier.tools) tanpa perlu mendaftar.

## Ringkasan

- Survei INE bersifat wajib begitu INE memilih properti Anda, dengan denda hingga €30.050,61 untuk data palsu.
- Negara untuk setiap tamu; provinsi untuk yang tinggal di Spanyol. Catat di Little Hotelier, idealnya saat check-in, menggunakan [skrip provinsi](/tools/ui/easy-save-province-country) gratis.
- Di formulir IRIA Anda mengetik hari-hari yang diminta. File XML berjalan dari tanggal 1 bulan tersebut.
- Kirim setelah periode berakhir dan setiap reservasi sudah jelas, termasuk tamu yang tidak pernah datang.
- [Laporan INE Hotelier Tools](/tools/bot/ine-reports) membuat dan memvalidasi laporan, mengirimkannya melalui IRIA saat Anda minta, dan menyimpan tanda terimanya. Hotelier Tools bersifat independen: tidak berafiliasi dengan dan tidak didukung oleh SiteMinder, Little Hotelier, maupun INE.

Untuk laporan tamu ke polisi dan aturan di negara lain, baca [aturan registrasi tamu per negara](/blog/guest-registration-rules-by-country).
