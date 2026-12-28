---
title: "Daftar tunggu (waiting list) hotel dengan Little Hotelier: cara mengelolanya saat tanggal penuh"
seoTitle: "Daftar tunggu hotel saat kamar penuh: cara mengelolanya"
description: "Cara menangani tamu saat tanggal penuh: spreadsheet, pemeriksaan otomatis setiap 3 jam, dan halaman tempat tamu mendaftar sendiri."
date: 2026-10-03
updated: 2026-12-28
category: guests
tags: [daftar tunggu, pembatalan, pemesanan langsung, little hotelier, ketersediaan]
keywords: [waiting list hotel, arti waitlisted di hotel, daftar tunggu hotel penuh, daftar tunggu pembatalan hotel, waiting list little hotelier, formulir waiting list hotel, isi kamar batal hotel]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-history.webp
coverAlt: "Halaman riwayat daftar tunggu di Hotelier Tools: penghitung untuk terpenuhi, kedaluwarsa, dibatalkan, dan dengan pesan, serta tiga entri tertutup di bawahnya; untuk yang pertama, Pierre Dubois, kamar tersedia dan sudah diberitahukan, dengan tombol Apa yang dikirim"
faq:
  - q: "Apakah Little Hotelier memiliki daftar tunggu?"
    a: "Setahu kami tidak: pencarian kata ‘waitlist’ di pusat bantuan Little Hotelier tidak menghasilkan artikel apa pun pada Oktober 2026. Anda bisa mencatatnya di spreadsheet, atau menggunakan alat yang memantau ketersediaan untuk Anda."
  - q: "Apakah masuk ke daftar tunggu hotel berarti memesan kamar?"
    a: "Tidak. Masuk dalam daftar tunggu berarti hotel akan memberi tahu Anda jika ada kamar yang tersedia untuk tanggal Anda. Tidak ada kamar yang dipesan, dan Anda tidak membayar apa pun sampai benar-benar memesan."
  - q: "Seberapa cepat tamu di daftar tunggu diberi tahu saat ada kamar kosong?"
    a: "Dengan spreadsheet, segera setelah seseorang melihat pembatalan dan memeriksa daftar tersebut. Dengan daftar tunggu di Hotelier Tools, pada pemeriksaan berikutnya: setiap 3 jam secara bawaan. Anda dapat menurunkannya hingga setiap 20 menit."
  - q: "Bisakah tamu mendaftarkan diri sendiri ke daftar tunggu?"
    a: "Ya, melalui halaman daftar tunggu publik di Hotelier Tools. Halaman ini nonaktif sampai Anda mengaktifkannya, meminta persetujuan tamu, dan secara bawaan mewajibkan tamu mengonfirmasi alamat email mereka sebelum bergabung. Jika tanggal tersebut sudah bisa dipesan di situs web Anda, halaman akan menawarkan pemesanan langsung alih-alih menunggu."
  - q: "Apa yang terjadi jika hanya sebagian kamar yang tersedia?"
    a: "Secara default, hanya pihak properti yang diberi tahu, satu kali, agar Anda bisa menghubungi tamu dan mencari solusi. Permintaan tetap berada di daftar sampai semua kamar yang diminta tersedia."
  - q: "Apakah formulir daftar tunggu diperbolehkan menurut GDPR?"
    a: "Bisa, asalkan tamu menyetujuinya dan Anda hanya menggunakan data mereka untuk masa inap tersebut. Formulir Hotelier Tools mewajibkan kotak persetujuan, menampilkan pemberitahuan privasi yang dibuat dari detail properti Anda, dan menghapus detail kontak dari entri yang sudah ditutup setelah 90 hari."
---

Jika hotel atau B&B Anda menggunakan Little Hotelier dan kamar Anda penuh, daftar tunggu adalah daftar tamu yang menginginkan malam-malam tersebut dan akan dihubungi jika ada kamar yang tersedia. Anda bisa menjalankannya di spreadsheet dengan peringatan pembatalan dari Little Hotelier, atau membiarkan Hotelier Tools memeriksa ketersediaan Anda setiap 3 jam dan mengirim pesan kepada tamu saat semua malam yang mereka minta sudah tersedia.

