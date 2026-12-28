---
title: "Tamu minta tanggal yang belum bisa dijual? Simpan di antrean ketersediaan"
seoTitle: "Permintaan ketersediaan hotel: jangan sampai terlewat lagi"
description: "Tamu menanyakan tanggal penuh atau belum ada harga, lalu emailnya tenggelam. Catat manual, atau biarkan antrean memeriksa dan mengabari saat kamar tersedia."
date: 2026-11-05
updated: 2026-12-28
category: operations
tags: [ketersediaan, daftar tunggu, pertanyaan tamu, little hotelier, permintaan grup, pemesanan langsung]
keywords: [tamu tanya tanggal belum tersedia hotel, tindak lanjut permintaan ketersediaan hotel, template log pertanyaan tamu hotel, beri tahu tamu saat kamar tersedia, tarif hotel belum dibuka booking engine, permintaan kamar grup hotel penuh, daftar tunggu hotel tanggal mendatang, waitlist little hotelier, cara melacak permintaan kamar hotel]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-requests.webp
coverAlt: "Halaman Antrean ketersediaan di Hotelier Tools: tombol Tambahkan ke antrean, kartu Halaman daftar tunggu publik bertanda dibuka beserta tautannya, dan daftar dalam antrean dengan tiga permintaan aktif: Tom Walker (email dan WhatsApp, 1 kamar tipe apa pun, 27 hingga 29 November), Lena Fischer (1 Doble Superior, 18 hingga 21 Desember), dan Viajes Ejemplo (agen) yang meminta 3 Doble Estándar ditambah 1 Familiar 4 pax untuk 26 hingga 29 Maret 2027"
featured: true
faq:
  - q: "Apa yang harus saya lakukan saat tamu menanyakan tanggal yang belum saya beri harga?"
    a: "Catat permintaannya lengkap dengan jumlah malam, kamar, dan kontak yang tepat, beri tahu tamu bahwa Anda akan mengabari begitu tanggal tersebut dibuka, lalu periksa daftar itu setiap kali Anda memasukkan tarif baru. Alat seperti antrean ketersediaan Hotelier Tools melakukan pemeriksaan untuk Anda, secara bawaan setiap 3 jam, dan menghubungi tamu saat kamar yang diminta tersedia. Hati-hati: pemeriksaan itu menghitung kamar, bukan harga. Sebelum Anda membuka tanggal tersebut, tandai di Little Hotelier sebagai closed to arrival (CTA) pada setiap tarif."
  - q: "Apakah permintaan ketersediaan menahan kamar untuk tamu?"
    a: "Tidak. Tidak ada kamar yang dipesan atau diblokir. Saat kamar tersedia, tamu menerima pesan berisi tautan pemesanan, dan kamar jatuh kepada siapa pun yang memesan lebih dulu. Sampaikan hal ini dengan jelas di setiap balasan."
  - q: "Bagaimana antrean tahu suatu masa inap benar-benar tersedia?"
    a: "Antrean membaca inventaris Little Hotelier untuk setiap malam dalam masa inap dan mengambil jumlah terendah. Hari kedatangan yang closed to arrival, hari keberangkatan yang closed to departure, atau malam yang tidak ada datanya di inventaris dihitung nol, sehingga ‘tidak ada data’ tidak pernah terbaca sebagai ‘tersedia’. Masa inap minimum, harga, dan kotak Close Channels tidak ikut diperhitungkan."
  - q: "Bagaimana jika hanya sebagian kamar yang diminta agen yang tersedia?"
    a: "Itu disebut kecocokan ‘sebagian’. Secara default, hanya properti yang diberi tahu, sekali saja, agar Anda bisa menelepon agen dan menawarkan kamar yang tersedia. Permintaan tetap berada di antrean sampai semua kamar tersedia."
  - q: "Bisakah tamu menerima pesan yang sama dua kali?"
    a: "Tidak. Satu permintaan hanya mengumumkan sekali bahwa semua yang diminta tersedia, lalu ditutup. Hotelier Tools juga menolak memasukkan orang yang sama dua kali untuk tanggal yang sama, baik permintaan datang dari dasbor, asisten, API, maupun halaman publik."
  - q: "Apakah Hotelier Tools bagian dari Little Hotelier?"
    a: "Tidak. Hotelier Tools adalah alat independen, tidak berafiliasi dengan atau didukung oleh SiteMinder maupun Little Hotelier. Alat ini membaca ketersediaan menggunakan login Little Hotelier milik hotel Anda sendiri dan tidak pernah membuat atau mengubah pemesanan dari antrean."
