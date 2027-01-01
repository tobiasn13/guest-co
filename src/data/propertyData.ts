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
  name: 'The Heirloom',
  locationLabel: 'Slipi · Jakarta Barat',
  address: 'Jl. Letjen S. Parman Kav. 75, Slipi, Jakarta Barat 11410',
  subtitle: {
    id: 'Slipi, Jakarta Barat · Suite 1208 · Modern White',
    en: 'Slipi, West Jakarta · Suite 1208 · Modern White',
  },
  wifiName: 'TheHeirloom_Guest',
  wifiPass: 'legacy2027',
  defaultBreakfastHours: '06:30 – 10:30',
  breakfastVenue: 'The Heiress',
  checkOutTime: '12:00 WIB',
  frontOfficePhone: '+62 21 530 6360',
  whatsapp: '+62 877 3000 3366',
  email: 'reservation@theheirloom.id',
  weather: {
    city: 'Jakarta',
    temp: '29°',
    condition: { id: 'Cerah Berawan', en: 'Partly Cloudy' },
  },
  validStay: {
    guestName: 'Toby',
    room: '1208',
    stayCode: '1208',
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
    id: 'din-lepiatto',
    categoryId: 'dining',
    title: { id: 'Truffle Tagliatelle — Le Piatto', en: 'Truffle Tagliatelle — Le Piatto' },
    description: {
      id: 'Pasta segar buatan tangan dengan saus krim jamur truffle hitam & parmesan.',
      en: 'Handmade fresh pasta with black truffle cream sauce and aged parmesan.',
    },
    synonyms: ['pasta', 'le piatto', 'italian', 'french', 'makan', 'food', 'dinner'],
    price: 215000,
    isPlusPlus: true,
    available: true,
    hours: '11:00 – 22:30',
    department: 'Dining',
    isDining: true,
    image: '/images/offer-lepiatto.jpg',
  },
  {
    id: 'din-laozi',
    categoryId: 'dining',
    title: { id: 'Peking Duck Roll — Lao Zi', en: 'Peking Duck Roll — Lao Zi' },
    description: {
      id: 'Bebek panggang klasik dengan pancake tipis, daun bawang, dan saus hoisin.',
      en: 'Classic roasted duck wrapped in delicate pancakes with scallion and hoisin.',
    },
    synonyms: ['bebek', 'duck', 'lao zi', 'chinese', 'makan', 'food'],
    price: 185000,
    isPlusPlus: true,
    available: false,
    hours: '11:00 – 22:00',
    department: 'Dining',
    isDining: true,
    image: '/images/menu-peking-duck.jpg',
  },
  {
    id: 'din-kongzi',
    categoryId: 'dining',
    title: { id: 'Afternoon Tea Set — Kong Zi Pavilion', en: 'Afternoon Tea Set — Kong Zi Pavilion' },
    description: {
      id: 'Pilihan pastry buatan tangan, savoury bites, dan teh premium pilihan.',
      en: 'Handcrafted pastries, savoury bites, and curated premium tea selection.',
    },
    synonyms: ['teh', 'tea', 'kopi', 'coffee', 'cafe', 'kong zi', 'pastry', 'afternoon'],
    price: 240000,
    isPlusPlus: true,
    available: true,
    hours: '14:00 – 18:00',
    department: 'Dining',
    isDining: true,
    image: '/images/offer-kongzi.jpg',
  },
  {
    id: 'din-founders',
    categoryId: 'dining',
    title: { id: "Classic Negroni — Founders' Club", en: "Classic Negroni — Founders' Club" },
    description: {
      id: 'Gin botani, vermouth manis, dan bitter dengan aroma kulit jeruk segar.',
      en: 'Botanical gin, sweet vermouth, and bitter infused with fresh orange peel.',
    },
    synonyms: ['bar', 'cocktail', 'negroni', 'founders', 'drink', 'minum'],
    price: 165000,
    isPlusPlus: true,
    available: true,
    hours: '17:00 – 01:00',
    department: 'Dining',
    isDining: true,
    image: '/images/offer-founders.jpg',
  },
  {
    id: 'din-heiress',
    categoryId: 'dining',
    title: { id: 'Artisan Breakfast Plate — The Heiress', en: 'Artisan Breakfast Plate — The Heiress' },
    description: {
      id: 'Menu sarapan all-day sesuai preferensi kamar (Custom request).',
      en: 'All-day comfort breakfast tailored to your room preference.',
    },
    synonyms: ['sarapan', 'breakfast', 'the heiress', 'buah', 'fruit'],
    price: null,
    available: true,
    hours: '06:30 – 22:30',
    department: 'Dining',
    isDining: true,
    image: '/images/menu-breakfast.jpg',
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
    title: { id: 'Antar Jemput Bandara CGK', en: 'CGK Airport Transfer' },
    description: {
      id: 'Mobil pribadi ber-AC dengan pengemudi langsung menuju Bandara Soekarno-Hatta.',
      en: 'Private air-conditioned car with chauffeur to Soekarno-Hatta International Airport.',
    },
    synonyms: ['bandara', 'airport', 'mobil', 'car', 'transport', 'taxi', 'cgk', 'soekarno hatta'],
    price: 450000,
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
    id: 'fac-heiress',
    name: { id: 'The Heiress', en: 'The Heiress' },
    category: 'dining',
    location: { id: 'Lantai Lobby', en: 'Lobby Level' },
    hours: '06:30 – 22:30',
    isOpen: true,
    description: {
      id: 'All-day dining hangat menyajikan sarapan pagi harian, comfort classics, dan hidangan musiman.',
      en: 'Bright all-day dining venue serving daily breakfast, comfort classics, and seasonal favourites.',
    },
    actionLabel: { id: 'Lihat Menu', en: 'View Menu' },
    actionTab: 'services',
    image: '/images/fnb-interior.jpg',
  },
  {
    id: 'fac-lepiatto',
    name: { id: 'Le Piatto', en: 'Le Piatto' },
    category: 'dining',
    location: { id: 'Lantai 2', en: '2nd Floor' },
    hours: '11:30 – 23:00',
    isOpen: true,
    description: {
      id: 'Restoran Prancis-Italia dengan teknik elegan, cita rasa Mediterania, dan pilihan wine terkurasi.',
      en: 'Refined French-Italian dining with Mediterranean flavours and curated wines.',
    },
    actionLabel: { id: 'Lihat Menu', en: 'View Menu' },
    actionTab: 'services',
    image: '/images/offer-lepiatto.jpg',
  },
  {
    id: 'fac-kongzi',
    name: { id: 'Kong Zi Pavilion', en: 'Kong Zi Pavilion' },
    category: 'dining',
    location: { id: 'Mezzanine Lounge', en: 'Mezzanine Lounge' },
    hours: '10:00 – 20:00',
    isOpen: true,
    description: {
      id: 'Tea lounge & kafe elegan untuk afternoon ritual dengan pastry buatan tangan dan teh premium.',
      en: 'Serene afternoon ritual with handcrafted pastries, savoury bites, and premium teas.',
    },
    actionLabel: { id: 'Pesan Sekarang', en: 'Order Now' },
    actionTab: 'services',
    image: '/images/offer-kongzi.jpg',
  },
  {
    id: 'fac-founders',
    name: { id: "Founders' Club", en: "Founders' Club" },
    category: 'dining',
    location: { id: 'Lantai 2 (Extension Le Piatto)', en: '2nd Floor (Le Piatto Wing)' },
    hours: '17:00 – 01:00',
    isOpen: false,
    nextOpen: { id: 'Buka pukul 17:00 WIB', en: 'Opens at 17:00 WIB' },
    description: {
      id: 'Bar Italia intim dengan aperitif, koktail klasik, dan small plates untuk malam santai.',
      en: 'Intimate Italian bar serving aperitifs, classic cocktails, and curated small plates.',
    },
    image: '/images/offer-founders.jpg',
  },
  {
    id: 'fac-laozi',
    name: { id: 'Lao Zi', en: 'Lao Zi' },
    category: 'dining',
    location: { id: 'Lantai 3', en: '3rd Floor' },
    hours: '11:00 – 22:00',
    isOpen: true,
    description: {
      id: 'Restoran Tiongkok klasik dengan hidangan signature hangat untuk dinikmati bersama.',
      en: 'Classic Chinese favourites and signature specialties in a warm sharing atmosphere.',
    },
    image: '/images/menu-peking-duck.jpg',
  },
  {
    id: 'fac-pool',
    name: { id: 'Infinity Swimming Pool & Pool Bar', en: 'Infinity Swimming Pool & Pool Bar' },
    category: 'facilities',
    location: { id: 'Pool Deck', en: 'Pool Deck' },
    hours: '06:00 – 21:00',
    isOpen: true,
    description: {
      id: 'Kolam renang infinity tenang lengkap dengan Pool Bar tropis untuk bersantai saat golden hour.',
      en: 'Tranquil infinity pool paired with our relaxed Pool Bar serving tropical refreshers.',
    },
    image: '/images/facility-pool.jpg',
  },
  {
    id: 'fac-fitness',
    name: { id: 'Fitness Centre & Kids Club', en: 'Fitness Centre & Kids Club' },
    category: 'wellness',
    location: { id: 'Wellness Floor', en: 'Wellness Floor' },
    hours: '06:00 – 22:00',
    isOpen: true,
    description: {
      id: 'Pusat kebugaran modern lengkap serta area Kids Club aman untuk keluarga.',
      en: 'Thoughtfully equipped fitness centre alongside a dedicated family Kids Club.',
    },
    image: '/images/facility-fitness.jpg',
  },
  {
    id: 'fac-events',
    name: { id: 'Grand Ballroom & The Archive', en: 'Grand Ballroom & The Archive' },
    category: 'policies',
    location: { id: 'Event Wing', en: 'Event Wing' },
    hours: 'By Reservation',
    isOpen: true,
    description: {
      id: 'Grand Ballroom 859 m² (hingga 1.000 tamu), The Archive lounge, dan private boardrooms.',
      en: '859 m² Grand Ballroom (up to 1,000 guests), The Archive lounge, and private boardrooms.',
    },
    image: '/images/facility-ballroom.jpg',
  },
  {
    id: 'fac-policy',
    name: { id: 'Kebijakan Menginap & Wi-Fi', en: 'Stay Policies & Wi-Fi' },
    category: 'policies',
    location: { id: 'Seluruh Area Properti', en: 'Property-Wide' },
    hours: '24 Jam',
    isOpen: true,
    description: {
      id: 'Check-out pukul 12:00 WIB. Seluruh kamar bebas asap rokok. Wi-Fi gratis tersedia di seluruh area.',
      en: 'Check-out at 12:00 WIB. Non-smoking suites. Complimentary high-speed Wi-Fi throughout.',
    },
  },
];

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-kongzi',
    badge: { id: 'KONG ZI PAVILION', en: 'KONG ZI PAVILION' },
    title: { id: 'Afternoon Tea Ritual', en: 'Afternoon Tea Ritual' },
    subtitle: {
      id: 'Diskon 20% pastry & teh premium khusus tamu menginap.',
      en: '20% off handcrafted pastries & premium tea for in-house guests.',
    },
    priceLabel: 'Rp192.000++',
    validUntil: '14:00 – 18:00',
    actionType: 'spa',
    image: '/images/offer-kongzi.jpg',
  },
  {
    id: 'promo-founders',
    badge: { id: "FOUNDERS' CLUB", en: "FOUNDERS' CLUB" },
    title: { id: 'Golden Hour Aperitivo', en: 'Golden Hour Aperitivo' },
    subtitle: {
      id: 'Buy 1 Get 1 classic cocktails & small plates setiap sore.',
      en: 'Buy 1 Get 1 classic cocktails & small plates daily.',
    },
    priceLabel: '17:00 – 20:00',
    validUntil: 'Daily',
    actionType: 'late_checkout',
    image: '/images/offer-founders.jpg',
  },
  {
    id: 'promo-lepiatto',
    badge: { id: 'LE PIATTO', en: 'LE PIATTO' },
    title: { id: 'Suite Dining Privilege', en: 'Suite Dining Privilege' },
    subtitle: {
      id: 'Complimentary wine pairing untuk makan malam berdua.',
      en: 'Complimentary wine pairing for evening dinner reservations.',
    },
    priceLabel: 'In-House Only',
    validUntil: '2027',
    actionType: 'late_checkout',
    image: '/images/offer-lepiatto.jpg',
  },
];