Mencari contoh pesan untuk bulan Agustus, Paskah, atau libur panjang? Semuanya ada di [panduan musim ramai, lengkap dengan balasan siap salin](/blog/hotel-waitlist-august-easter-long-weekends). Di bawah ini adalah metode lengkapnya.

## Apa arti “waitlisted” di hotel?

Artinya Anda meminta tanggal yang sudah penuh, dan hotel akan menghubungi Anda jika ada kamar yang tersedia. Tidak ada kamar yang dipesan dan tidak ada yang dibayar. Ketika pesan datang, kamar menjadi milik siapa pun yang memesan lebih dulu, jadi pesan daftar tunggu yang baik selalu menyertakan tautan untuk langsung memesan tanggal tersebut.

## Mengapa menyimpan daftar tunggu saat Booking.com menampilkan hotel Anda penuh?

- **Kamar batal cepat terjual kembali.** Kamar yang dibatalkan langsung kembali dijual di semua kanal sekaligus, dan tamu OTA bisa memesannya sebelum Anda sempat mengingat siapa yang bertanya.
- **Tamu yang menelepon Anda bisa memesan di situs web Anda**, tanpa komisi OTA ([berapa persen komisi Booking.com](/blog/booking-com-commission)).
- **Menunjukkan permintaan.** Daftar malam yang diinginkan orang tetapi tidak bisa mereka dapatkan sangat berguna saat Anda menetapkan harga tahun depan.

Little Hotelier tampaknya tidak memiliki daftar tunggu sendiri: pencarian kata “waitlist” di pusat bantuannya tidak menghasilkan artikel apa pun pada Oktober 2026. Jadi Anda perlu mengelolanya sendiri, secara manual atau dengan bantuan alat.

## Metode manual: spreadsheet plus peringatan pembatalan

### 1. Siapkan sheet-nya

Satu baris per permintaan, dengan kolom-kolom berikut:

| Kolom | Contoh |
|---|---|
| Diminta pada | 3 Mar |
| Nama dan kontak | Ana, ana@example.com, +34 600 000 000 |
| Kedatangan dan keberangkatan | 14–16 Mei |
| Kamar dan tipe | 1 double |
| Fleksibel? | ±1 hari |
| Setuju dihubungi | Ya, lewat email |
| Status | Ditawarkan 11 Mei, 10.05 |

### 2. Dapatkan peringatan saat kamar tersedia

