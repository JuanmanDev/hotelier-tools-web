---
title: "Atur Little Hotelier dengan AI Anda: apa yang bisa diubah dan apa yang Anda lakukan sendiri"
seoTitle: "Atur Little Hotelier dengan AI: apa yang bisa diubah"
description: "Pengaturan Little Hotelier yang bisa diubah AI seperti Claude atau ChatGPT, yang tidak tersentuh, dan cara memintanya dengan aman, langkah demi langkah."
date: 2026-12-28
category: ai
tags: [ai, little hotelier, pengaturan, mcp, harga, kanal]
keywords: [atur little hotelier dengan ai, integrasi little hotelier chatgpt, little hotelier claude, ubah harga little hotelier dengan ai, tutup kedatangan booking.com little hotelier, pengaturan little hotelier, otomatisasi little hotelier]
feature: api-mcp
demoPath: /price-recommendations
cover: /images/blog/demo/en/price-recommendations-apply-dialog.webp
coverAlt: "Jendela Terapkan ke Little Hotelier di demo Hotelier Tools: tiga malam kamar Doble Estándar dengan harga saat ini dan harga baru, serta peringatan bahwa tidak ada pembatalan otomatis"
faq:
  - q: "Bisakah ChatGPT mengatur Little Hotelier?"
    a: "Sebagian. Setelah terhubung melalui Hotelier Tools, ChatGPT bisa membaca harga, batasan, dan deskripsi Anda, lalu mengubah sebagian di antaranya jika Anda memberinya akses penuh. Tergantung paket OpenAI Anda, mungkin hanya baca saja yang tersedia. Membuat kamar, tarif, atau pajak tetap dilakukan di Little Hotelier."
  - q: "Bisakah AI mengubah sesuatu tanpa meminta izin saya?"
    a: "Tergantung di mana Anda menggunakannya. Di Chat AI dalam Hotelier Tools, setiap perubahan menunggu hingga Anda menekan ‘Konfirmasi dan jalankan’. Di AI milik Anda sendiri, kartu konfirmasi seperti itu tidak ada: begitu AI memanggil alat yang menulis data, perubahan langsung terjadi. Karena itu, sebaiknya hubungkan dengan akses Hanya baca."
  - q: "Bisakah AI membuat tipe kamar atau tarif baru?"
    a: "Tidak. AI juga tidak menyentuh pajak, tempat tidur, foto, pengguna, atau koneksi kanal. Semua itu tetap Anda kerjakan di Little Hotelier."
  - q: "Bisakah perubahan harga dibatalkan?"
    a: "Tidak ada pembatalan otomatis. Catat harga lama, atau minta AI menampilkannya lebih dulu, lalu ketik ulang jika perlu. Setiap harga yang diterapkan tercatat di Riwayat & hasil."
  - q: "Apakah deskripsi yang diubah AI langsung tampil di halaman pemesanan saya?"
    a: "Secara bawaan tidak. Perubahan disimpan di Hotelier Tools. Agar tamu yang memesan bisa membacanya, Anda perlu menyalin dan menempelkannya ke Little Hotelier."
  - q: "Apakah ini fitur resmi dari Little Hotelier?"
    a: "Tidak. Hotelier Tools adalah produk independen yang terhubung menggunakan akun login hotel Anda sendiri. Produk ini tidak berafiliasi dengan, maupun didukung oleh, SiteMinder atau Little Hotelier."
---

Jika hotel atau penginapan Anda menggunakan Little Hotelier, Anda bisa mengubah sebagian pengaturannya lewat AI seperti Claude atau ChatGPT dengan menghubungkannya melalui Hotelier Tools. Harga serta penutupan kedatangan atau keberangkatan langsung masuk ke Little Hotelier, penutupan untuk satu kanal tertentu masuk ke channel manager, sedangkan deskripsi tetap berada di Hotelier Tools sampai Anda menempelkannya sendiri.

Selebihnya tetap menjadi tugas Anda: membuat kamar, tarif, dan pajak, atau menghubungkan kanal. Panduan ini memisahkan keduanya agar Anda tidak mengira suatu perubahan sudah berlaku padahal belum pernah meninggalkan layar Anda.