export const LOCAL_GUIDE: LocalGuideItem[] = [
  {
    id: 'lg-macan',
    name: 'Museum MACAN',
    category: { id: 'Museum', en: 'Museum' },
    distance: '10 min drive',
    description: {
      id: 'Museum seni modern dan kontemporer ternama di Jakarta Barat.',
      en: 'Premier modern and contemporary art museum in West Jakarta.',
    },
    contact: 'Jl. Panjang No. 5',
    clicks: 24,
    image: '/images/around-macan.jpg',
  },
  {
    id: 'lg-mrt',
    name: 'MRT Istora Mandiri',
    category: { id: 'MRT Terdekat', en: 'Nearest MRT' },
    distance: '12 min drive',
    description: {
      id: 'Akses cepat jalur MRT Jakarta menuju Senayan, SCBD & Bundaran HI.',
      en: 'Direct access to Jakarta MRT connecting Senayan, SCBD & Bundaran HI.',
    },
    contact: 'Jl. Jend. Sudirman',
    clicks: 19,
    image: '/images/around-mrt.jpg',
  },
  {
    id: 'lg-centralpark',
    name: 'Central Park & Neo Soho',
    category: { id: 'Lifestyle', en: 'Lifestyle' },
    distance: '5 min drive',
    description: {
      id: 'Pusat belanja ikonik, dining, dan Jakarta Aquarium Safari.',
      en: 'Iconic shopping complex, dining, and Jakarta Aquarium Safari.',
    },
    contact: 'Podomoro City, Slipi',
    clicks: 31,
    image: '/images/around-centralpark.jpg',
  },
  {
    id: 'lg-monas',
    name: 'Museum Nasional Indonesia',
    category: { id: 'Heritage', en: 'Heritage' },
    distance: '15 min drive',
    description: {
      id: 'Koleksi sejarah & budaya Nusantara di jantung Jakarta Pusat.',
      en: 'Rich archipelago heritage and archaeological collections in Central Jakarta.',
    },
    contact: 'Jl. Medan Merdeka Barat',
    clicks: 12,
    image: '/images/around-monas.jpg',
  },
  {
    id: 'lg-transit',
    name: 'KRL Palmerah & TJ Slipi',
    category: { id: 'Transit', en: 'Transit' },
    distance: '5–8 min drive',
    description: {
      id: 'Stasiun commuter line Palmerah dan halte TransJakarta Slipi Kemanggisan.',
      en: 'Palmerah commuter station and Slipi Kemanggisan TransJakarta corridor.',
    },
    contact: 'Front Office Ext. 0',
    clicks: 16,
    image: '/images/around-transit.jpg',
  },
];

export const INITIAL_ORDERS: OrderTicket[] = [
  {
    id: 'TH-1208',
    room: '1208',
    guestName: 'Toby',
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
      { status: 'Baru', actor: 'Tamu (Suite 1208)', time: '08:15' },
      { status: 'Diterima', actor: 'Rina', time: '08:17' },
      { status: 'Diproses', actor: 'Rina', time: '08:19' },
      { status: 'Selesai', actor: 'Rina', time: '08:27' },
    ],
  },
];

export const INITIAL_BOOKINGS: SpaBooking[] = [];