- **Aplikasi seluler Little Hotelier:** ketuk roda pengaturan, lalu **Notification settings**, dan aktifkan notifikasi **Reservations** (sudah mencakup pembatalan), baik sebagai notifikasi push maupun email ([pusat bantuan Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/12055494-notifications-in-the-little-hotelier-mobile-app)).
- **Aplikasi Booking.com Pulse:** peringatan waktu nyata untuk pemesanan baru dan pembatalan ([Partner Help](https://partner.booking.com/en-us/help/first-steps/online-bookable/using-pulse-app)).

### 3. Saat pembatalan masuk

1. Filter sheet berdasarkan tanggal yang baru tersedia.
2. Periksa di Little Hotelier bahwa **setiap malam** dari masa inap yang diminta sudah tersedia. Tamu yang menginginkan tiga malam membutuhkan ketiga-tiganya.
3. Kirim pesan kepada kandidat pertama yang cocok dengan tautan pemesanan langsung Anda dan batas waktu, misalnya: “Saya menawarkannya kepada Anda lebih dulu hingga pukul 12.00; kamar tidak ditahan, jadi orang lain bisa memesannya di situs web sebelum Anda”.
4. Tidak ada jawaban hingga batas waktu? Lanjutkan ke orang berikutnya.
5. Perbarui status. Hapus baris setelah tanggalnya berlalu.

Titik lemahnya ada pada manusia. Seseorang harus melihat peringatan, membuka sheet, dan memeriksa setiap malam secara manual, padahal pembatalan tidak menunggu jam kerja.

## Siapa yang ditawari lebih dulu, dan perlukah menahan kamar?

Pilih satu aturan dan tuliskan di bagian atas sheet:

- **Sesuai urutan permintaan.** Sederhana dan mudah dijelaskan.
- **Yang paling cocok lebih dulu.** Kecocokan persis, atau masa inap terpanjang, didahulukan.
- **Semua orang sekaligus.** Kirim pesan ke semua yang cocok; siapa yang memesan lebih dulu yang mendapatkannya. Ini cara tercepat, tetapi sebagian tamu akan kecewa.

Daftar otomatis Hotelier Tools bekerja dengan cara ketiga: alat ini memberi tahu semua orang yang cocok dalam pemeriksaan yang sama. Jika Anda ingin menjaga urutan, atur agar hanya Anda yang diberi tahu lalu hubungi mereka sendiri (langkah 3 di bawah menjelaskan caranya).

**Menahan kamar** adalah janji yang harus Anda tepati di semua kanal. Jika ingin menahannya selama satu jam, buat reservasi sementara di Little Hotelier agar channel manager Anda berhenti menjualnya, lalu kirim tautan pembayaran untuk reservasi tersebut. Dengan Little Hotelier Pay, **Send Payment Request** melakukan hal itu ([permintaan pembayaran](https://helpcentre.littlehotelier.com/en/articles/8673558-little-hotelier-pay-payment-requests)). Jika Anda tidak menahan kamar, katakan dengan jelas: “tidak ada kamar yang ditahan sampai Anda memesan”. Menutup malam di semua kanal adalah alat yang berbeda, yang dijelaskan di [CTA, CTD, masa inap minimum, dan stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## Cara otomatis: biarkan Hotelier Tools memantau Little Hotelier

**Antrean ketersediaan** di Hotelier Tools (`/availability-watch`, beta) menyimpan daftar dan melakukan pemeriksaan. Tugas terjadwal memeriksa seluruh antrean di Little Hotelier setiap 3 jam, termasuk malam hari. Saat menemukan semua kamar yang diminta tersedia di setiap malam, tamu, Anda, atau keduanya akan menerima pesan melalui email atau WhatsApp. Tidak ada kamar yang dipesan atau ditahan, dan pesan tersebut menyatakannya dengan jelas.

1. Buka **Antrean ketersediaan** dan masuk ke **Tambahkan masa inap untuk dipantau**.
2. Pilih **malam** pertama dan terakhir. Atur **Kamar yang dibutuhkan** (di setiap malam) dan **Tipe kamar**; biarkan tipe kamar kosong jika tipe apa pun boleh. Untuk rombongan campuran, centang **Jumlah berbeda per tipe kamar**.
3. Di bawah **Beri tahu tamu**, pilih **Kanal** dan masukkan email atau nomor telepon mereka beserta kode negara. Di bawah **Beri tahu properti**, tambahkan kontak Anda, atau biarkan email kosong untuk menggunakan alamat akun Anda. Lebih suka menelepon mereka dan menjaga urutan sendiri? Biarkan kanal tamu kosong: kolomnya akan bertuliskan **Jangan beri tahu tamu** dan hanya Anda yang akan menerima pemberitahuan.
4. Pilih kapan masing-masing diberi tahu: **Semua yang diminta tersedia** (menutup permintaan), **Sebagian kamar tersedia, tetapi tidak semua** (secara bawaan hanya properti), atau **Hampir kedaluwarsa tanpa hasil** (masa inap dimulai dalam kurang dari 48 jam; sekali lagi hanya properti secara bawaan).
5. Tekan **Tambahkan ke antrean**.
6. Lihat kartu **Pemeriksaan antrean**. Akun yang sudah terhubung dengan Little Hotelier akan dibuatkan tugas ini secara otomatis setiap 3 jam, jadi biasanya statusnya **Berjalan**. Jika tertulis **Belum dikonfigurasi**, tekan **Periksa setiap 3 jam**. **Ubah** memungkinkan Anda memilih frekuensi lain, hingga setiap 20 menit.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Halaman antrean ketersediaan: tombol Tambahkan ke antrean, kartu Halaman daftar tunggu publik bertanda dibuka beserta alamatnya, dan Dalam antrean dengan tiga entri aktif: Tom Walker, satu kamar tipe apa pun; Lena Fischer, satu Doble Superior; dan contoh agen yang meminta tiga Doble Estándar serta satu Familiar 4 pax" caption="Setiap permintaan adalah satu entri dengan malam, kamar, dan kanal yang digunakan." path="/availability-watch"}
::

Tombol **Periksa antrean sekarang** menjalankan pemeriksaan yang sama seketika. Hati-hati: ini bukan uji coba, tombol ini benar-benar mengirim pesan.

### Contoh dengan angka

Hostal Mirador (nama fiktif, seperti semua nama dalam contoh ini) penuh untuk akhir pekan 14 hingga 16 Mei 2027. Ada dua orang dalam daftar:

- **Marta Gil** menginginkan kamar double untuk malam Jumat 14 dan Sabtu 15.
- **Pablo Rey** menginginkan kamar double untuk tiga malam: Kamis 13, Jumat 14, dan Sabtu 15.

Pada Selasa 11, pukul 09.10, seseorang membatalkan kamar double untuk malam Jumat dan Sabtu. Pada pemeriksaan berikutnya, paling lama tiga jam kemudian, hal ini terjadi:

1. Marta menerima email, “Ada kamar untuk tanggal Anda”, dengan tombol **Pesan sekarang** dan tanggalnya sudah terisi. Permintaannya ditutup.
2. Pablo tidak menerima apa pun, karena malam Kamis masih penuh. Jika **Tawarkan tanggal serupa** aktif, dan ia menyetujuinya, ia bisa ditawari Jumat hingga Minggu.
3. Anda menerima salinan untuk properti.

Jika Marta memesan dua malam di situs web Anda seharga €85 per malam, itu berarti €170 pemesanan langsung. Dengan OTA yang memungut komisi 15%, sebagai contoh, komisi untuk masa inap yang sama seharusnya €25,50. Dan jika Marta sedang di dokter gigi dan melewatkan email tersebut, kamar tetap dijual: siapa saja bisa mengambilnya.

### Hal yang perlu diketahui sebelum mengandalkannya

- **Malam terpadat yang menentukan.** Masa inap hanya dianggap tersedia jika setiap malam memiliki kamar yang diminta. Malam tanpa data dianggap penuh, tidak pernah dianggap tersedia.
- **Tutup kedatangan dan tutup keberangkatan diperhitungkan.** Jika hari kedatangan ditutup untuk kedatangan, atau hari keberangkatan ditutup untuk keberangkatan, masa inap dianggap tidak bisa dijual.
- **Harga dan Close Channels tidak diperhitungkan.** Pemeriksaan tidak melihat apakah malam tersebut memiliki tarif, atau melihat kotak **Close Channels** di Little Hotelier. Jika Anda menutup suatu malam hanya dengan cara itu dan masih ada kamar yang belum terjual, pesan bisa saja terkirim. Jangan tambahkan siapa pun untuk malam-malam tersebut sebelum membaca langkah persiapan di bawah ini.
- **Masa inap minimum tidak diperiksa untuk tanggal persisnya.** Jika seseorang menunggu satu malam saja dan tarif Anda mensyaratkan dua malam, pesan bisa tetap terkirim sementara situs web Anda tidak mengizinkan mereka memesan. Hapus batas minimum untuk malam tersebut di Little Hotelier, atau masukkan masa inap sesuai jumlah malam yang benar-benar Anda jual.
- **Tautan pemesanan memerlukan halaman pemesanan langsung Anda.** Tanpanya, email tetap terkirim tanpa tombol pemesanan.
- **Satu pesan per permintaan masa inap.** Setelah pesan terkirim, permintaan langsung ditutup. Jika tamu tidak sempat mendapatkan kamar itu, mereka harus ditambahkan kembali. **Riwayat** (`/availability-watch/history`) menyimpan teks persis yang telah dikirim, yang sangat membantu saat tamu membalas.
- **Tidak ada yang masuk dua kali untuk tanggal yang sama.** Pencocokan dilakukan berdasarkan email atau nomor telepon.
- **Pesan WhatsApp** dikirim dari nomor WhatsApp yang sudah Anda hubungkan (lihat [WhatsApp dengan Little Hotelier](/blog/whatsapp-little-hotelier)). Jika tidak ada yang terhubung, hanya email yang dikirim.
- **Tidak ada tugas, tidak ada pemeriksaan.** Jika seseorang menjeda atau menghapus tugas tersebut, daftar hanya akan diam saja, dan tidak ada yang mengaktifkannya kembali untuk Anda.

Di musim puncak, tiga jam bisa terasa sangat lama. Kamar yang kosong pada pukul 09.10 mungkin baru ketahuan menjelang pukul 12.10, dan saat itu orang lain mungkin sudah membelinya. Periksa lebih sering, atau telepon mereka sendiri jika masa inapnya untuk besok. Teks yang dibaca tamu akan tetap bertuliskan “setiap 3 jam”, karena teks tersebut bersifat tetap.

Tidak semua permintaan berasal dari malam yang habis terjual. Tamu bisa saja meminta tanggal yang belum Anda buka, atau agen mungkin menginginkan kamar lebih banyak daripada yang Anda miliki. Antrean yang sama menangani keduanya, tetapi tanggal yang belum dibuka memerlukan satu langkah terlebih dahulu: tandai sebagai ditutup untuk kedatangan di Little Hotelier. Hal tersebut dijelaskan dalam [cara mengelola antrean permintaan ketersediaan](/blog/hotel-availability-requests-queue).

### Tawarkan tanggal serupa atau kamar lain

Sering kali masalahnya hanya pada satu malam. Di bawah **Tanggal dan kamar serupa** (`/availability-watch/settings`) terdapat dua opsi, keduanya nonaktif secara bawaan:

- **Tawarkan tanggal serupa.** Sistem mencari masa inap yang bisa dipesan dan berbagi setidaknya satu malam dengan tanggal yang diminta. Anda mengatur **Hari sebelum check-in** dan **Hari sesudah check-out**, dari 0 hingga 7; keduanya diatur ke 1 secara bawaan. Sistem menawarkan maksimal tiga pilihan.
- **Tawarkan tipe kamar lain.** Jika permintaan menyebutkan tipe kamar tertentu, sistem mencari tipe lain yang tersedia pada malam yang sama dan berkapasitas tamu yang sama.

Pemeriksaan di sini lebih ketat: sistem turut memeriksa masa inap minimum dan maksimum. Setiap saran hanya dikirim sekali dan tidak menutup permintaan, jadi tamu tetap menunggu tanggal yang mereka inginkan. Secara default saran dikirim kepada Anda; tamu hanya menerimanya jika mereka menyetujuinya di halaman publik atau Anda memilihnya di bawah **Beri tahu mereka saat**.

### Bagaimana daftar tunggu memengaruhi harga Anda

Setiap pihak yang menunggu suatu malam menaikkan rekomendasi harga malam tersebut sebesar 3%, hingga maksimal 12% per malam, di fitur harga dinamis Hotelier Tools (alpha). Daftar tunggu yang penuh adalah tanda permintaan, dan rekomendasi harga menunjukkannya. Ini sekadar rekomendasi: autopilot nonaktif secara bawaan ([harga dinamis untuk hotel kecil](/blog/dynamic-pricing-little-hotelier)).

::demo-cta{path="/availability-watch"}
::

## Biarkan tamu bergabung dari situs web Anda: halaman daftar tunggu publik

Daripada mengetik setiap permintaan sendiri, biarkan tamu mendaftarkan diri mereka sendiri. **Halaman publik** daftar tunggu (`/availability-watch/public`) nonaktif sampai Anda membukanya.

1. Aktifkan **Halaman dibuka**. Alamatnya menggunakan nama (slug) halaman pemesanan Little Hotelier Anda.
2. Di bawah **Masa inap mana**, pilih **Masa inap mendatang apa pun** atau **Hanya masa inap dalam tanggal ini**. Atur **Masa inap terpanjang (malam)**, 14 secara bawaan; **Tipe kamar mana** yang Anda tawarkan; dan **Kamar per permintaan (maks.)**, 2 secara bawaan, hingga maksimal 10.
3. Di bawah **Perlindungan**, biarkan **Minta tamu mengonfirmasi email mereka (double opt-in)** tetap aktif: tamu menekan tombol di email sebelum bergabung, dan tautan berlaku selama 48 jam. Halaman ini juga membatasi daftar hingga 100 orang yang menunggu dan 40 pendaftaran per hari. **Izinkan tamu meninggalkan nomor telepon untuk WhatsApp** nonaktif secara bawaan.
4. Jika mau, tulis **Teks di bagian atas halaman** dan periksa **Peringatan kedatangan dan keberangkatan**: jika Anda tidak menerima kedatangan hari Minggu, halaman ini akan menjelaskannya dan menyarankan tanggal yang bisa dipesan.
5. Tekan **Simpan perubahan**, lalu **Salin tautan**. Pasang di situs web Anda dan di balasan “maaf, kami penuh” Anda.

Tamu memilih tanggal dan, jika mau, tipe kamar; meninggalkan alamat email dan mencentang kotak persetujuan. Halaman ini tidak masuk ke Little Hotelier Anda: pemeriksaan dilakukan secara terpisah oleh tugas terjadwal. Halaman ini dilindungi dari bot, dan entri yang sudah ditutup akan dihapus detail kontaknya setelah 90 hari. Properti Anda adalah pengendali data, dan pemberitahuan privasi dibuat dari **Profil properti** Anda, jadi pastikan nama resmi dan alamat Anda sudah terisi.

### Jika masih ada kamar, halaman akan menawarkan pemesanan

Sebelum menambahkan siapa pun, halaman akan memeriksa situs web pemesanan publik Anda untuk tanggal dan jumlah tamu tersebut. Jika masa inap bisa dipesan, halaman menampilkan harga dan tombol **Pesan sekarang**, serta tidak menambahkan tamu ke antrean. Jika hanya tipe kamar lain yang tersisa, halaman menampilkannya dan tetap mengizinkan tamu mendaftar untuk tipe kamar yang mereka inginkan. Jika halaman tidak bisa membaca situs web Anda, sistem akan memberi tahu dan tetap mengizinkan mereka bergabung. Fitur ini aktif secara bawaan, dan Anda dapat mengubahnya di bawah **Saat kamar tersedia sekarang**.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Formulir daftar tunggu publik dengan tiga malam terpilih dan kotak hijau bertuliskan Kabar baik: Anda bisa memesan tanggal ini sekarang, disertai empat tipe kamar, jumlah kamar tersisa, harga dengan diskon pemesanan langsung, dan tombol Pesan sekarang" caption="Jika tanggal sudah bisa dipesan, tamu langsung memesan alih-alih menunggu." path="/waitlist" width="1100" height="1000"}
::

## Apakah daftar tunggu cocok untuk hostel dan tempat tidur asrama?

Ya. Pilih tipe kamar asrama dan jumlah unit yang dibutuhkan rombongan. Pemeriksaan membaca ketersediaan sesuai cara Little Hotelier menghitungnya untuk tipe kamar tersebut, jadi jika Anda menjual asrama per tempat tidur, masukkan jumlah tempat tidur. Untuk rombongan yang bersedia dibagi ke beberapa tipe kamar, gunakan **Jumlah berbeda per tipe kamar**, dan biarkan pemberitahuan kecocokan sebagian tetap aktif untuk Anda: kecocokan sebagian adalah momen untuk menelepon tamu.

Anda dapat melihat ringkasan semua fiturnya di [halaman daftar tunggu](/tools/bot/waitlist). Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan atau didukung oleh SiteMinder maupun Little Hotelier. Alat ini membaca ketersediaan menggunakan login Little Hotelier milik hotel Anda sendiri dan tidak pernah mengubah reservasi dari daftar tunggu.
::

## Ringkasan

- Daftar tunggu berfungsi untuk memberi tahu orang yang bertanya saat pembatalan membebaskan tanggal mereka, sehingga mereka bisa memesan di situs web Anda.
- Cara manual: spreadsheet, peringatan pembatalan di aplikasi Little Hotelier atau Pulse, serta aturan yang jelas mengenai siapa yang didahulukan.
- Cara otomatis: **Antrean ketersediaan** (beta) di Hotelier Tools memeriksa setiap malam dari masing-masing masa inap, setiap 3 jam secara bawaan, lalu mengirim pesan berisi tautan pemesanan. Alat ini memberi tahu semua orang yang cocok dan tidak menahan kamar.
- Jika yang mereka minta masih penuh, alat ini dapat menawarkan tanggal serupa atau kamar lain. Anda yang mengaktifkannya.
- Dengan halaman publik, tamu mendaftarkan diri mereka sendiri, disertai persetujuan dan konfirmasi email. Jika masih ada kamar, halaman langsung menawarkan pemesanan.
