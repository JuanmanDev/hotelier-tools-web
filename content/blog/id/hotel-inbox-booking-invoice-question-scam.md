---
title: "Pemesanan, faktur, pertanyaan, atau penipuan? Cara menyortir email hotel Anda"
seoTitle: "Cara mengatur email hotel menjadi empat tumpukan"
description: "Pemesanan, faktur, pertanyaan, dan penipuan masuk ke satu kotak masuk. Metode empat tumpukan untuk hotel kecil, wisma, dan B&B pengguna Little Hotelier."
date: 2026-12-28
category: operations
tags: [email hotel, kotak masuk, penipuan, faktur, resepsionis, little hotelier]
keywords: [cara mengatur email hotel, manajemen kotak masuk hotel, mengelola email hotel, email resepsionis hotel, filter gmail untuk hotel, penipuan email hotel, permintaan faktur tamu, email little hotelier]
feature: guest-inbox
demoPath: /messaging
cover: /images/blog/demo/en/hotel-email-invoice-address.webp
coverAlt: "Kartu alamat faktur di Hotelier Tools dengan email terbaru dari tiga pemasok yang sudah disortir: email pesanan yang ditahan karena tidak ada file faktur terlampir, permintaan mendesak perubahan rekening bank yang ditahan karena terlihat seperti penipuan, dan satu faktur yang sudah diimpor. Data demo rekaan"
faq:
  - q: "Bagaimana cara mengatur email hotel kecil?"
    a: "Gunakan empat tumpukan: ingin menginap, minta faktur, punya pertanyaan, dan tidak saya percaya. Beri masing-masing satu tanda, satu tindakan, dan satu penanggung jawab. Setelah itu, gunakan aturan email untuk menyingkirkan hal-hal berulang, dan serahkan semua yang menyangkut uang atau data kepada orang."
  - q: "Apakah Hotelier Tools menyortir email sendiri?"
    a: "Tidak. Program ini tidak memberi label pemesanan, faktur, pertanyaan, atau penipuan. Program ini mengarsipkan buletin dan pemberitahuan otomatis, menilai risiko penipuan setiap email, dan mencari reservasi pengirim di Little Hotelier. Dengan petunjuk itu, Anda yang memutuskan."
  - q: "Apakah semua penipuan bisa tertangkap?"
    a: "Tidak. Program ini memberi tanda peringatan beserta persentase dan alasannya. Ada penipuan yang tidak dikenali, dan tamu asli yang mengirim paspor lewat tautan bisa saja ditandai. Jika ragu, periksa reservasinya dan hubungi lewat telepon."
  - q: "Apakah saya perlu kecerdasan buatan untuk ini?"
    a: "Tidak. Filter buletin, skor penipuan, pencarian reservasi, dan deteksi rincian penagihan semuanya berjalan dengan aturan baku. AI hanya diperlukan untuk menyusun draf balasan atau membaca faktur yang datang sebagai PDF atau foto."
  - q: "Ada tamu mengirim email meminta faktur. Apakah faktur langsung diterbitkan otomatis?"
    a: "Tidak. Jika pengirim cocok dengan reservasi dan mencantumkan data perusahaannya, Anda bisa menyimpannya ke Little Hotelier dengan satu tombol. Anda menerbitkan fakturnya sendiri, atau faktur dikirim pada hari check-out jika Anda sudah mengaktifkan tugas Faktur saat check-out."
  - q: "Apakah ini bisa dipakai dengan Gmail atau Outlook saya yang biasa?"
    a: "Bisa, setelah Anda menghubungkan kotak surat tersebut. Google dan Microsoft menggunakan login mereka sendiri jika tersedia di instalasi Anda; penyedia lain menggunakan IMAP dan SMTP. Email Anda tetap di tempatnya dan Anda tetap bisa membacanya seperti biasa."
---