## Jawaban singkatnya

- **Langsung masuk:** harga untuk malam tertentu, serta membuka atau menutup kedatangan dan keberangkatan.
- **Masuk ke channel manager (SiteMinder):** menghentikan penjualan, kedatangan, atau keberangkatan di satu kanal saja, misalnya Booking.com.
- **Tetap di Hotelier Tools:** aturan harga, deskripsi, terjemahan, dan detail kamar.
- **Tidak dilakukan AI:** kamar, tarif, pajak, foto, pengguna, dan koneksi kanal.

## Masalahnya: tiga keputusan di beberapa menu berbeda

Festival kota sebentar lagi tiba. Anda ingin menaikkan harga kamar Double pada Jumat dan Sabtu, melarang tamu tiba pada hari Sabtu untuk menginap satu malam saja, dan menutup kedatangan hari Minggu khusus di Booking.com. Itu tiga keputusan yang bisa Anda buat dalam semenit sambil memegang kopi.

Setelah itu, Anda harus mencarinya di berbagai menu. Harga dan kedatangan untuk semua kanal ada di satu tempat; penutupan Booking.com ada di tempat lain.

Untuk satu malam saja, mengerjakannya secara manual tidak masalah. AI mulai terasa manfaatnya saat perubahan mencakup beberapa malam, beberapa kamar, dan satu kanal yang diperlakukan berbeda.

## Di mana mengubah setiap pengaturan secara manual di Little Hotelier

Berikut petanya, bersama pengaturan lain yang mungkin juga ingin Anda tanyakan ke AI:

