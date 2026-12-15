Dokumentasi Proyek: Viorise Store
Penjelasan proyek yang ditulis supaya gampang dipahami siapa saja, termasuk klien, dosen, dan HRD.
Catatan: Tulisan ini dibuat dari website yang sudah online (https://bmldcsr.github.io/Viorise/), bukan dari kodenya langsung. Bagian bertanda (perkiraan) perlu dicek lagi dengan kode aslinya.
1. Gambaran Umum & Tujuan
Nama web: Viorise Store, dengan tagline "Premium Fashion & Lifestyle".
Apa ini? Viorise Store adalah website toko online buat jualan produk fashion dan gaya hidup, kayak baju, jam tangan, sepatu, aksesoris, sama perangkat audio. Tampilannya dibuat simpel dan minimalis.
Pembayarannya tidak langsung di website. Pembeli tinggal pilih barang, masukin keranjang, lalu pesanannya otomatis terkirim ke WhatsApp admin. Dari situ admin yang cek stok, kasih info pembayaran, dan kirim resi.
Demo: https://bmldcsr.github.io/Viorise/
Masalah yang ingin diatasi:
• Penjual kecil biasanya cuma pakai foto di chat atau media sosial, jadi pembeli susah melihat semua produk di satu tempat.
• Bikin toko online lengkap dengan sistem pembayaran itu mahal dan ribet.
• Pembeli sering ragu soal ukuran, ongkir, dan aturan tukar barang.
Solusinya: semua produk ditaruh di satu website lengkap dengan pencarian, filter, keranjang, panduan ukuran, dan info pengiriman. Pesanan langsung dikirim ke WhatsApp admin, jadi penjual tidak perlu sistem pembayaran yang rumit.
Target pengguna:
• Anak muda dan orang kantoran yang suka fashion simpel dengan harga terjangkau.
• Pembeli yang terbiasa memesan lewat WhatsApp.
• Pemilik toko yang mau katalog online sederhana tanpa bayar server.
2. Fitur Utama (Berdasarkan Peran)
Website ini punya dua peran. Karena tidak ada halaman login atau panel admin, tugas admin dilakukan lewat WhatsApp dan edit kode/data (perkiraan).
A. Pengunjung / Pembeli
Fitur
Penjelasan
Katalog produk
Menampilkan semua produk dalam bentuk kartu
Pencarian
Mencari produk lewat kolom "Cari produk"
Filter
Berdasarkan rentang harga, ukuran/varian, dan ketersediaan (ready stock)
Pengurutan
Unggulan, terbaru, terlama, terlaris, rating tertinggi, harga, dan nama A-Z / Z-A
Wishlist
Buat nyimpen barang yang disuka
Keranjang belanja
Menambah produk dan melihat subtotal
Checkout
Memakai kode voucher dan menghitung ongkir
Pesan via WhatsApp
Pesanan otomatis tersusun menjadi pesan dengan nomor pesanan (contoh: VR-000)
Tanya Admin
Tombol chat WhatsApp mengambang untuk bertanya langsung
Panduan ukuran
Size chart sepatu (EU 39-43) dan pakaian (M, L, XL) biar tidak salah ukuran
Look Book
Buat lihat inspirasi padu padan outfit
Video TikTok
Video yang nunjukin produk waktu dipakai
Halaman informasi
About, FAQ (cara pesan dan retur), Syarat & Ketentuan
Promo
Gratis ongkir min. Rp 500.000, diskon 10% dengan kode VIORISE10
Langganan promo
Kolom email di footer
Tampilan responsif
Nyaman di HP dan laptop, dengan menu samping di mobile
B. Admin / Pemilik Toko
Tugas
Cara
Menerima pesanan
Lewat pesan WhatsApp yang dikirim otomatis dari website
Konfirmasi stok dan pembayaran
Chat langsung dengan pembeli
Mengirim nomor resi
Lewat WhatsApp
Mengelola produk
Mengubah data produk di kode/file data (perkiraan)
3. Alur Kerja Sistem
3.1 Flowchart Proses Pemesanan
[Mulai]
   |
   v
[Buka website Viorise]
   |
   v
[Cari / filter / urutkan produk]
   |
   v
[Pilih produk + ukuran]
   |
   v
[Masukkan ke keranjang]  ----->  [Simpan ke wishlist] (opsional)
   |
   v
[Buka halaman Checkout]
   |
   v
<Punya kode voucher?> -- Ya --> [Masukkan kode, diskon dihitung]
   | Tidak                          |
   v                                v
[Hitung subtotal + ongkir] <--------+
   |
   v
[Sistem membuat nomor pesanan VR-xxx]
   |
   v
[Sistem menyusun pesan pesanan]
   |
   v
[WhatsApp admin terbuka otomatis]
   |
   v
[Pembeli kirim pesan]
   |
   v
[Admin cek stok -> info pembayaran -> kirim resi]
   |
   v
[Selesai]
3.2 DFD Level 0 (Diagram Konteks)
+-----------+   pilih produk, data checkout    +------------------+
|  Pembeli  | -------------------------------> |                  |
|           | <------------------------------- |  Website Viorise |
+-----------+   katalog, total harga,           |                  |
                tautan WhatsApp                 +--------+---------+
                                                         |
                                  pesan pesanan (wa.me)  |
                                                         v
                                                 +---------------+
                                                 |  Admin Toko   |
                                                 |  (WhatsApp)   |
                                                 +---------------+
3.3 DFD Level 1 (Pergerakan Data)
No
Proses
Input
Output
Penyimpanan
1
Tampilkan katalog
Kata kunci, filter, urutan
Daftar produk
Data produk (di kode)
2
Kelola wishlist
Klik tombol hati
Daftar favorit
Penyimpanan browser (perkiraan)
3
Kelola keranjang
Produk, ukuran, jumlah
Isi keranjang, subtotal
Penyimpanan browser (perkiraan)
4
Hitung checkout
Isi keranjang, kode voucher
Diskon, ongkir, total
Sementara di memori
5
Buat pesan WhatsApp
Data pesanan
Tautan wa.me berisi pesan
Tidak disimpan di server
Singkatnya: data bergerak dari input pembeli, diproses oleh JavaScript di browser, lalu dikirim ke WhatsApp admin. Tidak ada server yang menyimpan pesanan, jadi satu-satunya catatan pesanan ada di riwayat chat WhatsApp admin.
4. Rancangan Penyimpanan Data
Website ini ada di GitHub Pages yang hanya bisa menampilkan file statis, jadi tidak memakai database server (MySQL/PHP). Datanya kemungkinan disimpan di frontend (perkiraan):
• Data produk: disimpan sebagai daftar di JavaScript (atau file JSON) di dalam proyek.
• Keranjang dan wishlist: disimpan di localStorage browser pengunjung, jadi tidak hilang waktu halaman di-refresh, tapi hanya berlaku di perangkat yang sama.
• Pesanan: tidak disimpan, cuma diubah jadi teks pesan WhatsApp.
Gambaran Relasi (ERD Logis)
Walaupun tanpa database, hubungan antar datanya tetap bisa digambarkan:
+-----------+ 1       N +-------------+ N       1 +-----------+
| PRODUK    |-----------| ITEM_PESAN  |-----------|  PESANAN  |
+-----------+           +-------------+           +-----------+
      | 1                                               
      | N                                               
+-----------+                                           
| WISHLIST  |                                           
+-----------+                                           
Struktur Data (perkiraan)
Produk
Field
Tipe
Keterangan
id
Number / String
Kode unik produk
nama
String
Nama produk
kategori
String
Fashion, jam, sepatu, aksesoris, audio
harga
Number
Harga dalam rupiah
ukuran
Array of String
Contoh: ["M", "L", "XL"] atau ["39", "40"]
tersedia
Boolean
Status ready stock
rating
Number
Nilai 0-5
terjual
Number
Dipakai untuk urutan "terlaris"
tanggal
String (Date)
Dipakai untuk urutan "terbaru"
gambar
String (URL)
Alamat gambar (Unsplash)
Keranjang (item)
Field
Tipe
Keterangan
produkId
Number / String
Mengacu ke Produk
ukuran
String
Ukuran yang dipilih
jumlah
Number
Banyak barang
Wishlist
Field
Tipe
Keterangan
produkId
Number / String
Daftar ID produk favorit
Pesanan (hanya dalam memori, lalu menjadi pesan WhatsApp)
Field
Tipe
Keterangan
nomorPesanan
String
Format VR-xxx
items
Array
Isi keranjang
subtotal
Number
Total harga produk
voucher
String
Contoh: VIORISE10
ongkir
Number
Gratis jika belanja min. Rp 500.000
total
Number
Total akhir
5. Teknologi & Struktur Folder
Tech Stack
Teknologi
Fungsi
HTML5
Struktur halaman
CSS3
Tampilan dan desain responsif
JavaScript
Katalog, filter, keranjang, wishlist, dan pergantian halaman
Hash routing (#/lookbook, #/faq, dst)
Pindah halaman tanpa reload (single-page)
localStorage
Menyimpan keranjang dan wishlist di browser (perkiraan)
WhatsApp Click-to-Chat (wa.me)
Mengirim pesanan ke admin
TikTok Embed Player
Menampilkan video produk
Unsplash
Sumber gambar
GitHub Pages
Hosting gratis
Struktur Folder (perkiraan)
Viorise/
├── index.html        # Halaman utama dan struktur semua halaman
├── style.css         # Tampilan (jika dipisah)
├── script.js         # Logika aplikasi (jika dipisah)
└── README.md         # Dokumentasi proyek
Sesuaikan dengan isi repo kamu. Kalau semua kode ada di satu file index.html, tulis itu saja.
6. Cara Menjalankan & Status Proyek
Menjalankan di Lokal
1.  Clone repositori: git clone https://github.com/bmldcsr/Viorise.git
2.  Masuk ke folder proyek: cd Viorise
3.  Buka index.html langsung di browser, atau jalankan server lokal agar lebih aman, misalnya npx serve atau ekstensi Live Server di VS Code.
Tidak perlu install apa-apa, database maupun library tambahan.
Live Demo
https://bmldcsr.github.io/Viorise/
Status Proyek
Fitur
Status
Tampilan katalog, hero, dan navigasi
Selesai
Pencarian, filter, dan pengurutan
Selesai
Wishlist dan keranjang
Selesai
Checkout dan pesanan ke WhatsApp
Selesai
Look Book, About, FAQ, Syarat & Ketentuan
Selesai
Size chart dan video TikTok
Selesai
Deployment di GitHub Pages
Live
Pembayaran online (payment gateway)
Belum ada
Panel admin dan database
Belum ada
Pelacakan pesanan otomatis
Belum ada
Pengembangan ke Depan (saran)
• Panel admin untuk mengelola produk tanpa edit kode.
• Database (misalnya Firebase atau Supabase) agar pesanan tersimpan.
• Integrasi pembayaran online.
• Login akun pembeli dan riwayat pesanan.
Kontak
• WhatsApp: +62 882-2537-0995
• Jam layanan: Senin-Sabtu, 09.00-21.00 WIB
• Pengiriman: setiap hari pukul 16.00 WIB
© 2026 Viorise Store
