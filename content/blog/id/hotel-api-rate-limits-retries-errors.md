---
title: "Batas permintaan dan percobaan ulang API hotel: menangani 429, 502, dan create_uncertain tanpa menduplikasi pemesanan"
seoTitle: "Batas Permintaan & Retry API Hotel: Tangani 429, 502 (2026)"
description: "API Hotelier Tools mengizinkan 100 permintaan per menit per IP. Baca header batas, mundur saat 429, dan coba ulang dengan aman setelah create_uncertain."
date: 2026-11-26
category: api
tags: [api, batas permintaan, percobaan ulang, error, keandalan, little hotelier, kode]
keywords: [batas permintaan api hotel, batas permintaan api little hotelier, api 429 retry after, logika retry api hotel, create_uncertain api reservasi, penanganan error api hotel, api reservasi idempoten, batas permintaan hotelier tools]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Halaman referensi REST API di Hotelier Tools dengan tabel grup endpoint dan contoh kode untuk penanganan error"
faq:
  - q: "Berapa batas permintaan API Hotelier Tools?"
    a: "100 permintaan per menit per alamat IP. Setiap respons membawa header X-RateLimit-Limit, X-RateLimit-Remaining, dan X-RateLimit-Reset. Respons 429 juga membawa Retry-After."
  - q: "Apa yang harus saya lakukan saat mendapat 429?"
    a: "Tunggu selama jumlah detik di Retry-After, lalu coba lagi. Jangan langsung mencoba ulang dalam perulangan. Kurangi jumlah panggilan dengan mengelompokkan menurut rentang tanggal."
  - q: "Apa arti create_uncertain pada POST /reservations?"
    a: "Respons 502 dengan create_uncertain berarti Little Hotelier mungkin sudah membuat reservasi meskipun panggilannya gagal. Cari pemesanannya sebelum mengirim permintaan yang sama lagi, atau Anda bisa membuat duplikat."
  - q: "Amankah mencoba ulang POST yang gagal?"
    a: "Tidak secara otomatis. Permintaan GET aman untuk diulang. POST yang membuat atau mengirim sesuatu memerlukan pemeriksaan dulu, seperti membaca ringkasan, daftar, atau reservasinya."
  - q: "Apa arti respons 423?"
    a: "Login Little Hotelier dijeda untuk properti setelah login gagal berulang kali (lh_frozen). Tidak ada yang dicoba, jadi mencoba ulang tidak akan membantu sampai login diperbaiki."
---

Sebagian besar bug integrasi bukan soal jalur lancar. Bug itu muncul saat API berkata "pelan-pelan" atau "saya tidak bisa menjangkau sistem lain" di tengah sebuah tugas. Panduan ini menjelaskan batas permintaan Hotelier Tools, cara mundur saat 429, dan cara mencoba ulang setelah 502 tanpa membuat pemesanan kedua.

Contohnya memakai Node.js 22+. Untuk tabel error lengkap, lihat [referensi REST API](/blog/hotelier-tools-openapi-rest-api-reference).

## Batasnya

Batasnya adalah **100 permintaan per menit per alamat IP**. Header memberi tahu posisi Anda:

- `X-RateLimit-Limit`: batas atas Anda untuk rentang waktu itu
- `X-RateLimit-Remaining`: sisa panggilan
- `X-RateLimit-Reset`: kapan rentang waktu diatur ulang

Jika Anda melampauinya, Anda mendapat `429`, dengan `Retry-After` dalam detik. Batas ini per IP, jadi server yang menjalankan sepuluh skrip lewat satu alamat berbagi satu anggaran.

## Baca header di setiap panggilan

