---
title: "Peran dan izin tim untuk Little Hotelier: siapa yang bisa mengundang, mengubah harga, dan mencabut akses"
seoTitle: "Peran dan Izin Tim Little Hotelier (Panduan 2026)"
description: "Berikan akses yang tepat untuk setiap pengguna Little Hotelier: undang staf lewat email, pakai peran bawaan atau kustom, dan cabut akses seketika."
date: 2026-11-25
category: operations
tags: [tim, peran, izin, little hotelier, akses staf, log audit]
keywords: [peran pengguna little hotelier, izin little hotelier, peran staf software hotel, kontrol akses pengguna hotel, undang staf little hotelier, cabut akses staf hotel, log audit software hotel, peran kustom software hotel]
feature: dashboard
demoPath: /team
cover: /images/blog/demo/en/team-hotelier-tools-logins.webp
coverAlt: "Halaman Tim di Hotelier Tools yang mencantumkan login properti beserta peran dan statusnya"
faq:
  - q: "Apa perbedaan antara peran dan izin?"
    a: "Izin adalah satu hal yang boleh dilakukan seseorang, misalnya melihat reservasi atau menerbitkan faktur. Peran adalah kumpulan izin yang diberi nama. Peran bawaan datang bersama aplikasi, dan peran kustom adalah peran yang Anda buat untuk staf Anda sendiri."
  - q: "Bisakah anggota staf mengubah perannya sendiri?"
    a: "Tidak. Peran pemilik tidak bisa diubah, dan Anda tidak bisa mengubah peran Anda sendiri. Seseorang hanya bisa memberikan peran yang bisa ia berikan kepada dirinya sendiri, dan tidak pernah peran yang berisi izin yang tidak ia miliki."
  - q: "Berapa lama undangan berlaku?"
    a: "Tautan yang dikirim lewat email berlaku 7 hari. Mengirim ulang akan membuat tautan baru yang berlaku 7 hari lagi, dan tautan lama berhenti berfungsi. Anda dapat mengirim ulang tiga kali, dengan jeda minimal sepuluh menit. Orang tersebut harus masuk dengan alamat yang diundang untuk menerimanya."
  - q: "Apa yang terjadi saat saya menghapus seseorang?"
    a: "Aksesnya ke properti langsung berhenti, dan API key serta kode OAuth-nya untuk properti tersebut dihapus dalam langkah yang sama."
  - q: "Di mana saya bisa melihat siapa mengubah apa?"
    a: "Di log aktivitas tim, dengan yang terbaru di atas: undangan, bergabung, perubahan peran, penangguhan, penghapusan, pengeditan peran, dan tindakan pada tautan tamu. Log tidak pernah menampilkan token, kata sandi, atau nilai fiskal."
---

Perangkat lunak hotel hanya seaman orang yang memakainya. Meja depan perlu check-in tamu, manajer perlu mengubah harga, dan akuntan perlu faktur, tetapi tidak ada yang butuh semuanya. Little Hotelier memungkinkan Anda berbagi akun, dan Hotelier Tools menambahkan peran, undangan, dan log aktivitas di atasnya. Panduan ini menjelaskan cara mengundang staf, memilih peran yang tepat, menangguhkan atau menghapus akses, dan membaca jejak audit.

## Peran dan izin

Setiap orang dalam tim memegang satu peran. Peran adalah kumpulan izin, dan setiap izin mencakup satu jenis tindakan: melihat reservasi, menerbitkan faktur, mengubah harga, mengelola tim.

- **Pemilik** adalah pemegang akun. Peran pemilik tidak bisa diubah oleh orang lain.
- **Peran bawaan** datang bersama aplikasi. Peran itu disimpan untuk properti Anda sebagai salinan lengkap, sehingga perubahan pada default di kemudian hari tidak diam-diam memperluas apa yang bisa dilakukan staf Anda.
- **Peran kustom** untuk kombinasi tugas Anda sendiri, misalnya meja malam yang bisa melakukan check-in tetapi tidak bisa menerbitkan faktur. Anda bisa memiliki hingga 20 per properti, dan setiap nama harus unik.

