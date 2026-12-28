---
title: "Cara menghubungkan Gemini, Grok, atau Codex ke Little Hotelier: apa yang diizinkan masing-masing"
seoTitle: "Hubungkan Gemini, Grok, atau Codex ke Little Hotelier (MCP)"
description: "Hubungkan Codex, Grok, atau Antigravity dari Google ke Little Hotelier: apa yang diizinkan tiap aplikasi, langkahnya, akses hanya baca, dan batasannya."
date: 2026-12-28
category: ai
tags: [gemini, grok, codex, antigravity, mcp, little hotelier]
keywords: [hubungkan gemini ke little hotelier, hubungkan grok ke little hotelier, codex little hotelier, antigravity mcp, konektor kustom grok, codex mcp, gemini mcp hotel, server mcp little hotelier]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/developer-portal.webp
coverAlt: "Portal pengembang Hotelier Tools dengan empat kartu: REST API & Swagger, Pengaturan MCP, Kunci API, dan metode LH, serta bagian Autentikasi di bawahnya"
faq:
  - q: "Bisakah saya menghubungkan aplikasi Gemini ke Little Hotelier di luar Amerika Serikat?"
    a: "Belum bisa. Per 26 Desember 2026, halaman bantuan Google menyatakan bahwa aplikasi kustom di Gemini mewajibkan Anda berada di Amerika Serikat, sudah dewasa, menggunakan Akun Google pribadi, dan mengaktifkan riwayat aktivitas, serta hanya berfungsi dalam bahasa Inggris. Jalur Google lainnya, Antigravity, mencantumkan Spanyol dalam daftar negaranya."
  - q: "Apakah Gemini CLI masih berfungsi?"
    a: "Hanya untuk sebagian pengguna. Sejak 18 Juni 2026, Google tidak lagi melayani akun gratis maupun Google AI Pro dan Ultra di Gemini CLI: semuanya telah dipindahkan ke Antigravity CLI. Gemini CLI tetap tersedia untuk lisensi bisnis Gemini Code Assist dan kunci API berbayar."
  - q: "Apakah Anda sudah menguji koneksi-koneksi ini?"
    a: "Salah satunya: pada 26 Desember 2026 kami menghubungkan Grok di terminal, dengan sebuah kunci, ke demo publik, dan ia berhasil menjawab siapa yang akan tiba dan siapa yang masih memiliki tunggakan. Kami belum menguji Codex, Antigravity, grok.com, atau masuk melalui browser: langkah-langkah tersebut diambil dari dokumentasi resmi masing-masing perusahaan."
  - q: "Bisakah Grok atau Codex mengubah reservasi Little Hotelier saya?"
    a: "Dengan Akses penuh, bisa: catatan, check-in, harga, dan lainnya, dan perubahan langsung terjadi begitu AI memanggil alatnya. Dengan Hanya baca, tidak bisa. Pengembalian dana, penerbitan faktur, pembuatan tautan pembayaran, dan pengiriman survei okupansi INE (untuk hotel di Spanyol) diblokir secara default bagi AI eksternal mana pun."
  - q: "Apakah ini integrasi resmi dari Little Hotelier, Google, Grok, atau OpenAI?"
    a: "Tidak. Hotelier Tools adalah produk independen yang tidak memiliki hubungan dengan perusahaan-perusahaan tersebut. Program ini menggunakan MCP, standar terbuka yang didukung aplikasi-aplikasi tersebut untuk terhubung ke server pihak lain."
---

Jika hotel Anda menggunakan Little Hotelier, jawabannya ya: Anda bisa menanyakan data reservasi Anda dari Codex, dari Grok, dan dari Antigravity, alat buatan Google yang menggunakan Gemini. Koneksinya melalui Hotelier Tools: Anda cukup memberikan alamat `https://dashboard.hotelier.tools/api/mcp` ke AI Anda, masuk, lalu centang **Hanya baca**. Pengecualiannya adalah aplikasi Gemini, baik di ponsel maupun di gemini.google.com: Google hanya mengizinkan Anda menambahkan server sendiri di Amerika Serikat, dan dalam bahasa Inggris.

