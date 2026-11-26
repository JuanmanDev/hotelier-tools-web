---
title: "Autentikasi API Hotelier Tools: cara membuat, menyimpan, dan merotasi kunci API (dengan curl, Node, dan Python)"
seoTitle: "Autentikasi & Kunci API Hotelier Tools (2026)"
description: "Cara membuat kunci API htk_, mengirimnya sebagai token Bearer, menyimpan, merotasi, dan menangani error 401 dan 403. Contoh curl, Node.js, Python."
date: 2026-11-26
category: api
tags: [api, autentikasi, kunci api, token bearer, little hotelier, keamanan, developer]
keywords: [kunci api hotelier tools, kunci api little hotelier, autentikasi api hotel, token bearer api hotel, kunci api htk, autentikasi api little hotelier, keamanan api hotel, rotasi kunci api hotel]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "Halaman kunci API di Hotelier Tools dengan formulir Buat kunci baru, kolom nama, tombol Generate key, dan satu kunci aktif dengan tombol Revoke"
faq:
  - q: "Bagaimana cara mendapatkan kunci API untuk Hotelier Tools?"
    a: "Masuk, hubungkan Little Hotelier di halaman Credentials jika belum, lalu buka Developer, API & MCP, API Keys. Ketik nama, tekan Generate key, dan langsung salin kuncinya. Kunci diawali htk_ dan hanya ditampilkan sekali."
  - q: "Berapa banyak kunci API yang boleh saya miliki?"
    a: "Hingga 10 per akun. Beri setiap alat kunci sendiri, misalnya n8n-prod atau claude-code-laptop, agar Anda bisa mencabut satu kunci tanpa mengganggu yang lain."
  - q: "Apa arti respons 401?"
    a: "Kunci hilang, salah ketik, sudah dicabut, atau tidak valid. Hanya 401 yang berarti begitu. Respons 403 berarti kunci berfungsi tetapi peran Anda tidak memiliki izin yang dibutuhkan panggilan itu."
  - q: "Bisakah satu kunci API mengakses dua properti?"
    a: "Tidak. Satu kunci terikat pada satu properti. Mengirim kunci dari properti lain menghasilkan 409 account_mismatch, dan Anda tidak mengirim header properti."
  - q: "Bagaimana cara merotasi kunci tanpa downtime?"
    a: "Buat kunci baru lebih dulu, alihkan skrip atau alur kerja Anda ke kunci itu, jalankan satu panggilan yang berhasil, lalu cabut kunci lama di halaman API Keys. Mencabut lebih dulu akan menghentikan setiap tugas yang masih memakainya."
---

Setiap panggilan ke REST API Hotelier Tools, dan setiap koneksi MCP yang memakai kunci, diawali dengan hal yang sama: token Bearer yang diawali `htk_`. Panduan ini membahas cara membuatnya, di mana menyimpannya, cara merotasinya, dan arti error autentikasi. Contohnya memakai curl, Node.js, dan Python sehingga Anda bisa menyalin yang sesuai dengan stack Anda.

Untuk daftar lengkap endpoint, baca [referensi REST API](/blog/hotelier-tools-openapi-rest-api-reference). Untuk panggilan baca pertama yang sesungguhnya, lihat [menampilkan reservasi dengan kode](/blog/hotel-api-list-reservations-code).

## Apa yang bisa dan tidak bisa dilakukan kunci

Sebuah kunci terikat pada tiga hal:

1. **Satu properti.** Anda tidak pernah mengirim ID properti. Kunci dari properti lain menghasilkan `409 account_mismatch`.
2. **Satu orang.** Kunci bertindak sebagai pengguna yang membuatnya, dengan peran pengguna itu yang **saat ini** berlaku. Jika kemudian perannya diturunkan, kunci juga kehilangan izin tersebut.
3. **Hanya izin orang tersebut.** Kunci resepsionis tidak bisa menerbitkan faktur jika resepsionis tidak diizinkan. Spesifikasi menandai setiap operasi dengan izin yang dibutuhkan, seperti `reservations.view`, `reservations.edit`, atau `invoicing.issue`.

Dua konsekuensi penting dalam praktik. Jika anggota tim pergi, kuncinya berhenti bekerja pada permintaan berikutnya. Dan sebuah kunci tidak pernah lebih berkuasa daripada akun login di baliknya.

## Langkah 1: buat kunci

1. Buka **Developer, API & MCP, API Keys** (`/developer/api-keys`).
2. Beri nama sesuai tempat kunci itu akan dipakai, misalnya `n8n-production` atau `cursor-laptop`.
3. Tekan **Generate key** dan salin nilainya segera. Kunci hanya ditampilkan sekali.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Halaman kunci API di Hotelier Tools: formulir Buat kunci baru dengan kolom nama, tombol Generate key, dan satu kunci aktif dengan tombol Revoke" caption="Satu kunci per alat: saat sebuah alat dihentikan, Anda hanya mencabut kuncinya." path="/developer/api-keys"}
::

