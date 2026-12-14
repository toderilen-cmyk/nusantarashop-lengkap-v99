// data.js - Menyimpan data toko, 33 produk pakaian asli, dan metode pembayaran

const DATA_TOKO = {
  biayaPengiriman: 20000,
  biayaLayanan: 2500,

  // Daftar metode pembayaran
  metodePembayaran: [
    {
      id: "cod",
      nama: "COD (Bayar di Tempat)",
      deskripsi: "Bayar tunai ke kurir saat pesanan tiba",
      daftarKurir: ["Kurir Toko", "J&T Express", "SiCepat"]
    },
    {
      id: "transfer",
      nama: "Transfer Bank",
      deskripsi: "BCA, Mandiri, BNI, BRI",
      daftarBank: ["BCA", "Mandiri", "BNI", "BRI"]
    },
    {
      id: "ewallet",
      nama: "E-Wallet (DANA/GoPay)",
      deskripsi: "DANA, GoPay, OVO, ShopeePay",
      daftarWallet: ["DANA", "GoPay", "OVO", "ShopeePay"]
    },
    {
      id: "tunai",
      nama: "Tunai",
      deskripsi: "Bayar langsung di kasir / ambil di toko",
      catatan: "Pembayaran tunai dilakukan saat konfirmasi/pengambilan di toko."
    }
  ]
};

