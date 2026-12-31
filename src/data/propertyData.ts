import type {
  Facility,
  LocalGuideItem,
  OrderTicket,
  Promotion,
  ServiceCategory,
  ServiceItem,
  SpaBooking,
} from '../types';

export const PROPERTY_INFO = {
  name: 'Guest&Co',
  subtitle: {
    id: 'Yogyakarta · Butik & Layanan Tamu Digital',
    en: 'Yogyakarta · Boutique & Digital Guest Service',
  },
  wifiName: 'Guest&Co_Guest',
  wifiPass: 'stayclean2027',
  defaultBreakfastHours: '06:30 – 10:30',
  checkOutTime: '12:00 WIB',
  frontOfficePhone: '+62 274 550 100',
  validStay: {
    guestName: 'Nadia Pratama',
    room: '204',
    stayCode: '2048',
  },
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'dining',
    name: { id: 'Makanan & Minuman', en: 'In-Room Dining' },
    description: { id: 'Hidangan lokal, kopi & minuman', en: 'Local dishes, coffee & beverages' },
    department: 'Dining',
  },
  {
    id: 'housekeeping',
    name: { id: 'Housekeeping', en: 'Housekeeping' },
    description: { id: 'Handuk, bantal, pembersihan kamar', en: 'Towels, pillows, room cleaning' },
    department: 'Housekeeping',
  },
  {
    id: 'worship',
    name: { id: 'Kebutuhan Ibadah', en: 'Prayer & Worship' },
    description: { id: 'Sajadah, mukena, sarung & penunjuk arah', en: 'Prayer mat, attire & qibla guide' },
    department: 'Housekeeping',
  },
  {
    id: 'repairs',
    name: { id: 'Perbaikan & Teknis', en: 'Engineering & Repairs' },
    description: { id: 'AC, lampu, Wi-Fi & perlengkapan kamar', en: 'AC, lighting, Wi-Fi & fixtures' },
    department: 'Engineering',
  },
  {
    id: 'laundry',
    name: { id: 'Laundry & Setrika', en: 'Laundry & Pressing' },
    description: { id: 'Cuci reguler, ekspres & setrika', en: 'Regular wash, express & pressing' },
    department: 'Housekeeping',
  },
  {
    id: 'kids',
    name: { id: 'Kebutuhan Anak', en: 'Kids & Family' },
    description: { id: 'Tempat tidur bayi & perlengkapan anak', en: 'Baby crib & children amenities' },
    department: 'Housekeeping',
  },
  {
    id: 'front_office',
    name: { id: 'Front Office', en: 'Front Office' },
    description: { id: 'Late check-out, kunci & tagihan', en: 'Late check-out, keycards & billing' },
    department: 'Front Office',
  },
  {
    id: 'transport',
    name: { id: 'Transportasi', en: 'Transportation' },
    description: { id: 'Antar bandara, sewa mobil & taksi', en: 'Airport transfer, car rental & taxi' },
    department: 'Concierge',
  },
  {
    id: 'spa',
    name: { id: 'Spa & Wellness', en: 'Spa & Wellness' },
    description: { id: 'Pijat tradisional & sesi relaksasi', en: 'Traditional massage & relaxation' },
    department: 'Spa',
  },
  {
    id: 'assistance',
    name: { id: 'Bantuan Tamu', en: 'Guest Assistance' },
    description: { id: 'Paket ulang tahun, bagasi & lainnya', en: 'Celebration setup, luggage & more' },
    department: 'Front Office',
  },
];

