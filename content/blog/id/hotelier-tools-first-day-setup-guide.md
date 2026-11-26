---
title: "Siapkan Hotelier Tools dalam satu sore: panduan langkah demi langkah dengan tangkapan layar untuk hotel Little Hotelier"
seoTitle: "Panduan Pengaturan Hotelier Tools: Hari Pertama (2026)"
description: "Siapkan Hotelier Tools untuk Little Hotelier dalam satu sore: hubungkan akun, isi data properti, tambahkan tim, aktifkan pemeriksaan dan pengingat."
date: 2026-11-26
category: tips
tags: [pengaturan, onboarding, little hotelier, panduan, daftar periksa, tim, otomatisasi, ai]
keywords: [pengaturan hotelier tools, cara menyiapkan hotelier tools, panduan little hotelier tools, onboarding hotelier tools, pengaturan add-on little hotelier, panduan pengaturan perangkat lunak hotel, hari pertama hotelier tools, daftar periksa otomatisasi hotel]
feature: dashboard
demoPath: /
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Ringkasan dasbor Hotelier Tools, layar pertama setelah masuk, dengan kedatangan hari ini, item terbuka, dan tautan ke modul utama"
faq:
  - q: "Berapa lama pengaturannya?"
    a: "Sekitar satu sore untuk hotel kecil: menghubungkan Little Hotelier, menambahkan tim, mengaktifkan pemeriksaan dan pengingat yang Anda inginkan, serta menyiapkan sumber AI. Kunci API dan alat AI bisa ditambahkan nanti."
  - q: "Apakah saya perlu mengubah sesuatu di Little Hotelier?"
    a: "Tidak. Hotelier Tools masuk dengan login Little Hotelier Anda sendiri dan membaca serta menulis lewat layar Little Hotelier yang sama dengan yang sudah dipakai staf Anda. Biarkan login Little Hotelier Anda apa adanya."
  - q: "Apakah pengingat pembayaran otomatis aktif secara default?"
    a: "Tidak. Aturan pengingat tetap nonaktif sampai Anda mengaktifkannya di daftar aturan. Gunakan Preview terlebih dahulu untuk melihat apa yang akan dilakukannya hari ini."
  - q: "Apakah tim saya bisa memakai login masing-masing?"
    a: "Bisa. Undang setiap orang dengan login sendiri dan beri mereka peran, sehingga resepsionis, tata graha, dan pemilik hanya melihat yang mereka butuhkan."
  - q: "Apakah saya perlu kunci API di hari pertama?"
    a: "Tidak. Buat hanya saat sebuah alat membutuhkannya, seperti asisten AI atau alur kerja n8n. Beri nama sesuai alat tersebut, agar bisa dicabut sendiri-sendiri."
---

Hotelier Tools menambahkan pemeriksaan, pengingat, penagihan, balasan AI, dan laporan di atas Little Hotelier. Anda tidak perlu memindahkan apa pun, dan Anda bisa mengaktifkan tiap bagian saat sudah siap. Panduan ini menelusuri sore pertama Anda, dalam urutan yang paling kecil kemungkinan menimbulkan kejutan. Setiap langkah menjelaskan apa yang diklik, apa yang seharusnya terlihat, dan apa yang sebaiknya dibiarkan nonaktif dulu.

Siapkan: login Little Hotelier Anda, daftar tim Anda, alamat halaman FAQ Anda (jika ada), dan aturan hotel Anda.

## Langkah 1: masuk dan periksa ringkasan

Masuk ke Hotelier Tools dengan akun Anda sendiri. Layar pertama adalah ringkasan dasbor, berisi kedatangan hari ini, item terbuka, dan pintasan ke setiap modul.

::screenshot{src="/images/blog/demo/en/dashboard-overview.webp" alt="Dasbor properti di Hotelier Tools yang menampilkan nama hotel, peringatan pengaturan untuk situs web dan alamat reply-to yang belum ada, dua kanal pesan yang perlu perhatian, dan kartu untuk Little Hotelier, Booking.com, AI knowledge, dan harga" caption="Ringkasan menunjukkan apa yang masih kurang. Selesaikan peringatannya sebelum mengaktifkan apa pun." path="/"}
::

