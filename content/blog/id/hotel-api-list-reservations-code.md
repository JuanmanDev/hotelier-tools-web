---
title: "Cara menampilkan reservasi Little Hotelier lewat API: contoh curl, Node.js, dan Python"
seoTitle: "Daftar Reservasi via API Hotelier Tools (Contoh Kode)"
description: "Contoh kode untuk menampilkan reservasi menurut tanggal dan status, mengambil satu pemesanan, dan membagi periode ramai dengan API Hotelier Tools."
date: 2026-11-26
category: api
tags: [api, reservasi, kode, curl, node.js, python, little hotelier, rest]
keywords: [api reservasi little hotelier, daftar reservasi api, contoh api reservasi hotel, little hotelier api curl, little hotelier api node.js, reservasi hotel python, endpoint reservasi hotelier tools, ambil reservasi berdasarkan id api hotel]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "Halaman referensi REST API di Hotelier Tools yang mencantumkan grup endpoint, dengan grup Reservations dan templat kode untuk cURL, JavaScript, Python, dan PowerShell"
faq:
  - q: "Endpoint apa yang dipakai untuk menampilkan reservasi?"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations dengan parameter query startDate, endDate, serta status dan limit yang opsional. Endpoint ini memerlukan izin reservations.view."
  - q: "Berapa jumlah reservasi maksimum per panggilan?"
    a: "100 per panggilan. Defaultnya 50. Untuk lebih banyak, persempit rentang tanggal lalu panggil lagi, jangan meminta ribuan sekaligus."
  - q: "Bagaimana cara mengambil satu reservasi?"
    a: "Panggil GET /reservations/{id} dengan ID numerik atau UUID. Pemesanan dari properti lain menghasilkan 404 yang sama seperti pemesanan yang tidak ada."
  - q: "Mengapa kode saya mencetak struktur yang berbeda dari contoh?"
    a: "Skema Reservation dijelaskan sebagai skema yang bentuknya dapat bervariasi. Cetak respons lengkap sekali, periksa kolom yang Anda butuhkan, dan baca kolom itu menurut namanya, bukan menurut posisinya."
  - q: "Bisakah saya memfilter reservasi berdasarkan status?"
    a: "Bisa. Parameter status menerima nilai seperti confirmed, cancelled, checked_in, checked_out, dan no_show, sebagaimana tercantum dalam skema Reservation."
---

Menampilkan reservasi adalah panggilan pertama yang dibuat kebanyakan integrasi: laporan harian, spreadsheet, dasbor, atau otomatisasi yang memeriksa siapa yang tiba besok. Panduan ini menunjukkan panggilan `GET /reservations` dengan rentang tanggal dan filter status, pencarian satu pemesanan, dan cara sederhana membagi periode yang ramai. Contohnya memakai curl, Node.js 22+, dan Python 3.11+.

Sebelum mulai, buat kunci seperti dijelaskan di [autentikasi API](/blog/hotel-api-authentication-api-keys). Kunci memerlukan izin `reservations.view`.

## Permintaannya

| Parameter | Wajib | Catatan |
|---|---|---|
| `startDate` | Ya, dalam praktik | Awal rentang, `YYYY-MM-DD` |
| `endDate` | Ya, dalam praktik | Akhir rentang, `YYYY-MM-DD` |
| `status` | Tidak | `confirmed`, `cancelled`, `checked_in`, `checked_out`, atau `no_show` |
| `limit` | Tidak | 1 sampai 100, default 50 |

Tanggal adalah rentang check-in yang dipakai API untuk query. Pilih rentang yang bisa Anda jelaskan kepada rekan kerja, seperti "kedatangan minggu depan", dan buat tetap singkat.

Respons memiliki flag `success`, `count`, dan baris data di `data`. Baca array dari `body.data`, bukan dari tingkat teratas.

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

Alirkan keluarannya melalui `jq` jika Anda memilikinya, agar mudah dibaca sambil Anda mencari tahu bentuknya:

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

Versi ini mencetak ringkasan yang mudah dibaca dan gagal dengan jelas saat ada error, sehingga kunci yang rusak tidak terlihat seperti "tidak ada pemesanan".