Beberapa izin dibatasi oleh paket Anda. Izin tersebut ditampilkan di halaman peran, sehingga Anda tahu apa yang bisa dibuka dengan meningkatkan paket.

::callout{type="note" title="Berikan hanya yang dibutuhkan pekerjaan"}
Mulailah setiap orang dengan peran terkecil yang cukup untuk pekerjaannya. Lebih mudah menambahkan izin nanti daripada menjelaskan mengapa mantan karyawan masih bisa menerbitkan faktur.
::

## Undang seseorang

Undang alamatnya dengan peran yang boleh Anda berikan. Undangan berupa email, ditulis dalam bahasa penerima, dan memuat satu-satunya salinan tautannya. Tautan berlaku 7 hari. Untuk menerimanya, penerima perlu tautan itu dan harus sudah masuk dengan alamat yang diundang.

Setiap undangan memakai satu kursi di paket Anda, dan sebuah properti dapat mengirim paling banyak 20 undangan per hari. Undangan yang kedaluwarsa dalam 30 hari terakhir tetap ada di daftar, sehingga Anda bisa mengirim ulangnya. Mengirim ulang membuat tautan baru, dan tautan sebelumnya berhenti berfungsi.

## Ubah peran atau tangguhkan seseorang

Perubahan peran langsung berlaku. Menangguhkan seseorang menyimpan catatannya tetapi menghentikan aksesnya. Mengembalikan aksesnya kembali memakai satu kursi, jadi periksa jumlah kursi terlebih dahulu.

Beberapa perubahan ditolak, dan pesannya menjelaskan alasannya. Anda tidak bisa mengubah pemilik atau diri Anda sendiri, dan Anda tidak bisa memberikan seseorang peran yang berisi izin yang tidak Anda miliki. Aturan yang sama berlaku untuk mengedit peran: Anda tidak bisa mengedit peran yang sedang Anda pegang.

## Hapus seseorang

Menghapus seseorang langsung mencabut aksesnya. Keanggotaannya tetap tersimpan sebagai catatan yang dihapus, sehingga riwayatnya terjaga, tetapi tidak ada yang masih bisa dipakainya. API key dan kode OAuth miliknya untuk properti ini dihapus dalam langkah yang sama.

Poin terakhir ini penting untuk integrasi. Key yang dibuat mantan karyawan untuk asisten atau skrip akan berhenti berfungsi saat karyawan itu dihapus, sehingga skripnya gagal alih-alih diam-diam tetap berjalan dengan akses orang tersebut. Buat key baru di bawah anggota tim yang masih aktif, lalu perbarui skripnya.

## Baca log aktivitas tim

Log aktivitas mencantumkan peristiwa yang mengubah siapa yang bisa melakukan apa, dengan yang terbaru di atas:

- undangan yang dikirim dan dibatalkan,
- orang yang bergabung,
- perubahan peran dan penangguhan,
- penghapusan,
- pengeditan peran,
- tindakan pada tautan tamu, misalnya tautan yang dicabut atau diperpanjang.

Log tidak pernah menampilkan token, kata sandi, atau nilai fiskal, sehingga Anda bisa membagikannya kepada akuntan atau manajer tanpa membuka rahasia.

## Praktik yang baik

- Tinjau tim sekali per kuartal, dan hapus orang yang sudah keluar pada hari yang sama.
- Berikan hak penerbitan faktur kepada satu atau dua orang, bukan seluruh meja depan.
- Periksa log audit setelah perubahan staf yang besar untuk melihat apa yang terakhir dilakukan orang yang keluar.
- Simpan akun pemilik untuk bisnis, bukan login pribadi.

## Ringkasan

- Peran adalah kumpulan izin: peran bawaan datang bersama aplikasi, dan peran kustom cocok untuk tugas Anda sendiri.
- Undangan berupa email yang berlaku 7 hari, dan penerima harus masuk dengan alamat yang diundang.
- Perubahan langsung berlaku, dan peran pemilik serta peran Anda sendiri tidak bisa Anda ubah.
- Menghapus seseorang juga menghapus key dan kode miliknya untuk properti dalam langkah yang sama.
- Log aktivitas mencatat setiap perubahan siapa yang bisa melakukan apa, tanpa token atau nilai fiskal.
