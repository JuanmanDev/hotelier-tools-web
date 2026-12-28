---
title: "Sehari di meja resepsionis dengan AI dan Little Hotelier: 25 prompt siap salin"
seoTitle: "25 prompt AI untuk operasional Little Hotelier (2027)"
description: "Prompt AI siap salin untuk Little Hotelier: kedatangan, pembayaran, faktur, dan harga lewat Claude atau ChatGPT, serta apa yang bisa dan tidak bisa diubah."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ai, prompt, mcp, claude, chatgpt, little hotelier, resepsionis, operasional, revenue]
keywords: [prompt little hotelier, prompt ai resepsionis hotel, prompt claude manajemen hotel, prompt chatgpt hotel, contoh prompt ai hotel, asisten ai little hotelier, prompt operasional hotel mcp, kelola little hotelier dengan ai, prompt revenue hotel ai]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Layar awal asisten AI di Hotelier Tools dengan saran pertanyaan: harga saat ini, reservasi hari ini, reservasi minggu ini, cari reservasi, dan percakapan yang perlu dibalas"
faq:
  - q: "Apakah prompt ini mengubah apa pun di Little Hotelier?"
    a: "Tidak. Ke-25 prompt ini hanya meminta informasi, draf, atau usulan. Namun jika Anda memberi AI Anda Akses penuh lalu memintanya melakukan perubahan, alat akan langsung berjalan begitu AI memanggilnya: di luar dasbor Hotelier Tools tidak ada kartu persetujuan dari kami. Hubungkan sebagai Hanya baca agar AI tidak bisa mengubah apa pun."
  - q: "Aplikasi AI apa yang saya perlukan?"
    a: "Aplikasi apa saja yang memungkinkan Anda menambahkan server MCP sendiri dan menghubungkannya ke Hotelier Tools. Kami punya panduan langkah demi langkah untuk Claude dan ChatGPT, serta panduan lain untuk Codex, Grok, dan Antigravity berdasarkan dokumentasi resmi mereka. Apa yang bisa dilakukan masing-masing bergantung pada paket Anda di penyedia tersebut."
  - q: "Mengapa jawabannya tidak cocok dengan dasbor?"
    a: "Hampir selalu karena tanggal atau filter. Minta AI menyebutkan tanggal dan filter mana yang digunakannya, lalu bandingkan hal yang sama di dasbor sebelum Anda mempercayai angkanya."
  - q: "Bisakah AI mengirim faktur atau mengembalikan uang?"
    a: "Tidak dari AI eksternal seperti Claude atau ChatGPT. Menerbitkan dan mengirim ulang faktur, mengembalikan uang, membuat tautan pembayaran, membalas tamu dari kotak masuk, dan melaporkan survei okupansi INE (untuk hotel di Spanyol) diblokir secara bawaan. Semua itu dilakukan oleh manusia, di dasbor atau di Little Hotelier."
  - q: "Bisakah resepsionis saya menggunakan prompt ini?"
    a: "Secara bawaan, hanya Pemilik, Administrator, dan Manajer yang dapat menghubungkan AI eksternal. Peran Resepsionis tidak memiliki akses API. AI tidak pernah melihat atau melakukan lebih dari apa yang bisa dilakukan orang yang menghubungkannya."
---

Jika hotel, guesthouse, atau B&B Anda menggunakan Little Hotelier, Anda bisa bertanya kepada Claude, ChatGPT, atau AI lain siapa yang tiba hari ini, siapa yang masih punya tagihan belum dibayar, dan faktur mana yang tertahan, lalu AI akan menjawab langsung dari data Little Hotelier Anda sendiri. Caranya, hubungkan AI tersebut ke Hotelier Tools, dasbor independen untuk properti Little Hotelier, dan ketikkan kalimat seperti yang ada di halaman ini.

Berikut gambaran sehari penuh di meja resepsionis, 25 prompt siap salin, serta daftar jelas tentang apa yang bisa dan tidak bisa diubah AI. “Prompt” adalah kalimat yang Anda ketikkan kepadanya. Itu saja, tidak ada yang rumit.