| Yang ingin Anda ubah | Lokasinya di Little Hotelier |
|---|---|
| Harga, masa inap minimum, kedatangan, dan keberangkatan | **Front Desk > Inventory**, malam per malam atau dengan **Bulk Update** ([panduan](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid)) |
| Hentikan penjualan di satu kanal saja | **Channel Manager > Inventory**, tombol **Channels** pada tarif tersebut dan **Stop Sell** ([panduan](https://helpcentre.littlehotelier.com/en/articles/8673615-add-or-remove-stop-sells-for-specific-channels)) |
| Tutup kedatangan di satu kanal saja | **Channel Manager > Inventory**, jika akun Anda mengizinkan pengeditannya. Panduan pada baris di atas hanya membahas penjualan |
| Kamar dan detailnya | **Front Desk > Setup > Property & Room Settings > Rooms & Rates** ([panduan](https://helpcentre.littlehotelier.com/en/articles/8851270-create-edit-or-delete-room-types-in-front-desk)) |
| Teks dan bahasa halaman pemesanan | **Direct Booking > Setup > Property** ([panduan](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations)) |
| Kode promo | **Direct Booking > Setup > Promotion Codes** ([panduan](https://helpcentre.littlehotelier.com/en/articles/8673900-set-up-and-manage-promotion-codes)) |

**Channel Manager** dan **Direct Booking** dibuka dari **My Apps**. Panduan di atas adalah panduan resmi, dan tampilan menu bisa sedikit berbeda tergantung akun Anda.

## Apa yang bisa diubah AI Anda dan sejauh mana batasannya

Simpan tabel ini sebagai pegangan:

| Yang Anda minta | Apakah sampai ke Little Hotelier? | Yang perlu Anda ketahui |
|---|---|---|
| Menulis harga untuk beberapa malam | **Ya, langsung masuk** | Hingga 200 malam terpisah per permintaan. Tidak mengubah harga tarif turunan, seperti tarif non-refundable yang dihitung dari tarif lain |
| Membuka atau menutup kedatangan dan keberangkatan | **Ya, langsung masuk** | Tarif turunan ikut terbuka atau tertutup bersama kamarnya. Jika malam tersebut gagal dibaca sebelumnya, perubahannya ditolak |
| Mengubah masa inap minimum | **Ya, jika Anda mengelolanya di sini** | Anda harus mengaktifkan **Kelola masa inap minimum** di **Kedatangan, keberangkatan & masa inap** |
| Menghentikan atau membuka kembali penjualan di satu kanal | **Masuk ke SiteMinder** | Hingga 180 hari per permintaan. Membutuhkan akses channel manager |
| Menutup kedatangan atau keberangkatan di satu kanal | **Masuk ke SiteMinder** | Hostelworld tidak mendukungnya. Setelah itu setiap malam dibaca ulang untuk memastikan apakah benar berubah |
| Menyimpan harga tetap untuk satu malam | **Belum** | Ini berupa aturan. Harganya baru masuk ke Little Hotelier saat Anda menghitung ulang lalu menerapkan harga |
| Mengubah aturan harga atau pesaing | **Tidak** | Ini mengubah perhitungan berikutnya, bukan harga hari ini |
| Deskripsi, terjemahan, detail kamar | **Tidak** | Disimpan di Hotelier Tools. Anda memindahkannya dengan salin dan tempel |
| Membuat atau menjeda kode promo | **Jangan diandalkan** | Belum kami uji secara nyata. Lakukan secara manual di **Promotion Codes** |

SiteMinder adalah perusahaan di balik Little Hotelier, dan channel manager-nya adalah **Channel Manager** yang Anda buka dari akun Anda. Jika CTA, CTD, dan Stop Sell sering tertukar, penjelasannya ada di [cara menutup kedatangan, keberangkatan, dan penjualan](/blog/little-hotelier-cta-ctd-stop-sell).

### Menghitung harga bukan berarti menerapkannya

Bagian ini mudah membingungkan karena ada tiga langkah terpisah:

1. **Aturan** menyatakan apa yang Anda inginkan. Misalnya, “kamar Double di harga €95 pada 4 Juni”.
2. **Perhitungan** mengubah aturan Anda menjadi harga rekomendasi untuk setiap malam.
3. **Penerapan** menuliskan harga tersebut ke Little Hotelier.

AI bisa melakukan ketiganya, tetapi satu langkah tidak otomatis menarik langkah berikutnya. Jika AI bilang “tersimpan”, tanyakan di mana.

::screenshot{src="/images/blog/demo/en/pricing-settings-arrivals-departures-stays.webp" alt="Halaman Kedatangan, keberangkatan & masa inap di demo Hotelier Tools, dengan aturan Tanpa kedatangan, hari-hari dalam seminggu, kolom untuk tanggal tertentu, dan teks peringatan bahwa tidak ada yang ditulis ke Little Hotelier dari sini" caption="Halaman aturan. Apa yang Anda simpan di sini mengubah usulan berikutnya, dan tidak ada yang ditulis ke Little Hotelier sampai Anda menerapkannya." path="/pricing/settings/restrictions"}
::

### Deskripsi tidak otomatis sampai ke halaman pemesanan Anda

AI Anda bisa memperbaiki atau menerjemahkan deskripsi lalu menyimpannya di Hotelier Tools. Mulai saat itu, AI yang menyusun draf balasan tamu akan menggunakannya, tetapi halaman pemesanan Anda tetap seperti semula. Publikasi langsung ke Little Hotelier nonaktif secara bawaan dan belum kami uji secara nyata. Langkah lengkapnya ada di [cara menerjemahkan deskripsi hotel Anda](/blog/translate-property-description-little-hotelier).

## Apa yang tidak bisa diubah

**Dikerjakan di Little Hotelier:**

- membuat tipe kamar, tarif, atau layanan tambahan
- pajak, tempat tidur, foto, pengguna, dan koneksi kanal
- membatalkan reservasi, mengubah tanggal menginap, atau menandai tamu sebagai no-show

Tidak ada alat khusus untuk semua hal ini. Namun dengan **Akses penuh**, AI Anda juga melihat beberapa alat teknis yang tidak memeriksa apa yang Anda kirimkan. Jika ingin memastikan AI tidak menyentuh reservasi, gunakan **Hanya baca**.

**Tidak bisa ditulis kanal per kanal:** harga dan masa inap minimum. Harga di tiap kanal berasal dari tarif Little Hotelier Anda ditambah aturan kanal tersebut. Jika ingin menggeser harga Booking.com, Anda menggeser tarif atau aturannya.

**Diputuskan oleh manusia di Hotelier Tools:** menyalakan **Autopilot** harga atau membuka **Portal tamu**.

**Diblokir secara bawaan untuk AI eksternal:** mengembalikan dana, menerbitkan atau mengirim ulang faktur, membuat tautan pembayaran, melaporkan survei INE (survei okupansi resmi untuk hotel di Spanyol), mengundang seseorang ke tim, dan membalas tamu dari kotak masuk.

## AI milik Anda sendiri atau Chat AI di Hotelier Tools?

Ada dua jalur masuk, dan keduanya berperilaku berbeda justru di bagian yang paling penting:

| | AI milik Anda (Claude, ChatGPT…) | **Chat AI** (`/chat`), versi beta |
|---|---|---|
| Sebelum perubahan terjadi | Tergantung aplikasi Anda. Jika AI memanggil alat yang menulis data, alat itu langsung berjalan | Kartu **Konfirmasi diperlukan** muncul dan tidak ada yang terjadi sampai Anda menekan **Konfirmasi dan jalankan** |
| Mengembalikan dana atau menerbitkan faktur | Diblokir secara bawaan | Dengan kartu konfirmasi |
| Siapa yang menyediakan AI | Akun Claude atau ChatGPT Anda | Hotelier Tools, jika AI diaktifkan di dasbor. Menggunakan kredit AI Anda |

Jika membiarkan mesin menyentuh harga membuat Anda khawatir, gunakan Chat AI untuk melakukan perubahan dan gunakan AI milik Anda untuk bertanya.

## Izin: Hanya baca atau Akses penuh

Saat Anda menghubungkan AI, jendela **Otorisasi akses MCP** akan terbuka. Ada dua keputusan yang harus diambil di sana:

- **Yang boleh dilakukan.** **Akses penuh** dicentang secara bawaan. Ubah ke **Hanya baca** untuk memulai: AI melihat apa yang bisa dilihat peran Anda dan tidak mengubah apa pun.
- **Kedaluwarsa setelah.** 30, 90, 180, atau 365 hari. Tidak diperpanjang otomatis.

Izin ini tidak bisa diubah setelahnya. Untuk beralih dari satu izin ke izin lain, Anda perlu menghubungkannya ulang.

::callout{type="warning" title="Arti Akses penuh"}
Dengan izin ini, AI Anda bisa membuat reservasi, mengubah harga, menghentikan penjualan, menghentikan tugas terjadwal, atau mengganti kata sandi Little Hotelier yang tersimpan, selalu dalam batas yang diizinkan peran Anda. Usulan yang ditulis di chat adalah kebiasaan yang sehat, bukan kunci pengaman. Kunci pengamannya adalah **Hanya baca**.
::

Secara bawaan, Pemilik, Administrator, dan Manajer dapat menghubungkan AI. Resepsionis tidak bisa, kecuali Anda memberinya izin tersebut. Pembagian peran dijelaskan di [siapa bisa melakukan apa di tim Anda](/blog/team-roles-permissions-little-hotelier).

Satu hal lagi: **Hanya baca** hanya membatasi koneksi dengan Hotelier Tools. Akun login Little Hotelier Anda tetap bisa mengubah semuanya di dalam Little Hotelier.

## Cara melakukannya, langkah demi langkah

### 1. Hubungkan AI Anda sebagai Hanya baca

Little Hotelier harus sudah terhubung di **Kredensial** (`/credentials`). Alamat servernya ada di **API & MCP > Pengaturan MCP** (`/developer/mcp-setup`):

`https://dashboard.hotelier.tools/api/mcp`

Langkah untuk tiap aplikasi ada di panduannya masing-masing: [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier), atau [Gemini, Grok, dan Codex](/blog/connect-gemini-grok-codex-to-little-hotelier).

### 2. Minta usulan lebih dulu

Sebutkan kamar, tanggal menginap lengkap dengan tahunnya, kanal, dan apa yang tidak boleh disentuh. “Naikkan harga akhir pekan” bisa berarti banyak hal; “kamar Double, malam 4 dan 5 Juni 2027, ke €95” hanya punya satu arti.

### 3. Pilih siapa yang menerapkan perubahan

- **Anda**, di **Konfigurasi harga** (`/price-recommendations`), dengan usulan tersebut di depan Anda.
- **Chat AI**, dengan kartu konfirmasinya.
- **AI Anda**, dengan koneksi **Akses penuh** baru yang kedaluwarsa setelah 30 hari. Di Claude, buka konektornya, masuk ke **Permissions**, lalu atur alat yang menulis data ke **Always ask**. Opsi ini digulirkan bertahap ke paket berbayar, jadi mungkin belum bisa Anda pakai ([bantuan Claude](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

### 4. Uji pada malam yang masih jauh

Satu kamar, satu malam, beberapa bulan ke depan. Jika ada yang keliru, Anda masih punya waktu memperbaikinya sebelum ada tamu yang memesan.

### 5. Periksa lalu tutup aksesnya

Lihat hasilnya di Little Hotelier. Jika Anda membuat koneksi **Akses penuh**, putuskan setelah selesai di **API & MCP > Kunci API** (`/developer/api-keys`) dengan menekan **Cabut**. Koneksi **Hanya baca** boleh dibiarkan tetap aktif.

## Contoh: akhir pekan festival di Hostal Las Tinajas

Hostal Las Tinajas adalah contoh fiktif, begitu pula dua belas kamarnya dan pemiliknya, Marta. Festival berlangsung dari Jumat 4 hingga Minggu 6 Juni 2027. Dengan AI-nya di mode **Hanya baca**, ia mengetik:

::prompt{label="AI Anda, pada mode Hanya baca"}
Menggunakan Hotelier Tools, lihat kamar Double untuk malam 4, 5, dan 6 Juni 2027. Saya ingin €95 pada Jumat dan Sabtu, tanpa kedatangan pada hari Sabtu, dan tanpa kedatangan pada hari Minggu khusus di Booking.com. Buatkan tabel berisi kondisi sekarang, apa yang akan berubah, dan di mana setiap hal ditulis. Jangan ubah apa pun.
::

Tabel yang ia dapatkan:

| Malam | Sekarang | Usulan | Tempat ditulis |
|---|---|---|---|
| Jumat 4 | €78, kedatangan terbuka | €95 | Little Hotelier |
| Sabtu 5 | €82, kedatangan terbuka | €95, tanpa kedatangan | Little Hotelier |
| Minggu 6 | €70, kedatangan terbuka | €70, tanpa kedatangan di Booking.com | SiteMinder |

Marta langsung melihat dua hal. Pertama, menutup kedatangan hari Sabtu di Little Hotelier tidak hanya berlaku untuk Booking.com: penutupan ini juga berlaku untuk situs webnya dan kanal lain yang mendukung penutupan tersebut. Ia setuju dengan itu: siapa pun yang tiba pada Jumat bisa menginap dua malam. Kedua, tarif non-refundable miliknya tidak ada di tabel. Tarif itu adalah tarif turunan: harganya dihitung dari kamar Double, dan penutupan hari Sabtu juga memengaruhinya.

Ia menyimpan tabel berisi harga lama, kalau-kalau ingin mengembalikannya. Lalu ia menerapkan harga dan aturan kedatangan lewat Chat AI, memeriksa kartunya, dan mengonfirmasi. Ia meminta penutupan Booking.com secara terpisah agar bisa memeriksa masing-masing di tempat yang semestinya.

::callout{type="tip" title="Apakah autopilot Anda aktif?"}
Harga yang ditulis manual bisa bergeser pada perhitungan berikutnya. Jika ingin harganya tetap bertahan, minta juga agar disimpan sebagai harga tetap untuk malam-malam tersebut, dan penutupan dipertahankan sesuai pengaturan Anda. Harga tetap itu bisa dilihat di **Pengaturan harga > Aturan tanggal** (`/pricing/settings/dates`).
::

## Lima prompt untuk disalin

Ubah bagian di dalam tanda kurung siku. Empat prompt pertama hanya membaca. Prompt kelima benar-benar mengubah data: butuh **Akses penuh** atau Chat AI.

::prompt{label="1. Malam yang tidak bisa dijual"}
Menggunakan Hotelier Tools, beri tahu saya malam mana saja dalam 30 hari ke depan yang tidak bisa dipesan untuk setiap kamar beserta alasannya: belum ada harga, tanpa kedatangan, tanpa keberangkatan, atau tidak terbaca.
::

::prompt{label="2. Aturan dalam bahasa sederhana"}
Jelaskan aturan harga saya seolah-olah saya baru mulai bekerja di hotel ini, dan beri tahu mengapa [kamar] mendapat harga rekomendasi tersebut untuk malam [tanggal beserta tahun].
::

::prompt{label="3. Deskripsi yang saling bertentangan"}
Baca deskripsi properti saya, deskripsi kamar, dan kebijakan saya. Apakah ada yang saling bertentangan soal jam, parkir, sarapan, tempat tidur, atau hewan peliharaan? Buatkan daftarnya dan jangan ubah apa pun.
::

::prompt{label="4. Apa yang berubah"}
Tunjukkan harga yang ditulis ke Little Hotelier dalam 7 hari terakhir, lengkap dengan nilai lama, nilai baru, dan alasannya.
::

::prompt{label="5. Satu kanal saja"}
Saya ingin menutup kedatangan di Booking.com untuk malam [tanggal beserta tahun] pada [kamar]. Tunjukkan dulu kondisinya sekarang dan tunggu sampai saya bilang ya. Jangan sentuh kanal lain atau tanggal lain. Setelah selesai, beri tahu saya apa yang benar-benar berubah dan apa yang tidak.
::

Ide pemakaian sehari-hari lainnya ada di [prompt untuk menggunakan Little Hotelier dengan AI](/blog/ai-prompts-little-hotelier-recipes).

## Cara memeriksa apakah perubahan sudah masuk ke Little Hotelier

Jawaban “Sudah selesai” dari AI tidak cukup. Periksa di sini:

| Yang Anda ubah | Tempat memeriksa |
|---|---|
| Harga, kedatangan, keberangkatan, masa inap minimum | **Front Desk > Inventory** di Little Hotelier |
| Penjualan atau kedatangan satu kanal | **Channel Manager > Inventory** di Little Hotelier |
| Setiap harga yang diterapkan, beserta tanggal dan alasannya | **Riwayat & hasil** (`/pricing-log`) di Hotelier Tools |
| Deskripsi | Halaman pemesanan Anda, setelah Anda menempelkannya |

Saat AI menerapkan harga, email berisi perubahan tersebut juga dikirim ke penerima laporan Anda, kecuali Anda memintanya untuk tidak mengirimkannya. Jika Anda menerapkannya sendiri dari halaman, centang **Kirimi saya email dengan perubahan ini** lebih dulu.

## Batasan

- Koneksi dengan AI Anda dan Chat AI masih dalam tahap **beta**. Bagian harga masih dalam tahap **alpha**.
- AI bisa salah membaca tanggal atau kamar. Baca tabelnya sebelum Anda bilang ya.
- Tidak ada pembatalan otomatis.
- Apa yang dibaca AI Anda diteruskan ke perusahaan penyedianya. AI tidak butuh nama tamu untuk urusan pengaturan, jadi jangan memintanya.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan maupun didukung oleh SiteMinder, Little Hotelier, Anthropic, atau OpenAI. Alat ini terhubung menggunakan akun login Little Hotelier milik hotel Anda sendiri.
::

::demo-cta{path="/price-recommendations"}
::

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.

## Ringkasan

- AI bisa mengubah harga untuk malam tertentu, serta kedatangan dan keberangkatan di Little Hotelier. Penutupan per kanal masuk ke SiteMinder.
- Aturan harga dan deskripsi tetap di Hotelier Tools sampai Anda menerapkan atau menempelkannya.
- Kamar, tarif, pajak, foto, dan koneksi kanal tetap Anda yang mengubahnya.
- Mulai dari mode **Hanya baca**, minta tabel sebelum-dan-sesudah, dan uji pada malam yang masih jauh.
- Selalu periksa di **Inventory**. Jika tidak ada di sana, berarti belum masuk.