Langkah perantara ini diperlukan karena Little Hotelier tidak menyediakan server MCP sendiri (per Oktober 2026). Jika MCP terdengar seperti kode pelat nomor, baca dulu [apa itu server MCP](/blog/what-is-mcp-server-hotels) lalu kembali lagi ke sini.

::callout{type="info" title="Yang sudah kami periksa dan yang belum"}
Pada 26 Desember 2026 kami membaca dokumentasi resmi dari Google, Grok, dan OpenAI lalu membandingkannya dengan apa yang didukung server kami. Di hari yang sama kami menghubungkan **Grok di terminal, dengan sebuah kunci,** ke demo publik kami: kami bertanya siapa yang akan tiba dan siapa yang masih memiliki tunggakan, dan jawabannya keluar dalam sekitar 25 detik. **Kami belum menguji Codex, Antigravity, grok.com, atau masuk melalui browser.** Nama menu mengikuti dokumentasi tersebut dan dapat berubah.
::

## Yang berubah di resepsionis

Tanpa koneksi, Anda yang mengerjakan semuanya. Anda membuka Little Hotelier, memeriksa daftar kedatangan, membuka satu per satu reservasi untuk melihat sisa tagihan dan kamar, lalu jika ingin dibantu AI, Anda menyalin daftarnya dan menempelkannya ke obrolan. Sepuluh menit kemudian ada tamu baru memesan, dan daftar Anda sudah basi.

Dengan koneksi ini, AI mengambil sendiri data tersebut saat Anda bertanya. Anda tidak perlu mengekspor atau menyalin apa pun, dan jawabannya langsung berasal dari Little Hotelier, dengan jeda paling lama beberapa menit pada daftar harian.

## AI mana yang sebaiknya Anda gunakan?

| Aplikasi | Paket yang dibutuhkan, menurut dokumentasinya | Apakah meminta izin sebelum mengubah sesuatu? |
|---|---|---|
| **Codex** (aplikasi desktop ChatGPT, terminal, atau editor) | Terminal dan editor: Plus ke atas. Aplikasi desktop: Free dan Go juga, seiring peluncurannya | Tergantung cara Anda mengaturnya |
| **Grok** di grok.com | Semua pengguna. Di Business dan Enterprise, administrator harus menambahkannya lebih dulu | Halaman konektornya tidak menyebutkan |
| **Grok** di terminal | Halaman MCP-nya tidak menyebutkan | Secara default, filter otomatis menentukan apa yang diizinkan |
| **Antigravity** (Google) | Tersedia paket gratis dan berbayar. Spanyol termasuk dalam daftar negaranya | Ya, secara default |
| **Gemini CLI** | Lisensi bisnis atau kunci berbayar | Ya, secara default |
| **Aplikasi Gemini** | Amerika Serikat, bahasa Inggris, dan akun pribadi | Ya, menurut Google |