## Masalahnya: jawabannya ada, tetapi Anda harus mencarinya sendiri

Pukul delapan pagi, dua tamu berdiri di meja resepsionis dan seseorang di telepon menanyakan apakah kamarnya sudah siap. Semuanya ada di Little Hotelier. Secara manual, Anda membuka daftar kedatangan hari itu, masuk ke setiap reservasi, lalu memeriksa kamar, saldo, dan detail faktur. Dengan tiga kedatangan, itu mudah. Dengan empat belas, suasana cepat jadi terburu-buru.

Anda bisa saja menyalin daftar kedatangan ke ChatGPT setiap pagi, tetapi itu membuat Anda bekerja seperti staf magang. Hubungkan saja, dan AI akan membaca datanya sendiri sementara Anda tinggal bertanya.

## Mulai dengan Hanya baca

Sebelum mencoba prompt pertama, Anda perlu menghubungkan AI Anda. Ikuti panduan sesuai aplikasi yang Anda pakai:

- [Menghubungkan Claude ke Little Hotelier](/blog/connect-claude-to-little-hotelier)
- [Menghubungkan ChatGPT ke Little Hotelier](/blog/connect-chatgpt-to-little-hotelier)
- [Menghubungkan Gemini, Grok, atau Codex ke Little Hotelier](/blog/connect-gemini-grok-codex-to-little-hotelier)
- [Claude Code, Cursor, dan VS Code](/blog/little-hotelier-mcp-claude-code-cursor-vscode), jika Anda terbiasa bekerja di terminal

Saat masuk, semuanya akan membawa Anda ke halaman Hotelier Tools yang sama, **Otorisasi akses MCP**. Di situlah Anda menentukan pilihannya (dengan kunci API, Anda membuat pilihan yang sama saat membuatnya):

1. Di bawah **Yang boleh dilakukan**, centang **Hanya baca**. Awalnya **Akses penuh** yang tercentang.
2. Di bawah **Kedaluwarsa setelah**, pilih 30, 90, 180, atau 365 hari.
3. Tekan **Izinkan akses**.

Dengan Hanya baca, AI melihat apa yang bisa dilihat peran Anda dan tidak mengubah apa pun. Ke-25 prompt di bawah ini ditulis untuk dipakai dengan cara tersebut. Setelah beberapa saat memeriksa jawabannya, barulah putuskan apakah Anda butuh lebih. Pilihan ini tidak bisa diedit nanti: untuk beralih ke Akses penuh Anda harus membuat koneksi baru, lalu memutus koneksi lama di **API & MCP → Kunci API** (`/developer/api-keys`) dengan **Cabut**.

Menghubungkan AI eksternal masih dalam tahap beta.

## Sehari di meja resepsionis bersama AI Anda

Nama dan nominal dalam contoh berikut hanyalah rekaan.

### Pagi: daftar kedatangan

::prompt{label="08.00"}
Menggunakan Hotelier Tools, periksa kedatangan hari ini. Beri tahu saya lebih dulu siapa yang belum mendapat kamar, siapa yang masih harus membayar, dan siapa yang detail fakturnya belum lengkap. Akhiri dengan berapa banyak kedatangan yang sudah beres semua.
::

Jawaban yang berguna akan terlihat kira-kira seperti ini, dari sebuah guesthouse fiktif dengan delapan kedatangan:

| Yang kurang | Siapa | Yang perlu Anda lakukan |
|---|---|---|
| Kamar | Chloé Martin, 2 malam | Tetapkan di Little Hotelier |
| Pembayaran €94 | Andrés Molina, 1 malam | Tagih saat kedatangan |
| Nomor pajak perusahaan (NIF, di Spanyol) | Lucía Ferrer, 3 malam | Minta saat check-in |
| Tidak ada | 5 kedatangan lainnya | Silakan sarapan |

Hanya tiga hal yang perlu dibereskan alih-alih membuka delapan reservasi. Untuk beberapa kali pertama, bandingkan dengan **Daftar harian** (`/daily`).