```js [rate-aware-fetch.mjs]
export async function apiFetch(path, options = {}) {
  const res = await fetch(`https://dashboard.hotelier.tools/api/v1${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}`, ...options.headers },
  });
  const remaining = Number(res.headers.get("X-RateLimit-Remaining"));
  if (Number.isFinite(remaining) && remaining < 10) {
    console.warn(`Only ${remaining} calls left this minute`);
  }
  return res;
}
```

## Mundur saat 429

Gunakan `Retry-After` jika ada, dan beralih ke backoff eksponensial jika tidak ada. Batasi jumlah percobaan agar tugas yang rusak berhenti, bukan berputar terus.

```js [backoff.mjs]
export async function withBackoff(fn, { maxAttempts = 5 } = {}) {
  for (let attempt = 1; ; attempt++) {
    const res = await fn();
    if (res.status !== 429 && res.status !== 502 && res.status !== 503) return res;
    if (attempt >= maxAttempts) throw new Error(`Gave up after ${attempt} attempts: ${res.status}`);

    const retryAfter = Number(res.headers.get("Retry-After"));
    const waitSeconds = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter
      : Math.min(60, 2 ** attempt);
    console.warn(`${res.status}, waiting ${waitSeconds}s (attempt ${attempt})`);
    await new Promise((r) => setTimeout(r, waitSeconds * 1000));
  }
}
```

Gunakan pembungkus ini hanya untuk pembacaan. Mencoba ulang pembacaan itu aman. Mencoba ulang penulisan memerlukan pemeriksaan di bawah.

## Coba ulang dengan aman: GET versus POST

| Jenis panggilan | Aman diulang? | Yang dilakukan sebelum mencoba ulang |
|---|---|---|
| `GET` (daftar, bacaan, unduhan) | Ya | Cukup coba ulang dengan backoff |
| `POST` yang membuat sesuatu (`/reservations`, faktur, tautan pembayaran) | Tidak sembarangan | Cari objeknya terlebih dahulu |
| `POST` yang mengirim (email, pesan tamu, pelaporan) | Tidak | Periksa log atau kotak keluar sebelum mengirim ulang |
| `POST /price-recommendations/apply` dan penulisan harga lainnya | Tidak | Baca nilai saat ini dan log harga |

## Yang berbahaya: create_uncertain

Saat `POST /reservations` mengembalikan `502` dengan `create_uncertain`, server tidak bisa memastikan apakah Little Hotelier membuat pemesanannya. Reservasi mungkin sudah ada. Mengirim body yang sama lagi bisa membuat duplikat.

Urutan yang aman:

1. Berhenti. Jangan kirim ulang permintaan.
2. Cari pemesanan dengan `GET /guests?query=` memakai nama tamu, email, atau telepon, atau tampilkan reservasi untuk rentang check-in.
3. Jika ketemu, catat ID-nya dan lanjutkan.
4. Jika tidak ketemu setelah menunggu sebentar, buat sekali lagi dan catat kedua percobaan.

```js [create-reservation-safely.mjs]
async function createReservationOnce(body, searchFn) {
  const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HT_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;

  if (res.status === 502 && data.data?.code === "create_uncertain") {
    const existing = await searchFn(body); // your lookup, using GET /guests or GET /reservations
    if (existing) return { recovered: true, existing };
    throw new Error("create_uncertain and no match found. Check Little Hotelier before retrying.");
  }
  throw new Error(`${res.status} ${data.data?.code ?? ""} ${data.statusMessage ?? ""}`);
}
```

## Kode status lain yang perlu respons berbeda

- **423 `lh_frozen`.** Login Little Hotelier dijeda untuk properti setelah login gagal. Tidak ada yang dicoba. Mencoba ulang dalam perulangan bisa memperpanjang pembekuan. Perbaiki login di halaman Credentials.
- **502 `lh_unavailable`.** Little Hotelier tidak menjawab. Penulisan tidak terjadi. Mundur dan coba ulang, seperti pada pembacaan.
- **503.** Layanan tidak bisa melakukannya sekarang, misalnya penyedia email sedang gangguan. Coba lagi nanti.
- **402 atau 403.** Paket atau izin. Mencoba ulang tidak akan mengubah jawabannya.

## Merancang tugas yang berperilaku baik

- **Sebarkan pekerjaan.** Tugas yang melakukan 300 pembacaan dalam semenit akan terkena 429. Jalankan per rentang, seperti dijelaskan di [menampilkan reservasi dengan kode](/blog/hotel-api-list-reservations-code).
- **Catat setiap penulisan.** Simpan permintaan, status respons, dan kode datanya. Anda membutuhkannya saat `create_uncertain` muncul.
- **Satu tugas per tujuan.** Laporan malam dan dasbor langsung tidak perlu berbagi satu perulangan.
- **Berhenti saat 401 dan 403.** Ini masalah konfigurasi. Backoff tidak akan memperbaikinya dan hanya menyembunyikannya.

## Ringkasan

- 100 permintaan per menit per IP. Baca `X-RateLimit-Remaining` dan hormati `Retry-After`.
- Mundur dan coba ulang pembacaan dengan bebas; periksa dulu sebelum mencoba ulang apa pun yang membuat atau mengirim.
- `create_uncertain` berarti cari dulu, baru putuskan. Jangan pernah mengirim ulang sembarangan.
- 401, 402, 403, dan 423 bukan masalah percobaan ulang. Perbaiki penyebabnya.

Terkait: [autentikasi dan error kunci](/blog/hotel-api-authentication-api-keys) dan [faktur lewat API](/blog/hotel-api-invoices-pdf-download).
