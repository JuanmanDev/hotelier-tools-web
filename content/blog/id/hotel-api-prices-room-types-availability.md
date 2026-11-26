---
title: "API hotel: membaca harga, tipe kamar, dan ketersediaan menurut tanggal (dengan kode), dan apa yang jangan ditulis"
seoTitle: "API Hotel: Harga, Tipe Kamar & Ketersediaan (Kode, 2026)"
description: "Baca harga, inventaris, dan tipe kamar menurut tanggal lewat API Hotelier Tools (curl, JavaScript), dan ketahui penulisan harga yang mengubah harga tamu."
date: 2026-11-26
category: api
tags: [api, harga, ketersediaan, tipe kamar, inventaris, kode, little hotelier]
keywords: [api ketersediaan hotel, api tipe kamar hotel, api harga little hotelier, api inventaris hotel, cek ketersediaan hotel kode, contoh api tarif hotel, endpoint harga hotelier tools, api harga hotel baca saja]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Referensi REST API di Hotelier Tools yang menampilkan grup endpoint termasuk Prices, Pricing, dan Competitor prices, dengan templat kode di bawahnya"
faq:
  - q: "Endpoint mana yang memberi saya harga dan inventaris?"
    a: "GET /prices dengan startDate dan endDate. Kedua parameter wajib, dan panggilan ini mengembalikan harga serta inventaris untuk rentang tersebut."
  - q: "Bagaimana cara menampilkan tipe kamar?"
    a: "GET /room-types dengan parameter startDate. Endpoint ini mengembalikan tipe kamar beserta inventarisnya mulai dari tanggal itu."
  - q: "Bisakah API memberi tahu tamu apakah kamar kosong?"
    a: "Bisa, lewat data yang sama dengan yang ditampilkan kalender Anda. Gunakan untuk pemeriksaan internal, dasbor, atau agen yang menjawab pertanyaan staf. Gunakan mesin pemesanan Little Hotelier untuk pemesanan tamu."
  - q: "Panggilan harga mana yang mengubah apa yang dibayar tamu?"
    a: "POST /price-recommendations/apply dan rute apply atau tulis lainnya di bawah pricing mengubah harga yang tayang. Baca rekomendasi dan lognya sebelum menerapkan apa pun, dan jangan pernah menjalankannya dari sebuah perulangan."
  - q: "Apakah saya perlu izin khusus untuk membaca harga?"
    a: "GET /prices memerlukan pricing.view. GET /room-types memerlukan reservations.view. Kunci tanpa izin tersebut mendapat 403 dengan data.code permission_denied, jadi periksa entri x-permission untuk setiap operasi."
---

Harga, inventaris, dan tipe kamar menjawab pertanyaan yang paling sering diajukan tim hotel: apa yang kosong akhir pekan depan, berapa yang kita tagihkan bulan Maret, dan tipe kamar mana yang hampir habis. Panduan ini menunjukkan panggilan baca untuk pertanyaan-pertanyaan itu, cara memanggilnya dengan aman, dan panggilan harga mana yang bisa mengubah apa yang dibayar tamu. Endpoint baca tidak mengubah apa pun. Endpoint tulis mengubah.

Untuk autentikasi, baca dulu [panduan autentikasi API](/blog/hotel-api-authentication-api-keys). Contohnya memakai `$HT_API_KEY`.

## Membaca harga dan inventaris untuk satu rentang

