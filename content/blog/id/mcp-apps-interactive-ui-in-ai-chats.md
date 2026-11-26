---
title: "MCP Apps dijelaskan: layar alat interaktif di dalam Claude dan chat AI lainnya"
seoTitle: "MCP Apps Dijelaskan: UI Interaktif di Chat AI (2026)"
description: "MCP Apps memungkinkan alat menampilkan layar interaktif di dalam chat AI. Cara kerja resource ui://, _meta.ui dan sandbox, serta apa yang bisa dibangun hotel."
date: 2026-11-25
category: ai
tags: [mcp apps, mcp, ui, claude, chatgpt, ai agent, perangkat lunak hotel]
keywords: [mcp apps, mcp apps dijelaskan, resource ui://, text/html;profile=mcp-app, resource ui mcp, tool mcp interaktif, mcp apps claude, mcp apps chatgpt, ekstensi mcp apps, io.modelcontextprotocol/ui]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-oauth-consent-card.webp
coverAlt: "Kartu persetujuan yang muncul selama alur login MCP di Hotelier Tools, dengan daftar izin yang diminta dan pilihan Allow dan Deny, dipakai sebagai contoh kartu interaktif kecil di dalam alur kerja AI"
faq:
  - q: "Apa itu MCP Apps?"
    a: "MCP Apps adalah ekstensi opsional resmi untuk Model Context Protocol. Ia memungkinkan sebuah tool mengembalikan layar HTML interaktif, seperti tabel, formulir, atau grafik, yang ditampilkan host AI di dalam chat dalam iframe sandbox."
  - q: "Bagaimana sebuah tool terhubung ke UI-nya?"
    a: "Metadata tool membawa _meta.ui.resourceUri dengan alamat ui://. Server menyajikan alamat itu lewat resources/read sebagai text/html;profile=mcp-app. Host memuat HTML di dalam iframe sandbox dan bertukar pesan JSON-RPC dengannya lewat postMessage."
  - q: "Apakah semua klien AI menampilkan MCP Apps?"
    a: "Tidak. Host harus menyepakati ekstensi ini. Spesifikasi menyatakan bahwa tool tanpa dukungan host berperilaku sebagai tool hanya-teks, sehingga server sebaiknya selalu mengembalikan jawaban teks yang berguna juga. Periksa dokumentasi setiap klien untuk dukungan terkini."
  - q: "Apakah MCP Apps aman?"
    a: "Spesifikasi mewajibkan iframe sandbox, Content Security Policy yang dibangun dari domain yang dideklarasikan resource, dan pemblokiran koneksi ke domain yang tidak dideklarasikan. Aplikasi tidak boleh berasumsi bahwa izin kamera, mikrofon, atau lokasi sudah diberikan."
  - q: "Bisakah MCP App mengubah data saya?"
    a: "Ia bisa memanggil tool, dan tool khusus-aplikasi bisa disembunyikan dari model. Perubahan apa pun tetap melewati tool milik server, jadi pertahankan pemeriksaan penulisan, persetujuan, dan konfirmasi yang Anda pakai untuk pemanggilan tool biasa."
---

MCP App adalah tool yang menjawab dengan layar interaktif kecil, bukan hanya teks. Minta asisten AI untuk kedatangan minggu ini, dan alih-alih satu paragraf, Anda mendapat tabel yang bisa diurutkan dan difilter, dengan tombol yang memanggil server yang sama lagi. Layar berjalan di dalam chat, dalam sandbox, dan didefinisikan oleh server MCP.

Artikel ini menjelaskan cara kerja MCP Apps dalam spesifikasi, apa yang harus dibangun developer, aturan keamanannya, dan apa yang bisa dilakukan hotel dengannya. Spesifikasinya masih baru, jadi periksa versi terkininya sebelum membangun apa pun.

## Dari mana MCP Apps berasal

MCP Apps dimulai sebagai proposal (SEP-1865) yang menggabungkan dua upaya sebelumnya: proyek komunitas MCP-UI dan Apps SDK dari OpenAI. Hasilnya adalah ekstensi opsional dengan identifier `io.modelcontextprotocol/ui`. Versi yang kami baca bertanggal **2026-01-26**, dan draf di repositori masih terus berkembang.

Karena ini ekstensi, klien dan server harus sepakat untuk memakainya. Klien menyatakan dukungannya saat pengaturan. Jika tidak, server sebaiknya kembali ke jawaban teks biasa.

## Tiga bagian dari MCP App

1. **Sebuah tool** yang melakukan pekerjaan, seperti `list_arrivals`. Seperti tool MCP lainnya, ia memiliki nama, deskripsi, dan skema input.
2. **Resource UI** dengan alamat `ui://`, seperti `ui://hotel-desk/arrivals`. Server mengembalikan HTML-nya saat host memintanya dengan `resources/read`.
3. **Tautan** di antara keduanya. `_meta` tool menunjuk ke resource.

Aturan tautan dalam spesifikasi, singkatnya:

- Tipe MIME resource adalah `text/html;profile=mcp-app`. Kontennya harus berupa dokumen HTML5 yang valid, dikirim sebagai teks atau base64.
- Tool menautkannya dengan `_meta.ui.resourceUri`. Kunci lama `_meta["ui/resourceUri"]` sudah usang dan "will be removed before GA".
- `_meta.ui.visibility` menyatakan siapa yang boleh melihat tool: `"model"` (AI boleh memilihnya) dan/atau `"app"` (layar itu sendiri boleh memanggilnya). Defaultnya keduanya.
- Host tidak boleh menawarkan tool ke model kecuali tool menyertakan `"model"`, dan harus menolak pemanggilan dari aplikasi ke tool yang tidak memiliki `"app"`.

Definisi tool yang disederhanakan terlihat seperti ini:

```json [tool definition]
{
  "name": "list_arrivals",
  "description": "List reservations arriving between two dates, with payment status.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "startDate": { "type": "string", "format": "date" },
      "endDate":   { "type": "string", "format": "date" }
    },
    "required": ["startDate", "endDate"]
  },
  "_meta": {
    "ui": {
      "resourceUri": "ui://hotel-desk/arrivals",
      "visibility": ["model", "app"]
    }
  }
}
```

## Cara layar berbicara dengan host

HTML berjalan di dalam iframe. Iframe dan host bertukar pesan **JSON-RPC 2.0** lewat `postMessage`. Spesifikasi menyebut pesan yang paling sering Anda temui:

- **Pengaturan:** view mengirim `ui/initialize`, lalu `ui/notifications/initialized`. Host tidak boleh mengirim apa pun ke view sebelum menerima notifikasi itu.
- **Data masuk:** host mengirim `ui/notifications/tool-input` lalu `ui/notifications/tool-result`. `tool-input-partial` opsional dapat mengalirkan argumen selagi masih datang.
- **Panggilan keluar:** view dapat memakai `tools/call` dan `resources/read` standar, plus `ui/open-link`, `ui/message`, `ui/request-display-mode` (`inline`, `fullscreen` atau `pip`) dan `ui/update-model-context`.
- **Ukuran dan penutupan:** `ui/notifications/size-changed` dan `ui/resource-teardown`.

Anda jarang menulis ini dengan tangan. SDK resmi `@modelcontextprotocol/ext-apps` membungkusnya, dan dokumentasinya adalah tempat terbaik untuk memulai.

## Aturan keamanan yang bisa Anda andalkan

Spesifikasi sangat ketat soal sandbox:

- **Iframe sandbox.** Seluruh konten view "MUST be rendered in sandboxed iframes with restricted permissions." Di host web, view berada di balik proxy pada origin yang berbeda.
- **CSP default.** Jika resource tidak mendeklarasikannya, host memakai kebijakan yang ketat: `default-src 'none'`, tanpa koneksi jaringan (`connect-src 'none'`), dan gambar, skrip, serta gaya hanya dari origin yang sama atau `data:` jika dicantumkan.
- **Hanya domain yang dideklarasikan.** `_meta.ui.csp` dapat mencantumkan `connectDomains`, `resourceDomains`, `frameDomains` dan `baseUriDomains`. Apa pun yang tidak dideklarasikan akan diblokir, dan host tidak boleh melonggarkan kebijakan.
- **Izin.** `_meta.ui.permissions` dapat meminta `camera`, `microphone`, `geolocation` atau `clipboardWrite`. Host boleh memberikannya, dan aplikasi tidak boleh berasumsi bahwa izin itu akan diberikan.

Baca sisa bagian keamanan dalam spesifikasi sebelum merilis aplikasi publik. Spesifikasi juga meminta host membatasi penggunaan CPU dan memori oleh view.

## Apa yang bisa dibangun hotel dengannya

MCP App masuk akal ketika tabel, formulir, atau kalender lebih jelas daripada paragraf. Kandidat yang baik untuk hotel:

- **Papan kedatangan.** `list_arrivals` mengembalikan tabel dengan lencana status. Tombol hanya bisa memanggil `send_invoice` jika server mengizinkannya untuk aplikasi.
- **Kalender ketersediaan.** Grid okupansi bulanan, dengan tool hanya-baca di baliknya.
- **Pemeriksaan invoice.** Kartu untuk satu reservasi yang menunjukkan apakah invoice sudah ada dan mengapa belum bisa diterbitkan.

Jaga penulisan di balik konfirmasi. Tombol aplikasi yang mengubah reservasi harus melewati langkah usulan-lalu-terapkan yang sama dengan yang dipakai server MCP Hotelier Tools untuk perubahan, sehingga tamu tidak pernah dikirimi email secara tidak sengaja.

## Klien mana yang mendukungnya?

Kami tidak bisa memastikan dukungan terkini untuk setiap klien. Contoh dalam spesifikasi menyebut Claude Desktop sebagai host. Apps SDK dari OpenAI adalah salah satu sumber untuk ekstensi ini, tetapi dalam materi yang kami periksa, kami tidak menemukan pernyataan pasti tentang dukungan ChatGPT terhadap MCP Apps saat ini. Sebelum Anda mengandalkan sebuah aplikasi, uji di klien yang benar-benar dipakai staf Anda, dan pastikan jawaban teks saja tetap berguna.

## Hubungannya dengan server MCP Hotelier Tools

Server MCP Hotelier Tools memberi Claude, ChatGPT, Cursor dan VS Code lebih dari 100 tool hotel sebagai hasil teks dan terstruktur biasa hari ini. Hotelier Tools belum mengumumkan layar MCP App interaktif. Jika Anda ingin pengaturan yang berjalan sekarang, ikuti [panduan pengaturan MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode), dan periksa [apa itu server MCP](/blog/what-is-mcp-server-hotels) jika istilahnya masih baru.

::prompt{label="Claude"}
Tampilkan kedatangan minggu ini sebagai tabel yang bisa saya urutkan, dengan status pembayaran.
::

::screenshot{src="/images/blog/demo/en/mcp-setup-demo-live.jpg" alt="Halaman pengaturan MCP di demo Hotelier Tools: penjelasan Apa itu MCP? dan tab konfigurasi klien untuk Claude Desktop, VS Code, Cursor dan Custom / SDK" caption="Pilih tab klien Anda lalu salin konfigurasinya. Demo menampilkan alamat contoh; gunakan alamat Anda sendiri." path="/developer/mcp-setup" width="1568" height="744"}
::

::callout{type="tip" title="Selalu sertakan jawaban teks"}
Tidak setiap host menampilkan aplikasi. Kembalikan ringkasan teks singkat di setiap hasil tool, sehingga jawabannya tetap berfungsi di klien yang hanya menampilkan teks.
::

## Ringkasan

- MCP Apps adalah ekstensi MCP opsional resmi (`io.modelcontextprotocol/ui`, versi spesifikasi 2026-01-26) untuk layar tool interaktif.
- Tool menunjuk ke resource `ui://` lewat `_meta.ui.resourceUri`. Resource disajikan sebagai `text/html;profile=mcp-app`.
- Layar berjalan dalam iframe sandbox dan berbicara dengan host memakai JSON-RPC lewat `postMessage`.
- Domain CSP yang dideklarasikan adalah satu-satunya akses jaringan yang diizinkan. Izin adalah permintaan, bukan jaminan.
- Selalu kembalikan juga jawaban teks, dan jaga penulisan di balik pemeriksaan yang sama dengan tool lainnya.