export const INITIAL_SERVICE_ITEMS: ServiceItem[] = [
  // 1. Dining
  {
    id: 'din-nasigoreng',
    categoryId: 'dining',
    title: { id: 'Nasi Goreng Kampung', en: 'Village Fried Rice' },
    description: {
      id: 'Nasi goreng rempah dengan ayam suwir, telur mata sapi, dan acar.',
      en: 'Spiced fried rice with shredded chicken, sunny-side egg, and pickles.',
    },
    synonyms: ['nasi goreng', 'fried rice', 'makan', 'food', 'dinner', 'lunch'],
    price: 95000,
    isPlusPlus: true,
    available: true,
    hours: '11:00 – 22:30',
    department: 'Dining',
    isDining: true,
  },
  {
    id: 'din-gudeg',
    categoryId: 'dining',
    title: { id: 'Gudeg Jogja Komplit', en: 'Classic Yogyakarta Gudeg' },
    description: {
      id: 'Nangka muda manis gurih, krecek pedas, ayam kampung, dan telur pindang.',
      en: 'Slow-cooked young jackfruit, spicy krecek, free-range chicken, and braised egg.',
    },
    synonyms: ['gudeg', 'jogja', 'yogyakarta', 'makan', 'food'],
    price: 110000,
    isPlusPlus: true,
    available: false, // Matches PRD: gudeg out of stock example
    hours: '11:00 – 21:00',
    department: 'Dining',
    isDining: true,
  },
  {
    id: 'din-coldbrew',
    categoryId: 'dining',
    title: { id: 'Kopi Susu Gula Aren', en: 'Palm Sugar Iced Latte' },
    description: {
      id: 'Espresso arabika Jawa dengan susu segar dan gula aren organik.',
      en: 'Java arabica espresso with fresh milk and organic palm sugar.',
    },
    synonyms: ['kopi', 'coffee', 'latte', 'minum', 'drink'],
    price: 48000,
    isPlusPlus: true,
    available: true,
    hours: '06:30 – 22:30',
    department: 'Dining',
    isDining: true,
  },
  {
    id: 'din-seasonal',
    categoryId: 'dining',
    title: { id: 'Buah Potong Musiman (Custom)', en: 'Seasonal Fruit Platter (Custom)' },
    description: {
      id: 'Pilihan buah segar sesuai ketersediaan dapur hari ini.',
      en: 'Freshly sliced seasonal fruits curated by the kitchen.',
    },
    synonyms: ['buah', 'fruit', 'platter'],
    price: null, // Matches PRD: item without price -> "Tanya staf"
    available: true,
    hours: '06:30 – 22:30',
    department: 'Dining',
    isDining: true,
  },

  // 2. Housekeeping
  {
    id: 'hk-towel',
    categoryId: 'housekeeping',
    title: { id: 'Handuk Tambahan', en: 'Extra Bath Towel' },
    description: {
      id: 'Handuk katun putih bersih 600gsm diantar ke kamar.',
      en: 'Crisp 600gsm white cotton bath towel delivered to your room.',
    },
    synonyms: ['handuk', 'towel', 'towels', 'bath', 'mandi'],
    price: 0,
    available: true,
    department: 'Housekeeping',
  },
  {
    id: 'hk-pillow',
    categoryId: 'housekeeping',
    title: { id: 'Bantal Tambahan', en: 'Extra Pillow' },
    description: {
      id: 'Pilihan bantal bulu angsa lembut atau ergonomis.',
      en: 'Choice of soft down-alternative or ergonomic firm pillow.',
    },
    synonyms: ['bantal', 'pillow', 'tidur', 'sleep'],
    price: 0,
    available: true,
    department: 'Housekeeping',
  },
  {
    id: 'hk-makeup',
    categoryId: 'housekeeping',
    title: { id: 'Pembersihan Kamar', en: 'Make Up Room' },
    description: {
      id: 'Layanan merapikan tempat tidur, ganti linen, dan isi ulang air mineral.',
      en: 'Full room tidy, linen refresh, and bottled water replenishment.',
    },
    synonyms: ['bersih', 'clean', 'housekeeping', 'room', 'kamar'],
    price: 0,
    available: true,
    department: 'Housekeeping',
  },

  // 3. Worship
  {
    id: 'wor-set',
    categoryId: 'worship',
    title: { id: 'Sajadah & Perlengkapan Ibadah', en: 'Prayer Mat & Attire Set' },
    description: {
      id: 'Sajadah bersih, mukena atau sarung, serta informasi arah kiblat.',
      en: 'Clean prayer mat, prayer garment, and Qibla direction.',
    },
    synonyms: ['sajadah', 'sholat', 'ibadah', 'prayer', 'mukena', 'sarung'],
    price: 0,
    available: true,
    department: 'Housekeeping',
  },

  // 4. Repairs
  {
    id: 'rep-ac',
    categoryId: 'repairs',
    title: { id: 'Perbaikan AC / Suhu Kamar', en: 'AC & Temperature Check' },
    description: {
      id: 'Teknisi memeriksa pendingin ruangan atau kebocoran unit.',
      en: 'Technician inspection for air conditioning cooling or airflow.',
    },
    synonyms: ['ac', 'dingin', 'panas', 'aircon', 'repair', 'perbaikan', 'rusak'],
    price: 0,
    available: true,
    department: 'Engineering',
  },
  {
    id: 'rep-light',
    categoryId: 'repairs',
    title: { id: 'Lampu / Stopkontak Kamar', en: 'Lighting & Power Outlet' },
    description: {
      id: 'Penggantian bohlam atau pemeriksaan sakelar listrik.',
      en: 'Bulb replacement or electrical switch inspection.',
    },
    synonyms: ['lampu', 'listrik', 'light', 'outlet', 'socket'],
    price: 0,
    available: true,
    department: 'Engineering',
  },

  // 5. Laundry
  {
    id: 'lau-express',
    categoryId: 'laundry',
    title: { id: 'Laundry Ekspres (4 Jam)', en: 'Express Laundry (4 Hours)' },
    description: {
      id: 'Cuci dan setrika per kantong pakaian, selesai dalam 4 jam.',
      en: 'Wash and press per garment bag, returned within 4 hours.',
    },
    synonyms: ['laundry', 'cuci', 'baju', 'setrika', 'iron', 'wash'],
    price: 120000,
    isPlusPlus: true,
    available: true,
    hours: '07:00 – 19:00',
    department: 'Housekeeping',
  },

  // 6. Kids
  {
    id: 'kid-crib',
    categoryId: 'kids',
    title: { id: 'Tempat Tidur Bayi', en: 'Baby Crib' },
    description: {
      id: 'Ranjang bayi kayu dengan seprai katun hipoalergenik.',
      en: 'Wooden baby crib with hypoallergenic cotton bedding.',
    },
    synonyms: ['bayi', 'anak', 'crib', 'baby', 'kids'],
    price: 0,
    available: true,
    department: 'Housekeeping',
  },

  // 7. Front Office
  {
    id: 'fo-latecheckout',
    categoryId: 'front_office',
    title: { id: 'Permintaan Late Check-Out', en: 'Late Check-Out Request' },
    description: {
      id: 'Perpanjangan waktu keluar kamar hingga 15:00 WIB (tergantung ketersediaan).',
      en: 'Extend check-out until 15:00 WIB (subject to availability).',
    },
    synonyms: ['late', 'checkout', 'check-out', 'keluar', 'perpanjang'],
    price: null,
    available: true,
    department: 'Front Office',
  },

  // 8. Transportation
  {
    id: 'tr-airport',
    categoryId: 'transport',
    title: { id: 'Antar Jemput Bandara YIA', en: 'YIA Airport Transfer' },
    description: {
      id: 'Mobil pribadi ber-AC dengan pengemudi langsung menuju Bandara YIA.',
      en: 'Private air-conditioned car with chauffeur to YIA Airport.',
    },
    synonyms: ['bandara', 'airport', 'mobil', 'car', 'transport', 'taxi', 'yia'],
    price: 380000,
    isPlusPlus: false,
    available: true,
    department: 'Concierge',
  },

  // 9. Spa
  {
    id: 'spa-60',
    categoryId: 'spa',
    title: { id: 'Sesi Spa Tradisional 60 Menit', en: '60-Min Traditional Spa Session' },
    description: {
      id: 'Pijat relaksasi Jawa dengan minyak aromaterapi (maks. 2 peserta per reservasi).',
      en: 'Javanese relaxation massage with aromatherapy oil (max 2 guests per booking).',
    },
    synonyms: ['spa', 'pijat', 'massage', 'wellness', 'relaksasi'],
    price: 350000,
    isPlusPlus: true,
    available: true,
    hours: '09:00 – 21:00',
    department: 'Spa',
    isSpaBooking: true,
  },

  // 10. Assistance
  {
    id: 'ast-birthday',
    categoryId: 'assistance',
    title: { id: 'Paket Kejutan Ulang Tahun', en: 'Birthday Celebration Setup' },
    description: {
      id: 'Koordinasi dekorasi kamar sederhana dan kue ulang tahun dari tim kami.',
      en: 'Coordinated in-room celebration setup and birthday cake.',
    },
    synonyms: ['ulang tahun', 'birthday', 'kejutan', 'cake', 'bantuan'],
    price: null,
    available: true,
    department: 'Front Office',
  },
];

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: 'fac-restaurant',
    name: { id: 'Pendopo Kitchen & Bar', en: 'Pendopo Kitchen & Bar' },
    category: 'dining',
    location: { id: 'Lantai Dasar, Sayap Timur', en: 'Ground Floor, East Wing' },
    hours: '06:30 – 22:30',
    isOpen: true,
    description: {
      id: 'Restoran utama yang menyajikan sarapan pagi, hidangan Nusantara modern, dan kopi artisan.',
      en: 'Main dining room serving daily breakfast, modern Indonesian cuisine, and artisan coffee.',
    },
    actionLabel: { id: 'Lihat Menu', en: 'View Menu' },
    actionTab: 'services',
  },
  {
    id: 'fac-pool',
    name: { id: 'Courtyard Lap Pool', en: 'Courtyard Lap Pool' },
    category: 'facilities',
    location: { id: 'Taman Tengah', en: 'Central Courtyard' },
    hours: '07:00 – 20:00',
    isOpen: true,
    description: {
      id: 'Kolam renang tenang di tengah taman dengan handuk kolam tersedia di sisi dek.',
      en: 'Serene courtyard lap pool with fresh pool towels provided poolside.',
    },
  },
  {
    id: 'fac-spa',
    name: { id: 'Santi Wellness & Spa', en: 'Santi Wellness & Spa' },
    category: 'wellness',
    location: { id: 'Lantai 2, Pavilion Barat', en: '2nd Floor, West Pavilion' },
    hours: '09:00 – 21:00',
    isOpen: false,
    nextOpen: { id: 'Buka besok pukul 09:00', en: 'Opens tomorrow at 09:00' },
    description: {
      id: 'Ruang perawatan privat untuk pijat Jawa dan terapi relaksasi.',
      en: 'Private treatment suites for Javanese massage and restorative therapy.',
    },
    actionLabel: { id: 'Reservasi Slot', en: 'Book Slot' },
    actionTab: 'services',
  },
  {
    id: 'fac-policy',
    name: { id: 'Kebijakan Menginap & Wi-Fi', en: 'Stay Policies & Wi-Fi' },
    category: 'policies',
    location: { id: 'Seluruh Area Properti', en: 'Property-Wide' },
    hours: '24 Jam',
    isOpen: true,
    description: {
      id: 'Check-out pukul 12:00 WIB. Seluruh kamar bebas asap rokok. Wi-Fi gratis tersedia tanpa batas perangkat.',
      en: 'Check-out at 12:00 WIB. All rooms are strictly non-smoking. Complimentary high-speed Wi-Fi.',
    },
  },
];

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-spa',
    badge: { id: 'PENAWARAN SPA', en: 'SPA OFFER' },
    title: { id: 'Sesi Spa 60 Menit — Maks. 2 Orang', en: '60-Min Spa Session — Up to 2 Guests' },
    subtitle: {
      id: 'Tarif flat per reservasi. Pilih tanggal dan slot waktu langsung.',
      en: 'Flat rate per reservation. Choose your preferred date and time slot.',
    },
    priceLabel: 'Rp350.000++',
    validUntil: '31 Jan 2027',
    actionType: 'spa',
  },
  {
    id: 'promo-late',
    badge: { id: 'KEUNTUNGAN TAMU', en: 'GUEST PERK' },
    title: { id: 'Late Check-Out hingga 15:00 WIB', en: 'Late Check-Out until 15:00 WIB' },
    subtitle: {
      id: 'Ajukan perpanjangan waktu keluar kamar langsung ke Front Office.',
      en: 'Request an extended check-out directly with Front Office.',
    },
    validUntil: '2027',
    actionType: 'late_checkout',
  },
];