### Siang: keberangkatan dan faktur

::prompt{label="12.00"}
Dari keberangkatan hari ini, mana saja yang masih punya sisa tagihan? Dan mana yang belum bisa dibuatkan faktur? Untuk masing-masing, sebutkan persis detail apa yang kurang.
::

AI memberi tahu apa yang kurang. AI tidak bisa menerbitkan faktur: Anda melakukannya di Little Hotelier atau di **Unduh faktur** (`/invoices`).

Jika Lucía memberikan detail perusahaannya, minta AI membandingkannya dengan data yang sudah tercatat:

::prompt{label="Detail perusahaan"}
Untuk reservasi BDC-1234567890, bandingkan detail faktur saat ini dengan data ini: Reformas Arce, S. L., NIF B00000000, calle del Ejemplo 5, 28000 Madrid. Tuliskan nilai saat ini dan nilai barunya untuk setiap kolom di sini. Jangan ubah apa pun.
::

Dengan Hanya baca, AI menuliskannya di chat dan Anda memasukkan detailnya ke reservasi. Dengan Akses penuh, AI bisa memasukkannya saat Anda meminta.

### Sore: pesan dan harga

::prompt{label="17.00"}
Percakapan tamu mana saja yang belum dibaca? Letakkan tamu yang tiba hari ini atau besok di urutan pertama. Ringkas masing-masing dalam satu baris dan buatkan draf balasan singkat dalam bahasa mereka. Jangan kirim apa pun.
::

Untuk ini, kotak surat Anda harus terhubung ke **Kotak masuk** (`/messaging`), yang masih dalam tahap alfa. Anda memeriksa balasannya lalu mengirimnya sendiri dari sana.

::prompt{label="Di telepon"}
Berapa harga kamar double untuk 2 orang di situs web kami dari 12 sampai 14 Februari 2027?
::

Ini adalah harga yang akan dibayar tamu di halaman pemesanan langsung Little Hotelier Anda, jadi fitur tersebut harus aktif. Jika AI tidak bisa membacanya, ia harus mengatakannya: jangan terima jawaban “kira-kira”.

### Malam: serah terima shift

::prompt{label="22.00"}
Berikan serah terima shift dalam kurang dari 150 kata: siapa yang dijadwalkan tiba hari ini tetapi belum check-in, kamar mana yang check-out besok, dan siapa yang tiba besok dengan hal yang belum beres. Beri tahu saya tanggal mana saja yang Anda periksa.
::

Bagian pertama adalah yang paling penting. Tamu yang sudah tidur di kamar 12, tetapi di Little Hotelier belum tercatat tiba, akan menimbulkan masalah keesokan harinya. Kami menjelaskannya di [apa yang terjadi jika Anda lupa melakukan check-in tamu](/blog/forgotten-check-in-little-hotelier).

::screenshot{src="/images/blog/demo/en/ai-chat-arrivals-this-week.webp" alt="Asisten AI di dasbor Hotelier Tools dengan pertanyaan Reservasi mana yang tiba minggu ini? dan daftar reservasi yang menampilkan nama tamu, tanggal menginap, status, serta apakah masing-masing sudah dibayar atau belum" caption="Ini adalah Chat AI di dasbor, dengan jawaban yang sudah disiapkan dan data demo rekaan. AI eksternal Anda akan menampilkannya dengan gayanya sendiri." path="/chat"}
::

## Apa yang bisa diubah dan apa yang tidak

Ini berlaku untuk AI eksternal: Claude, ChatGPT, Codex, Grok, atau apa pun yang Anda gunakan.

| | Dengan Hanya baca | Dengan Akses penuh |
|---|---|---|
| Membaca reservasi, saldo, faktur, harga, dan masalah | Ya | Ya |
| Menuliskan di chat apa yang akan diubah pada reservasi, lengkap dengan nilai saat ini dan nilai baru | Ya, sebagai teks | Ya |
| Menambahkan catatan internal pada reservasi | Tidak | Ya |
| Mengonfirmasi, check-in, atau check-out | Tidak | Ya |
| Menambahkan nama perusahaan, nomor pajak, atau alamat pada reservasi | Tidak | Ya |
| Membuat reservasi | Tidak | Ya |
| Menulis harga ke Little Hotelier | Tidak | Ya |
| Menutup penjualan di suatu kanal, jika channel manager terhubung | Tidak | Ya |