const defaultData = {
  kemeja: [
    {
      id: 101,
      kode: "KMJ-001",
      nama: "Kemeja Hitam Tekstur Lengan Panjang Eksklusif",
      ukuran: "L",
      bahan: "Katun Tekstur • Hitam",
      harga: 185000,
      stok: 15,
      gambar: "kemeja_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#1e293b",
      icon: "fa-shirt",
      rating: "4.9",
      terjual: 64
    },
    {
      id: 102,
      kode: "KMJ-002",
      nama: "Kemeja Abu Formal Slimfit Kantor Pria",
      ukuran: "L",
      bahan: "Katun Oxford • Abu-Abu",
      harga: 165000,
      stok: 18,
      gambar: "kemeja_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#475569",
      icon: "fa-shirt",
      rating: "4.8",
      terjual: 52
    },
    {
      id: 103,
      kode: "KMJ-003",
      nama: "Kemeja Hitam Kombinasi List Batik Lengan Pendek",
      ukuran: "M",
      bahan: "Katun & Batik • Hitam",
      harga: 155000,
      stok: 12,
      gambar: "kemeja_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#0f172a",
      icon: "fa-shirt",
      rating: "4.9",
      terjual: 41
    },
    {
      id: 104,
      kode: "KMJ-004",
      nama: "Kemeja Two-Tone Putih Lengan Hitam Korean Style",
      ukuran: "L",
      bahan: "Katun Poplin • Putih & Hitam",
      harga: 175000,
      stok: 14,
      gambar: "kemeja_4.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#334155",
      icon: "fa-shirt",
      rating: "4.9",
      terjual: 73
    },
    {
      id: 105,
      kode: "KMJ-005",
      nama: "Kemeja Polos Hitam Formal Lengan Panjang",
      ukuran: "XL",
      bahan: "Katun Halus • Hitam",
      harga: 160000,
      stok: 20,
      gambar: "kemeja_5.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#111827",
      icon: "fa-shirt",
      rating: "4.8",
      terjual: 88
    }
  ],

  kaos: [
    {
      id: 201,
      kode: "KOS-001",
      nama: "Kaos Polos Putih Cotton Combed 30s Premium",
      ukuran: "L",
      bahan: "Cotton Combed 30s • Putih",
      harga: 75000,
      stok: 30,
      gambar: "kaos_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#64748b",
      icon: "fa-tshirt",
      rating: "4.9",
      terjual: 140
    },
    {
      id: 202,
      kode: "KOS-002",
      nama: "Kaos Polos Hitam Finest Garment Adem",
      ukuran: "L",
      bahan: "Cotton Combed • Hitam",
      harga: 80000,
      stok: 28,
      gambar: "kaos_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#111827",
      icon: "fa-tshirt",
      rating: "4.9",
      terjual: 165
    },
    {
      id: 203,
      kode: "KOS-003",
      nama: "Kaos Distro Streetwear Japan Typography Hitam",
      ukuran: "XL",
      bahan: "Cotton 24s • Hitam",
      harga: 115000,
      stok: 16,
      gambar: "kaos_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#ea580c",
      icon: "fa-tshirt",
      rating: "4.9",
      terjual: 94
    },
    {
      id: 204,
      kode: "KOS-004",
      nama: "Kaos Distro Samurai Crow Graphic Oversize",
      ukuran: "Oversize",
      bahan: "Cotton 24s • Hitam",
      harga: 125000,
      stok: 15,
      gambar: "kaos_4.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#dc2626",
      icon: "fa-tshirt",
      rating: "5.0",
      terjual: 112
    }
  ],

  celana: [
    {
      id: 301,
      kode: "CLN-001",
      nama: "Celana Cargo Panjang Tactical Hitam",
      ukuran: "32",
      bahan: "Ripstop / Twill • Hitam",
      harga: 235000,
      stok: 14,
      gambar: "celana_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#1f2937",
      icon: "fa-socks",
      rating: "4.9",
      terjual: 79
    },
    {
      id: 302,
      kode: "CLN-002",
      nama: "Celana Ankle Pants Tali Serut Casual Hitam",
      ukuran: "L",
      bahan: "Katun Stretch • Hitam",
      harga: 165000,
      stok: 19,
      gambar: "celana_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#374151",
      icon: "fa-socks",
      rating: "4.8",
      terjual: 61
    },
    {
      id: 303,
      kode: "CLN-003",
      nama: "Celana Chino Slimfit Panjang Abu Tua",
      ukuran: "31",
      bahan: "Katun Twill Stretch • Abu Tua",
      harga: 195000,
      stok: 17,
      gambar: "celana_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#4b5563",
      icon: "fa-socks",
      rating: "4.9",
      terjual: 83
    },
    {
      id: 304,
      kode: "CLN-004",
      nama: "Celana Jeans Denim Ripped Blue Wash",
      ukuran: "32",
      bahan: "Denim Stretch • Blue Wash",
      harga: 255000,
      stok: 11,
      gambar: "celana_4.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#1d4ed8",
      icon: "fa-socks",
      rating: "4.9",
      terjual: 57
    }
  ],

  jaket: [
    {
      id: 401,
      kode: "JKT-001",
      nama: "Jaket Gunung Outdoor Waterproof Biru Navy",
      ukuran: "L",
      bahan: "Waterproof Shell • Biru Navy",
      harga: 365000,
      stok: 10,
      gambar: "jaket_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#1e3a8a",
      icon: "fa-vest",
      rating: "5.0",
      terjual: 48
    },
    {
      id: 402,
      kode: "JKT-002",
      nama: "Jaket Touring Protector Tactical Abu-Abu",
      ukuran: "XL",
      bahan: "Cordura / Polyester • Abu-Abu",
      harga: 420000,
      stok: 8,
      gambar: "jaket_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#4b5563",
      icon: "fa-vest",
      rating: "4.9",
      terjual: 36
    },
    {
      id: 403,
      kode: "JKT-003",
      nama: "Jaket Bomber Merah Maroon Anti Angin",
      ukuran: "L",
      bahan: "Parasut Taslan • Merah Maroon",
      harga: 245000,
      stok: 15,
      gambar: "jaket_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#881337",
      icon: "fa-vest",
      rating: "4.9",
      terjual: 69
    },
    {
      id: 404,
      kode: "JKT-004",
      nama: "Jaket Windbreaker Casual Abu Muda List Hitam",
      ukuran: "L",
      bahan: "Windbreaker • Abu Muda & Hitam",
      harga: 225000,
      stok: 13,
      gambar: "jaket_4.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#334155",
      icon: "fa-vest",
      rating: "4.8",
      terjual: 54
    }
  ],

  dress: [
    {
      id: 501,
      kode: "DRS-001",
      nama: "Midi Dress Square Neck Elegan Merah Maroon",
      ukuran: "M",
      bahan: "Katun / Scuba • Merah Maroon",
      harga: 235000,
      stok: 12,
      gambar: "dress_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#9f1239",
      icon: "fa-female",
      rating: "5.0",
      terjual: 67
    },
    {
      id: 502,
      kode: "DRS-002",
      nama: "Midi Dress Wrap Tali Pinggang Dusty Blue",
      ukuran: "M",
      bahan: "Crepe / Linen • Dusty Blue",
      harga: 215000,
      stok: 14,
      gambar: "dress_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#3b82f6",
      icon: "fa-female",
      rating: "4.9",
      terjual: 59
    },
    {
      id: 503,
      kode: "DRS-003",
      nama: "Dress Asimetris Kombinasi Motif Etnik Maroon",
      ukuran: "L",
      bahan: "Kombinasi Motif • Maroon",
      harga: 220000,
      stok: 10,
      gambar: "dress_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#be123c",
      icon: "fa-female",
      rating: "4.8",
      terjual: 44
    },
    {
      id: 504,
      kode: "DRS-004",
      nama: "Maxi Dress Pesta Brokat Off-Shoulder Navy",
      ukuran: "M",
      bahan: "Brokat & Tile • Navy",
      harga: 325000,
      stok: 9,
      gambar: "dress_4.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#172554",
      icon: "fa-female",
      rating: "5.0",
      terjual: 38
    }
  ],

  rok: [
    {
      id: 601,
      kode: "ROK-001",
      nama: "Rok Midi Cargo Saku Depan Coklat Tua",
      ukuran: "All Size",
      bahan: "Twill Cargo • Coklat Tua",
      harga: 145000,
      stok: 16,
      gambar: "rok_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#78350f",
      icon: "fa-person-dress",
      rating: "4.8",
      terjual: 53
    },
    {
      id: 602,
      kode: "ROK-002",
      nama: "Rok Panjang Kombinasi Plisket Kotak Navy",
      ukuran: "All Size",
      bahan: "Plisket & Tartan • Navy",
      harga: 175000,
      stok: 13,
      gambar: "rok_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#1e3a8a",
      icon: "fa-person-dress",
      rating: "4.9",
      terjual: 62
    },
    {
      id: 603,
      kode: "ROK-003",
      nama: "Rok Kerja A-Line Lipit Depan Abu-Abu",
      ukuran: "L",
      bahan: "Gabardin / Wollpeach • Abu-Abu",
      harga: 135000,
      stok: 20,
      gambar: "rok_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#4b5563",
      icon: "fa-person-dress",
      rating: "4.8",
      terjual: 71
    }
  ],

  sweater: [
    {
      id: 701,
      kode: "SWT-001",
      nama: "Sweater Crewneck Polos Hitam Fleece Tebal",
      ukuran: "L",
      bahan: "Cotton Fleece Tebal • Hitam",
      harga: 155000,
      stok: 18,
      gambar: "sweater_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#111827",
      icon: "fa-mitten",
      rating: "4.9",
      terjual: 91
    },
    {
      id: 702,
      kode: "SWT-002",
      nama: "Sweater Rajut Oversize Knit Putih Bersih",
      ukuran: "Oversize",
      bahan: "Rajut Knit • Putih",
      harga: 175000,
      stok: 15,
      gambar: "sweater_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#64748b",
      icon: "fa-mitten",
      rating: "4.9",
      terjual: 76
    },
    {
      id: 703,
      kode: "SWT-003",
      nama: "Sweater Impor Motif Doing My Best Hitam",
      ukuran: "Oversize",
      bahan: "Fleece Impor • Hitam",
      harga: 165000,
      stok: 12,
      gambar: "sweater_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#059669",
      icon: "fa-mitten",
      rating: "4.8",
      terjual: 49
    },
    {
      id: 704,
      kode: "SWT-004",
      nama: "Jaket Hoodie Fleece Unicorn Pink Pastel",
      ukuran: "M",
      bahan: "Fleece Lembut • Pink Pastel",
      harga: 185000,
      stok: 14,
      gambar: "sweater_4.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#ec4899",
      icon: "fa-mitten",
      rating: "5.0",
      terjual: 66
    }
  ],

  batik: [
    {
      id: 801,
      kode: "BTK-001",
      nama: "Setelan Kebaya Batik Modern Sabre Merah",
      ukuran: "M",
      bahan: "Batik & Brokat • Merah",
      harga: 385000,
      stok: 8,
      gambar: "batik_1.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#b91c1c",
      icon: "fa-crown",
      rating: "5.0",
      terjual: 34
    },
    {
      id: 802,
      kode: "BTK-002",
      nama: "Kemeja Batik Pria Motif Klasik Sogan",
      ukuran: "L",
      bahan: "Katun Batik • Sogan",
      harga: 225000,
      stok: 15,
      gambar: "batik_2.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#92400e",
      icon: "fa-crown",
      rating: "4.9",
      terjual: 58
    },
    {
      id: 803,
      kode: "BTK-003",
      nama: "Kemeja Batik Lengan Panjang Motif Navy",
      ukuran: "L",
      bahan: "Katun Batik • Navy",
      harga: 245000,
      stok: 12,
      gambar: "batik_3.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#1e3a8a",
      icon: "fa-crown",
      rating: "4.9",
      terjual: 47
    },
    {
      id: 804,
      kode: "BTK-004",
      nama: "Blouse Kebaya Bordir Bunga Hitam Elegan",
      ukuran: "M",
      bahan: "Bordir & Batik • Hitam",
      harga: 210000,
      stok: 11,
      gambar: "batik_4.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#0f766e",
      icon: "fa-crown",
      rating: "4.9",
      terjual: 42
    },
    {
      id: 805,
      kode: "BTK-005",
      nama: "Rok Lilit Duyung Batik Songket Hitam",
      ukuran: "All Size",
      bahan: "Batik Songket • Hitam",
      harga: 165000,
      stok: 16,
      gambar: "batik_5.jpg",
      warnaBg: "#f8fafc",
      warnaIcon: "#78350f",
      icon: "fa-crown",
      rating: "4.8",
      terjual: 55
    }
  ],

  pelanggan: [],
  transaksi: []
};