## Langkah 2: jauhkan dari kode Anda

Jangan pernah menempelkan kunci ke berkas yang masuk ke Git. Simpan sebagai variabel lingkungan dan baca saat runtime.

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

Untuk berkas `.env` yang dipakai proyek Node atau Python, tambahkan berkas itu ke `.gitignore` sebelum Anda membuatnya:

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## Langkah 3: kirim sebagai token Bearer

Headernya sama di semua bahasa: `Authorization: Bearer htk_...`. Berikut panggilan baca-saja ke pemeriksaan kesehatan publik lebih dulu, yang tidak memerlukan kunci, lalu panggilan terautentikasi ke `GET /account/context`, yang memberi tahu Anda sebagai siapa kunci bertindak.

```bash [curl]
# Public: no key needed
curl -s https://dashboard.hotelier.tools/api/v1/health

# Authenticated: who does this key act as?
curl -s https://dashboard.hotelier.tools/api/v1/account/context \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/account/context", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) {
  console.error(res.status, body.data?.code ?? "", body.statusMessage);
  process.exit(1);
}
console.log(JSON.stringify(body, null, 2));
```

```python [Python 3.11+]
import os, json, urllib.request, urllib.error

req = urllib.request.Request(
    "https://dashboard.hotelier.tools/api/v1/account/context",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        print(json.dumps(json.load(r), indent=2))
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
```

Hanya `GET /health`, `GET /openapi.json`, dan `GET /methods` yang publik. Semua yang lain memerlukan header tersebut.

## Membaca error autentikasi

| Status | Artinya | Yang harus dilakukan |
|---|---|---|
| 401 | Kunci hilang, salah ketik, dicabut, atau tidak valid | Pastikan variabel sudah diatur di lingkungan yang menjalankan kode, lalu bandingkan beberapa karakter pertamanya. Buat kunci baru jika perlu. |
| 403 | Kunci berfungsi, tetapi peran Anda tidak memiliki izin (`permission_denied`, dengan `data.permission`) | Minta pemilik mengubah peran Anda, atau gunakan kunci dari orang yang memiliki izin itu. |
| 409 | `account_mismatch`: kunci milik properti lain | Gunakan kunci yang dibuat di properti yang Anda panggil. |
| 423 | Login Little Hotelier dijeda setelah login gagal (`lh_frozen`) | Tidak ada yang dicoba. Perbaiki login Little Hotelier di Credentials sebelum mencoba lagi. |

Selalu baca `data.code`, bukan kalimatnya, karena kalimat bisa berubah antar rilis.

## Merotasi kunci dengan aman

Rotasi kunci saat seseorang pergi, saat kunci mungkin bocor, atau setahun sekali sebagai rutinitas. Urutan yang aman:

1. Buat kunci baru dengan nama yang jelas, seperti `n8n-production-2027`.
2. Perbarui variabel lingkungan, kredensial alur kerja, atau berkas `.mcp.json` Anda agar memakainya.
3. Lakukan satu panggilan yang tidak berbahaya, seperti permintaan `/account/context` di atas, dan pastikan hasilnya 200.
4. Cabut kunci lama di halaman API Keys.

Mencabut lebih dulu akan merusak setiap skrip yang masih memakai nilai lama, dan Anda baru tahu dari eksekusi yang gagal.

## Jika kunci bocor

1. Cabut segera di `/developer/api-keys`. Pencabutan berlaku pada permintaan berikutnya.
2. Periksa log audit tim untuk panggilan yang tidak Anda duga.
3. Buat penggantinya dan perbarui semua tempat yang memakai kunci lama.

Jangan menunggu sampai kebocoran terkonfirmasi untuk mencabut. Kunci yang dicabut hanya menghabiskan beberapa menit pengaturan ulang. Kunci aktif di repositori publik bisa dipakai siapa saja.

::callout{type="warning" title="Jangan berikan kunci ke aplikasi AI publik atau bersama"}
Kunci memungkinkan siapa pun yang memegangnya bertindak atas properti Anda dengan izin Anda. Gunakan satu kunci per alat yang Anda percayai, dan matikan izin tulis untuk alat yang hanya perlu membaca.
::

## Ringkasan

- Satu kunci `htk_` per alat, terikat pada satu properti dan pada orang yang membuatnya.
- Simpan di variabel lingkungan atau penyimpanan rahasia, jangan pernah di Git.
- Kirim sebagai `Authorization: Bearer`; 401 berarti kuncinya sendiri yang salah, 403 berarti perannya.
- Rotasi dengan urutan: buat dulu, alihkan kedua, cabut terakhir.

Berikutnya: [tampilkan reservasi Anda dengan kode](/blog/hotel-api-list-reservations-code), atau baca [panduan batas permintaan dan percobaan ulang](/blog/hotel-api-rate-limits-retries-errors).