**Diblokir secara bawaan untuk semua AI eksternal:** mengembalikan uang, menerbitkan atau mengirim ulang faktur, membuat tautan pembayaran, membalas tamu dari kotak masuk, mengirimkan laporan INE (survei okupansi resmi, untuk hotel di Spanyol), dan mengundang seseorang ke tim.

**Selalu lakukan ini di Little Hotelier, karena tidak ada alat khusus untuknya:** membatalkan reservasi, menandai no-show, mengubah tanggal menginap, menetapkan kamar ke reservasi yang sudah ada, serta mengubah email atau nomor telepon tamu. Jangan mengira itu adalah pengaman: dengan Akses penuh, AI Anda juga melihat alat teknis yang tidak memeriksa apa yang Anda kirimkan kepadanya. Pengaman sebenarnya adalah Hanya baca.

::callout{type="warning" title="Dengan Akses penuh, kami tidak bertanya dua kali"}
Di **Chat AI** dasbor (beta), setiap perubahan muncul dalam kartu **Konfirmasi diperlukan** dan menunggu sampai Anda menekan **Konfirmasi dan jalankan**. Di luar dasbor, kartu itu tidak ada: jika AI Anda memanggil alat yang menulis perubahan, alat itu langsung berjalan. Biarkan fitur persetujuan di aplikasi AI Anda tetap aktif. Dan ingat, beberapa perubahan pada akhirnya akan mengirim email ke tamu di kemudian hari, seperti menambahkannya ke daftar tunggu atau ke [faktur saat check-out](/blog/send-invoice-to-guest-at-checkout).
::

Ingin AI mengubah pengaturan, harga, atau teks? Itu butuh panduan tersendiri: [atur Little Hotelier dengan AI Anda](/blog/configure-little-hotelier-with-ai).

## 25 prompt, berdasarkan topik

Prompt yang baik menyebutkan tiga hal: tanggalnya, apa yang ingin Anda lihat, dan apa yang tidak boleh dilakukannya. Di bawah setiap prompt ada hal yang perlu Anda periksa. Sebagian prompt hanya menjawab jika Anda menggunakan fitur terkait di Hotelier Tools: harga kompetitor, faktur masuk, pemeriksaan otomatis, pelaporan, tautan pembayaran, atau penutupan kanal.

### Meja resepsionis

1. **Kedatangan bermasalah.** “Daftar kedatangan besok. Untuk masing-masing, beri tahu saya apakah kamar sudah ditetapkan dan apakah masih ada yang harus dibayar. Letakkan yang bermasalah di urutan pertama.”
   *Periksa: tanggal pada jawaban memang tanggal besok.*

2. **Persiapan check-in.** “Kedatangan mana dalam 3 hari ke depan yang belum punya kamar atau belum ada dokumen identitasnya? Nama dan tanggal.”
   *Periksa: AI hanya tahu apa yang tercatat pada reservasi.*

3. **Kedatangan malam.** “Siapa yang tiba setelah pukul 20.00 hari ini, berdasarkan waktu yang mereka berikan? Satu baris per reservasi.”
   *Periksa: jika tamu tidak memberikan jam kedatangan, mereka tidak akan masuk daftar.*

4. **Siapa yang punya tunggakan.** “Reservasi mana yang check-out dalam 7 hari ke depan dan masih punya sisa tagihan? Jumlahkan totalnya.”
   *Periksa: itu adalah saldo di Little Hotelier, bukan saldo di rekening bank Anda.*

5. **Pengingat, jangan dikirim.** “Untuk tiga reservasi dengan sisa tagihan terbesar, buatkan draf pengingat yang ramah dalam bahasa masing-masing tamu. Jangan kirim apa pun.”
   *Periksa: nominal dan nama sebelum Anda menyalinnya.*