Mengatur email hotel cukup dengan empat tumpukan: orang yang ingin memesan, orang yang meminta faktur, orang yang punya pertanyaan, dan orang yang mencoba menipu Anda. Jika Anda menggunakan Little Hotelier, setengah jawabannya sudah ada di tangan Anda, karena pertanyaan yang paling ampuh memisahkan satu tumpukan dari yang lain selalu sama: apakah pengirim ini punya reservasi?

Berikut seluruh metodenya. Metode ini bisa dijalankan dengan kertas dan kesabaran, jadi lebih rapi dengan aturan Gmail atau Outlook, dan jadi lebih cepat dengan kotak masuk Hotelier Tools.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan maupun didukung oleh SiteMinder atau Little Hotelier. Program ini terhubung dengan login Little Hotelier milik hotel Anda sendiri.
::

## Masalahnya: semua masuk ke satu tempat

Senin, 08.10. Ada empat belas email belum dibaca di `reservas@`, alamat pemesanan Anda. Sepasang tamu bertanya soal bulan Mei. Sebuah perusahaan meminta fakturnya “sesegera mungkin”. Pihak laundry memberi tahu bahwa mereka ganti bank. Seseorang bertanya apakah Anda punya tempat parkir. Dan seorang pria yang sangat sopan mengirim kartu pembayarannya lewat sebuah tautan, supaya Anda bisa langsung menagihnya.

Semuanya datang dalam amplop yang sama, dan tidak satu pun menjelaskan isinya. Jika Anda membukanya sesuai urutan masuk, yang paling mendesak justru selalu berada di urutan terakhir.

## Empat tumpukan

Ini adalah metode untuk Anda, bukan sekumpulan label yang ditempelkan oleh suatu program. Setiap tumpukan punya tanda, tindakan, dan penanggung jawab:

| Tumpukan | Cara mengenalinya | Yang Anda lakukan | Siapa |
|---|---|---|---|
| **Ingin menginap** | Menyebutkan tanggal menginap dan menanyakan harga atau ketersediaan. Belum punya reservasi | Balas hari ini, sertakan harga dan tautan pemesanan | Resepsionis |
| **Minta faktur** | Sudah punya reservasi. Mencantumkan nama perusahaan, nomor pajak, dan alamat | Simpan datanya ke reservasi sebelum tamu check-out | Resepsionis atau admin |
| **Punya pertanyaan** | Punya reservasi. Jam kedatangan, parkir, sarapan | Balas, idealnya dengan jawaban yang sudah Anda siapkan sebelumnya | Resepsionis |
| **Tidak saya percaya** | Mendesak Anda, membawa tautan aneh, atau membicarakan uang | Jangan klik apa pun. Periksa lewat saluran lain | Satu orang yang ditunjuk, selalu orang yang sama |

Ada kelompok kelima yang sama sekali bukan tamu: **faktur pemasok**. Keluarkan semuanya dari kotak masuk ini sesegera mungkin. Caranya dibahas di bawah.

### Pertanyaan yang memisahkan tumpukan

Sebelum membalas, cari alamat email pengirim di Little Hotelier. Ada tiga kemungkinan jawaban:

1. **Mereka punya reservasi.** Berarti ini pertanyaan atau permintaan faktur.
2. **Tidak ada reservasi, dan mereka menanyakan tanggal menginap.** Mereka ingin menginap.
3. **Tidak ada reservasi, dan mereka membicarakan masa inap yang lalu, pengembalian dana, atau pembayaran.** Hati-hati. Bisa jadi itu agen perjalanan, kerabat yang mengirim email dari alamat lain, atau seseorang yang sedang mencoba peruntungannya.

Kasus ketiga tidak selalu penipuan. Namun, selalu layak diperiksa selama dua menit.

Waspadalah dengan Booking.com: reservasinya biasanya memakai alamat penerusan, seperti `…@guest.booking.com`. Jika tamu tersebut menulis dari email pribadinya, akan terlihat seolah-olah mereka tidak punya reservasi. Cari juga berdasarkan nama.

## Dengan aturan Gmail atau Outlook

