import type { MenuCategory, StoreDatabase } from "@/types";

export const MENU_CATEGORIES: MenuCategory[] = [
  "Kopi & Signature",
  "Freeze & Non-Kopi",
  "Makanan Utama",
  "Light Bites",
];

export const LANDING_NAV_LINKS = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Ruang & Villa", href: "/#ruang" },
  { label: "Menu", href: "/menu" },
  { label: "Villa & Event", href: "/events" },
  { label: "Lokasi", href: "/#lokasi" },
];

export const ABOUT_PILLARS = [
  { label: "Jam Operasional", value: "08.00 - 00.00 WIB" },
  { label: "Area Kerja", value: "Indoor WFC Tenang" },
  { label: "Halaman", value: "Taman Outdoor Asri" },
  { label: "Penginapan", value: "Kalatemu Villa" },
];

export const KALATEMU_SPACES = [
  {
    id: "indoor-wfc",
    number: "01",
    title: "Area Indoor WFC",
    subtitle: "Ruang Kerja & Nugas",
    capacity: "Meja kayu & stop kontak",
    bestTime: "08.00 - 17.00 WIB",
    description:
      "Ruang dalam berdesain modern minimalis dengan unsur kayu hangat dan musik latar pelan. Dirancang agar mahasiswa maupun pekerja bisa fokus seharian tanpa terburu-buru.",
    image: "/images/kalatemu/hero-kalatemu.jpg",
  },
  {
    id: "taman-outdoor",
    number: "02",
    title: "Taman Outdoor",
    subtitle: "Halaman Hijau Cibiru",
    capacity: "Area terbuka berangin",
    bestTime: "16.00 - 22.00 WIB",
    description:
      "Dikelilingi tanaman hijau dan pepohonan yang asri, area outdoor menjadi sudut favorit menjelang senja saat udara Bandung Timur mulai sejuk.",
    image: "/images/kalatemu/hero-kalatemu.jpg",
  },
  {
    id: "teras-malam",
    number: "03",
    title: "Teras Senja & Malam",
    subtitle: "Buka Hingga Tengah Malam",
    capacity: "Obrolan santai grup",
    bestTime: "19.00 - 00.00 WIB",
    description:
      "Lampu hangat menyala hingga pukul 00.00 WIB, menghadirkan ruang jeda yang tenang untuk berbincang lepas bersama teman setelah aktivitas harian.",
    image: "/images/kalatemu/signature-kopi-kala.jpg",
  },
  {
    id: "kalatemu-villa",
    number: "04",
    title: "Kalatemu Villa",
    subtitle: "Staycation Privat",
    capacity: "Terintegrasi dengan kedai",
    bestTime: "Check-in akhir pekan & keluarga",
    description:
      "Penginapan privat di dalam kawasan Kalatemu untuk rehat sejenak bersama keluarga atau kerabat tanpa perlu pergi jauh dari Kota Bandung.",
    image: "/images/kalatemu/hero-kalatemu.jpg",
  },
];

export const VILLA_GATHERING_PROGRAMS = [
  {
    id: "staycation-villa",
    tag: "Staycation",
    schedule: "Tersedia Harian & Akhir Pekan",
    title: "Kalatemu Villa",
    summary:
      "Menginap tenang di lingkungan hijau Pasirbiru, Cibiru dengan akses langsung ke kedai kopi dari pagi hingga tengah malam.",
    image: "/images/kalatemu/hero-kalatemu.jpg",
  },
  {
    id: "wfc-komunitas",
    tag: "WFC & Diskusi",
    schedule: "Setiap Hari · 08.00 - 18.00 WIB",
    title: "Sesi Kerja & Komunitas",
    summary:
      "Reservasi meja panjang indoor untuk rapat tim kecil, diskusi kampus, atau sesi kerja bersama dengan paket kopi susu pilihan.",
    image: "/images/kalatemu/signature-kopi-kala.jpg",
  },
  {
    id: "intimate-gathering",
    tag: "Private Event",
    schedule: "Sesuai Permintaan · Sore & Malam",
    title: "Intimate Gathering & Arisan",
    summary:
      "Gunakan area taman outdoor atau semi-privat untuk kumpul keluarga, perayaan kecil, dan temu kangen dalam suasana #PulangBahagia.",
    image: "/images/kalatemu/hero-kalatemu.jpg",
  },
];