### Ketersediaan dan penjualan

6. **Tanggal kosong.** “Tunjukkan berapa kamar dari setiap tipe yang tersisa dari 3 sampai 7 Maret 2027. Tipe kamar sebagai baris, malam sebagai kolom.”
   *Periksa: bandingkan dengan kalender Little Hotelier.*

7. **Malam sela.** “Malam tunggal mana saja yang kosong di antara dua malam penuh dalam 30 hari ke depan? Berdasarkan tipe kamar.”
   *Periksa: lihat batas minimum menginap sebelum Anda membukanya.*

8. **Kanal yang ditutup.** “Kanal mana saja yang penjualannya ditutup dalam 14 hari ke depan? Tipe kamar, kanal, dan malamnya.”
   *Periksa: ini memerlukan akses channel manager yang terhubung.*

### Harga dan revenue

9. **Bandingkan dengan kompetitor.** “Bandingkan harga kami untuk 14 malam ke depan dengan harga kompetitor yang tersimpan. Beri tahu juga kapan masing-masing harga itu diambil.”
   *Periksa: ini bukan harga langsung saat ini, melainkan pembacaan terakhir.*

10. **Rekomendasi untuk ditinjau.** “Tunjukkan rekomendasi harga untuk 14 malam ke depan beserta alasan setiap perubahannya. Jangan terapkan apa pun.”
    *Periksa: rekomendasinya harus sudah dihitung di dasbor terlebih dahulu.*

11. **Ringkasan mingguan.** “Ringkas masa inap minggu lalu berdasarkan tipe kamar: jumlah malam, pendapatan kamar, dan rata-rata per malam.”
    *Periksa: Anda harus menekan **Mulai membangun** di **Pelaporan** (`/reporting`) terlebih dahulu. Angka-angkanya belum diverifikasi terhadap laporan Little Hotelier, jadi bandingkan satu tipe kamar dengan pembukuan Anda.*

### Reservasi

12. **Menyiapkan perubahan.** “Baca catatan pada reservasi BDC-1234567890 dan tuliskan seperti apa tampilannya jika saya tambahkan: datang membawa anjing kecil. Tunjukkan sebelum dan sesudahnya, dan jangan ubah apa pun.”
    *Periksa: pastikan itu reservasi yang benar.*

13. **Mencari tamu.** “Cari reservasi Ana Pérez yang tiba di bulan Februari. Jika ada lebih dari satu, tampilkan semuanya beserta tanggal menginapnya.”
    *Periksa: kenali dari tanggal menginapnya, bukan hanya namanya.*

14. **Ketentuan pembatalan.** “Menurut detail properti kami yang tersimpan, apa ketentuan pembatalan kami? Kutip kata demi kata dan beri tahu saya jika kolomnya kosong.”
    *Periksa: ini adalah ketentuan umum; tarif tertentu bisa punya ketentuan lain.*

### Faktur dan pembukuan

15. **Masa inap tanpa faktur.** “Masa inap mana yang berakhir minggu lalu dan belum punya faktur? Apa yang masih kurang pada masing-masing sebelum bisa diterbitkan?”
    *Periksa: reservasi dari OTA tetap muncul di daftar meskipun sudah punya faktur, begitu juga reservasi yang difakturkan secara manual di Little Hotelier. Periksa satu per satu sebelum menerbitkan apa pun.*

16. **Ringkasan untuk akuntan.** “Berikan jumlah dan total faktur untuk kuartal lalu, bulan demi bulan.”
    *Periksa: ini hanya menghitung faktur yang dibuat dengan Hotelier Tools, berdasarkan tanggal check-out. Untuk file ZIP, lihat [cara mengunduh faktur satu kuartal](/blog/download-all-little-hotelier-invoices).*

17. **Faktur pemasok.** “Faktur pemasok bulan ini mana saja yang menunggu ditinjau? Pemasok, nominal, dan tanggal.”
    *Periksa: dahulukan yang memiliki peringatan perubahan IBAN.*