Aturan di email Anda sangat membantu untuk hal-hal yang berulang, dan fitur ini sudah Anda miliki.

**Di Gmail** ([bantuan Google](https://support.google.com/mail/answer/6579?hl=en)):

1. Di kotak pencarian bagian atas, klik **Show search options**.
2. Masukkan kondisinya. Misalnya, alamat laundry Anda di kolom **From**.
3. Klik **Create filter**.
4. Pilih tindakannya (beri label, arsipkan, teruskan, dan sebagainya), lalu klik **Create filter** lagi.

**Di Outlook** ([bantuan Microsoft](https://support.microsoft.com/en-us/outlook/mail/manage-email-messages-by-using-rules-in-outlook)): di Outlook versi baru, klik kanan pesan dari pengirim tersebut, pilih **Rules > Create rule**, pilih foldernya, lalu konfirmasi. Di versi web, Anda juga bisa membuka **Settings > Mail > Rules > Add new rule**.

Tiga aturan berguna untuk memulai:

- Pemasok rutin Anda langsung masuk ke folder **Pemasok**.
- Buletin yang tidak pernah Anda baca tidak masuk ke kotak masuk. Lebih baik lagi, berhenti berlangganan.
- Email dengan kata “faktur” atau “invoice” di subjek diberi label. Perlu diingat, cara ini mencampur tamu yang meminta faktur dengan pemasok yang mengirim faktur.

Batasannya jelas. Aturan email tahu siapa yang menulis dan kata apa yang dipakai. Namun, aturan email tidak tahu apakah orang itu sedang tidur di kamar 204.

## Dengan kotak masuk Hotelier Tools

**Kotak masuk** (`/messaging`) menyatukan email tamu bersama pesan WhatsApp dan Booking.com. Fitur ini masih dalam tahap **alpha**. Nilai tambahnya dibandingkan email biasa Anda adalah petunjuk: peringatan penipuan, reservasi pengirim, dan rincian penagihan yang mereka tulis. Program ini tidak memasukkannya ke tumpukan. Anda yang melakukannya, tetapi dengan semua fakta sudah tersaji di depan Anda.

### Hubungkan kotak surat

1. Buka **Kredensial > Kotak surat tamu** (`/credentials/messaging-email`) dan tekan **Tambah koneksi**.
2. Pilih cara masuk: **Hubungkan dengan Google**, **Hubungkan dengan Microsoft** (jika muncul di layar Anda), atau **Lainnya (IMAP/SMTP)**. Outlook dan Microsoft 365 tidak menerima kata sandi biasa.
3. Tekan **Baca setiap 5 menit**. Jika langkah ini dilewati, tidak ada yang membaca kotak surat tersebut.

Kotak surat dimulai dalam mode **Abaikan — hanya kumpulkan**. Kedengarannya sangat sederhana, tetapi ini pilihan yang bijak: program mengumpulkan email, memperingatkan Anda soal penipuan, dan mencari reservasinya. Program tidak membalas siapa pun.

### Apa yang hilang dari pandangan

Aturan baku, tanpa AI, mengarsipkan buletin, email gagal kirim, dan pengirim otomatis seperti noreply@. Anda tidak lagi melihatnya di kotak masuk ini, tetapi email tersebut tetap ada di email biasa Anda.

Anda bisa menambahkan aturan sendiri di **Kanal** (`/messaging/channels`), pada bagian **Email mana yang dianggap tamu?**. Di kolom **Jangan pernah analisis email dari**, ketik sesuatu seperti `@yoursupplier.com`, lalu tekan **Simpan perubahan**.

### Pertanyaan tamu

Saat Anda membuka sebuah email, panel reservasi menjawab pertanyaan utama tadi:

- **Identitas terverifikasi.** Alamatnya cocok dengan tepat satu tamu. Anda langsung melihat reservasinya di sampingnya.
- **Ambigu — ditolak.** Cocok dengan dua tamu. Aplikasi tidak akan memilihkan untuk Anda.
- **Tidak ada reservasi yang cocok.** Tidak ada reservasi yang memakai alamat tersebut. Jika isi pesan menyebut tanggal menginap dan nama, aplikasi menyarankan reservasi yang mungkin cocok, disertai peringatan bahwa pengirim belum terverifikasi.

Anda membalas di tempat yang sama lalu tekan **Kirim**. Agar tidak terus-menerus mengetik jawaban soal parkir setiap minggu, lihat [cara mengajari AI jawaban standar Anda](/blog/teach-hotel-ai-your-faq-and-house-notes).

### Permintaan faktur

Laura Gil, dengan reservasi dua malam senilai €148,00, mengirim email dari alamat yang sama dengan yang ia gunakan saat memesan:

```text
Halo, saya butuh faktur untuk masa inap saya.
Perusahaan: Talleres Ejemplo S.L.
CIF: B12345678
Alamat: Calle Inventada 7, 28000 Madrid
```

Hotelnya berada di Spanyol, jadi perusahaan tersebut mencantumkan CIF, nomor pajak Spanyol. Karena pengirim cocok dengan reservasi dan setiap rincian diberi label (Perusahaan, CIF, Alamat), kotak masuk menampilkan **Rincian penagihan faktur ditemukan** beserta dua tombol: **Simpan ke reservasi** dan **Simpan dan daftarkan**. Tombol pertama mengisi rincian yang masih kosong di Little Hotelier, tanpa menyentuh data yang sudah ada. Tombol kedua juga mendaftarkan masa inap tersebut agar faktur dikirim pada hari check-out, dan hanya berfungsi jika tugas **Faktur saat check-out** (beta) sedang berjalan.

Tidak satu pun tombol tersebut langsung menerbitkan faktur saat itu juga, dan tidak ada yang memverifikasi CIF ke kantor pajak Spanyol. Periksa sendiri datanya. Jika hal ini sering terjadi, lebih praktis meminta tamu mengisi formulir: lihat [faktur atas nama perusahaan](/blog/invoice-in-company-name).

### Faktur pemasok

Tagihan listrik dan laundry tidak seharusnya bercampur dengan email tamu Anda. Semuanya masuk ke **Faktur masuk** (`/received-invoices`, beta), melalui salah satu dari dua jalur ini di **Pengaturan > Faktur masuk**:

- Aktifkan **Baca untuk faktur** pada kotak surat Anda. Pembacaan harian akan mengambil lampiran tanpa menandai, memindahkan, atau menghapus apa pun.
- Buat alamat khusus faktur, jika opsinya muncul di layar Anda, lalu berikan kepada pemasok Anda.

Ada satu pemeriksaan penting di sini. Jika sebuah faktur mencantumkan **IBAN (nomor rekening bank) yang berbeda** dari faktur-faktur sebelumnya milik pemasok tersebut, Anda tidak bisa mengonfirmasinya sebelum mencentang **Saya sudah memeriksa pemasok ini lewat saluran yang dikenal**. Agar pemeriksaan ini berjalan, sistem harus sudah membaca IBAN tersebut dan sudah ada minimal satu faktur sebelumnya yang terkonfirmasi atau dibayar.

::screenshot{src="/images/blog/demo/en/scam-received-invoice-iban-changed.webp" alt="Faktur masuk dari Electra Norte berstatus Perlu ditinjau, dengan kotak merah Periksa faktur ini sebelum mengonfirmasi: nomor rekening bank (IBAN) berbeda dari faktur sebelumnya milik pemasok ini, kotak centang Saya sudah memeriksa pemasok ini lewat saluran yang dikenal, dan tombol Konfirmasi" caption="Pemasok ‘mengganti’ bank dan faktur tetap tertahan sampai ada yang menelepon. Data demo rekaan." path="/received-invoices"}
::

Panduan langkah demi langkahnya ada di [faktur pemasok lewat email](/blog/supplier-invoices-by-email).

### Permintaan mingguan INE (hotel di Spanyol)

Jika hotel Anda berada di Spanyol dan ikut serta dalam survei tingkat hunian hotel yang diselenggarakan INE (badan statistik nasional), emailnya akan dikenali dan ditampilkan bersama tenggat waktu serta tombol untuk membuat laporan. Tidak ada yang dikirim otomatis. Kami menjelaskannya di [survei hunian hotel INE](/blog/ine-hotel-occupancy-survey).

### Kemungkinan penipuan

Saat Anda membuka email yang memiliki tanda bahaya, muncul pemberitahuan di bagian atas dengan persentase dan alasan yang dijabarkan:

| Pemberitahuan | Persentase |
|---|---|
| **Kemungkinan penipuan** | 70% atau lebih |
| **Periksa sebelum membalas** | 40 hingga 69% |
| **Risiko penipuan rendah** | 15 hingga 39% |

Di bawah 15% tidak ada yang muncul, kecuali email tersebut menyebut keluhan, pengembalian dana, atau pengacara. Jika begitu, muncul **Tangani dengan hati-hati**, tanpa persentase. Pemberitahuan ini ada di dalam email, bukan di daftar email.

## Satu email, dua cerita: contoh kasus

Email berikut ini rekaan, tetapi gayanya mungkin terasa familier:

> Selamat siang, apakah tersedia kamar double untuk tanggal 14 dan 15 Mei? Dokumen dan foto kartu ada di tautan Drive ini. Mohon segera tagih kartunya. Saya juga masih menunggu pengembalian dana untuk masa inap saya bulan Maret.

Pengirim ingin datang bulan Mei, sekaligus dalam satu tarikan napas meminta pengembalian dana untuk bulan Maret. Dengan aturan yang berlaku saat ini, berikut alasan-alasan yang terakumulasi:

- Menanyakan apakah kamar kosong **sekaligus** meminta pengembalian dana: dua cerita yang tidak nyambung.
- Menautkan ke layanan berbagi file alih-alih melampirkan file.
- Mengatakan mengirim dokumen dan kartu, tetapi yang datang berupa tautan.
- Meminta Anda menagih kartu yang dikirim lewat tautan.
- Meminta pengembalian dana, tetapi pengirim tidak cocok dengan reservasi mana pun.
- Mendesak Anda.

Hasilnya sekitar 89%. Karena di atas 75%, AI tidak menyiapkan balasan meskipun Anda sudah mengaktifkannya: email menunggu ditangani manusia.

Yang Anda lakukan:

1. Jangan buka tautannya. Bahkan jangan “sekadar melihat”.
2. Cari di Little Hotelier apakah ada masa inap bulan Maret atas nama tersebut.
3. Jika tidak ada, buka pemberitahuannya, tekan **Tandai sebagai penipuan**, lalu konfirmasi dengan **Arsipkan sebagai sampah**.

Email tersebut dipindahkan ke folder sampah kotak surat Anda dan aplikasi berhenti menganalisis apa pun yang dikirim alamat itu. Hanya alamat itu: jika penipu membuat alamat baru, Anda harus menandainya lagi.

::screenshot{src="/images/blog/demo/en/scam-inbox-file-as-junk.webp" alt="Dialog Arsipkan email ini sebagai sampah dengan pilihan Spam (email yang tidak diinginkan) dan Penipuan / phishing (terpilih), Pindahkan ke folder sampah di kotak surat dicentang, Abaikan email berikutnya dari alamat pengirim dicentang, dan tombol Arsipkan sebagai sampah" caption="Langkah terakhir sebelum mengarsipkannya. Email di balik dialog hanyalah contoh demo lain, bukan penipuan." path="/messaging"}
::

Kami mengupas trik-trik ini di [pesan penipuan yang dikirim ke hotel](/blog/hotel-scam-messages).

## Mana yang diputuskan aturan dan mana yang Anda putuskan

| Keputusan | Aturan | Anda |
|---|---|---|
| Menyisihkan buletin | Ya | Hanya jika ada yang terlewat |
| Mencari reservasi pengirim | Ya | Jika tertulis “Ambigu” atau “Tidak ada reservasi yang cocok” |
| Menandai indikasi penipuan | Ya | Anda yang memutuskan apakah itu penipuan |
| Menyimpan rincian penagihan | Menyarankannya | Anda periksa lalu tekan |
| Membalas tamu | Tidak secara bawaan | Ya |
| Membayar ke rekening baru | Tidak pernah | Setelah menelepon ke nomor yang sudah Anda miliki sebelumnya |

Baris terakhir tidak bisa ditawar. Jika sebuah email meminta Anda memindahkan uang, jawabannya tidak dikirim lewat email.

## Rutinitas lima menit

Dua kali sehari, misalnya pukul 09.00 dan 17.00:

1. **Pertama, pengirim yang tidak Anda kenal.** Buka emailnya dan lihat apakah ada pemberitahuan di bagian atas. Arsipkan yang sudah jelas.
2. **Berikutnya, orang yang ingin menginap.** Hotel Anda kemungkinan bukan satu-satunya yang mereka hubungi.
3. **Lalu, faktur untuk tamu yang check-out hari ini.** Besok mereka sudah kembali ke kantor dan akan menanyakannya lagi.
4. **Dan pertanyaan-pertanyaan.** Dengan jawaban standar yang sudah siap, semuanya selesai cepat.
5. **Setiap Jumat, pemasok.** Sekali cek di **Faktur masuk** dan selesai.

Jika tim Anda lebih dari satu orang, sepakati siapa yang menangani tumpukan keempat. Penipuan paling sering berhasil saat semua orang mengira orang lain sudah memeriksanya.

## Batasan yang perlu diketahui

- **Masih dalam tahap alpha.** Gunakan berdampingan dengan email Anda, bukan menggantikannya.
- **Tidak mengenali semua penipuan.** Banyak frasa yang dipantau berbahasa Inggris. Modus “saya transfer lebih lalu Anda kembalikan selisihnya” yang ditulis dalam bahasa Spanyol bisa lolos tanpa peringatan.
- **Bisa juga keliru ke arah sebaliknya.** Tamu asli yang mengirim paspor lewat tautan Drive mendapat skor 55%.
- **Tidak memperingatkan soal email Booking.com palsu** yang datang dari alamat noreply@: email tersebut diarsipkan seperti email asli. Masuklah ke extranet dengan mengetik alamatnya sendiri, jangan pernah lewat tautan.
- **Email yang diarsipkan tidak muncul di kotak masuk.** Cari di email biasa Anda. Alamat seperti billing@ atau invoices@ juga ikut diarsipkan, yang menjadi alasan lain untuk memindahkan pemasok ke **Faktur masuk**.
- **Tidak membuat reservasi** dari email.
- **Bukan antivirus.** Sistem hanya memeriksa pengirim, tautan, dan teks, bukan isi di dalam lampiran.

## Ringkasan

- Empat tumpukan: ingin menginap, minta faktur, punya pertanyaan, tidak saya percaya. Pemasok ditaruh di tempat lain.
- Pertanyaan kuncinya adalah apakah pengirim punya reservasi di Little Hotelier.
- Aturan Gmail atau Outlook menyingkirkan hal-hal berulang.
- **Kotak masuk** Hotelier Tools menambahkan info reservasi di sampingnya, rincian penagihan yang ditemukan, dan pemberitahuan kemungkinan penipuan beserta alasannya. Program ini tidak memberi label pada email atau memutuskan untuk Anda.
- Perubahan rekening bank dikonfirmasi lewat telepon. Selalu.

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.

Panduan terkait: [menjawab pesan Booking.com](/blog/booking-com-guest-messages), [balasan AI untuk pesan tamu](/blog/ai-replies-guest-messages), dan [membaca email hotel lewat API](/blog/ai-review-hotel-emails-api).
