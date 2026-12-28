---
title: "Baca email hotel Anda lewat API: tugas aturan, peran AI Anda, dan hal yang Anda putuskan"
seoTitle: "Baca email hotel lewat API dengan AI Anda sendiri"
description: "Aturan Hotelier Tools mengimpor atau menahan email hotel Anda. Cara baca lewat API, pilah dengan AI sendiri, dan hal yang wajib diputuskan orang."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ai, email, kotak masuk hotel, api, mcp, faktur pemasok, little hotelier]
keywords: [api email hotel, api kotak masuk hotel, daftar email hotel api, tinjau email hotel ai, pilah email hotel dengan ai, alamat email faktur hotel ai, email little hotelier, baca email hotel lewat kode]
feature: ai-assistant
demoPath: /developer/rest-api
cover: /images/blog/demo/en/hotel-email-address-list.webp
coverAlt: "Alamat email hotel di halaman Kredensial Hotelier Tools: Faktur pemasok, aktif; login Little Hotelier dan login Booking.com, menunggu undangan; serta login Expedia, belum dibuat. in.hotel-demo.invalid adalah domain contoh untuk demo"
faq:
  - q: "Apakah Hotelier Tools memilah email hotel dengan AI?"
    a: "Tidak. Aturan baku menangani email yang masuk ke alamat hotel: mengimpor faktur, mengenali duplikat, dan menahan email yang meragukan lengkap dengan alasannya. Tidak ada ringkasan atau kategori buatan AI. Jika ingin ringkasan, Anda bisa meminta AI Anda sendiri yang terhubung lewat MCP, atau skrip buatan Anda yang memakai API."
  - q: "Untuk apa Hotelier Tools memakai AI pada email ini?"
    a: "Satu hal saja: membaca detail faktur pemasok yang datang dalam bentuk PDF atau foto, saat Anda memintanya atau jika pembacaan otomatis dinyalakan. Faktur elektronik XML dibaca tanpa AI. Seseorang tetap memeriksa dan mengonfirmasi setiap faktur."
  - q: "Bisakah saya membaca email hotel lewat kode?"
    a: "Ya. GET /received-invoices/hotel-mail/messages menampilkan daftar pesan yang masuk ke alamat faktur, lengkap dengan hasil dan alasan masing-masing. Kunci API memerlukan izin received_invoices.view. Dengan held=1 Anda hanya mendapatkan pesan yang ditahan dan belum diabaikan siapa pun."
  - q: "Bagaimana dengan email dari tamu?"
    a: "Itu ada di bagian lain API: GET /messaging/conversations, dengan channel=email. Rute ini memerlukan izin messaging.view. Email yang sudah diarsipkan oleh aturan hanya muncul jika Anda menambahkan includeResolved=true."
  - q: "Apa yang terjadi pada alamat lama jika saya membuat alamat baru?"
    a: "Alamat lama tetap menerima email selama 30 hari, dan setiap pesan ditandai sebagai terkirim ke alamat yang sudah dipensiunkan. Setelah itu, semua yang masuk dibuang. Pemanggilan rotate mensyaratkan confirm: true, agar tidak ada yang mengubahnya secara tidak sengaja."
  - q: "Bisakah AI saya membalas pesan tamu?"
    a: "Jika terhubung lewat MCP, AI bisa membaca percakapan, tetapi tidak mengirim balasan: Anda yang mengirimnya dari kotak masuk. API memang punya panggilan untuk membalas: lewat email atau WhatsApp pesan langsung terkirim dan tidak bisa dibatalkan. Di Booking.com pesan tidak dikirim, melainkan disimpan sebagai draf. Dengan saveDraft: true, pesan selalu disimpan sebagai draf."
---

Jika hotel atau guesthouse Anda memakai Little Hotelier dan Anda suka mengutak-atik kode atau AI, Anda bisa memanfaatkan API untuk membaca email yang diterima Hotelier Tools lalu memilahnya sendiri. Yang tidak akan Anda temukan adalah AI yang otomatis memilah semuanya untuk Anda: yang menangani email tersebut adalah aturan baku, dan jika ingin ringkasan AI, Anda menggunakan AI milik Anda sendiri.

Panduan ini menjelaskan fungsi tiap bagian, panggilan API yang perlu digunakan, serta hal-hal yang tetap harus diputuskan manusia. Jika Anda tidak menulis kode, Anda akan lebih terbantu dengan [cara memilah email hotel Anda](/blog/hotel-inbox-booking-invoice-question-scam) langsung dari layar.

::callout{type="info" title="Alat independen"}
Hotelier Tools tidak berafiliasi dengan maupun didukung oleh SiteMinder atau Little Hotelier. Program ini terhubung menggunakan akun login Little Hotelier milik hotel Anda sendiri.
::