### Email dan administrasi

18. **Email hotel.** “Tunjukkan pesan yang masuk ke alamat faktur Hotelier Tools kami dalam 3 hari terakhir, dikelompokkan per pengirim. Beri peringatan jika ada baris subjek yang menyebut perubahan rekening bank.”
    *Periksa: hubungi pemasok melalui nomor yang biasa Anda gunakan.*

19. **Masalah terbuka.** “Masalah mana dari pemeriksaan otomatis yang masih terbuka? Mulai dari yang terbaru dan beri tahu saya apa yang kurang pada masing-masing.”
    *Periksa: hanya pemeriksaan yang Anda aktifkan yang akan muncul.*

20. **Tautan pembayaran.** “Dari kedatangan besok yang masih punya sisa tagihan, mana yang sudah punya tautan pembayaran dan mana yang belum?”
    *Periksa: sistem memeriksa reservasi satu per satu, jadi tanyakan untuk beberapa hari saja. Anda membuat tautannya sendiri; AI eksternal tidak bisa melakukannya.*

### Tim dan perencanaan

21. **Serah terima shift.** “Tuliskan serah terima shift untuk malam ini: kedatangan, keberangkatan, masalah terbuka, dan sisa tagihan. Maksimal 150 kata.”
    *Periksa: sekilas cek dasbor sebelum Anda pulang.*

22. **Daftar housekeeping.** “Dua kolom: kamar yang check-out hari ini dan kamar yang check-in besok.”
    *Periksa: kamar bisa dipindah-pindah sepanjang hari.*

23. **Tempat tidur tambahan.** “Kedatangan mana dalam 7 hari ke depan yang membutuhkan tempat tidur tambahan atau boks bayi?”
    *Periksa: konfirmasi dengan tamu sebelum Anda menyiapkannya.*

### Agar Anda bisa mempercayai jawabannya

24. **Tanyakan metodenya.** “Beri tahu saya alat mana yang Anda gunakan, tanggal berapa saja, dan filter apa saja. Setelah itu baru berikan jawabannya.”
    *Gunakan setiap kali menyangkut uang.*

25. **Tanyakan keraguannya.** “Bagian mana dari jawaban ini yang tidak pasti? Informasi apa yang tidak bisa Anda temukan?”
    *Gunakan ketika angkanya terlihat terlalu rapi.*

## Batasan yang perlu diketahui

- **AI bisa salah.** Periksa apa pun yang akan Anda tagih, fakturkan, atau kirim sebagai balasan.
- **AI hanya membaca yang tercatat.** Jika sesuatu tidak ada di Little Hotelier, AI tidak mengetahuinya.
- **Data dikirim ke AI Anda.** Nama, tanggal, dan nominal diteruskan ke perusahaan di balik AI yang Anda gunakan, dan hotel Anda tetap bertanggung jawab atas data tersebut. Minta hanya apa yang Anda perlukan.
- **Paket AI Anda berpengaruh.** Di ChatGPT, misalnya, apa yang bisa Anda lakukan bergantung pada paket yang Anda miliki.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan atau didukung oleh Little Hotelier, SiteMinder, maupun perusahaan AI mana pun yang kami sebutkan. Alat ini terhubung menggunakan login Little Hotelier properti Anda sendiri.
::

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu, tanpa perlu mendaftar.

## Ringkasan

- Hubungkan AI Anda ke Hotelier Tools dan centang **Hanya baca**. Ke-25 prompt ini ditulis untuk mode tersebut.
- Mulai dengan empat pertanyaan sehari: kedatangan, keberangkatan, pesan, dan serah terima shift.
- Selalu tuliskan tanggalnya, dan minta AI menyebutkan tanggal mana yang digunakannya.
- Dengan **Akses penuh**, perubahan langsung terjadi begitu AI memintanya. Uang, faktur, dan pesan ke tamu tetap menjadi tugas Anda.
- Belum yakin apakah Anda butuh MCP, API, atau dasbor? Lihat [berbagai cara mengendalikan Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code).
