---
title: "WebMCP dijelaskan: cara situs web memberi AI agent tool mereka sendiri (dan artinya untuk hotel)"
seoTitle: "Apa Itu WebMCP? Tool Situs Web untuk AI Agent (2026)"
description: "WebMCP memungkinkan halaman web menawarkan tool-nya sendiri ke AI agent. Isi draf, cara kerja registerTool, dukungan browser, dan peluang untuk situs hotel."
date: 2026-11-25
category: ai
tags: [webmcp, mcp, ai agent, browser, situs hotel, seo]
keywords: [webmcp, apa itu webmcp, webmcp dijelaskan, navigator.modelContext, document.modelContext, registerTool webmcp, webmcp vs mcp, tool situs web untuk ai agent, webmcp situs hotel, webmcp chrome]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Halaman pengaturan MCP di Hotelier Tools dengan penjelasan Apa itu MCP dan tab konfigurasi klien, dipakai sebagai ilustrasi bagaimana klien AI terhubung ke tool"
faq:
  - q: "Apa itu WebMCP dalam satu kalimat?"
    a: "WebMCP adalah API browser draf yang memungkinkan halaman web mendaftarkan tool JavaScript, lengkap dengan nama, deskripsi, dan skema input, sehingga AI agent yang berjalan di browser yang sama dapat memanggilnya selama pengunjung berada di halaman itu."
  - q: "Apakah WebMCP sama dengan MCP?"
    a: "Tidak. MCP menghubungkan klien AI ke server lewat jaringan. WebMCP menghubungkan agent di dalam halaman ke tool yang dideklarasikan sendiri oleh halaman di browser. Keduanya memakai gagasan tool bernama dengan deskripsi dan skema input, sehingga situs bisa menawarkan keduanya."
  - q: "Apakah WebMCP standar W3C?"
    a: "Belum. Dokumen saat ini adalah Draft Community Group Report dari Web Machine Learning Community Group, bertanggal 24 November 2026. Dokumen ini menyatakan bahwa ia bukan Standar W3C dan tidak berada di Standards Track."
  - q: "Browser mana yang mendukung WebMCP?"
    a: "Chrome sudah merilis pratinjau awal dan origin trial, dan Edge memasangnya di balik flag. Sumber yang kami periksa tidak menunjukkan komitmen pasti dari Firefox atau Safari. Periksa catatan rilis browser sebelum Anda membuat sesuatu yang bergantung pada pengunjung."
  - q: "Apakah hotel sebaiknya menambahkan WebMCP ke situs pemesanannya sekarang?"
    a: "Hanya sebagai eksperimen. Gunakan untuk menguji apakah ketersediaan dan tarif bisa dibaca lewat tool, tetap jadikan formulir pemesanan biasa sebagai jalur kerja, dan jangan biarkan tool memproses pembayaran atau membatalkan pemesanan tanpa konfirmasi dari tamu."
---

WebMCP adalah API browser yang diusulkan, yang memungkinkan halaman web menjelaskan tindakannya sendiri kepada AI agent. Alih-alih agent menebak tombol mana yang harus diklik pada formulir pemesanan, halaman mendaftarkan sebuah tool seperti `check_availability`, dengan deskripsi dalam bahasa sederhana dan skema untuk input-nya. Agent membaca daftar itu, memanggil tool, dan menerima data terstruktur. Ini masih berupa draf, jadi anggap semua yang ada di bawah sebagai gambaran dari akhir November 2026.

Artikel ini menjelaskan isi draf, bentuk kodenya, posisi dukungan browser, dan artinya bagi situs hotel. Untuk standar sisi server yang menghubungkan Claude dan ChatGPT ke perangkat lunak seperti sistem manajemen properti, baca dulu [apa itu server MCP](/blog/what-is-mcp-server-hotels).

## WebMCP dalam satu paragraf

Tab browser sudah bisa menjalankan JavaScript yang berbicara dengan halaman. WebMCP menambahkan tempat standar untuk menerbitkan JavaScript itu sebagai **tool**. Sebuah tool memiliki `name`, `description`, `inputSchema` (JSON Schema untuk argumennya), dan fungsi `execute`. Agent mana pun yang diizinkan browser untuk melihat halaman dapat membaca daftar tool itu dan memanggilnya, biasanya atas nama pengunjung yang sedang berada di sana.