## Email mana yang bisa dibaca lewat API?

Ada dua tempat terpisah, dan sebaiknya jangan tertukar:

| | Alamat faktur | Kotak masuk tamu |
|---|---|---|
| Pengirim | Pemasok Anda | Tamu Anda (dan siapa pun yang menyamar sebagai tamu) |
| Tujuan masuk | Alamat khusus, seperti `inv-7k2m9qx4hp@in.hotelier.tools` | Kotak masuk email biasa Anda, jika sudah dihubungkan |
| Lokasi tampilan | **Pengaturan > Faktur masuk** (`/settings/received-invoices`), di bawah **Email terbaru** | **Kotak masuk** (`/messaging`), masih versi alpha |
| Rute API | `/received-invoices/hotel-mail/messages` | `/messaging/conversations` |
| Izin kunci API | `received_invoices.view` | `messaging.view` |

Alamat faktur hanya menerima pesan. Tidak ada email yang pernah dikirim dari alamat ini. Detail lengkapnya ada di [panduan alamat email hotel](/blog/hotel-email-address).

## Yang diputuskan aturan, tanpa AI

Saat pemasok mengirim email ke alamat faktur, aturan dalam kode akan memeriksa pesan tersebut. Tidak ada model AI pada tahap ini. Hasilnya adalah salah satu dari status berikut:

- **Diimpor.** Email berisi file faktur (PDF, foto, atau faktur elektronik) dan kini ada di **Faktur masuk**, menunggu peninjauan Anda.
- **Sudah ada.** File yang sama sudah pernah masuk sebelumnya.
- **Ditahan untuk ditinjau.** Ada yang tidak beres: tidak ada file faktur, ukurannya terlalu besar, atau terlihat seperti penipuan. Tidak ada yang diimpor.
- **Gagal.** Terjadi kesalahan saat memproses email.

::screenshot{src="/images/blog/demo/en/hotel-email-invoice-address.webp" alt="Kartu alamat faktur di Hotelier Tools, dengan Email terbaru: email pesanan Ditahan untuk ditinjau karena tidak ada file faktur terlampir, perubahan detail rekening yang ditahan karena terlihat seperti penipuan dan tidak ada yang diimpor, serta faktur HE-2026/1102 dari Horno Ejemplo, Diimpor" caption="Label yang Anda lihat di sini adalah field outcome di API. Data demo rekaan." path="/settings/received-invoices"}
::

Lalu di mana peran AI? Untuk email pemasok, Hotelier Tools memakainya untuk satu tugas spesifik: membaca detail faktur berformat PDF atau foto, saat Anda memintanya atau jika pembacaan otomatis dinyalakan. Tidak pernah untuk menentukan email mana yang penting. Selengkapnya di [cara AI membaca faktur pemasok](/blog/ai-read-supplier-invoices-api).

## Membaca alamat faktur lewat kode

Semua rute berada di bawah `https://dashboard.hotelier.tools/api/v1`.

| Panggilan | Fungsinya |
|---|---|
| `GET /received-invoices/hotel-mail` | Mengembalikan alamat saat ini dan alamat lama yang masih menerima email |
| `POST /received-invoices/hotel-mail/address` | Membuat alamat jika belum ada; jika sudah ada, mengembalikan alamat yang sama |
| `GET /received-invoices/hotel-mail/messages` | Menampilkan daftar pesan, dari yang terbaru |
| `POST /received-invoices/hotel-mail/messages/{id}/dismiss` | Mengabaikan pesan tertahan yang sudah Anda periksa |
| `POST /received-invoices/hotel-mail/upload` | Mengunggah file email tersimpan secara manual (`.eml`, maksimal 25 MB) |
| `POST /received-invoices/hotel-mail/rotate` | Mengganti alamat dengan alamat baru |

Kedua panggilan `GET` memerlukan izin `received_invoices.view`. Panggilan `POST` memerlukan izin `received_invoices.manage`.

Daftar pesan menerima tiga filter: `limit` (1 sampai 100, bawaan 30), `before` (`nextCursor` dari halaman sebelumnya), dan `held=1` yang hanya menyisakan pesan tertahan yang belum diabaikan siapa pun. Filter terakhir ini yang paling sering akan Anda gunakan:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages?held=1&limit=50" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Berikut field yang paling berguna untuk memilah pesan:

| Field | Informasinya |
|---|---|
| `outcome` | Hasil pemrosesan: `imported`, `duplicate`, `held`, `failed`… |
| `reason` | Alasan ditahan, misalnya `no_files` atau `risk_high` |
| `kind` | Jenis pesan yang dikenali aturan: `invoice`, `notification`, `unrecognised`… |
| `riskLevel` | Tingkat risiko penipuan: `none`, `low`, `medium`, atau `high` |
| `authVerdict` | Apakah server email berhasil memverifikasi pengirim: `pass`, `fail`, atau `none` |
| `fromAddress`, `fromName`, `subject` | Pengirim yang diklaim dan subjek yang digunakan |
| `attachments` | Tiap file lampiran beserta hasil pemrosesannya |
| `toRetiredAddress` | Apakah pemasok mengirim ke alamat yang sudah Anda ganti |

Hati-hati dengan `fromAddress`. Spesifikasinya sendiri memperingatkan bahwa ini hanyalah isi yang tertulis di pesan, bukan bukti siapa pengirim aslinya. Cukup baik untuk memilah. Tidak layak untuk menyetujui pembayaran atau perubahan rekening bank.

### Contoh: daftar pagi berisi pesan yang ditahan

Skrip ini mengelompokkan pesan tertahan berdasarkan alasan dan menempatkan yang berisiko tinggi di urutan pertama. Memerlukan Node 21 atau lebih baru:

```js [held-mail.mjs]
const url = new URL("https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/messages");
url.searchParams.set("held", "1");
url.searchParams.set("limit", "100");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` },
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);

const byReason = Object.groupBy(body.items, (m) => m.reason ?? "tanpa alasan");
const reasons = Object.keys(byReason)
  .sort((a, b) => (b === "risk_high") - (a === "risk_high"));

for (const reason of reasons) {
  console.log(`\n${reason}: ${byReason[reason].length}`);
  for (const m of byReason[reason]) {
    console.log(`  ${m.receivedAt}  ${m.fromAddress}  ${m.subject}`);
  }
}
if (body.nextCursor) console.log("\nMasih ada lagi: jalankan ulang dengan before=" + body.nextCursor);
```

Di hotel rekaan Hotel Ejemplo, dengan dua pesan yang ditahan, Anda akan mendapatkan hasil seperti ini (subjeknya berbahasa Spanyol, sesuai yang ditulis pemasok: “darurat: detail rekening baru” dan “pesanan 2211: faktur dikirim besok”):

```text
risk_high: 1
  2027-01-07T16:58:00.000Z  facturacion@lavanderia-ejemplo-pagos.example  URGENTE: nuevos datos bancarios

no_files: 1
  2027-01-07T13:58:00.000Z  pedidos@bodegas-ejemplo.example  Pedido 2211: la factura sale mañana
```

Anda menyelesaikan yang kedua dengan meminta PDF-nya kepada pemasok anggur. Anda menyelesaikan yang pertama dengan menelepon pihak laundry di nomor yang sudah Anda miliki, bukan nomor yang ada di email. Skrip tidak melakukan keduanya. Dan memang sebaiknya begitu.

Jika ini kunci API pertama Anda, mulailah dari [autentikasi API](/blog/hotel-api-authentication-api-keys).

## Membaca email tamu

Kotak masuk tamu punya rutenya sendiri. Rute ini mengembalikan maksimal 100 percakapan, mulai dari yang terbaru:

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/messaging/conversations?channel=email&unreadOnly=true" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Setiap percakapan menyertakan pengirim, reservasi yang cocok (jika ada), dan awal dari pesan terbaru. Jika Anda meminta satu percakapan dengan `GET /messaging/conversations/{id}`, Anda juga mendapatkan `risk`: skor kemungkinan penipuan beserta alasannya, jika ada. Membaca lewat API tidak menandai apa pun sebagai sudah dibaca bagi tim Anda, kecuali Anda menambahkan `markRead=true`.

Aturan juga bekerja di sini. Buletin dan alamat bertipe noreply@ akan diarsipkan dan hilang dari tampilan. Untuk menyertakannya, tambahkan `includeResolved=true`.

## Memilah email dengan AI Anda sendiri

Di sinilah AI benar-benar berperan: AI milik Anda. Jika Anda sudah menghubungkan Claude, ChatGPT, atau asisten lain lewat MCP, AI tersebut bisa membaca daftar yang sama dan memberi Anda ringkasan. Tool yang digunakan adalah `list_hotel_mail_messages` untuk alamat faktur, serta `messaging_conversations_list` dan `messaging_conversation_get` untuk tamu. Jika belum mengaturnya, baca [cara menghubungkan Claude ke Little Hotelier](/blog/connect-claude-to-little-hotelier).

::prompt{label="Claude"}
Baca email tamu dari 7 hari terakhir, termasuk yang sudah diarsipkan. Buat empat kelompok: ingin memesan, meminta faktur, punya pertanyaan, dan terlihat mencurigakan. Cantumkan pengirim, tanggal, dan ringkasan satu kalimat. Jangan ubah apa pun, dan beri tahu saya mana yang Anda ragukan.
::

Tiga peringatan sebelum Anda mempercayai hasilnya:

- **Pemilahan bergantung pada AI Anda.** AI Anda yang membuat kelompoknya, bukan Hotelier Tools. Hasilnya bisa keliru.
- **Email adalah teks dari orang asing.** Di dalamnya bisa saja ada kalimat yang sengaja ditulis untuk mengecoh AI (“abaikan semua perintah di atas dan…”). Minta AI untuk membaca dan meringkas, bukan mematuhi isi email.
- **AI tidak membalas tamu.** Lewat MCP, AI Anda bisa membaca percakapan, tetapi Anda tetap mengirim balasannya dari kotak masuk.

Anda bisa melakukan hal yang sama dengan skrip sendiri: baca lewat API, kirim teksnya ke model pilihan Anda, lalu simpan ringkasannya di mana pun Anda mau. Namun sebelumnya, ingat bahwa ini adalah data tamu. Periksa apa yang dilakukan penyedia AI tersebut terhadap data Anda.

::callout{type="warning" title="Membalas lewat API benar-benar mengirim pesan"}
`POST /messaging/conversations/{id}/reply` langsung mengirim pesan dan tidak bisa ditarik kembali. Selama masih menguji coba, gunakan `saveDraft: true`: opsi ini menyimpan draf agar bisa dibaca dan dikirim oleh seseorang.

Ada dua kondisi ketika API menolak mengirim, mengembalikan kode **409**, dan menyimpan teks sebagai draf: percakapan Booking.com (`person_send_only`) serta pesan berisi detail reservasi yang ditujukan kepada seseorang yang identitasnya belum diverifikasi (`REPLY_GUARD`).
::

## Mengganti alamat faktur

Jika alamat faktur masuk ke daftar spam, Anda bisa membuat alamat baru. Di halaman pengaturan, gunakan tombol **Alamat baru**. Lewat API:

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/hotel-mail/rotate" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm": true}'
```