`GET /prices` memerlukan `startDate` dan `endDate`. Jaga rentang tetap pendek, paling banyak beberapa minggu, agar respons mudah dibaca.

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/prices?startDate=2027-02-01&endDate=2027-02-14" \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const params = new URLSearchParams({ startDate: "2027-02-01", endDate: "2027-02-14" });
const res = await fetch(`https://dashboard.hotelier.tools/api/v1/prices?${params}`, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

Cetak satu respons sebelum menulis kode parsing. Nama kolom untuk harga dan inventaris didefinisikan di tipe data spesifikasi, jadi periksa di OpenAPI JSON, jangan menebak.

## Menampilkan tipe kamar

Tipe kamar memberi Anda nama dan struktur inventaris yang dirujuk oleh harga. Panggil sekali per eksekusi dan simpan hasilnya di cache, karena jarang berubah.

```python [room_types.py]
import os, json, urllib.parse, urllib.request

params = urllib.parse.urlencode({"startDate": "2027-02-01"})
req = urllib.request.Request(
    f"https://dashboard.hotelier.tools/api/v1/room-types?{params}",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
with urllib.request.urlopen(req, timeout=20) as r:
    print(json.dumps(json.load(r), indent=2)[:2000])
```

## Pemeriksaan ketersediaan sederhana

"Apakah kita kosong pada tanggal-tanggal ini?" biasanya dua pertanyaan: tipe kamar apa saja yang ada, dan berapa inventarisnya setiap malam. Gabungkan keduanya di kode Anda:

```js [availability-check.mjs]
const KEY = process.env.HT_API_KEY;
const H = { Authorization: `Bearer ${KEY}` };
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function get(path, query) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(query)}`, { headers: H });
  const body = await res.json();
  if (!res.ok) throw new Error(`${path} ${res.status} ${body.data?.code ?? ""}`);
  return body;
}

const [rooms, prices] = await Promise.all([
  get("/room-types", { startDate: "2027-02-01" }),
  get("/prices", { startDate: "2027-02-01", endDate: "2027-02-03" }),
]);

// Inspect both bodies once, then map room type IDs to the inventory rows you need.
console.log("room types:", JSON.stringify(rooms).slice(0, 500));
console.log("prices:", JSON.stringify(prices).slice(0, 500));
```

Dua panggilan paralel tidak masalah. Jangan memanggil endpoint harga sekali per malam, karena itu melipatgandakan permintaan Anda terhadap batas permintaan.

## Panggilan tulis: mengubah harga sungguhan

Membaca itu aman. Panggilan berikut mengubah apa yang dilihat atau dibayar tamu, jadi perlakukan masing-masing sebagai perubahan di produksi:

- `POST /price-recommendations/apply` menerapkan harga yang disarankan ke Little Hotelier. Memerlukan `pricing.apply` dan menerima daftar `updates` atau sebuah `window`, tidak pernah keduanya.
- Panggilan lain di bawah `pricing` dan `price-recommendations` menulis aturan atau harga.
- Perubahan stop-sell dan kanal, serta tautan pembayaran, juga menjangkau tamu atau OTA.

Sebelum menulis apa pun:

1. Baca rekomendasi atau nilai saat ini dan simpan.
2. Periksa endpoint log harga agar Anda bisa melihat kondisi sebelum dan sesudahnya.
3. Terapkan satu item, bukan daftar, dan periksa hasilnya.
4. Sisakan flag `force` dan opsi "terapkan semua" untuk dipakai manusia setelah membaca peringatannya.

::callout{type="warning" title="Otomatisasi dan harga"}
Skrip yang menerapkan ulang harga rekomendasi setiap jam bisa membatalkan keputusan manual semalam. Jalankan penulisan harga hanya atas permintaan seseorang, atau dari alur kerja dengan langkah persetujuan yang jelas, dan simpan log setiap perubahan.
::

## Data pesaing dan kanal

Kunci yang sama dapat membaca harga pesaing dan rekomendasi harga, yang berguna untuk perbandingan mingguan. Data di balik endpoint tersebut berasal dari fitur scraping dan harga di dasbor, jadi periksa tanggal kesegaran di setiap respons sebelum memakainya untuk menetapkan harga. Baca [panduan harga dinamis](/blog/dynamic-pricing-little-hotelier) untuk mengetahui cara rekomendasi disusun.

## Ringkasan

- `GET /prices` memerlukan `startDate` dan `endDate`; `GET /room-types` memerlukan `startDate`.
- Gabungkan beberapa panggilan secara paralel, bukan satu panggilan per malam.
- Cetak satu respons, lalu petakan kolom menurut nama dari spesifikasi.
- Penulisan harga mengubah apa yang dibayar tamu. Baca, simpan, terapkan satu, periksa.

Terkait: [menampilkan reservasi dengan kode](/blog/hotel-api-list-reservations-code) dan [batas permintaan dan percobaan ulang](/blog/hotel-api-rate-limits-retries-errors).