---

Jika hotel atau B&B Anda menggunakan Little Hotelier dan seorang tamu menanyakan tanggal yang belum bisa Anda jual hari ini (penuh, ditutup, atau belum diberi harga), catat permintaannya lengkap dengan malam, kamar, dan kontaknya, lalu periksa daftar itu setiap kali ada perubahan. Cara tercepat adalah menggunakan antrean yang memeriksa Little Hotelier untuk Anda: **Antrean ketersediaan** dari Hotelier Tools memeriksa setiap permintaan setiap 3 jam dan mengirimkan satu pesan kepada tamu, lengkap dengan tautan pemesanan, begitu semua malam yang mereka minta tersedia.

## Mengapa permintaan ketersediaan sering hilang?

Karena pertanyaannya masuk di satu tempat, sementara jawabannya baru muncul di tempat lain berminggu-minggu kemudian. Kasus yang paling sering terjadi:

- **Email atau WhatsApp tenggelam.** “Apakah ada kamar double untuk minggu pertama Agustus?” masuk di bulan Maret. Saat kamar akhirnya kosong, pesan itu sudah tertimbun 400 email di bawahnya, dan tidak ada yang ingat siapa yang bertanya.
- **Tanggal belum memiliki tarif.** Anda belum memasukkan harga musim panas tahun depan, sehingga booking engine tidak menampilkan apa pun dan tamu memilih mengirim pesan. Anda menjawab “nanti kami kabari”, lalu Anda memasukkan tarif di sore yang sibuk dan lupa.
- **Tanggal sudah penuh terjual.** Pembatalan membebaskan satu kamar pada Selasa pukul 10.00. Tamu yang bertanya di bulan Januari tidak pernah tahu, dan OTA langsung menjualnya lagi.
- **Agen meminta beberapa kamar.** Tiga kamar double dan satu kamar keluarga untuk akhir pekan Paskah. Anda punya dua kamar double. Apakah itu berarti menolak, atau perlu menelepon mereka?
- **Sebagian permintaan menjadi mungkin.** Dua dari tiga malam kosong, atau satu dari dua kamar tersedia. Tidak ada yang sempat memeriksa setiap malam dari setiap permintaan secara manual.

Setiap kasus di atas adalah pemesanan langsung yang sebenarnya sudah ada di kotak masuk Anda.

## Bagaimana cara melacak permintaan ketersediaan secara manual?

Catatan sederhana bisa berhasil asalkan ada yang rutin memperbaruinya. Buat satu baris per permintaan:

| Yang perlu dicatat | Alasannya |
|---|---|
| Tanggal bertanya, dan lewat mana (email, WhatsApp, telepon) | Agar Anda mudah menemukan pesan aslinya |
| Nama, email, dan nomor telepon dengan kode negara | Agar Anda bisa membalas lewat saluran yang sama |
| Malam pertama dan hari keberangkatan | Masa inap butuh setiap malam, bukan hanya malam pertama |
| Jumlah dan tipe kamar, dirinci per tipe untuk grup | “3 double + 1 keluarga” tidak sama dengan “4 kamar” |
| Alasan belum bisa dijual | Penuh, ditutup, atau belum ada tarif: masing-masing memberi tahu kapan harus mengecek lagi |
| Status dan tanggal | Menunggu, ditawarkan, dipesan, batal |

