/**
 * ============================================================================
 * PUSAT DATA & KONFIGURASI VIORISE STORE (products.js)
 * Ubah data produk, nomor WhatsApp, kode voucher, dan tarif ongkir di sini.
 * ============================================================================
 */

const STORE_CONFIG = {
    namaToko: "Viorise Store",
    whatsappAdmin: "6288225370995",
    gratisOngkirMin: 500000, // Gratis ongkir jika subtotal >= Rp 500.000
    itemPerHalaman: 8
};

// Daftar Kode Voucher Aktif
const VOUCHERS = {
    "VIORISE10": {
        tipe: "persen", // "persen" atau "nominal"
        nilai: 10,
        minBelanja: 100000,
        deskripsi: "Diskon 10% untuk semua produk"
    },
    "ONGKIRHEMAT": {
        tipe: "nominal",
        nilai: 10000,
        minBelanja: 150000,
        deskripsi: "Potongan langsung Rp 10.000"
    }
};

// Tabel Tarif Ongkir Berdasarkan Wilayah & Kurir (dalam Rupiah)
const TARIF_ONGKIR = {
    "Jawa Tengah & DIY": {
        "J&T Express": 12000,
        "JNE Reguler": 11000,
        "SiCepat Reguler": 11000
    },
    "Jabodetabek & Jawa Barat": {
        "J&T Express": 16000,
        "JNE Reguler": 15000,
        "SiCepat Reguler": 15000
    },
    "Jawa Timur & Bali": {
        "J&T Express": 18000,
        "JNE Reguler": 17000,
        "SiCepat Reguler": 17000
    },
    "Sumatera": {
        "J&T Express": 28000,
        "JNE Reguler": 27000,
        "SiCepat Reguler": 26000
    },
    "Kalimantan & Sulawesi": {
        "J&T Express": 36000,
        "JNE Reguler": 35000,
        "SiCepat Reguler": 34000
    },
    "Papua, Maluku & Nusa Tenggara": {
        "J&T Express": 48000,
        "JNE Reguler": 46000,
        "SiCepat Reguler": 45000
    }
};