Idenya sama dengan MCP: beri nama tindakan, deskripsikan, dan biarkan model memilih. Bedanya ada pada lokasi tool. Tool MCP berada di server. Tool WebMCP berada di dalam halaman, sehingga bisa memakai sesi pengunjung, cookie, dan apa yang sudah tampil di layar.

## Isi draf spesifikasi saat ini

Berdasarkan Draft Community Group Report, berikut bagian yang paling mungkin penting bagi developer:

- **Titik masuknya adalah `document.modelContext`.** Build Chrome awal mengirim `navigator.modelContext`, dan panduan lama masih memakainya. Draf saat ini mendefinisikan API di `Document`, sehingga kode sebaiknya memeriksa keduanya selama namanya belum stabil.
- **`registerTool(tool, options)`** menambahkan tool dan mengembalikan Promise. Tidak ada `unregisterTool` terpisah. Anda menghapus tool dengan membatalkan `AbortSignal` yang Anda berikan di `options.signal`.
- **`getTools()`** mendaftar tool yang boleh dilihat pemanggil. **`executeTool()`** memanggil salah satunya.
- **Nama tool** panjangnya 1 sampai 128 karakter: huruf, angka, `_`, `-` dan `.`.
- **Anotasi** memberi tahu agent seberapa hati-hati harus bertindak. `readOnlyHint` menandai tool yang tidak mengubah apa pun. `consequentialHint` menandai tool dengan efek nyata, seperti pembayaran, sehingga agent bisa bertanya kepada pengguna terlebih dahulu. Spesifikasi menyatakan bahwa anotasi ini bersifat saran dan agent tidak boleh hanya mengandalkan apa yang diklaim situs tentang tool-nya sendiri.
- **`exposedTo`** memungkinkan situs membatasi origin mana yang bisa melihat sebuah tool, yang penting jika halaman Anda disematkan di situs lain.
- **Event** seperti `ontoolchange` memberi tahu halaman saat daftar tool berubah.
- **Izin.** Izin `tools` dapat didelegasikan ke iframe dengan `allow="tools"`, atau dimatikan dengan header `Permissions-Policy`.

Draf ini tidak mendefinisikan layar persetujuan. Hal itu diserahkan kepada browser dan agent. Dalam versi yang kami baca, draf ini juga tidak memiliki atribut formulir HTML deklaratif, sehingga tool didaftarkan dari JavaScript.

## Seperti apa kodenya

Ini sketsa bentuk draf untuk halaman pemesanan hotel. Periksa draf terbaru dari editor sebelum Anda merilisnya, karena nama dan tipe kembalian masih bisa berubah.

```js [booking-page.js]
const controller = new AbortController();

await document.modelContext.registerTool({
  name: "check_availability",
  description: "Check whether rooms are free between two dates and return the lowest price per night.",
  inputSchema: {
    type: "object",
    properties: {
      checkIn:  { type: "string", format: "date", description: "Arrival date, YYYY-MM-DD" },
      checkOut: { type: "string", format: "date", description: "Departure date, YYYY-MM-DD" },
      guests:   { type: "integer", minimum: 1, default: 2 }
    },
    required: ["checkIn", "checkOut"]
  },
  annotations: { readOnlyHint: true },
  execute: async ({ checkIn, checkOut, guests = 2 }) => {
    const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
    return JSON.stringify(await res.json());
  }
}, { signal: controller.signal });

// Nanti, saat widget dihapus:
controller.abort();
```

Perhatikan apa yang tidak dilakukan tool ini. Ia tidak memesan apa pun. Tool pemesanan harus berupa tool terpisah dengan `consequentialHint: true`, dan formulir biasa tetap meminta tamu untuk mengonfirmasi.

## Posisi dukungan browser

- **Chrome** telah merilis WebMCP dalam pratinjau awal dan origin trial. Di sinilah tempat terbaik untuk bereksperimen.
- **Edge** memasangnya di balik flag.
- **Firefox dan Safari** belum berkomitmen padanya dalam sumber yang kami periksa.
- **AI agent.** Satu audit dari Mei 2026 melaporkan bahwa tidak ada agent hosted utama yang memanggil tool in-page ini secara langsung. Sebagian besar agent masih mengakses situs lewat tangkapan layar, klik, dan server MCP, sehingga tool WebMCP belum menjadi cara agar ditemukan oleh asisten arus utama.