export const KPB_GROUP_UNITS = [
  "Kalatemu Coffee",
  "Kalatemu Villa",
  "Cupable",
  "Ground Up Creative",
];

export const INITIAL_STORE_DATA: StoreDatabase = {
  store: {
    name: "Kalatemu Coffee & Villa",
    tagline: "Menciptakan lebih banyak alasan bagi orang untuk pulang bahagia.",
    groupName: "Kita Pulang Bahagia Group",
    address:
      "Jl. Manisi Kp. Jati No.1, RT.005/RW.006, Pasirbiru, Kec. Cibiru, Kota Bandung, Jawa Barat 40615",
    district: "Pasirbiru, Cibiru, Bandung",
    hours: "Setiap hari, 08.00 - 00.00 WIB",
    instagramHandle: "@kalatemukamu",
    instagramUrl: "https://www.instagram.com/kalatemukamu/",
    grabFoodLabel: "kalatemukamu - Cibiru",
    grabFoodUrl: "https://food.grab.com/id/id/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kalatemu+Coffee+Jl+Manisi+Kp+Jati+No+1+Pasirbiru+Cibiru+Bandung",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Jl.%20Manisi%20Kp.%20Jati%20No.1%20Pasirbiru%20Cibiru%20Bandung&t=&z=16&ie=UTF8&iwloc=&output=embed",
    taxRate: 0.1,
  },
  menu: [
    {
      id: "menu-kopi-susu-kala",
      name: "Kopi Susu Kala",
      category: "Kopi & Signature",
      price: 29000,
      description:
        "Signature kopi susu Kalatemu dengan karakter rasa ringan, lembut, dan manis gula aren yang seimbang.",
      tastingNote: "Ringan · Gula Aren Lembut · Creamy",
      image: "/images/kalatemu/signature-kopi-kala.jpg",
      available: true,
      featured: true,
      customizable: true,
    },
    {
      id: "menu-kopi-susu-temu",
      name: "Kopi Susu Temu",
      category: "Kopi & Signature",
      price: 37000,
      description:
        "Racikan kopi susu andalan dengan profil espresso dan susu yang lebih kaya serta creamy.",
      tastingNote: "Rich Espresso · Velvety Milk · Balanced",
      image: "/images/kalatemu/signature-kopi-kala.jpg",
      available: true,
      featured: true,
      customizable: true,
    },
    {
      id: "menu-americano-kalatemu",
      name: "Americano Kalatemu",
      category: "Kopi & Signature",
      price: 24000,
      description:
        "Espresso hitam bersih untuk menemani fokus bekerja atau nugas di area indoor.",
      tastingNote: "Clean · Roasted Cocoa · Crisp",
      image: "/images/kalatemu/signature-kopi-kala.jpg",
      available: true,
      customizable: true,
    },
    {
      id: "menu-kala-freeze",
      name: "Kala Freeze",
      category: "Freeze & Non-Kopi",
      price: 29000,
      description:
        "Minuman dingin blended favorit untuk dinikmati di halaman taman outdoor saat siang dan sore.",
      tastingNote: "Dingin · Smooth Blended · Segar",
      image: "/images/kalatemu/signature-kopi-kala.jpg",
      available: true,
      featured: true,
      customizable: false,
    },
    {
      id: "menu-temu-freeze",
      name: "Temu Freeze",
      category: "Freeze & Non-Kopi",
      price: 29000,
      description:
        "Varian blended dingin yang lembut dengan rasa manis bersahabat untuk teman berbincang.",
      tastingNote: "Creamy Ice · Manis Lembut",
      image: "/images/kalatemu/signature-kopi-kala.jpg",
      available: true,
      customizable: false,
    },
    {
      id: "menu-ubee-latte",
      name: "Ubee Latte",
      category: "Freeze & Non-Kopi",
      price: 40000,
      description:
        "Susu lembut berpadu karakter ubi ungu manis hangat tanpa kopi, pas untuk malam di Cibiru.",
      tastingNote: "Non-Kopi · Ubi Ungu · Comforting",
      image: "/images/kalatemu/signature-kopi-kala.jpg",
      available: true,
      featured: true,
      customizable: true,
    },
    {
      id: "menu-nasi-goreng-kalatemu",
      name: "Nasi Goreng Kalatemu",
      category: "Makanan Utama",
      price: 32000,
      description:
        "Hidangan nasi goreng hangat racikan dapur Kalatemu, porsi pas untuk makan siang atau malam.",
      tastingNote: "Gurih · Hangat · Porsi Mengenyangkan",
      image: "/images/kalatemu/hero-kalatemu.jpg",
      available: true,
      customizable: false,
    },
    {
      id: "menu-rice-bowl-ayam",
      name: "Rice Bowl Olahan Ayam",
      category: "Makanan Utama",
      price: 35000,
      description:
        "Nasi hangat dengan olahan ayam khas dapur Kalatemu yang praktis dinikmati saat WFC.",
      tastingNote: "Savory · Praktis · Hangat",
      image: "/images/kalatemu/hero-kalatemu.jpg",
      available: true,
      customizable: false,
    },
    {
      id: "menu-light-bites-platter",
      name: "Kalatemu Light Bites",
      category: "Light Bites",
      price: 25000,
      description:
        "Camilan hangat pendamping kopi untuk meja santai bersama teman hingga tengah malam.",
      tastingNote: "Renyah · Cocok Berbagi",
      image: "/images/kalatemu/hero-kalatemu.jpg",
      available: true,
      customizable: false,
    },
  ],
  tables: [
    { id: "in-01", code: "IN-01", name: "Indoor WFC 01", zone: "Indoor WFC", capacity: 2, status: "available" },
    { id: "in-02", code: "IN-02", name: "Indoor WFC 02", zone: "Indoor WFC", capacity: 4, status: "available" },
    { id: "in-03", code: "IN-03", name: "Indoor Jendela 03", zone: "Indoor WFC", capacity: 4, status: "occupied" },
    { id: "out-01", code: "OUT-01", name: "Taman Outdoor 01", zone: "Taman Outdoor", capacity: 4, status: "available" },
    { id: "out-02", code: "OUT-02", name: "Taman Outdoor 02", zone: "Taman Outdoor", capacity: 6, status: "available" },
    { id: "trs-01", code: "TRS-01", name: "Teras Senja 01", zone: "Teras Senja", capacity: 4, status: "reserved" },
  ],
  orders: [
    {
      id: "ord-demo-1",
      orderNumber: "KT-101",
      tableId: "in-03",
      tableName: "Indoor Jendela 03",
      customerName: "Tamu Meja IN-03",
      items: [
        {
          menuId: "menu-kopi-susu-kala",
          name: "Kopi Susu Kala",
          price: 29000,
          qty: 2,
          modifiers: { temp: "Iced", sweetness: "Normal" },
        },
        {
          menuId: "menu-light-bites-platter",
          name: "Kalatemu Light Bites",
          price: 25000,
          qty: 1,
        },
      ],
      subtotal: 83000,
      tax: 8300,
      total: 91300,
      status: "preparing",
      paymentMethod: "qris",
      paidAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    },
  ],
  events: [
    {
      id: "evt-demo-1",
      kind: "Kalatemu Villa",
      name: "Contoh Reservasi Akhir Pekan",
      phone: "0812-0000-0000",
      date: "2026-12-31",
      timeSlot: "Check-in 14.00 WIB",
      guests: 4,
      notes: "Staycation keluarga",
      status: "confirmed",
      createdAt: new Date().toISOString(),
    },
  ],
};