```js [list-reservations.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function listReservations({ startDate, endDate, status, limit = 100 }) {
  const params = new URLSearchParams({ startDate, endDate, limit: String(limit) });
  if (status) params.set("status", status);

  const res = await fetch(`${BASE}/reservations?${params}`, {
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
  });

  if (res.status === 429) {
    throw new Error(`Rate limited. Retry after ${res.headers.get("Retry-After")} s`);
  }
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`.trim());
  }
  return body;
}

const body = await listReservations({ startDate: "2027-01-01", endDate: "2027-01-07", status: "confirmed" });
// The first run: print the whole shape once, then pick the fields you need.
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

## Python

```python [list_reservations.py]
import os, json, urllib.parse, urllib.request, urllib.error

BASE = "https://dashboard.hotelier.tools/api/v1"

def list_reservations(start_date, end_date, status=None, limit=100):
    params = {"startDate": start_date, "endDate": end_date, "limit": limit}
    if status:
        params["status"] = status
    url = f"{BASE}/reservations?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detail = json.loads(e.read() or b"{}")
        code = detail.get("data", {}).get("code", "")
        raise SystemExit(f"{e.code} {code} {detail.get('statusMessage', '')}")

if __name__ == "__main__":
    data = list_reservations("2027-01-01", "2027-01-07", status="confirmed")
    print(json.dumps(data, indent=2)[:2000])
```

## Mengambil satu reservasi

Jika Anda sudah punya ID dari sebuah daftar, ambil rekaman lengkapnya. ID bisa berupa ID numerik atau UUID.

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## Membagi periode yang ramai

Panduan ini tidak memakai kursor, jadi pola yang aman adalah membagi periode menjadi beberapa rentang dan menjaga setiap panggilan di bawah batas 100 baris. Misalnya, satu panggilan per minggu dalam setahun, bukan satu panggilan untuk dua belas bulan:

```js [weekly-windows.mjs]
function weeklyWindows(startIso, weeks) {
  const out = [];
  let d = new Date(startIso + "T00:00:00Z");
  for (let i = 0; i < weeks; i++) {
    const end = new Date(d);
    end.setUTCDate(end.getUTCDate() + 7);
    out.push({
      startDate: d.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
    });
    d = end;
  }
  return out;
}

// Use with listReservations() from above; wait between calls to stay under 100 per minute.
for (const w of weeklyWindows("2027-01-01", 4)) {
  const body = await listReservations({ ...w, limit: 100 });
  console.log(w.startDate, "done");
}
```

Jika sebuah rentang mengembalikan tepat 100 baris, bagi dua rentang itu lalu panggil lagi. Cara ini menjaga Anda jauh di bawah batas permintaan yang dijelaskan di [batas permintaan dan percobaan ulang](/blog/hotel-api-rate-limits-retries-errors).

## Memeriksa data yang Anda terima

- Cetak satu respons lengkap sebelum menulis kode parsing apa pun. Barisnya ada di `body.data`. Skema Reservation didokumentasikan sebagai skema yang bentuknya bisa bervariasi.
- Bandingkan total dengan kalender Little Hotelier untuk satu hari yang Anda kenal baik. Perbedaan biasanya berasal dari rentang tanggal, bukan dari API.
- Perlakukan `cancelled` dan `no_show` sebagai status tersendiri dalam laporan. Jangan menghitungnya sebagai pemesanan.

## Langkah selanjutnya

- Baca harga dan tipe kamar untuk rentang yang sama: [harga, tipe kamar, dan ketersediaan](/blog/hotel-api-prices-room-types-availability).
- Otomatiskan daftar kedatangan harian tanpa menulis kode: [alur kerja kedatangan harian n8n](/blog/n8n-daily-arrivals-email-little-hotelier).

## Ringkasan

- `GET /reservations` dengan `startDate`, `endDate`, `status` opsional, dan `limit` hingga 100.
- Cetak bentuk lengkapnya sekali, lalu baca kolom menurut namanya.
- Bagi periode panjang menjadi rentang; jangan pernah mengulang panggilan tanpa jeda.
- Error datang dengan `data.code`. Baca itu, bukan kalimatnya.