**Periksa:** nama properti dan kartu status sesuai dengan yang Anda lihat di Little Hotelier. Baca peringatan di bagian atas: peringatan itu mendaftar apa yang masih kurang pada properti.

## Langkah 2: hubungkan Little Hotelier

Buka **Credentials** (`/credentials`) dan hubungkan akun Little Hotelier Anda. Hotelier Tools menyimpan login terenkripsi dan hanya menggunakannya untuk hal yang diizinkan aplikasi web Little Hotelier.

**Periksa:** reservasi yang Anda kenal baik muncul dengan nama tamu, tanggal, dan kamar yang sama. Jika koneksi gagal dengan galat login, periksa dulu kata sandi di Little Hotelier. Login gagal berulang kali dapat menjeda proses masuk untuk sementara, jadi jangan terus mencoba.

## Langkah 3: isi data properti Anda

Ringkasan memperingatkan kekurangan yang membuat tamu tidak mendapat jawaban. Buka **Settings, Your property** dan isi:

- alamat situs web (atau halaman pemesanan langsung Anda)
- nomor telepon dan alamat email reply-to, agar pesan tamu bisa mendapat jawaban

Ringkasan memberi tahu saat ada data yang kurang, sehingga Anda bisa mencentangnya di sana.

## Langkah 4: tambahkan tim dengan login masing-masing

Buka **Settings, Team** dan undang setiap orang. Beri masing-masing peran yang sesuai dengan tugasnya, seperti resepsionis, tata graha, atau pemilik.

::screenshot{src="/images/blog/demo/en/team-hotelier-tools-logins.webp" alt="Halaman Team di bawah Settings di Hotelier Tools dengan pemberitahuan bahwa login ini hanya untuk Hotelier Tools, jumlah kursi, dan daftar tim dengan peran dan status tiap orang" caption="Satu login per orang. Pemberitahuan menjelaskan bahwa Little Hotelier tetap melihat perubahan sebagai dibuat oleh pengguna yang terhubung, dan menghapus seseorang di sini langsung mengakhiri aksesnya." path="/settings/team"}
::

**Periksa:** setiap orang masuk dengan akunnya sendiri. Login bersama membuat jejak audit tidak berguna, jadi hindari.

Login Hotelier Tools terpisah dari pengguna Little Hotelier. Satu koneksi Little Hotelier Anda adalah yang dipakai properti; anggota tim tidak pernah melihat kata sandinya. Peran dan izin dijelaskan di [panduan peran tim](/blog/team-roles-permissions-little-hotelier).

## Langkah 5: aktifkan pemeriksaan yang Anda perlukan

Buka **Automated checks** dan aktifkan pemeriksaan yang sesuai dengan masalah Anda: kamar yang belum ditetapkan, dokumen identitas yang belum ada, saldo yang belum dibayar, dan pemesanan yang perlu dicermati pada tiap tahap menginap. Mulailah dengan dua atau tiga, agar daftar pertama cukup pendek untuk dikerjakan.

**Periksa:** buka daftar masalah dan selesaikan beberapa item pertama. Jika sebuah pemeriksaan menandai sesuatu yang Anda tahu baik-baik saja, sesuaikan sebelum menambah yang lain.

Detail lebih lanjut ada di [panduan pemeriksaan otomatis](/blog/automated-checks-little-hotelier-reservations).

## Langkah 6: siapkan pengingat pembayaran, tetapi biarkan nonaktif dulu

Buka **Payment reminders**. Aturan baru dalam keadaan **nonaktif**: tidak ada yang dikirim sampai Anda mengaktifkannya di daftar aturan.

::screenshot{src="/images/blog/demo/en/payment-reminders-rule-editor.webp" alt="Editor aturan pengingat pembayaran dengan aturan dalam keadaan nonaktif, jumlah tertunggak minimum, pilihan kanal, dan pengaturan waktu pengingat" caption="Atur aturannya, lalu gunakan Preview untuk melihat apa yang akan dikirim hari ini. Aktifkan hanya setelah Anda membaca pratinjaunya." path="/payment-reminders"}
::