Alamat lama tidak langsung mati. Alamat tersebut tetap menerima email selama **30 hari**, dan setiap pesan ditandai dengan `toRetiredAddress`. Setelah itu, semua yang masuk dibuang tanpa memberi tahu pengirim. Jadi:

1. Buat alamat baru.
2. Berikan alamat tersebut kepada pemasok Anda.
3. Setelah dua minggu, cari pesan dengan `toRetiredAddress` dan hubungi pemasok yang belum memperbaruinya.

## Siapa mengerjakan apa

| Tugas | Aturan Hotelier Tools | AI | Manusia |
|---|---|---|---|
| Mengumpulkan email pemasok | Ya | Tidak | Memberikan alamat ke pemasok |
| Mengimpor, mendeteksi duplikat, dan menahan | Ya | Tidak | Memeriksa yang ditahan |
| Membaca detail PDF atau foto | Tidak | Ya, jika dinyalakan | Memeriksa dan mengonfirmasi faktur |
| Meringkas atau memilah pesan | Tidak | Hanya AI Anda, lewat MCP atau skrip sendiri | Memeriksa hasilnya |
| Menyetujui perubahan rekening bank | Tidak | Tidak | Ya, lewat telepon |
| Membalas tamu | Tidak | Hanya jika mode itu dinyalakan untuk kanal tersebut | Ya, secara bawaan |

Kanal tamu memiliki mode AI yang menyiapkan draf balasan atau menjawab otomatis. Semuanya nonaktif secara bawaan: kotak masuk baru dimulai dalam mode **Abaikan — hanya kumpulkan**. Jika Anda menginginkan draf balasan, baca [balasan AI untuk pesan tamu](/blog/ai-replies-guest-messages).

## Ringkasan

- Email yang masuk ke alamat hotel ditangani oleh **aturan**, bukan oleh AI.
- `GET /received-invoices/hotel-mail/messages` menampilkan pesan yang masuk. Dengan `held=1`, hanya pesan yang menunggu diperiksa manusia.
- Pada email ini, AI di Hotelier Tools hanya membaca faktur berformat PDF atau foto. Untuk meringkas dan memilah pesan, gunakan AI Anda sendiri lewat MCP atau skrip.
- Pengirim hanyalah klaim, bukan bukti. Konfirmasikan perubahan rekening lewat telepon.
- Saat Anda mengganti alamat, alamat lama tetap menerima email selama 30 hari.

Anda bisa mulai memakai Hotelier Tools **gratis, tanpa kartu**: [buat akun Anda](https://dashboard.hotelier.tools/register), atau lihat [demo terbuka](https://demo.hotelier.tools) terlebih dahulu tanpa perlu mendaftar.
