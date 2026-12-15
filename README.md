<div align="center">

# 🛍️ Viorise Store

**Premium Fashion & Lifestyle**

Website toko online simpel dan minimalis. Pesanan langsung dikirim ke WhatsApp admin.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Buka%20Website-black?style=for-the-badge)](https://bmldcsr.github.io/Viorise/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=github&logoColor=white)

</div>

---

## 📑 Daftar Isi

1. [Gambaran Umum](#-gambaran-umum)
2. [Fitur Utama](#-fitur-utama)
3. [Alur Kerja Sistem](#-alur-kerja-sistem)
4. [Penyimpanan Data](#-penyimpanan-data)
5. [Teknologi & Struktur Folder](#-teknologi--struktur-folder)
6. [Cara Menjalankan](#-cara-menjalankan)
7. [Status Proyek](#-status-proyek)
8. [Kontak](#-kontak)

> **Catatan:** README ini disusun dari website yang sudah online, bukan dari kodenya langsung. Bagian bertanda **(perkiraan)** perlu dicek lagi dengan kode aslinya.

---

## 📖 Gambaran Umum

Viorise Store adalah website toko online buat jualan produk fashion dan gaya hidup, kayak baju, jam tangan, sepatu, aksesoris, sama perangkat audio. Tampilannya dibuat simpel dan minimalis.

Pembayarannya tidak langsung di website. Pembeli tinggal pilih barang, masukin keranjang, lalu pesanannya otomatis terkirim ke WhatsApp admin. Dari situ admin yang cek stok, kasih info pembayaran, dan kirim resi.

### Masalah yang ingin diatasi

- Penjual kecil biasanya cuma pakai foto di chat atau media sosial, jadi pembeli susah melihat semua produk di satu tempat.
- Bikin toko online lengkap dengan sistem pembayaran itu mahal dan ribet.
- Pembeli sering ragu soal ukuran, ongkir, dan aturan tukar barang.

### Solusinya

Semua produk ditaruh di satu website lengkap dengan pencarian, filter, keranjang, panduan ukuran, dan info pengiriman. Pesanan langsung dikirim ke WhatsApp admin, jadi penjual tidak perlu sistem pembayaran yang rumit.

### Target pengguna

- Anak muda dan orang kantoran yang suka fashion simpel dengan harga terjangkau.
- Pembeli yang terbiasa memesan lewat WhatsApp.
- Pemilik toko yang mau katalog online sederhana tanpa bayar server.

---

## ✨ Fitur Utama

Website ini punya dua peran. Karena tidak ada halaman login atau panel admin, tugas admin dilakukan lewat WhatsApp dan edit kode/data **(perkiraan)**.

### 👤 Pengunjung / Pembeli

| Fitur | Penjelasan |
| --- | --- |
| Katalog produk | Menampilkan semua produk dalam bentuk kartu |
| Pencarian | Mencari produk lewat kolom "Cari produk" |
| Filter | Berdasarkan rentang harga, ukuran/varian, dan ketersediaan (ready stock) |
| Pengurutan | Unggulan, terbaru, terlama, terlaris, rating tertinggi, harga, dan nama A-Z / Z-A |
| Wishlist | Buat nyimpen barang yang disuka |
| Keranjang belanja | Menambah produk dan melihat subtotal |
| Checkout | Memakai kode voucher dan menghitung ongkir |
| Pesan via WhatsApp | Pesanan otomatis tersusun menjadi pesan dengan nomor pesanan (contoh: VR-000) |
| Tanya Admin | Tombol chat WhatsApp mengambang untuk bertanya langsung |
| Panduan ukuran | Size chart sepatu (EU 39-43) dan pakaian (M, L, XL) biar tidak salah ukuran |
| Look Book | Buat lihat inspirasi padu padan outfit |
| Video TikTok | Video yang nunjukin produk waktu dipakai |
| Halaman informasi | About, FAQ (cara pesan dan retur), Syarat & Ketentuan |
| Promo | Gratis ongkir min. Rp 500.000, diskon 10% dengan kode `VIORISE10` |
| Langganan promo | Kolom email di footer |
| Tampilan responsif | Nyaman di HP dan laptop, dengan menu samping di mobile |

### 🧑‍💼 Admin / Pemilik Toko

| Tugas | Cara |
| --- | --- |
| Menerima pesanan | Lewat pesan WhatsApp yang dikirim otomatis dari website |
| Konfirmasi stok dan pembayaran | Chat langsung dengan pembeli |
| Mengirim nomor resi | Lewat WhatsApp |
| Mengelola produk | Mengubah data produk di kode/file data **(perkiraan)** |

---

## 🔄 Alur Kerja Sistem

### Flowchart proses pemesanan

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka website Viorise]
    B --> C[Cari / filter / urutkan produk]
    C --> D[Pilih produk dan ukuran]
    D --> E[Masukkan ke keranjang]
    D -.-> W[Simpan ke wishlist]
    E --> F[Buka halaman Checkout]
    F --> G{Punya kode voucher?}
    G -- Ya --> H[Masukkan kode, diskon dihitung]
    G -- Tidak --> I[Hitung subtotal dan ongkir]
    H --> I
    I --> J[Sistem membuat nomor pesanan VR-xxx]
    J --> K[Sistem menyusun pesan pesanan]
    K --> L[WhatsApp admin terbuka otomatis]
    L --> M[Pembeli kirim pesan]
    M --> N[Admin cek stok, info pembayaran, kirim resi]
    N --> O([Selesai])
```

### DFD Level 0 (diagram konteks)

```mermaid
flowchart LR
    P[Pembeli] -- "pilih produk, data checkout" --> S((Website Viorise))
    S -- "katalog, total harga, tautan WhatsApp" --> P
    S -- "pesan pesanan via wa.me" --> A[Admin Toko di WhatsApp]
```

### DFD Level 1 (pergerakan data)

| No | Proses | Input | Output | Penyimpanan |
| --- | --- | --- | --- | --- |
| 1 | Tampilkan katalog | Kata kunci, filter, urutan | Daftar produk | Data produk (di kode) |
| 2 | Kelola wishlist | Klik tombol hati | Daftar favorit | Penyimpanan browser **(perkiraan)** |
| 3 | Kelola keranjang | Produk, ukuran, jumlah | Isi keranjang, subtotal | Penyimpanan browser **(perkiraan)** |
| 4 | Hitung checkout | Isi keranjang, kode voucher | Diskon, ongkir, total | Sementara di memori |
| 5 | Buat pesan WhatsApp | Data pesanan | Tautan `wa.me` berisi pesan | Tidak disimpan di server |

**Singkatnya:** data bergerak dari **input pembeli**, diproses oleh **JavaScript di browser**, lalu **dikirim ke WhatsApp admin**. Tidak ada server yang menyimpan pesanan, jadi satu-satunya catatan pesanan ada di riwayat chat WhatsApp admin.

---

## 🗄️ Penyimpanan Data

Website ini ada di GitHub Pages yang hanya bisa menampilkan file statis, jadi **tidak memakai database server (MySQL/PHP)**. Datanya kemungkinan disimpan di frontend **(perkiraan)**:

- **Data produk**: disimpan sebagai daftar di JavaScript (atau file JSON) di dalam proyek.
- **Keranjang dan wishlist**: disimpan di `localStorage` browser pengunjung, jadi tidak hilang waktu halaman di-refresh, tapi hanya berlaku di perangkat yang sama.
- **Pesanan**: tidak disimpan, cuma diubah jadi teks pesan WhatsApp.

### Gambaran relasi (ERD logis)

Walaupun tanpa database, hubungan antar datanya tetap bisa digambarkan:

```mermaid
erDiagram
    PRODUK ||--o{ ITEM_PESAN : "ada di"
    PESANAN ||--|{ ITEM_PESAN : "berisi"
    PRODUK ||--o{ WISHLIST : "disimpan di"

    PRODUK {
        string id
        string nama
        string kategori
        int harga
        string[] ukuran
        boolean tersedia
        float rating
        int terjual
        date tanggal
        string gambar
    }
    ITEM_PESAN {
        string produkId
        string ukuran
        int jumlah
    }
    PESANAN {
        string nomorPesanan
        int subtotal
        string voucher
        int ongkir
        int total
    }
    WISHLIST {
        string produkId
    }
```

### Struktur data (perkiraan)

<details>
<summary><b>Produk</b></summary>

| Field | Tipe | Keterangan |
| --- | --- | --- |
| id | Number / String | Kode unik produk |
| nama | String | Nama produk |
| kategori | String | Fashion, jam, sepatu, aksesoris, audio |
| harga | Number | Harga dalam rupiah |
| ukuran | Array of String | Contoh: `["M", "L", "XL"]` atau `["39", "40"]` |
| tersedia | Boolean | Status ready stock |
| rating | Number | Nilai 0-5 |
| terjual | Number | Dipakai untuk urutan "terlaris" |
| tanggal | String (Date) | Dipakai untuk urutan "terbaru" |
| gambar | String (URL) | Alamat gambar (Unsplash) |

</details>

<details>
<summary><b>Keranjang (item)</b></summary>

| Field | Tipe | Keterangan |
| --- | --- | --- |
| produkId | Number / String | Mengacu ke Produk |
| ukuran | String | Ukuran yang dipilih |
| jumlah | Number | Banyak barang |

</details>

<details>
<summary><b>Wishlist</b></summary>

| Field | Tipe | Keterangan |
| --- | --- | --- |
| produkId | Number / String | Daftar ID produk favorit |

</details>

<details>
<summary><b>Pesanan (hanya di memori, lalu jadi pesan WhatsApp)</b></summary>

| Field | Tipe | Keterangan |
| --- | --- | --- |
| nomorPesanan | String | Format VR-xxx |
| items | Array | Isi keranjang |
| subtotal | Number | Total harga produk |
| voucher | String | Contoh: `VIORISE10` |
| ongkir | Number | Gratis jika belanja min. Rp 500.000 |
| total | Number | Total akhir |

</details>

---

## 🧰 Teknologi & Struktur Folder

### Tech stack

| Teknologi | Fungsi |
| --- | --- |
| HTML5 | Struktur halaman |
| CSS3 | Tampilan dan desain responsif |
| JavaScript | Katalog, filter, keranjang, wishlist, dan pergantian halaman |
| Hash routing (`#/lookbook`, `#/faq`, dst) | Pindah halaman tanpa reload (single-page) |
| localStorage | Menyimpan keranjang dan wishlist di browser **(perkiraan)** |
| WhatsApp Click-to-Chat (`wa.me`) | Mengirim pesanan ke admin |
| TikTok Embed Player | Menampilkan video produk |
| Unsplash | Sumber gambar |
| GitHub Pages | Hosting gratis |

### Struktur folder (perkiraan)

```
Viorise/
├── index.html        # Halaman utama dan struktur semua halaman
├── style.css         # Tampilan (jika dipisah)
├── script.js         # Logika aplikasi (jika dipisah)
└── README.md         # Dokumentasi proyek
```

> Sesuaikan dengan isi repo kamu. Kalau semua kode ada di satu file `index.html`, tulis itu saja.

---

## 🚀 Cara Menjalankan

1. Clone repo:
   ```bash
   git clone https://github.com/bmldcsr/Viorise.git
   ```
2. Masuk ke folder proyek:
   ```bash
   cd Viorise
   ```
3. Buka `index.html` langsung di browser, atau jalankan server lokal agar lebih aman, misalnya `npx serve` atau ekstensi Live Server di VS Code.

Tidak perlu install apa-apa, database maupun library tambahan.

🔗 **Live demo:** https://bmldcsr.github.io/Viorise/

---

## 📌 Status Proyek

| Fitur | Status |
| --- | --- |
| Tampilan katalog, hero, dan navigasi | ✅ Selesai |
| Pencarian, filter, dan pengurutan | ✅ Selesai |
| Wishlist dan keranjang | ✅ Selesai |
| Checkout dan pesanan ke WhatsApp | ✅ Selesai |
| Look Book, About, FAQ, Syarat & Ketentuan | ✅ Selesai |
| Size chart dan video TikTok | ✅ Selesai |
| Deployment di GitHub Pages | 🌐 Live |
| Pembayaran online (payment gateway) | ⏳ Belum ada |
| Panel admin dan database | ⏳ Belum ada |
| Pelacakan pesanan otomatis | ⏳ Belum ada |

### Rencana pengembangan

- [ ] Panel admin untuk mengelola produk tanpa edit kode
- [ ] Database (misalnya Firebase atau Supabase) agar pesanan tersimpan
- [ ] Integrasi pembayaran online
- [ ] Login akun pembeli dan riwayat pesanan

---

## 📞 Kontak

- WhatsApp: [+62 882-2537-0995](https://wa.me/6288225370995)
- Jam layanan: Senin-Sabtu, 09.00-21.00 WIB
- Pengiriman: setiap hari pukul 16.00 WIB

---

<div align="center">

© 2026 Viorise Store

</div>