1. Tetapkan jumlah tertunggak minimum, agar saldo pembulatan kecil diabaikan.
2. Pilih kanal yang berlaku untuk aturan tersebut.
3. Tetapkan hari pengingat.
4. Tekan **Preview** dan baca daftar tamu yang akan dihubungi.
5. Baru setelah itu aktifkan aturannya.

**Periksa:** daftar pratinjau hanya berisi tamu yang memang ingin Anda hubungi. Pemesanan yang dibatalkan dan tamu yang tidak datang tidak pernah disertakan.

## Langkah 7: ajari AI FAQ dan catatan rumah Anda

Buka **Inbox**, lalu tab **FAQ & knowledge**. Tambahkan halaman FAQ publik Anda lewat alamatnya, tempel aturan hotel sebagai teks biasa, dan tulis catatan rumah. AI menjawab dari sumber-sumber ini dan tidak lebih.

::screenshot{src="/images/blog/demo/en/guest-messaging-faq-knowledge.webp" alt="Layar FAQ dan knowledge dengan sumber FAQ tersimpan dan kotak teks catatan rumah" caption="Sumber adalah apa yang boleh dikutip AI. Jaga agar singkat, faktual, dan mutakhir." path="/messaging/faq"}
::

**Periksa:** ajukan tiga pertanyaan yang sering ditanyakan tamu dan baca jawabannya. Lalu ajukan satu pertanyaan yang Anda tahu tidak ada di sumber Anda. Jawaban yang baik menyatakan tidak tahu. Metode lengkapnya ada di [panduan FAQ dan catatan rumah](/blog/teach-hotel-ai-your-faq-and-house-notes).

## Langkah 8: hubungkan alat AI Anda, hanya jika diperlukan

Jika Anda ingin asisten AI membaca data Anda, buat kunci API dan hubungkan alatnya. Buka **Developer, API and MCP, API Keys**, beri nama kunci sesuai alatnya (misalnya `claude-desk`), salin sekali saja dan simpan di pengaturan alat Anda, jangan pernah di berkas bersama.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Halaman kunci API dengan formulir Generate a new key dan satu kunci aktif dengan tombol Revoke" caption="Satu kunci per alat. Cabut kunci alat apa pun yang tidak lagi Anda gunakan." path="/developer/api-keys"}
::

Beri kunci pertama izin baca saja. Tambahkan izin tulis hanya jika Anda sudah memiliki langkah persetujuan. Pengaturan tiap alat ada di [panduan pengaturan MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) dan [panduan autentikasi API](/blog/hotel-api-authentication-api-keys).

## Langkah 9: catat apa yang sudah Anda atur

Simpan catatan singkat: pemeriksaan mana yang aktif, aturan pengingat mana yang aktif beserta harinya, siapa memiliki peran apa, kunci apa saja yang ada dan untuk alat mana masing-masing. Tinjau catatan itu sebulan sekali. Ini cara tercepat untuk menjelaskan pengaturan Anda kepada anggota tim baru atau akuntan.

## Yang sebaiknya ditunda

- Otomatisasi faktur, sampai Anda memeriksa satu faktur secara manual.
- Harga dinamis, sampai Anda tahu harga mana yang ingin dilindungi.
- Tautan check-in tamu dan register polisi, sampai staf sepakat siapa yang mengirimnya.
- Alat AI dengan izin tulis, sampai Anda memakai alat baca-saja selama beberapa minggu.

## Ringkasan

1. Masuk dan periksa ringkasan.
2. Hubungkan Little Hotelier dan konfirmasi satu reservasi yang Anda kenal.
3. Isi data properti yang diminta ringkasan.
4. Undang tim dengan login dan peran masing-masing.
5. Aktifkan dua atau tiga pemeriksaan dan selesaikan daftar pertama.
6. Preview pengingat pembayaran, lalu aktifkan.
7. Tambahkan FAQ dan catatan rumah, lalu uji.
8. Buat kunci API hanya untuk alat yang Anda gunakan.
9. Catat pengaturannya dan tinjau setiap bulan.

Berikutnya: [ajari asisten AI Anda FAQ](/blog/teach-hotel-ai-your-faq-and-house-notes), atau [apa yang bisa dilakukan Hotelier Tools untuk Anda](/what-hotelier-tools-can-do).