Sumber, diperiksa pada 26 Desember 2026: [paket Codex](https://learn.chatgpt.com/docs/pricing), [konektor Grok](https://docs.grok.com/grok/connectors), [izin terminal Grok](https://docs.grok.com/build/features/permissions), [MCP di Antigravity](https://antigravity.google/docs/mcp), [Gemini CLI](https://github.com/google-gemini/gemini-cli), dan [aplikasi kustom Gemini](https://support.google.com/gemini/answer/17209137?hl=en).

Singkatnya:

- **Anda sudah menggunakan Grok di browser:** ini jalur terpendek, cukup satu formulir dan satu alamat.
- **Anda sudah menggunakan aplikasi desktop ChatGPT:** coba Codex dari pengaturannya, tanpa perlu terminal.
- **Anda menggunakan Gemini atau lebih suka tetap di ekosistem Google:** gunakan Antigravity di komputer Anda.
- **Anda tidak masalah pakai yang mana:** mulailah dengan Claude atau ChatGPT. Codex dan Antigravity dibuat untuk programmer, dan kadang itu terasa.

## Sebelum memulai

### Alamat server

Anda memerlukan tiga hal:

1. **Little Hotelier terhubung** di Hotelier Tools, pada menu **Kredensial** (`/credentials`).
2. **Akun dengan akses API.** Secara default, Pemilik, Administrator, dan Manajer memilikinya. Resepsionis tidak.
3. **Alamat server**, sama untuk semua aplikasi: `https://dashboard.hotelier.tools/api/mcp`

Anda juga bisa menemukannya di menu, di bawah **API & MCP → Pengaturan MCP** (`/developer/mcp-setup`). Koneksi MCP ini masih dalam tahap beta.

### Akses hanya baca dan masa berlaku

Saat pertama kali AI Anda terhubung, halaman Hotelier Tools akan terbuka di browser: **Otorisasi akses MCP**. Ini layar terpenting dalam seluruh proses.

1. Masuk dengan akun Hotelier Tools Anda.
2. Jika Anda memiliki beberapa properti, pilih satu di bawah **Properti**. Setiap koneksi hanya berlaku untuk satu properti.
3. Di bawah **Yang boleh dilakukan**, centang **Hanya baca**. Hati-hati: **Akses penuh** sudah tercentang sejak awal.
4. Di bawah **Kedaluwarsa setelah**, pilih 30, 90, 180, atau 365 hari.
5. Tekan **Izinkan akses**.

Mengapa soal Hanya baca ini begitu penting? Di dalam dasbor Hotelier Tools, setiap perubahan yang diusulkan AI menunggu klik Anda. Di luar dasbor tidak ada kartu konfirmasi seperti itu: jika Grok atau Codex memanggil alat yang menulis data, perubahan langsung dijalankan. Satu-satunya rem adalah pertanyaan konfirmasi dari aplikasi Anda sendiri, dan seperti terlihat di tabel, tidak semua aplikasi bertanya dengan cara yang sama.

Dua hal penting. Hanya baca membatasi koneksi ini saja, bukan akun Little Hotelier Anda. Dan pengaturan ini tidak bisa diubah belakangan: jika suatu hari Anda menginginkan Akses penuh, Anda harus membuat koneksi baru.

### Masuk atau gunakan kunci

Masuk melalui browser adalah cara termudah. Cara lainnya adalah menggunakan kunci API: ini membantu saat aplikasi tidak bisa membuka atau menyelesaikan jendela login dengan benar, dan cara inilah yang kami pakai saat menguji Grok.

1. Buka **API & MCP → Kunci API** (`/developer/api-keys`).
2. Di bawah **Buat kunci baru**, ketik nama yang mudah Anda kenali, misalnya `codex-front-desk`.
3. Centang **Hanya baca**, pilih **Kedaluwarsa setelah**, lalu tekan **Buat kunci**.
4. Salin saat itu juga: kunci tidak akan ditampilkan lagi. Awalannya `htk_`.

Perlakukan seperti kunci master hotel. Jangan tempel di obrolan atau kirim lewat WhatsApp.

## Cara menghubungkan Gemini ke Little Hotelier

### Bisakah menggunakan aplikasi Gemini?

Hanya jika Anda berada di Amerika Serikat, jadi tidak bisa dari Spanyol atau negara lain di Eropa. Google mengizinkan Anda menambahkan “aplikasi kustom” dengan alamat server MCP, tetapi [halaman bantuannya](https://support.google.com/gemini/answer/17209137?hl=en) mewajibkan Anda berada di Amerika Serikat, berusia di atas 18 tahun, masuk dengan akun pribadi (akun kerja tidak berlaku), dan mengaktifkan riwayat aktivitas. Fitur ini juga hanya berfungsi dalam bahasa Inggris.

Jika hotel Anda berada di Amerika Serikat, jalurnya adalah gemini.google.com, **Settings → Connected Apps → Add a custom app**, lalu tempel alamatnya.

### Antigravity, langkah demi langkah di komputer Anda

[Antigravity](https://antigravity.google/docs/mcp) adalah platform agen dari Google. Aplikasi ini berjalan di Windows, macOS, dan Linux. Aplikasi selulernya tidak tersedia di Wilayah Ekonomi Eropa, jadi lakukan ini di komputer.

1. Di bilah sisi, buka **Plugins → Installed** lalu cari **MCP Servers**.
2. Jika bagian tersebut tidak terlihat, buka **Settings → General → Interface Layout** dan pilih **Software Engineering**. Tampilan **Knowledge Work** menyembunyikannya.
3. Tekan **Add MCP Server** (**+**), lalu **+ Custom**.
4. Di kolom **Server URL**, tempel `https://dashboard.hotelier.tools/api/mcp` lalu tekan **Continue**.
5. Beri nama `hotelier-tools`, biarkan **OAuth client** di **Automatic**, lalu tekan **Add**.
6. Tekan **Authenticate**. Di browser, centang **Hanya baca** lalu tekan **Izinkan akses**.
7. Salin kode yang muncul dan tempelkan ke **Enter authorization code**. Cepatlah: kode kami hanya berlaku satu menit. Tekan **Submit**.

Secara default, Antigravity meminta izin Anda sebelum menggunakan alat apa pun dari server MCP. Biarkan tetap seperti itu.

### Antigravity di terminal

Jika Anda lebih suka jendela hitam terminal, perintahnya adalah `agy`. Dengan kunci:

```bash [Terminal]
agy mcp add --type http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Untuk masuk tanpa kunci, hapus bagian `-H "…"`, buka `agy`, ketik `/mcp`, pilih servernya, lalu tekan **Authenticate**. Jika Anda menyimpan kuncinya, kunci itu tetap tertulis di sebuah file di komputer Anda (`~/.gemini/config/mcp_config.json`). Satu alasan lagi untuk menjadikannya hanya baca.

### Gemini CLI: khusus bisnis

Banyak panduan masih mengarahkan Anda ke Gemini CLI. Google [mengumumkan perubahannya](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) pada Mei 2026: sejak 18 Juni 2026, layanan ini tidak lagi melayani akun gratis maupun Google AI Pro dan Ultra. Layanan ini tetap berjalan untuk lisensi Gemini Code Assist Standard dan Enterprise serta kunci API berbayar.

Jika Anda termasuk kategori tersebut, pengaturannya ada di [Claude Code, Cursor, VS Code, dan Gemini CLI](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Jangan menyalin file itu mentah-mentah ke Antigravity: Gemini CLI menggunakan `httpUrl`, sedangkan Antigravity menggunakan `serverUrl`.

## Cara menghubungkan Codex ke Little Hotelier

Codex adalah agen buatan OpenAI. Menurut [dokumentasinya](https://learn.chatgpt.com/docs/extend/mcp), aplikasi desktop ChatGPT, terminal, dan ekstensi editor berbagi daftar server yang sama: atur di salah satunya, dan ketiganya langsung bisa menggunakannya.

### Di aplikasi desktop

1. Buka **Settings → MCP servers** lalu tekan **Add server**.
2. Ketik `hotelier-tools`, pilih **Streamable HTTP**, dan tempel `https://dashboard.hotelier.tools/api/mcp`.
3. Simpan lalu tekan **Restart**.
4. Di daftar, tekan **Authenticate**. Di halaman Hotelier Tools, centang **Hanya baca** lalu tekan **Izinkan akses**.
5. Di kotak teks, ketik `/mcp` untuk memastikan sudah terhubung.

### Di terminal

```bash [Terminal]
codex mcp add hotelier-tools --url https://dashboard.hotelier.tools/api/mcp
codex mcp login hotelier-tools
```

Perintah kedua akan membuka browser: centang **Hanya baca** lalu tekan **Izinkan akses**. Jika proses masuk tidak kunjung selesai, gunakan kunci. Simpan di variabel bernama `HT_API_KEY` (di Windows, `setx HT_API_KEY "htk_YOUR_API_KEY"`; di macOS, `export HT_API_KEY="htk_YOUR_API_KEY"` di dalam `~/.zshrc`), buka terminal baru, lalu edit file konfigurasinya:

```toml [~/.codex/config.toml]
[mcp_servers.hotelier-tools]
url = "https://dashboard.hotelier.tools/api/mcp"
bearer_token_env_var = "HT_API_KEY"
default_tools_approval_mode = "writes"
```

Baris terakhir membuat Codex bertanya lebih dulu sebelum menggunakan alat apa pun yang tidak ditandai sebagai hanya baca. Di Hotelier Tools, semua alat yang hanya membaca memiliki tanda tersebut.

## Cara menghubungkan Grok ke Little Hotelier

### Di grok.com

[Dokumentasi Grok](https://docs.grok.com/grok/connectors) menyatakan bahwa konektor tersedia untuk semua pengguna dan Anda bisa membawa server MCP sendiri:

1. Buka [grok.com/connectors](https://grok.com/connectors).
2. Tekan **New Connector** lalu pilih **Custom**.
3. Tempel `https://dashboard.hotelier.tools/api/mcp` dan selesaikan proses masuk yang diminta.
4. Di halaman Hotelier Tools, centang **Hanya baca** lalu tekan **Izinkan akses**.

Di Grok Business dan Enterprise, [administrator menambahkannya lebih dulu](https://docs.grok.com/grok/connector-management) lewat **+ Add Connector → Other**. Setelah itu, tiap anggota menghubungkan akunnya masing-masing.

Halaman tersebut tidak menyebutkan apakah Grok meminta konfirmasi sebelum mengubah sesuatu di server yang Anda tambahkan sendiri. Sebelum Anda membuktikannya sendiri, hubungkan hanya sebagai **Hanya baca**.

### Di terminal

Grok juga punya versi terminal, [Grok Build](https://docs.grok.com/build/features/mcp-servers):

```bash [Terminal]
grok mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

Saat pertama kali digunakan, browser akan terbuka agar Anda bisa masuk. Centang **Hanya baca**, seperti sebelumnya.

Dengan kunci, seperti yang kami gunakan saat mengujinya, inilah perintahnya (pastikan kuncinya hanya baca):

```bash [Terminal]
grok mcp add --transport http -H "Authorization: Bearer htk_YOUR_API_KEY" hotelier-tools https://dashboard.hotelier.tools/api/mcp
```

`grok mcp doctor hotelier-tools` memberi tahu letak masalahnya jika ada kendala. Kunci disimpan di `~/.grok/config.toml`, jadi jangan bagikan file tersebut.

Di sini mode default-nya otomatis: sebuah filter menyetujui apa pun yang dianggap aman. Agar Grok meminta izin, tambahkan `permission_mode = "ask"` di bagian `[ui]` pada `~/.grok/config.toml`.

## Claude dan ChatGPT

Keduanya punya panduan sendiri dengan penjelasan setiap layar: [menghubungkan Claude ke Little Hotelier](/blog/connect-claude-to-little-hotelier) dan [menghubungkan ChatGPT ke Little Hotelier](/blog/connect-chatgpt-to-little-hotelier). Di ChatGPT, apa yang bisa Anda lakukan bergantung pada paket Anda.

## Pertanyaan pertama Anda

Mulailah dengan sesuatu yang jawabannya sudah Anda ketahui. Dengan begitu Anda memeriksa koneksinya sekaligus melihat apakah AI bisa berhitung dengan benar.

::prompt{label="Codex, Grok, atau Antigravity"}
Menggunakan Hotelier Tools, siapa saja yang tiba besok? Buatkan tabel berisi nama tamu, jumlah malam, kamar yang ditetapkan, dan sisa yang harus dibayar. Tempatkan tamu yang datanya belum lengkap di urutan teratas, dan beri tahu tanggal berapa yang Anda periksa.
::

Contoh rekaan dari Hostal Tres Limones, yang juga tidak nyata:

| Tamu | Malam | Kamar | Sisa bayar |
|---|---|---|---|
| Kenji Tanaka | 3 | Belum ditetapkan | €186 |
| Sophie Laurent | 1 | 7 | €62 |
| Marta Ibáñez | 2 | 4 | €0 |

Marta sudah siap. Sophie masih punya sisa tagihan €62. Kenji belum mendapat kamar sekaligus belum membayar, dan jauh lebih baik mengetahuinya hari ini daripada besok saat kopernya sudah di meja resepsionis. Total yang harus ditagih €248.

AI memberi tahu Anda, tetapi tidak menetapkan kamarnya: ia tidak punya alat untuk itu. Anda melakukannya di Little Hotelier. Untuk beberapa kali pertama, bandingkan tabelnya dengan **Daftar harian** (`/daily`).

Setelah berfungsi, ada lebih banyak contoh pertanyaan di [25 prompt untuk satu hari di resepsionis](/blog/ai-prompts-little-hotelier-recipes).

## Apa yang bisa dan tidak bisa dilakukan AI eksternal

Dengan **Hanya baca**, AI melihat apa yang Anda lihat: reservasi, sisa tagihan, faktur, harga, masalah. Ia tidak mengubah apa pun.

Dengan **Akses penuh**, AI antara lain dapat menambahkan catatan internal, melakukan check-in atau check-out tamu, dan menulis harga ke Little Hotelier. Sebelum melangkah ke sana, baca [cara mengatur Little Hotelier dengan AI Anda](/blog/configure-little-hotelier-with-ai).

Dalam kedua mode tersebut, AI tidak bisa mengembalikan dana, menerbitkan atau mengirim ulang faktur, membuat tautan pembayaran, mengundang seseorang ke tim, atau mengirimkan survei INE (survei okupansi resmi, untuk hotel di Spanyol). Semua tindakan ini diblokir secara default untuk AI eksternal mana pun.

### Ke mana perginya data tamu Anda?

Ke perusahaan di balik AI yang Anda gunakan. Nama, tanggal menginap, dan nominal pembayaran menjadi bagian dari percakapan dan diproses oleh Google, Grok, atau OpenAI sesuai ketentuan paket Anda. Periksa apakah paket Anda menggunakan percakapan untuk melatih model, dan matikan opsi itu jika memungkinkan. Hotel Anda tetap bertanggung jawab atas data tersebut, jadi tanyakan hanya yang Anda butuhkan.

## Jika tidak mau terhubung

| Yang Anda lihat | Kemungkinan penyebab | Yang harus dilakukan |
|---|---|---|
| Error 401 | Akses sudah kedaluwarsa atau dicabut, atau kunci salah disalin | Hubungkan ulang atau buat kunci baru |
| “No Little Hotelier credentials configured” | Little Hotelier belum terhubung | Hubungkan di **Kredensial** (`/credentials`) |
| Error 403 `api_access_not_allowed` | Peran Anda tidak memiliki akses API | Minta kepada pemilik |
| Error 403 `permission_denied` | Peran Anda tidak memiliki izin untuk tindakan tertentu tersebut | Minta kepada pemilik |
| Error 423 `lh_frozen` | Login Little Hotelier dijeda setelah beberapa kali gagal | Periksa nama pengguna dan kata sandi di **Kredensial** sebelum mencoba lagi |
| `key_read_only` | AI mencoba mengubah sesuatu dengan akses Hanya baca | Tidak perlu apa-apa: pembatasannya berfungsi |
| Antigravity menolak kode | Lebih dari satu menit telah berlalu | Tekan **Authenticate** dan tempel lebih cepat |
| Antigravity tidak menerima `httpUrl` | Anda menyalin pengaturan Gemini CLI | Ubah menjadi `serverUrl` |
| Proses masuk tidak kunjung selesai | Aplikasi dan browser tidak sinkron | Gunakan kunci hanya baca |

Untuk memutus akses, buka **API & MCP → Kunci API** lalu tekan **Cabut** di bawah **Kunci aktif**. Apa pun yang sudah terlanjur dibaca AI tetap ada di percakapan tersebut.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan, dan tidak didukung oleh, Little Hotelier, SiteMinder, Google, Grok, atau OpenAI. Koneksi dilakukan menggunakan akun Little Hotelier milik properti Anda sendiri.
::

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat dulu [demo terbuka](https://demo.hotelier.tools) yang tidak memerlukan pendaftaran.

## Ringkasan

- **Codex** dan **Grok** menerima server MCP Anda sendiri, baik dengan login maupun kunci. Alamatnya adalah `https://dashboard.hotelier.tools/api/mcp`.
- Untuk **Google**, jalur di luar Amerika Serikat adalah **Antigravity** (Spanyol ada di daftar negaranya; periksa negara Anda). Aplikasi Gemini hanya mengizinkannya di Amerika Serikat, dan Gemini CLI kini khusus untuk bisnis dan kunci berbayar.
- Kami telah menguji Grok di terminal, dengan sebuah kunci, pada demo. Langkah lainnya berasal dari dokumentasi resmi, diperiksa pada 26 Desember 2026.
- Centang **Hanya baca** saat memberi otorisasi: di luar dasbor, Hotelier Tools tidak meminta Anda mengonfirmasi perubahan. Jika aplikasi Anda juga tidak bertanya, perubahan langsung terjadi.
- Pertanyaan pertama: siapa yang tiba besok, siapa yang masih punya tunggakan, dan siapa yang belum mendapat kamar.
