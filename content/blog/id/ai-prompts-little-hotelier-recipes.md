---
title: "Prompt yang berhasil dengan asisten AI Little Hotelier: 25 resep untuk resepsionis, housekeeping, pendapatan, dan akuntansi"
seoTitle: "25 Prompt AI untuk Operasional Little Hotelier (2026)"
description: "25 prompt siap salin untuk Claude atau ChatGPT di Hotelier Tools: kedatangan, pembayaran, ketersediaan, harga, faktur, dan email, plus yang perlu dicek."
date: 2026-11-26
category: ai
tags: [ai, prompt, mcp, claude, chatgpt, little hotelier, resepsionis, operasional, pendapatan]
keywords: [prompt little hotelier, prompt ai resepsionis hotel, prompt claude manajemen hotel, prompt chatgpt hotel, contoh prompt ai hotel, pertanyaan asisten ai little hotelier, prompt operasional hotel mcp, prompt pendapatan hotel ai]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Layar awal obrolan asisten AI Hotelier Tools dengan pertanyaan yang disarankan tentang kedatangan, pembayaran, dan ketersediaan"
faq:
  - q: "Apakah prompt ini mengubah sesuatu di Little Hotelier?"
    a: "Sebagian besar tidak. Prompt-prompt itu meminta informasi. Prompt yang ditandai sebagai usulan meminta asisten menampilkan perubahan lebih dulu. Prompt apa pun yang menerapkan perubahan memerlukan konfirmasi Anda, dan beberapa alat berjalan tanpa kartu di luar dasbor."
  - q: "Aplikasi AI mana yang paling cocok dengan prompt ini?"
    a: "Klien MCP apa pun yang menampilkan alat Hotelier Tools: Claude, ChatGPT, Cursor, atau VS Code. Hasilnya bergantung pada alat apa yang diizinkan kunci Anda, jadi periksa izinnya terlebih dahulu."
  - q: "Mengapa jawaban saya berbeda dari dasbor?"
    a: "Asisten membaca lewat alat dengan rentang tanggal dan filter. Minta ia menyebutkan tanggal dan filter yang dipakai, lalu bandingkan rentang yang sama di dasbor sebelum Anda mempercayai angkanya."
  - q: "Bisakah saya menyimpan prompt ini?"
    a: "Bisa. Simpan yang sering Anda pakai di aplikasi AI Anda, dan pertahankan susunan kata yang memberi jawaban jelas. Tambahkan rentang tanggal ke prompt, karena 'minggu ini' bisa berarti hal berbeda bagi alat yang berbeda."
  - q: "Haruskah tamu melihat prompt ini?"
    a: "Tidak. Prompt ini untuk staf. Asisten yang berhadapan dengan tamu memerlukan rancangannya sendiri, dengan lebih sedikit alat dan batasan yang jelas. Lihat panduan WebMCP dan REST untuk itu."
---

Prompt yang baik untuk asisten hotel melakukan tiga hal: menyebutkan rentang tanggal, menyebutkan keluaran yang Anda inginkan, dan menyebutkan apa yang harus dilakukan jika jawabannya tidak jelas. Resep di bawah mengikuti pola itu. Masing-masing menyebutkan jenis alat yang dipakai dan apa yang perlu diperiksa sebelum Anda bertindak berdasarkan jawabannya.