// Katalog 16 Produk Viorise Store
const PRODUCTS_DATA = [
    {
        id: "p1",
        nama: "Viorise Minimalist Watch",
        harga: 349000,
        hargaCoret: 420000,
        kategori: "Jam Tangan",
        gambar: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Jam tangan analog minimalis dengan dial bersih, kaca mineral tahan gores, dan strap kulit sintetis lembut. Cocok dipadukan dengan outfit kasual maupun semi-formal.",
        spesifikasi: [
            "Diameter casing: 40 mm",
            "Ketahanan air: 3 ATM (tahan percikan & hujan ringan)",
            "Mesin: Japanese Quartz Movement",
            "Garansi mesin: 6 bulan"
        ],
        varian: [
            { nama: "Silver Black", stok: 7 },
            { nama: "Rose Gold", stok: 3 },
            { nama: "Full Black", stok: 0 }
        ],
        rating: 4.9,
        jumlahUlasan: 128,
        terjual: 340,
        tanggalRilis: "2026-11-15",
        badge: "Best Seller",
        tag: "sale",
        unggulan: true
    },
    {
        id: "p2",
        nama: "Aero Comfort Sneakers",
        harga: 529000,
        hargaCoret: 650000,
        kategori: "Sepatu",
        gambar: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Sneakers harian super ringan dengan bantalan insole memory foam dan upper mesh breathable yang menjaga kaki tetap sejuk seharian.",
        spesifikasi: [
            "Upper: Breathable Knit Mesh & Synthetic Suede",
            "Outsole: Phylon ringan anti-slip",
            "Berat: ±260 gram per sepatu"
        ],
        varian: [
            { nama: "39", stok: 4 },
            { nama: "40", stok: 8 },
            { nama: "41", stok: 6 },
            { nama: "42", stok: 2 },
            { nama: "43", stok: 0 }
        ],
        rating: 4.8,
        jumlahUlasan: 94,
        terjual: 215,
        tanggalRilis: "2026-12-01",
        badge: "New",
        tag: "new",
        unggulan: true
    },
    {
        id: "p3",
        nama: "Urban Sun Glasses UV400",
        harga: 185000,
        hargaCoret: null,
        kategori: "Aksesoris",
        gambar: [
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Kacamata hitam frame asetat ringan dengan perlindungan penuh UV400 untuk aktivitas luar ruangan dan berkendara di siang terik.",
        spesifikasi: [
            "Material frame: Cellulose Acetate",
            "Lensa: Polarized UV400 Protection",
            "Kelengkapan: Hardcase eksklusif & lap microfiber"
        ],
        varian: [
            { nama: "Classic Black", stok: 12 },
            { nama: "Tortoise", stok: 4 }
        ],
        rating: 4.7,
        jumlahUlasan: 61,
        terjual: 180,
        tanggalRilis: "2026-10-10",
        badge: "Favorit",
        tag: null,
        unggulan: true
    },
    {
        id: "p4",
        nama: "Viorise Studio Wireless ANC",
        harga: 799000,
        hargaCoret: 950000,
        kategori: "Audio",
        gambar: [
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Headphone over-ear nirkabel dengan fitur Active Noise Cancelling, bass dalam yang jernih, dan baterai hingga 32 jam pemakaian nonstop.",
        spesifikasi: [
            "Konektivitas: Bluetooth 5.3 + Kabel AUX 3.5mm",
            "Kapasitas baterai: 32 jam (pengisian USB-C)",
            "Ear-cushion: Protein leather super lembut"
        ],
        varian: [
            { nama: "Matte Black", stok: 5 },
            { nama: "Off White", stok: 2 }
        ],
        rating: 4.9,
        jumlahUlasan: 83,
        terjual: 142,
        tanggalRilis: "2026-11-28",
        badge: "Sale",
        tag: "sale",
        unggulan: true
    },
    {
        id: "p5",
        nama: "Oversized Heavyweight Boxy Tee",
        harga: 169000,
        hargaCoret: 210000,
        kategori: "Fashion",
        gambar: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Kaos potongan boxy oversized menggunakan bahan Cotton Combed 20s tebal yang jatuh rapi, tidak menerawang, dan adem dipakai.",
        spesifikasi: [
            "Bahan: 100% Cotton Combed 20s (230 gsm)",
            "Kerah: Rib tebal 2.5 cm anti melar",
            "Potongan: Modern Boxy Fit"
        ],
        varian: [
            { nama: "M", stok: 10 },
            { nama: "L", stok: 14 },
            { nama: "XL", stok: 3 }
        ],
        rating: 4.8,
        jumlahUlasan: 156,
        terjual: 490,
        tanggalRilis: "2026-09-20",
        badge: "Terlaris",
        tag: "sale",
        unggulan: true
    },
    {
        id: "p6",
        nama: "Viorise Utility Coach Jacket",
        harga: 389000,
        hargaCoret: null,
        kategori: "Fashion",
        gambar: [
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Jaket coach tahan angin dengan lapisan dalam puring katun lembut, kancing snap metal matte, dan saku tersembunyi di bagian dalam.",
        spesifikasi: [
            "Outer: Taslan Water-Repellent",
            "Inner: Soft Cotton Lining",
            "Fitur: Tali serut bagian bawah & saku dalam"
        ],
        varian: [
            { nama: "M", stok: 6 },
            { nama: "L", stok: 4 },
            { nama: "XL", stok: 5 }
        ],
        rating: 4.9,
        jumlahUlasan: 74,
        terjual: 165,
        tanggalRilis: "2026-12-05",
        badge: "Collab",
        tag: "collab",
        unggulan: true
    },
    {
        id: "p7",
        nama: "Chrono Steel Link Watch",
        harga: 589000,
        hargaCoret: 699000,
        kategori: "Jam Tangan",
        gambar: [
            "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Jam tangan rantai stainless steel 316L solid dengan tampilan kronograf elegan dan penunjuk tanggal aktif.",
        spesifikasi: [
            "Material: 316L Stainless Steel",
            "Diameter: 42 mm",
            "Ketahanan air: 5 ATM"
        ],
        varian: [
            { nama: "Silver", stok: 4 },
            { nama: "Gunmetal", stok: 2 }
        ],
        rating: 4.9,
        jumlahUlasan: 52,
        terjual: 98,
        tanggalRilis: "2026-11-02",
        badge: "Premium",
        tag: "sale",
        unggulan: false
    },
    {
        id: "p8",
        nama: "Monochrome Canvas Low Sneakers",
        harga: 319000,
        hargaCoret: null,
        kategori: "Sepatu",
        gambar: [
            "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Sepatu kanvas klasik 12 oz dengan konstruksi vulkanisir kokoh dan foxing karet off-white bergaya retro modern.",
        spesifikasi: [
            "Upper: Heavy Canvas 12 oz",
            "Konstruksi: Vulcanized Rubber",
            "Insole: Removable Cup Insole"
        ],
        varian: [
            { nama: "39", stok: 5 },
            { nama: "40", stok: 7 },
            { nama: "41", stok: 3 },
            { nama: "42", stok: 6 }
        ],
        rating: 4.7,
        jumlahUlasan: 88,
        terjual: 260,
        tanggalRilis: "2026-08-18",
        badge: "Classic",
        tag: null,
        unggulan: false
    },
    {
        id: "p9",
        nama: "Viorise Crossbody Sling Bag",
        harga: 229000,
        hargaCoret: 279000,
        kategori: "Aksesoris",
        gambar: [
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Tas selempang ringkas berbahan Cordura anti air dengan kompartemen khusus smartphone, dompet, powerbank, dan gantungan kunci.",
        spesifikasi: [
            "Material: Cordura Nylon Water-Resistant",
            "Resleting: YKK Waterproof Zipper",
            "Dimensi: 24 x 15 x 7 cm"
        ],
        varian: [
            { nama: "Jet Black", stok: 9 },
            { nama: "Olive Grey", stok: 4 }
        ],
        rating: 4.8,
        jumlahUlasan: 112,
        terjual: 310,
        tanggalRilis: "2026-10-25",
        badge: "Best Seller",
        tag: "sale",
        unggulan: true
    },
    {
        id: "p10",
        nama: "Viorise Pods Pro TWS",
        harga: 369000,
        hargaCoret: 449000,
        kategori: "Audio",
        gambar: [
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Earbuds nirkabel ringkas dengan kontrol sentuh responsif, latensi rendah untuk gaming/video, dan charging case saku.",
        spesifikasi: [
            "Bluetooth: v5.3 Low Latency",
            "Total Playtime: 24 jam dengan case",
            "Tahan keringat: Sertifikasi IPX5"
        ],
        varian: [
            { nama: "Obsidian Black", stok: 11 },
            { nama: "Pearl White", stok: 6 }
        ],
        rating: 4.6,
        jumlahUlasan: 67,
        terjual: 195,
        tanggalRilis: "2026-11-10",
        badge: "New",
        tag: "new",
        unggulan: false
    },
    {
        id: "p11",
        nama: "Pleated Relaxed Ankle Pants",
        harga: 279000,
        hargaCoret: null,
        kategori: "Fashion",
        gambar: [
            "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Celana panjang potongan relaxed ankle dengan detail lipit depan dan pinggang belakang elastis untuk kenyamanan ekstra.",
        spesifikasi: [
            "Bahan: Semi-Wool Polyester Premium",
            "Pinggang: Kancing depan + karet belakang",
            "Panjang: Ankle cut"
        ],
        varian: [
            { nama: "M", stok: 5 },
            { nama: "L", stok: 8 },
            { nama: "XL", stok: 4 }
        ],
        rating: 4.8,
        jumlahUlasan: 49,
        terjual: 130,
        tanggalRilis: "2026-12-08",
        badge: "New",
        tag: "new",
        unggulan: false
    },
    {
        id: "p12",
        nama: "Minimalist Cardholder & Wallet",
        harga: 139000,
        hargaCoret: 175000,
        kategori: "Aksesoris",
        gambar: [
            "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1606503825008-909a67e63c3d?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Dompet kartu ramping berbahan microfiber leather dengan perlindungan RFID blocking agar kartu perbankan aman dari pemindaian liar.",
        spesifikasi: [
            "Kapasitas: 6 slot kartu + 1 slot uang lipat",
            "Fitur: RFID Protection Layer",
            "Ketebalan: Hanya 0.8 cm"
        ],
        varian: [
            { nama: "Black", stok: 15 },
            { nama: "Dark Espresso", stok: 7 }
        ],
        rating: 4.9,
        jumlahUlasan: 140,
        terjual: 420,
        tanggalRilis: "2026-07-12",
        badge: "Hemat",
        tag: "sale",
        unggulan: false
    },
    {
        id: "p13",
        nama: "Square Retro Leather Watch",
        harga: 399000,
        hargaCoret: null,
        kategori: "Jam Tangan",
        gambar: [
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Jam tangan dial kotak bergaya vintage klasik dengan indeks angka Romawi minimalis dan strap kulit tekstur buaya.",
        spesifikasi: [
            "Dimensi casing: 32 x 38 mm",
            "Ketebalan casing: 7.5 mm (ultra tipis)",
            "Ketahanan air: 3 ATM"
        ],
        varian: [
            { nama: "Gold Brown", stok: 3 },
            { nama: "Silver Black", stok: 5 }
        ],
        rating: 4.8,
        jumlahUlasan: 38,
        terjual: 87,
        tanggalRilis: "2026-11-22",
        badge: "Collab",
        tag: "collab",
        unggulan: false
    },
    {
        id: "p14",
        nama: "Chunky Runner Street Shoes",
        harga: 619000,
        hargaCoret: 740000,
        kategori: "Sepatu",
        gambar: [
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Sepatu siluet chunky dad-shoes modern dengan kombinasi panel suede sintetis, mesh reflektif, dan sol tebal empuk.",
        spesifikasi: [
            "Tinggi sol: 4.2 cm",
            "Material: Suede Sintetis & Reflective Mesh",
            "Tali sepatu: Oval lace premium"
        ],
        varian: [
            { nama: "40", stok: 3 },
            { nama: "41", stok: 4 },
            { nama: "42", stok: 2 },
            { nama: "43", stok: 1 }
        ],
        rating: 4.9,
        jumlahUlasan: 64,
        terjual: 118,
        tanggalRilis: "2026-12-10",
        badge: "Limited",
        tag: "new",
        unggulan: true
    },
    {
        id: "p15",
        nama: "Corduroy Structured Dad Cap",
        harga: 129000,
        hargaCoret: null,
        kategori: "Aksesoris",
        gambar: [
            "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Topi baseball bahan corduroy lembut dengan bordir logo minimalis Viorise di bagian depan dan pengatur ukuran gesper kuningan.",
        spesifikasi: [
            "Bahan: 100% Cotton Corduroy",
            "Ukuran: All size (lingkar kepala 54–60 cm)",
            "Pengait: Brass buckle adjustable"
        ],
        varian: [
            { nama: "Charcoal", stok: 10 },
            { nama: "Sand Beige", stok: 6 }
        ],
        rating: 4.7,
        jumlahUlasan: 55,
        terjual: 205,
        tanggalRilis: "2026-09-05",
        badge: "Casual",
        tag: null,
        unggulan: false
    },
    {
        id: "p16",
        nama: "Viorise Mini Portable Speaker",
        harga: 289000,
        hargaCoret: 350000,
        kategori: "Audio",
        gambar: [
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80"
        ],
        deskripsi: "Speaker Bluetooth saku bertenaga 10W dengan suara 360 derajat, bodi berlapis kain akustik, dan sertifikasi tahan percikan air IPX6.",
        spesifikasi: [
            "Output daya: 10W HD Sound",
            "Baterai: 12 jam pemutaran musik",
            "Fitur: Dual-pairing TWS Mode"
        ],
        varian: [
            { nama: "Space Grey", stok: 0 },
            { nama: "Midnight Black", stok: 0 }
        ],
        rating: 4.8,
        jumlahUlasan: 41,
        terjual: 110,
        tanggalRilis: "2026-08-30",
        badge: "Sold Out",
        tag: "sale",
        unggulan: false
    }
];

// Data Galeri Look Book
const LOOKBOOK_DATA = [
    {
        id: "lb1",
        gambar: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80",
        judul: "Monochrome Street Style",
        deskripsi: "Paduan Oversized Heavyweight Boxy Tee dengan aksesoris minimalis Viorise."
    },
    {
        id: "lb2",
        gambar: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80",
        judul: "Urban Evening Layering",
        deskripsi: "Tampilan rapi dengan Viorise Utility Coach Jacket untuk aktivitas sore hingga malam."
    },
    {
        id: "lb3",
        gambar: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&auto=format&fit=crop&q=80",
        judul: "Weekend Minimalist",
        deskripsi: "Kenyamanan maksimal dengan Aero Comfort Sneakers dan Crossbody Sling Bag."
    },
    {
        id: "lb4",
        gambar: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80",
        judul: "City Walk Essentials",
        deskripsi: "Detail kacamata UV400 dan jam tangan dial bersih yang menyempurnakan siluet."
    },
    {
        id: "lb5",
        gambar: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80",
        judul: "Smart Casual Office",
        deskripsi: "Pleated Relaxed Ankle Pants dipadukan dengan Chrono Steel Link Watch."
    },
    {
        id: "lb6",
        gambar: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&auto=format&fit=crop&q=80",
        judul: "Daily Audio & Motion",
        deskripsi: "Menemani mobilitas harian bersama Viorise Studio Wireless ANC."
    }
];

// Data FAQ
const FAQ_DATA = [
    {
        tanya: "Bagaimana cara memesan produk di Viorise Store?",
        jawab: "Pilih produk dan varian/ukuran yang kamu inginkan, klik 'Tambah ke Keranjang' atau 'Beli Langsung via WhatsApp'. Pada halaman Checkout, isi nama, nomor WA, wilayah tujuan, dan alamat lengkap, lalu klik 'Kirim Pesanan via WhatsApp' untuk terhubung langsung dengan admin kami."
    },
    {
        tanya: "Berapa lama estimasi pengiriman dan apakah ada gratis ongkir?",
        jawab: "Pesanan yang dibayar sebelum pukul 15.00 WIB dikirim pada hari yang sama. Estimasi tiba 1–3 hari kerja untuk area Pulau Jawa dan 3–6 hari kerja untuk luar Pulau Jawa. Belanja minimal Rp 500.000 otomatis mendapatkan GRATIS ONGKIR ke seluruh Indonesia."
    },
    {
        tanya: "Bagaimana ketentuan penukaran ukuran atau pengembalian barang?",
        jawab: "Kami memberikan garansi tukar ukuran maupun penggantian produk baru jika terdapat cacat produksi maksimal 3 hari setelah paket diterima. Pastikan kamu merekam video unboxing dari awal paket masih tersegel hingga produk diperiksa."
    },
    {
        tanya: "Metode pembayaran apa saja yang tersedia?",
        jawab: "Pembayaran dapat dilakukan melalui Transfer Bank (BCA, BRI, Mandiri), QRIS (mendukung semua e-wallet & mobile banking), serta COD untuk wilayah tertentu setelah konfirmasi dengan admin di WhatsApp."
    }
];