**Kapan harus memeriksa:**

- **Setiap kali Anda memasukkan atau membuka tarif.** Di Little Hotelier, Anda mengatur tarif serta menutup atau membuka tanggal di **Front Desk > Inventory**, satu per satu atau dengan **Bulk Update** ([Pusat Bantuan Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid), per November 2026). Saring catatan Anda berdasarkan tanggal yang baru saja dibuka.
- **Setiap kali ada pembatalan masuk** untuk tanggal yang ada di catatan.
- **Sekali seminggu**, untuk menutup permintaan yang tanggalnya sudah lewat.

**Cara membalas:** kirimkan tautan pemesanan langsung untuk tanggal persis yang tamu minta, nyatakan dengan jelas bahwa tidak ada kamar yang ditahan, dan tetapkan batas waktu jika Anda menawarkannya ke beberapa orang. Jika Anda memakai Gmail, label seperti “Permintaan ketersediaan” membantu mengumpulkan semua email aslinya di satu tempat ([Bantuan Gmail](https://support.google.com/mail/answer/118708)).

Titik lemahnya tetap pada faktor manusia: seseorang harus membandingkan setiap malam di setiap baris dengan inventaris, dan harus ingat untuk melakukannya.

## Cara cepat: Antrean ketersediaan Hotelier Tools

**Antrean ketersediaan** (`/availability-watch`, beta) menyimpan daftar sekaligus menjalankan pemeriksaannya. Anda cukup menambahkan masa inap sekali. Tugas terjadwal akan membaca Little Hotelier untuk seluruh antrean, dan begitu kamar tersedia di setiap malam, tamu, Anda, atau keduanya akan diberi tahu lewat email atau WhatsApp. Tidak ada yang dipesan atau ditahan, dan pesannya menyatakan hal tersebut.

1. Buka **Antrean ketersediaan** dan isi **Tambahkan masa inap untuk dipantau**: malam inap, **Kamar yang dibutuhkan**, dan **Tipe kamar**. Untuk agen, centang **Jumlah berbeda per tipe kamar**. Apakah tanggal tersebut belum dijual? Sebelum menambahkannya, tutup tanggal untuk kedatangan (**CTA**) di Little Hotelier: alasannya dijelaskan di bawah.
2. Di bawah **Beri tahu tamu** dan **Beri tahu properti**, pilih saluran dan kapan masing-masing diberi tahu.
3. Klik **Tambahkan ke antrean**.
4. Lihat kartu **Pemeriksaan antrean**. Pada akun yang sudah terhubung dengan login Little Hotelier, tugas ini otomatis diatur setiap 3 jam, siang dan malam. Jika tertulis **Belum dikonfigurasi**, tekan **Periksa setiap 3 jam**. Untuk jadwal lain, tekan **Ubah** (atau **Pilih**, jika belum ada tugas); jadwal paling sering yang diizinkan adalah setiap 20 menit. Jika seseorang menjeda atau menghapusnya, tidak ada pemeriksaan yang berjalan.

Panduan langkah demi langkah untuk tanggal yang penuh dan pembatalan ada di artikel pendamping, [cara menjalankan daftar tunggu untuk tanggal penuh](/blog/hotel-waitlist-sold-out-dates). Untuk tanggal-tanggal ramai lengkap dengan contoh balasan siap pakai, lihat [Agustus, Paskah, dan akhir pekan panjang](/blog/hotel-waitlist-august-easter-long-weekends). Panduan ini menjelaskan cara antrean mengambil keputusan dan bagaimana permintaan masuk ke dalamnya.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Halaman Antrean ketersediaan: tombol Tambahkan ke antrean, kartu Halaman daftar tunggu publik bertanda dibuka beserta alamatnya, dan daftar dalam antrean dengan tiga entri aktif: Tom Walker lewat email dan WhatsApp untuk 1 kamar tipe apa pun, 27 hingga 29 November 2026, dan Lena Fischer untuk 1 Doble Superior, 18 hingga 21 Desember 2026, keduanya bertanda belum diperiksa; serta Viajes Ejemplo (agen) untuk 3 Doble Estándar ditambah 1 Familiar 4 pax, 26 hingga 29 Maret 2027" caption="Satu daftar untuk semua permintaan: tamu individu, pertanyaan lewat WhatsApp, dan grup agen untuk beberapa bulan ke depan." path="/availability-watch"}
::

### Bagaimana antrean memutuskan suatu masa inap tersedia?

- **Malam dengan jumlah kamar paling sedikit yang menentukan.** Tipe kamar yang punya empat kamar kosong di hari Jumat dan nol di hari Sabtu tidak bisa dijual untuk masa inap Jumat hingga Minggu. Antrean mengambil angka terendah di seluruh malam, yaitu jumlah yang benar-benar bisa Anda jual.
- **Closed to arrival dan closed to departure dihitung penuh.** Hari kedatangan yang ditutup untuk kedatangan, hari keberangkatan yang ditutup untuk keberangkatan, atau malam yang tidak ada datanya di inventaris dihitung nol, meskipun jumlah kamarnya menunjukkan ada. “Tidak ada data” tidak pernah terbaca sebagai “tersedia”.
- **Masa inap minimum tidak diperhitungkan.** Untuk masa inap persis yang diminta, antrean hanya melihat jumlah kamar serta hari kedatangan dan keberangkatan, bukan jumlah malam minimum. Jika tamu meminta satu malam sementara tarif Anda mensyaratkan dua malam, mereka bisa menerima pesan lalu gagal memesan di situs web Anda. Masukkan masa inap sesuai jumlah malam yang memang Anda jual.
- **Harga dan Close Channels juga tidak diperhitungkan.** Antrean tidak melihat apakah malam tersebut sudah memiliki tarif, atau status kotak **Close Channels** di Little Hotelier. Malam yang Anda tutup hanya lewat kotak itu, sementara kamarnya belum terjual, bisa terbaca sebagai tersedia.
- **Untuk tanggal yang belum ada harganya, gunakan CTA.** Tandai malam-malam musim depan sebagai closed to arrival (**CTA**) pada setiap tarif di tiap tipe kamar sampai harga Anda siap, sehingga siapa pun yang ingin tiba di bulan Agustus akan menunggu di antrean. Pemeriksaan pertama setelah Anda memasukkan harga dan menghapus tanda itu akan menemukan kamar tersedia, dan tamu langsung diberi tahu tanpa Anda perlu mencari apa pun.
- **Satu pemeriksaan untuk seluruh antrean.** Semua permintaan yang menunggu diperiksa pada setiap putaran, sehingga dua tamu yang menunggu malam yang sama akan mendengar kabar pembatalan pada waktu yang bersamaan. Little Hotelier dibaca sekali per tanggal kedatangan, bukan sekali per permintaan.
- **Hanya memberi tahu sekali.** Begitu sebuah permintaan diumumkan tersedia, permintaan itu ditutup. Ketersediaan bisa berubah-ubah, dan tamu tidak seharusnya menerima pesan di setiap pemeriksaan untuk kamar yang sama.
- **Masa inap yang sudah dimulai akan dikeluarkan dari antrean**, dan tidak ada pesan yang dikirim.

### Siapa menerima kabar apa: tersedia, sebagian, atau hampir kedaluwarsa

Di bawah **Beri tahu mereka saat** (tamu) dan **Beri tahu kami saat** (Anda), Anda memilih situasi mana yang perlu dikabarkan kepada masing-masing pihak:

| Situasi | Label di formulir | Siapa yang diberi tahu secara bawaan |
|---|---|---|
| **Tersedia**: semua kamar yang diminta bisa dipesan di setiap malam | **Semua yang diminta tersedia** | Tamu dan properti. Permintaan ditutup. |
| **Sebagian**: ada kamar yang tersedia, tetapi lebih sedikit dari yang diminta | **Sebagian kamar tersedia, tetapi tidak semua** | Properti saja. Ini butuh panggilan telepon, bukan email otomatis. |
| **Hampir kedaluwarsa**: masa inap dimulai kurang dari 48 jam lagi dan belum ada hasil | **Hampir kedaluwarsa tanpa hasil** | Properti saja. Kesempatan terakhir Anda menawarkan alternatif. |
| **Tanggal serupa**: tanggal yang diminta masih penuh, tetapi ada masa inap lain yang berbagi minimal satu malam yang tersedia | **Tanggal serupa tersedia** | Properti, dan hanya jika Anda mengaktifkan opsi ini. Tamu juga, jika mereka memintanya. |
| **Kamar lain**: tipe yang diminta penuh, tetapi tipe lain tersedia di malam yang sama | **Tipe kamar lain tersedia** | Sama seperti di atas. |

Hanya situasi pertama yang menutup permintaan. Dua situasi terakhir nonaktif sampai Anda mengaktifkannya di **Tanggal dan kamar serupa** (`/availability-watch/settings`), dan setiap saran hanya dikirim sekali.

Kecocokan sebagian yang tidak berubah hanya dilaporkan sekali, bukan di setiap putaran, dan permintaan tetap menunggu sampai semua kamar tersedia. Ini berlaku untuk kasus agen.

Contoh dengan angka fiktif: Viajes Ejemplo meminta tiga kamar double seharga €90 dan satu kamar keluarga seharga €140, dari 26 hingga 29 Maret 2027. Totalnya €410 per malam atau €1.230 untuk tiga malam. Pada suatu hari Selasa, dua kamar double menjadi tersedia. Agen tersebut tidak menerima email yang tidak bisa mereka tindak lanjuti; Andalah yang menerima pemberitahuan: **Ketersediaan sebagian**. Anda menelepon, menawarkan dua kamar double tersebut (€540 untuk tiga malam), dan permintaan tetap di antrean kalau-kalau sisanya nanti tersedia. Ingat satu hal: jika agen mengambil dua kamar double itu, ubah entrinya menjadi sisa kamar yang masih kurang. Kalau tidak, Anda akan terus menunggu empat kamar untuk pihak yang sekarang hanya butuh dua.

### Email atau WhatsApp, untuk tamu dan untuk Anda

Tamu bisa diberi tahu lewat email, WhatsApp, atau keduanya, dan properti lewat salurannya sendiri. Pesan WhatsApp dikirim dari nomor yang Anda hubungkan ([WhatsApp dengan Little Hotelier](/blog/whatsapp-little-hotelier)); nomor telepon harus menyertakan kode negara, dan Hotelier Tools tidak pernah mengarangnya. Biarkan **Email properti** kosong untuk memakai alamat notifikasi akun Anda. Email untuk tamu ditulis dalam bahasa yang Anda pilih di **Bahasa tamu** dan, jika semua yang diminta tersedia, menyertakan tautan pemesanan langsung dengan tanggal dan jumlah kamar yang sudah terisi otomatis (Anda memerlukan halaman pemesanan). Email itu juga memuat kalimat tetap bahwa pemeriksaan berjalan setiap 3 jam dan daftar ini masih baru: kalimat ini tidak berubah meskipun Anda mengatur pemeriksaan lebih sering. **Riwayat** (`/availability-watch/history`) menyimpan pesan persis yang dikirim untuk setiap permintaan.

::screenshot{src="/images/blog/demo/en/availability-queue-history.webp" alt="Halaman Riwayat daftar tunggu: penghitung 1 Terpenuhi, 1 Kedaluwarsa, 1 Dibatalkan, dan 3 Dengan pesan, lalu entri tertutup: Pierre Dubois, terpenuhi, kamar tersedia dan diumumkan (AVAILABLE Doble Superior ×3, memberi tahu tamu/email, hotel/email) dengan tombol untuk melihat pesan yang dikirim; Lucas Moreau, kedaluwarsa karena masa inap dimulai sebelum ada kamar tersedia; Sean Murphy, dibatalkan properti karena tamu memesan tanggal lain lewat telepon" caption="Setiap permintaan yang ditutup tetap tercatat, lengkap dengan pesan persis yang diterima tamu." path="/availability-watch/history"}
::

### Permintaan yang masuk lewat kotak masuk

Asisten AI ([Chat AI](/blog/ai-assistant-hotel-front-desk), beta, dan asisten Kotak Masuk, alpha) tahu kapan properti Anda menggunakan antrean. Saat tamu menanyakan tanggal dan booking engine tidak menemukan kamar untuk dijual, asisten langsung menawarkan daftar tunggu di balasan yang sama, alih-alih berhenti di “tidak tersedia”. Pertama, asisten memeriksa apakah orang tersebut sudah menunggu berdasarkan email atau nomor telepon, dan tidak pernah menambahkannya dua kali untuk tanggal yang sama. Permintaan muncul sebagai kartu yang tinggal Anda konfirmasi, berisi nama tamu, masa inap, kamar, dan siapa yang akan diberi tahu. Jika hanya sebagian kamar yang bisa dipesan, asisten menawarkan kamar tersebut beserta harganya dan menyarankan antrean untuk sisanya. Selengkapnya di [balasan AI untuk pesan tamu](/blog/ai-replies-guest-messages).

## Biarkan tamu mendaftar di situs Anda: Halaman daftar tunggu publik

**Halaman daftar tunggu publik** (`/availability-watch/public`) memungkinkan tamu menambahkan diri mereka sendiri. Halaman ini nonaktif sampai Anda menyalakan **Halaman dibuka**, dan **Minta tamu mengonfirmasi email mereka (double opt-in)** aktif secara bawaan: permintaan baru masuk antrean setelah tamu mengonfirmasi lewat email. Anda bisa membukanya untuk **Masa inap mendatang apa pun** atau **Hanya masa inap dalam tanggal ini**.

**Bisa dipesan sekarang: pesan langsung, jangan menunggu.** Saat tamu memilih masa inap, formulir memeriksa halaman pemesanan publik Anda (tanpa masuk ke akun Little Hotelier Anda) untuk tanggal dan jumlah tamu tersebut. Jika kamar tersedia, halaman menampilkan harga dengan kode promo langsung Anda yang sudah diterapkan beserta tombol **Pesan sekarang**, dan tidak memasukkan masa inap itu ke daftar tunggu. Jika hanya tipe kamar lain atau jumlah kamar yang lebih sedikit yang tersisa, halaman menampilkan pilihan itu dan membiarkan tamu mendaftar untuk sisanya. Jika harga tersebut tidak bisa dibaca, halaman akan memberi tahu dan tamu tetap bisa mendaftar.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Formulir daftar tunggu publik untuk 18 hingga 21 Desember 2026, 1 kamar untuk 2 dewasa: kotak hijau berisi kabar baik bahwa tanggal ini bisa dipesan sekarang, menampilkan Dormitorio 6 camas mixto, Doble Estándar, Doble Superior, dan Familiar 4 pax, jumlah kamar tersisa, harga coret dan total diskon per tarif, catatan kode diskon langsung DEMOSOL, serta tombol Pesan sekarang" caption="Jika tanggalnya bisa dipesan, tamu langsung melihat harga langsung Anda dan memesan tanpa menunggu." path="/waitlist"}
::

Anda bisa mematikan pemeriksaan ini di **Saat kamar tersedia sekarang**. Di kartu yang sama, Anda dapat menghapus tautan **Pesan di situs kami**. Pengaturan lain mengatur apa yang dilihat tamu:

- **Tampilan halaman pemesanan Anda:** tempelkan alamat `direct-book.com` Anda lalu tekan **Impor**. Di sini Anda memilih apakah foto dan deskripsi kamar ditampilkan.
- **Peringatan kedatangan dan keberangkatan:** halaman memberi peringatan, tidak pernah menolak, saat tamu memilih hari yang biasanya Anda tutup untuk kedatangan atau keberangkatan, lalu menyarankan tanggal yang bisa dipilih.
- **Banner & okupansi halaman publik:** secara bawaan, hanya menampilkan pemberitahuan status untuk beberapa hari ke depan, seperti **Penuh dipesan** atau **Ketersediaan terbatas**. Angka dan persentase dimatikan. Pikirkan dulu sebelum menyalakannya: siapa pun bisa melihatnya, termasuk pesaing.

Tema, warna, banner, nama, alamat, detail kontak, dan tautan peta berada di tempat lain, yaitu di **Pengaturan situs publik** (`/settings/guest-profile`), karena digunakan bersama oleh semua halaman tamu Anda. Setiap detail bisa diambil **Dari kartu properti**, diberi **Nilai khusus untuk halaman ini**, atau diatur ke **Jangan tampilkan**. Alamat login tidak pernah ditampilkan kepada tamu.

::screenshot{src="/images/blog/demo/en/availability-queue-public-settings.webp" alt="Pengaturan halaman daftar tunggu publik: kartu Saat kamar tersedia sekarang dengan pemeriksaan ketersediaan di booking engine dan tautan Pesan di situs kami keduanya aktif, serta kode promo langsung DEMOSOL beserta tautan pemesanannya; di bawahnya, kartu Tampilan halaman pemesanan Anda dengan kolom alamat direct-book.com dan tombol Impor, belum ada yang diimpor" caption="Booking engine diperiksa lebih dulu; di bawahnya, halaman ini mengikuti tampilan halaman pemesanan Anda." path="/availability-watch/public"}
::

### Bagikan tautan yang sudah terisi, atau sematkan formulirnya

**Bagikan dan sematkan** (`/availability-watch/embed`) membuat dua hal yang siap disalin. Pertama, **Tautan** yang langsung mengisi formulir menggunakan nama parameter yang sama dengan halaman pemesanan Anda (`checkInDate`, `checkOutDate`, `items[0][adults]`, `promocode`, `locale`), sehingga Anda bisa membalas pertanyaan tamu dengan tautan yang sudah terisi tanggal mereka. Kedua, **Bingkai untuk situs Anda**: sebuah `<iframe>` dengan lebar penuh atau 480, 640, atau 800 px, lengkap dengan pratinjau. Hanya halaman publik ini yang bisa disematkan di situs web lain; bagian dasbor lainnya tidak bisa.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="Halaman Bagikan dan sematkan: kolom yang diisi tautan meliputi malam inap, kamar, dewasa, anak-anak, tipe kamar (opsional), bahasa diatur ke bahasa tamu sendiri, dan kode promo menampilkan DEMOSOL, serta kartu Tautan berisi alamat daftar tunggu, tombol salin tautan, dan buka" caption="Balas pertanyaan tamu dengan tautan yang sudah terisi tanggal menginap mereka." path="/availability-watch/embed"}
::

## Antrean menjadi masukan untuk harga Anda

Orang yang menunggu suatu malam berarti ada permintaan untuk malam itu. Di fitur harga dinamis Hotelier Tools (alpha), setiap pihak yang menunggu menaikkan rekomendasi harga malam tersebut sebesar 3%, hingga maksimal 12% per malam, hanya untuk tipe kamar yang mereka minta, dan tamu yang sama hanya dihitung sekali. Anda bisa mengubah atau mematikannya di aturan harga (`/pricing/settings/rules`): **Naikkan per tamu di daftar tunggu** dan **Untuk daftar tunggu, jangan pernah naik lebih dari**. Lihat [harga dinamis untuk hotel kecil](/blog/dynamic-pricing-little-hotelier).

## Untuk pengembang: MCP dan REST

Alat MCP (`availability_watch_list`, `_add`, `_update`, `_cancel`, `_check_now`, `_schedule`, `_set_schedule`, plus `list_room_types`) dan REST API (`/api/v1/availability-watch`) melakukan hal yang sama, dengan pemeriksaan duplikat yang sama. Memeriksa antrean akan mengirim pesan sungguhan, sehingga Chat AI akan meminta konfirmasi Anda terlebih dahulu. Lihat [panduan API Little Hotelier](/blog/little-hotelier-api) dan [cara menghubungkan Claude ke Little Hotelier](/blog/connect-claude-to-little-hotelier).

## Apa yang tidak dilakukan antrean

- **Tidak menahan atau memesan kamar.** Kamar jatuh kepada siapa pun yang memesan lebih dulu, di saluran mana pun.
- **Tidak membuat pemesanan** atau mengubah apa pun di Little Hotelier.
- **Kecepatannya mengikuti jadwal.** Dengan pemeriksaan standar, pesan bisa butuh beberapa jam. Di musim ramai, ubah menjadi setiap 20 atau 30 menit.
- **Tidak mendahulukan yang mendaftar lebih awal.** Antrean memberi tahu semua orang yang cocok pada pemeriksaan yang sama. Jika Anda ingin mengatur urutan, atur agar hanya Anda yang diberi tahu lalu hubungi tamu satu per satu.
- **Hanya melihat apa yang ditampilkan Little Hotelier.** Jika pembacaan inventaris mengembalikan tarif tetapi tanpa jumlah kamar, halaman menampilkan **Little Hotelier tidak mengembalikan jumlah kamar** alih-alih menganggap tanggalnya penuh.
- **Tidak memeriksa harga atau masa inap minimum.** Sebelum memasukkan tanggal yang belum Anda jual ke antrean, ingat kembali trik **CTA** di atas.

::demo-cta{path="/availability-watch"}
::

Semua yang dilakukan antrean ada di [halaman daftar tunggu](/tools/bot/waitlist). Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan atau didukung oleh SiteMinder maupun Little Hotelier. Alat ini membaca ketersediaan menggunakan login Little Hotelier milik hotel Anda sendiri dan tidak pernah membuat atau mengubah pemesanan dari antrean.
::

Lihat juga: [apa yang harus dikatakan saat Agustus, Paskah, dan akhir pekan panjang](/blog/hotel-waitlist-august-easter-long-weekends), [CTA, CTD, masa inap minimum, dan stop sell](/blog/little-hotelier-cta-ctd-stop-sell), [alamat email hotel untuk faktur pemasok](/blog/hotel-email-address), [kode promo di Little Hotelier](/blog/little-hotelier-promo-codes).

## Ringkasan

- Permintaan sering hilang karena pertanyaan datang jauh sebelum jawabannya: pesan tenggelam, tanggal belum ada harga, malam penuh terjual, permintaan grup, dan kecocokan sebagian.
- Secara manual: catat malam inap, kamar per tipe, kontak, dan alasan belum bisa dijual, lalu periksa setiap kali Anda memasukkan tarif atau menerima pembatalan.
- **Antrean ketersediaan** Hotelier Tools (beta) memeriksa semua permintaan dalam satu jadwal, secara bawaan setiap 3 jam, menghitung malam tanpa data dan kedatangan tertutup sebagai penuh, serta memberi tahu tamu sekali saja lengkap dengan tautan pemesanan.
- Secara default, kecocokan sebagian dan permintaan yang hampir kedaluwarsa hanya dikirim ke properti; saat semua yang diminta tersedia, keduanya diberi tahu.
- Tamu bisa mendaftar sendiri dari halaman publik yang, jika tanggalnya sudah bisa dipesan sekarang, menawarkan pemesanan langsung lebih dulu. Tidak ada kamar yang pernah ditahan.