export const LOCAL_GUIDE: LocalGuideItem[] = [
  {
    id: 'lg-cafe',
    name: 'Kopi Nalar Heritage',
    category: { id: 'Kafe', en: 'Cafe' },
    distance: '450 m · 6 min walk',
    description: {
      id: 'Kedai kopi slow-bar di bangunan kolonial dengan pastry buatan sendiri.',
      en: 'Slow-bar specialty coffee in a restored heritage house with house-made pastries.',
    },
    contact: '+62 274 512 889',
    clicks: 14,
  },
  {
    id: 'lg-padel',
    name: 'Merapi Padel Club',
    category: { id: 'Padel', en: 'Padel' },
    distance: '2.4 km · 10 min drive',
    description: {
      id: 'Lapangan padel indoor & outdoor dengan penyewaan raket.',
      en: 'Indoor and outdoor padel courts with racket rentals available.',
    },
    contact: '+62 811 290 441',
    clicks: 9,
  },
  {
    id: 'lg-transport',
    name: 'Guest&Co Private Chauffeur',
    category: { id: 'Transportasi', en: 'Transport' },
    distance: 'On-call · Lobby Pickup',
    description: {
      id: 'Layanan antar-jemput titik kota atau wisata candi dengan pengemudi terkurasi.',
      en: 'Curated private driver for city transfers or temple excursions.',
    },
    contact: 'Front Office Ext. 0',
    clicks: 21,
  },
];

export const INITIAL_ORDERS: OrderTicket[] = [
  {
    id: 'GK-1041',
    room: '204',
    guestName: 'Nadia Pratama',
    categoryLabel: 'Housekeeping',
    department: 'Housekeeping',
    items: [
      {
        itemId: 'hk-pillow',
        title: 'Bantal Tambahan',
        qty: 1,
        price: 0,
        note: 'Firm pillow',
      },
    ],
    subtotal: 0,
    serviceCharge: 0,
    tax: 0,
    total: 0,
    status: 'Selesai',
    createdAt: '08:15',
    updatedAt: '08:27',
    isPaid: true,
    assignedStaff: 'Rina (Housekeeping)',
    events: [
      { status: 'Baru', actor: 'Tamu (Kamar 204)', time: '08:15' },
      { status: 'Diterima', actor: 'Rina', time: '08:17' },
      { status: 'Diproses', actor: 'Rina', time: '08:19' },
      { status: 'Selesai', actor: 'Rina', time: '08:27' },
    ],
  },
];

export const INITIAL_BOOKINGS: SpaBooking[] = [];