Singkatnya, WebMCP layak dipahami dan dicoba prototipenya sekarang, tetapi belum menjadi saluran yang bisa Anda andalkan untuk pemesanan.

## Artinya untuk situs hotel

Situs hotel sudah memiliki data yang dibutuhkan agent: kamar, tarif, tanggal, dan kebijakan. Tiga eksperimen masuk akal:

1. **Ketersediaan hanya-baca.** Sediakan `check_availability` dengan `readOnlyHint: true`, didukung mesin yang sama dengan formulir pemesanan, sehingga jawabannya sama dengan yang dilihat tamu.
2. **Pertanyaan kebijakan.** Tool `get_cancellation_policy` yang mengembalikan teks dari rate plan Anda, beserta tanggal terakhir diperbarui.
3. **Serah terima ke manusia.** Tool `request_callback` yang membuka formulir kontak Anda dengan tanggal yang sudah terisi.

Simpan langkah pembayaran dan pembatalan di halaman checkout biasa Anda, tempat tamu melihat harga dan mengklik untuk konfirmasi.

## WebMCP dan pengaturan AI Anda yang lain

WebMCP tidak menggantikan server MCP yang memungkinkan Claude atau ChatGPT membaca data properti Anda. Keduanya memecahkan masalah yang berbeda:

| | Server MCP | Tool WebMCP |
|---|---|---|
| Tempat tool berada | Di server yang Anda jalankan atau hubungkan | Di tab browser pengunjung |
| Siapa yang memanggilnya | Klien AI seperti Claude, ChatGPT, Cursor | Agent yang berjalan di halaman itu |
| Perlu pengunjung berada di halaman Anda | Tidak | Ya |
| Penggunaan khas di hotel | "Pemesanan mana yang datang minggu ini?" | "Apakah kamar kosong Jumat depan?" di situs pemesanan |
| Status (akhir 2026) | Sudah dikirim di banyak klien | Draf, pratinjau browser awal |

Untuk menghubungkan data Little Hotelier ke asisten AI hari ini, gunakan server MCP yang dijelaskan di [panduan pengaturan MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Untuk sisi REST, lihat [referensi API Hotelier Tools](/blog/hotelier-tools-openapi-rest-api-reference).

::callout{type="note" title="Periksa draf sebelum membangun"}
API WebMCP masih berubah. Dokumen yang kami baca bertanggal 24 November 2026 dan mengganti nama hal-hal di antara draf. Deteksi fitur `document.modelContext` dan `navigator.modelContext`, pastikan jalur cadangan tetap berfungsi tanpa tool apa pun, dan baca ulang spesifikasi sebelum setiap rilis.
::

## Checklist keamanan dan privasi

- Tandai apa pun yang hanya membaca data dengan `readOnlyHint: true`, dan apa pun yang membelanjakan uang atau mengubah pemesanan dengan `consequentialHint: true`.
- Validasi setiap input di server, bukan hanya di skema. Agent bisa mengirim nilai apa pun.
- Kembalikan hanya apa yang boleh dilihat tamu. Jangan kembalikan nama, nomor telepon, atau detail pembayaran tamu lain.
- Gunakan `exposedTo` jika halaman Anda tidak boleh dipanggil dari situs lain.
- Catat setiap panggilan tool agar Anda bisa melihat apa yang diminta agent.

## Ringkasan

- WebMCP adalah API browser draf untuk tool AI tingkat halaman, belum menjadi Standar W3C.
- Draf saat ini memakai `document.modelContext.registerTool()`; build lama memakai `navigator.modelContext`.
- Chrome punya pratinjau awal, dan pasar browser lain belum berkomitmen.
- Untuk hotel, mulailah dengan tool ketersediaan dan kebijakan hanya-baca di halaman uji, dan biarkan pemesanan serta pembayaran tetap di alur normal yang dikonfirmasi manusia.
- Untuk akses AI ke data properti Anda hari ini, gunakan server MCP, dan untuk perangkat lunak khusus, gunakan REST API.