Hubungkan asisten Anda terlebih dahulu, memakai [panduan pengaturan MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Baca [daftar alat](/blog/hotelier-tools-mcp-tools-list) untuk melihat apa yang bisa dilakukan setiap jenis alat.

## Resepsionis

1. **Kedatangan bermasalah.** "Tampilkan kedatangan untuk besok. Untuk masing-masing, sebutkan apakah kamar sudah ditetapkan dan apakah ada pembayaran yang masih tertunda. Taruh yang bermasalah di bagian atas."
   *Alat: baca. Periksa: rentang tanggal di jawaban Anda sesuai dengan dasbor.*

2. **Kesiapan check-in.** "Kedatangan mana dalam 3 hari ke depan yang belum punya kamar atau belum melengkapi dokumen identitas? Berikan nama tamu dan tanggalnya."
   *Alat: baca. Periksa: pemeriksaan identitas yang hilang bergantung pada apa yang dimuat register tamu.*

3. **Kedatangan larut malam.** "Siapa yang check-in hari ini setelah pukul 20:00, berdasarkan data reservasi? Ringkas tipe kamar mereka dalam satu baris masing-masing."
   *Alat: baca. Periksa: waktu kedatangan hanya sebaik data yang dimuat pemesanan.*

4. **Tamu yang masih berutang.** "Reservasi mana yang check-out dalam 7 hari ke depan dan memiliki saldo belum dibayar? Jumlahkan totalnya."
   *Alat: baca. Periksa: total memakai jumlah yang bisa dilihat asisten, bukan data bank Anda.*

5. **Buat draf pengingat, jangan dikirim.** "Untuk tiga reservasi dengan saldo belum dibayar, buat draf pengingat yang sopan dalam bahasa Inggris. Jangan kirim apa pun."
   *Alat: tidak ada selain membaca. Periksa: Anda sendiri yang mengirimnya.*

## Ketersediaan dan penjualan

6. **Tanggal kosong.** "Periksa ketersediaan setiap tipe kamar dari 3 sampai 7 Maret. Tampilkan tabel dengan tipe kamar sebagai baris dan malam sebagai kolom."
   *Alat: baca (`check_availability`). Periksa: tabel sesuai dengan kalender.*

7. **Malam kosong.** "Malam tunggal mana dalam 30 hari ke depan yang kosong untuk setiap tipe kamar? Ini adalah celah yang perlu diisi dengan promosi."
   *Alat: baca. Periksa: penawaran pengisi memerlukan orang untuk menetapkan harga.*

8. **Pemeriksaan kanal.** "Kanal mana yang saat ini dihentikan untuk tipe kamar mana pun? Sebutkan kanal dan tanggalnya."
   *Alat: baca. Periksa: perubahan stop-sell hanya terjadi di dasbor atau lewat penulisan yang disetujui.*

## Harga dan pendapatan

9. **Perbandingan harga.** "Bandingkan harga kita untuk 14 malam ke depan dengan harga pesaing yang Anda miliki. Beri tahu di mana kita paling murah dan di mana paling mahal, per malam."
   *Alat: baca. Periksa: data pesaing membawa tanggal kesegarannya sendiri.*

10. **Rekomendasi untuk ditinjau.** "Tampilkan rekomendasi harga untuk 14 malam ke depan, dengan alasan dan perubahan yang diharapkan. Jangan terapkan apa pun."
    *Alat: baca. Periksa: terapkan di dasbor setelah Anda membaca alasannya.*

11. **Ringkasan pendapatan mingguan.** "Ringkas reservasi minggu lalu menurut tipe kamar: jumlah malam, total jumlah, dan rata-rata per malam. Tandai apa pun yang tidak biasa."
    *Alat: baca. Periksa: konfirmasikan total dengan akuntansi Anda untuk satu tipe kamar.*

## Reservasi

12. **Usulan perubahan.** "Untuk reservasi 1234, usulkan memindahkan check-out ke tanggal 9. Tampilkan kondisi sebelum dan sesudahnya, dan jangan terapkan dulu."
    *Alat: baca dan usul (`propose_reservation_changes`). Periksa: baca usulannya baris demi baris.*

13. **Cari pemesanan.** "Temukan reservasi untuk tamu bernama Ana Pérez yang tiba di bulan Februari. Jika ada beberapa, tampilkan dengan tanggalnya."
    *Alat: baca. Periksa: cocokkan berdasarkan tanggal, bukan hanya nama.*

14. **Aturan pembatalan.** "Apa kebijakan pembatalan untuk reservasi 1234, dan kapan batas pembatalan gratis berakhir?"
    *Alat: baca (`get_cancellation_policy`). Periksa: kutip kebijakan kepada tamu hanya setelah Anda membacanya.*

## Faktur dan akuntansi

15. **Faktur yang belum ada.** "Menginap mana yang check-out minggu lalu dan belum memiliki faktur? Mengapa masing-masing belum bisa difakturkan?"
    *Alat: baca. Periksa: alasan yang ditampilkan adalah hal pertama yang harus diperbaiki.*

16. **Ringkasan kuartal untuk akuntan.** "Tampilkan faktur yang diterbitkan pada kuartal terakhir per bulan, dengan jumlah dan totalnya. Jangan sertakan draf."
    *Alat: baca. Periksa: bandingkan total dengan register faktur Anda.*

17. **Faktur pemasok untuk ditinjau.** "Faktur pemasok mana yang diterima bulan ini dan menunggu tinjauan? Tampilkan pemasok, jumlah, dan tanggalnya."
    *Alat: baca (faktur masuk). Periksa: peringatan IBAN apa pun didahulukan.*

## Email dan administrasi

18. **Triase email.** "Tampilkan pesan yang diterima di alamat faktur dalam 3 hari terakhir, dikelompokkan menurut pengirim. Tandai yang menyebut perubahan rekening bank atau pembayaran sebagai mendesak."
    *Alat: baca (email hotel). Periksa: pengirim adalah klaim, bukan bukti; verifikasi lewat telepon.*

19. **Permintaan pembayaran Expedia.** "Permintaan pembayaran Expedia Collect mana yang masih terbuka? Tampilkan reservasi dan jumlahnya."
    *Alat: baca. Periksa: konfirmasikan di layar Expedia sebelum Anda menagih tamu.*

20. **Tautan pembayaran.** "Reservasi bersaldo mana yang belum memiliki tautan pembayaran? Jangan buat apa pun."
    *Alat: baca. Periksa: membuat tautan adalah langkah terpisah yang disetujui manusia.*

## Tim dan perencanaan

21. **Serah terima shift.** "Buatkan serah terima untuk malam ini: kedatangan, keberangkatan, masalah yang terbuka, dan apa pun yang bermasalah pada pembayaran. Maksimal 150 kata."
    *Alat: baca. Periksa: lihat dasbor sekilas sebelum shift dimulai.*

22. **Daftar housekeeping.** "Tampilkan kamar yang check-out hari ini dan kamar yang check-in besok, dalam dua kolom, agar housekeeping bisa merencanakan pergantian."
    *Alat: baca. Periksa: penetapan kamar berubah sepanjang hari.*

23. **Tempat tidur tambahan.** "Kedatangan mana dalam 7 hari ke depan yang memerlukan tempat tidur tambahan atau boks bayi? Tampilkan tipe kamar dan jumlah tamunya."
    *Alat: baca. Periksa: konfirmasi dengan tamu sebelum Anda menyiapkan kamar.*

## Bekerja dengan jawabannya

24. **Minta metodenya.** "Beri tahu saya alat apa yang Anda pakai, rentang tanggal, dan filternya. Lalu berikan jawabannya."
    *Pakai setiap kali jawabannya penting, seperti soal pembayaran atau faktur.*

25. **Minta ketidakpastiannya.** "Apa yang tidak pasti atau hilang dalam jawaban ini? Kolom mana yang tidak Anda temukan?"
    *Pakai saat angkanya tampak terlalu rapi.*

## Aturan untuk setiap prompt

- Sebutkan tanggal secara lengkap, seperti 3 sampai 7 Maret 2027.
- Minta alat dan filter yang dipakai saat sebuah angka akan mendasari keputusan.
- Minta usulan sebelum perubahan apa pun, dan bacalah.
- Pertahankan asisten pada alat baca kecuali ada orang yang mengawasi setiap langkah.

Berikutnya: [enam cara mengendalikan Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code), atau [panduan keputusan WebMCP, MCP, dan REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
