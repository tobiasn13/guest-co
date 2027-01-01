import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  Plus,
  Minus,
  ShoppingBag,
  Calendar,
  Clock,
  Users,
  Check,
  X,
} from 'lucide-react';
import type {
  CategoryId,
  Language,
  ServiceItem,
  SpaBooking,
  StaySession,
} from '../types';
import { PROPERTY_INFO, SERVICE_CATEGORIES } from '../data/propertyData';
import { formatIDR, getNextSevenDays, t } from '../utils/format';

interface CartLine {
  item: ServiceItem;
  qty: number;
  note: string;
}

interface ServicesViewProps {
  lang: Language;
  session: StaySession;
  items: ServiceItem[];
  selectedCategory: CategoryId | null;
  bookings: SpaBooking[];
  onSelectCategory: (cat: CategoryId | null) => void;
  onSubmitDiningCart: (lines: CartLine[], note: string) => void;
  onSubmitRequest: (item: ServiceItem, qty: number, note: string) => void;
  onSubmitSpaBooking: (
    treatmentName: string,
    date: string,
    slot: string,
    participants: number,
    notes: string
  ) => void;
}

const SPA_SLOTS = ['10:00', '13:00', '15:30', '18:00', '19:30'];

export const ServicesView: React.FC<ServicesViewProps> = ({
  lang,
  session,
  items,
  selectedCategory,
  bookings,
  onSelectCategory,
  onSubmitDiningCart,
  onSubmitRequest,
  onSubmitSpaBooking,
}) => {
  // Dining Cart state
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartNote, setCartNote] = useState('');

  // Standard Request Modal state
  const [activeRequestItem, setActiveRequestItem] = useState<ServiceItem | null>(null);
  const [reqQty, setReqQty] = useState(1);
  const [reqNote, setReqNote] = useState('');

  // Spa Booking state
  const days = useMemo(() => getNextSevenDays(lang), [lang]);
  const [spaDate, setSpaDate] = useState(days[0].value);
  const [spaSlot, setSpaSlot] = useState('15:30');
  const [spaParticipants, setSpaParticipants] = useState(1);
  const [spaNotes, setSpaNotes] = useState('');
  const [spaLimitWarn, setSpaLimitWarn] = useState(false);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const [diningOutlet, setDiningOutlet] = useState<'all' | 'lepiatto' | 'kongzi' | 'founders' | 'laozi' | 'heiress'>('all');

  const DINING_OUTLETS = [
    {
      id: 'all' as const,
      label: { id: 'Semua Outlet', en: 'All Outlets' },
      title: { id: 'Resto, Kafe & Bar', en: 'Dining, Cafe & Bar' },
      subtitle: { id: 'Interior & teras malam · Lantai Lobby – 3', en: 'Interior & evening terrace · Lobby – 3rd Floor' },
      hours: '06:30 – 01:00 WIB',
      image: '/images/fnb-interior.jpg',
    },
    {
      id: 'lepiatto' as const,
      label: { id: 'Le Piatto', en: 'Le Piatto' },
      title: { id: 'Le Piatto', en: 'Le Piatto' },
      subtitle: { id: 'French-Italian Dining · Lantai 2', en: 'French-Italian Dining · 2nd Floor' },
      hours: '11:30 – 23:00 WIB',
      image: '/images/offer-lepiatto.jpg',
    },
    {
      id: 'kongzi' as const,
      label: { id: 'Kong Zi', en: 'Kong Zi' },
      title: { id: 'Kong Zi Pavilion', en: 'Kong Zi Pavilion' },
      subtitle: { id: 'Cafe & Tea Lounge · Mezzanine', en: 'Cafe & Tea Lounge · Mezzanine' },
      hours: '10:00 – 20:00 WIB',
      image: '/images/offer-kongzi.jpg',
    },
    {
      id: 'founders' as const,
      label: { id: "Founders'", en: "Founders'" },
      title: { id: "Founders' Club", en: "Founders' Club" },
      subtitle: { id: 'Italian Cocktail Bar · Lantai 2', en: 'Italian Cocktail Bar · 2nd Floor' },
      hours: '17:00 – 01:00 WIB',
      image: '/images/offer-founders.jpg',
    },
    {
      id: 'laozi' as const,
      label: { id: 'Lao Zi', en: 'Lao Zi' },
      title: { id: 'Lao Zi', en: 'Lao Zi' },
      subtitle: { id: 'Classic Chinese · Lantai 3', en: 'Classic Chinese · 3rd Floor' },
      hours: '11:00 – 22:00 WIB',
      image: '/images/fnb-interior.jpg',
    },
    {
      id: 'heiress' as const,
      label: { id: 'The Heiress', en: 'The Heiress' },
      title: { id: 'The Heiress', en: 'The Heiress' },
      subtitle: { id: 'All-Day Dining · Lobby Level', en: 'All-Day Dining · Lobby Level' },
      hours: '06:30 – 22:30 WIB',
      image: '/images/fnb-interior.jpg',
    },
  ];

  const activeOutletMeta = DINING_OUTLETS.find((o) => o.id === diningOutlet) ?? DINING_OUTLETS[0];

  const categoryObj = SERVICE_CATEGORIES.find((c) => c.id === selectedCategory) ?? null;
  const categoryItems = useMemo(() => {
    const base = items.filter((i) => i.categoryId === selectedCategory);
    if (selectedCategory === 'dining' && diningOutlet !== 'all') {
      return base.filter((i) => i.id.includes(diningOutlet));
    }
    return base;
  }, [items, selectedCategory, diningOutlet]);

  // Dining totals
  const cartCount = cart.reduce((sum, l) => sum + l.qty, 0);
  const cartSubtotal = cart.reduce((sum, l) => sum + (l.item.price ?? 0) * l.qty, 0);
  const serviceCharge = Math.round(cartSubtotal * 0.1);
  const tax = Math.round((cartSubtotal + serviceCharge) * 0.11);
  const cartTotal = cartSubtotal + serviceCharge + tax;

  const updateCart = (item: ServiceItem, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (!existing && delta > 0) {
        return [...prev, { item, qty: 1, note: '' }];
      }
      if (!existing) return prev;
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        return prev.filter((l) => l.item.id !== item.id);
      }
      return prev.map((l) => (l.item.id === item.id ? { ...l, qty: nextQty } : l));
    });
  };

  const getCartQty = (id: string) => cart.find((l) => l.item.id === id)?.qty ?? 0;

  const isSlotBooked = (date: string, slot: string) =>
    bookings.some(
      (b) =>
        b.date === date &&
        b.slot === slot &&
        b.status !== 'Ditolak' &&
        b.status !== 'Dibatalkan'
    );

  // 10 Categories Grid View
  if (!selectedCategory || !categoryObj) {
    return (
      <div className="space-y-6 pb-6">
        <div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-medium">
            {lang === 'id' ? '10 Kategori Layanan' : '10 Service Categories'}
          </span>
          <h1 className="font-editorial text-3xl text-black mt-1">
            {lang === 'id' ? 'Layanan Kamar & Properti' : 'In-Room & Property Services'}
          </h1>
        </div>

        <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const count = items.filter((i) => i.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <div className="flex items-baseline gap-3.5">
                  <span className="text-[11px] text-neutral-400 tabular-nums w-5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-black">
                      {t(cat.name, lang)}
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {t(cat.description, lang)}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-neutral-500 border border-neutral-200 px-2 py-0.5 tabular-nums shrink-0 ml-2">
                  {count} {lang === 'id' ? 'item' : count === 1 ? 'item' : 'items'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Category Drill-down
  return (
    <div className="space-y-5 pb-20">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onSelectCategory(null)}
          className="p-1.5 -ml-1.5 text-neutral-600 hover:text-black cursor-pointer"
          aria-label="Back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-neutral-500 font-semibold">
            {categoryObj.department}
          </span>
          <h1 className="font-editorial text-2xl text-black leading-tight">
            {t(categoryObj.name, lang)}
          </h1>
        </div>
      </div>

      {/* Special P1 Spa Booking View */}
      {selectedCategory === 'spa' ? (
        <div className="space-y-5">
          <div className="border border-neutral-200 bg-[#FAFAFA] p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.16em] font-semibold bg-black text-white px-2 py-0.5">
                {lang === 'id' ? 'RESERVASI SPA' : 'SPA BOOKING'}
              </span>
              <span className="text-xs font-semibold tabular-nums">
                Rp350.000++ / {lang === 'id' ? 'reservasi' : 'booking'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl text-black pt-1">
              {lang === 'id' ? 'Sesi Spa Tradisional 60 Menit' : '60-Min Traditional Spa Session'}
            </h2>
            <p className="text-xs text-neutral-600">
              {lang === 'id'
                ? 'Tarif flat per reservasi untuk 1–2 peserta. Hotel akan memberikan konfirmasi akhir.'
                : 'Flat rate per reservation for 1–2 guests. Final confirmation is provided by the hotel.'}
            </p>
          </div>

          {/* 7 Dates */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              {lang === 'id' ? 'Pilih Tanggal (7 Hari)' : 'Select Date (7 Days)'}
            </label>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {days.map((d) => (
                <button
                  key={d.value}
                  onClick={() => setSpaDate(d.value)}
                  className={`shrink-0 px-3 py-2 border text-center min-w-[66px] cursor-pointer transition-colors ${
                    spaDate === d.value
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-black border-neutral-200 hover:border-black'
                  }`}
                >
                  <div className="text-[10px] uppercase opacity-70">{d.day}</div>
                  <div className="text-xs font-semibold tabular-nums mt-0.5">{d.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Slots */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              <Clock className="w-3.5 h-3.5" />
              {lang === 'id' ? 'Pilih Slot Waktu' : 'Select Time Slot'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {SPA_SLOTS.map((slot) => {
                const booked = isSlotBooked(spaDate, slot);
                return (
                  <button
                    key={slot}
                    disabled={booked}
                    onClick={() => setSpaSlot(slot)}
                    className={`py-2.5 text-xs font-medium border tabular-nums transition-colors ${
                      booked
                        ? 'bg-neutral-100 text-neutral-400 border-neutral-200 line-through cursor-not-allowed'
                        : spaSlot === slot
                          ? 'bg-black text-white border-black cursor-pointer'
                          : 'bg-white text-black border-neutral-200 hover:border-black cursor-pointer'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Participants (Max 2) */}
          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              <Users className="w-3.5 h-3.5" />
              {lang === 'id' ? 'Jumlah Peserta (Maks. 2)' : 'Participants (Max 2)'}
            </label>
            <div className="flex items-center gap-3">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    if (num > 2) {
                      setSpaLimitWarn(true);
                    } else {
                      setSpaLimitWarn(false);
                      setSpaParticipants(num);
                    }
                  }}
                  className={`flex-1 py-2 text-xs font-semibold border cursor-pointer ${
                    num > 2
                      ? 'border-neutral-200 text-neutral-400 bg-neutral-50'
                      : spaParticipants === num
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-neutral-200 hover:border-black'
                  }`}
                >
                  {num} {lang === 'id' ? 'Orang' : num === 1 ? 'Guest' : 'Guests'}
                </button>
              ))}
            </div>
            {spaLimitWarn && (
              <p className="text-[11px] text-black bg-neutral-100 border-l-2 border-black px-3 py-2">
                {lang === 'id'
                  ? 'Maksimal 2 peserta per reservasi untuk tarif Rp350.000++.'
                  : 'Maximum 2 guests per reservation for the Rp350.000++ flat rate.'}
              </p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-1.5">
              {lang === 'id' ? 'Catatan (Opsional)' : 'Notes (Optional)'}
            </label>
            <input
              type="text"
              value={spaNotes}
              onChange={(e) => setSpaNotes(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Mis. tekanan pijat sedang, alergi minyak tertentu...'
                  : 'E.g. medium pressure, aromatherapy preference...'
              }
              className="w-full border border-neutral-300 px-3 py-2.5 text-xs text-black placeholder:text-neutral-400 focus:outline-none focus:border-black"
            />
          </div>

          {/* Summary & Submit */}
          <div className="border border-neutral-200 bg-white p-4 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-neutral-500">
                {spaDate} · {spaSlot} · {spaParticipants}{' '}
                {lang === 'id' ? 'peserta' : 'guest(s)'}
              </span>
              <span className="font-semibold tabular-nums">Rp350.000++</span>
            </div>
            <button
              disabled={isSlotBooked(spaDate, spaSlot)}
              onClick={() => {
                onSubmitSpaBooking(
                  lang === 'id' ? 'Sesi Spa Tradisional 60 Menit' : '60-Min Traditional Spa Session',
                  spaDate,
                  spaSlot,
                  spaParticipants,
                  spaNotes
                );
                setSpaNotes('');
              }}
              className="w-full bg-black text-white py-3 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-neutral-800 disabled:bg-neutral-300 cursor-pointer"
            >
              {lang === 'id' ? 'Ajukan Reservasi Spa' : 'Request Spa Booking'}
            </button>
          </div>
        </div>
      ) : (
        /* Standard Service / Dining List */
        <div className="space-y-4">
          {selectedCategory === 'dining' && (
            <div className="space-y-3">
              {/* Full-bleed Interior / Exterior Hero Header */}
              <div className="relative h-48 rounded-3xl overflow-hidden border border-white/[0.08] bg-[#252421] flex flex-col justify-between p-5">
                <img
                  key={activeOutletMeta.image}
                  src={`${basePath}${activeOutletMeta.image}`}
                  alt={t(activeOutletMeta.title, lang)}
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/40"
                />

                <div className="relative flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#E6D3B1]">
                    Interior &amp; Terrace
                  </span>
                  <span className="rounded-full bg-black/40 backdrop-blur-md px-2.5 py-1 text-[10px] font-light text-white/85 tabular-nums">
                    {activeOutletMeta.hours}
                  </span>
                </div>

                <div className="relative space-y-1">
                  <h2 className="text-[24px] leading-tight font-bold tracking-[-0.03em] text-white">
                    {t(activeOutletMeta.title, lang)}
                  </h2>
                  <p className="text-[11px] font-light text-white/80">
                    {t(activeOutletMeta.subtitle, lang)}
                  </p>
                </div>
              </div>

              {/* Outlet Switcher Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {DINING_OUTLETS.map((outlet) => {
                  const active = diningOutlet === outlet.id;
                  return (
                    <button
                      key={outlet.id}
                      onClick={() => setDiningOutlet(outlet.id)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D6C3A1] text-[#1C1B19]'
                          : 'bg-[#272623] text-[#A8A29A] border border-white/[0.08] hover:text-white'
                      }`}
                    >
                      {t(outlet.label, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="space-y-3">
            {categoryItems.map((item) => {
              const qtyInCart = getCartQty(item.id);
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-3.5 transition-colors ${
                    item.available
                      ? 'border-neutral-200 bg-white'
                      : 'border-neutral-200 bg-neutral-50 opacity-75'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {item.image && (
                      <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-[#1E1D1B]">
                        <img
                          src={`${basePath}${item.image}`}
                          alt={t(item.title, lang)}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center"
                        />
                        {!item.available && (
                          <div className="absolute inset-0 bg-black/55 flex items-center justify-center">
                            <span className="text-[9px] uppercase tracking-wider font-semibold text-white">
                              {lang === 'id' ? 'Habis' : 'Sold Out'}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[13px] font-semibold text-black leading-snug">
                            {t(item.title, lang)}
                          </h3>
                          {!item.available && !item.image && (
                            <span className="shrink-0 text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-neutral-200 text-neutral-700 font-semibold">
                              {lang === 'id' ? 'Habis' : 'Sold Out'}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-500 mt-1 leading-relaxed line-clamp-2">
                          {t(item.description, lang)}
                        </p>
                        {item.hours && (
                          <p className="text-[10px] text-neutral-400 mt-1 tabular-nums">
                            {lang === 'id' ? 'Jam:' : 'Hours:'} {item.hours}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <div>
                          {item.price === null ? (
                            <span className="text-[10px] font-medium text-neutral-600 border border-neutral-200 rounded-full px-2 py-0.5">
                              {lang === 'id' ? 'Tanya staf' : 'Ask staff'}
                            </span>
                          ) : item.price === 0 ? (
                            <span className="text-[11px] text-neutral-500">
                              {lang === 'id' ? 'Gratis' : 'Complimentary'}
                            </span>
                          ) : (
                            <span className="text-xs font-semibold tabular-nums text-black">
                              {formatIDR(item.price)}
                              {item.isPlusPlus ? '++' : ''}
                            </span>
                          )}
                        </div>

                        <div>
                          {!item.available ? (
                            <span className="text-[10px] text-neutral-400">
                              {lang === 'id' ? 'Tidak tersedia' : 'Unavailable'}
                            </span>
                          ) : item.isDining && item.price !== null ? (
                            qtyInCart > 0 ? (
                              <div className="inline-flex items-center rounded-full border border-neutral-300 overflow-hidden">
                                <button
                                  onClick={() => updateCart(item, -1)}
                                  className="px-2 py-1 hover:bg-neutral-100 cursor-pointer"
                                  aria-label="Decrease"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 text-xs font-semibold tabular-nums">
                                  {qtyInCart}
                                </span>
                                <button
                                  onClick={() => updateCart(item, 1)}
                                  className="px-2 py-1 hover:bg-neutral-100 cursor-pointer"
                                  aria-label="Increase"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => updateCart(item, 1)}
                                className="rounded-full bg-black text-white px-3 py-1 text-[11px] font-semibold hover:opacity-85 transition-opacity cursor-pointer"
                              >
                                + {lang === 'id' ? 'Tambah' : 'Add'}
                              </button>
                            )
                          ) : (
                            <button
                              onClick={() => {
                                setActiveRequestItem(item);
                                setReqQty(1);
                                setReqNote('');
                              }}
                              className="rounded-full border border-black px-3 py-1 text-[11px] font-semibold text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                            >
                              {lang === 'id' ? 'Minta Layanan' : 'Request'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Dining Cart Bar */}
      {cartCount > 0 && selectedCategory === 'dining' && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[398px] z-30">
          <button
            onClick={() => setCartOpen(true)}
            className="w-full bg-black text-white px-4 py-3.5 flex items-center justify-between shadow-lg cursor-pointer hover:bg-neutral-900"
          >
            <span className="flex items-center gap-2 text-xs font-semibold">
              <ShoppingBag className="w-4 h-4" />
              {cartCount} {lang === 'id' ? 'item di keranjang' : 'items in cart'}
            </span>
            <span className="text-xs font-semibold tabular-nums">
              {formatIDR(cartTotal)} →
            </span>
          </button>
        </div>
      )}

      {/* Dining Cart Checkout Modal (G06) */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4">
          <div className="w-full max-w-[430px] bg-white border-t sm:border border-neutral-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl text-black">
                {lang === 'id' ? 'Ringkasan Pesanan' : 'Order Summary'}
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 text-neutral-400 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-[11px] uppercase tracking-[0.14em] text-neutral-500 flex justify-between border-b border-neutral-200 pb-2">
              <span>Pendopo Kitchen &amp; Bar</span>
              <span className="tabular-nums font-semibold text-black">
                {lang === 'id' ? 'Kamar' : 'Room'}{' '}
                {session.verified ? session.room : PROPERTY_INFO.validStay.room}
              </span>
            </div>

            <div className="space-y-2.5 max-h-48 overflow-y-auto">
              {cart.map((line) => (
                <div key={line.item.id} className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold">{line.qty}× </span>
                    <span>{t(line.item.title, lang)}</span>
                  </div>
                  <span className="tabular-nums font-medium">
                    {formatIDR((line.item.price ?? 0) * line.qty)}
                  </span>
                </div>
              ))}
            </div>

            <input
              type="text"
              value={cartNote}
              onChange={(e) => setCartNote(e.target.value)}
              placeholder={lang === 'id' ? 'Catatan dapur (opsional)...' : 'Kitchen note (optional)...'}
              className="w-full border border-neutral-300 px-3 py-2 text-xs focus:outline-none focus:border-black"
            />

            <div className="border-t border-neutral-200 pt-3 space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span>{formatIDR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Service (10%)</span>
                <span>{formatIDR(serviceCharge)}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>{lang === 'id' ? 'Pajak (11%)' : 'Tax (11%)'}</span>
                <span>{formatIDR(tax)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-black pt-1 border-t border-neutral-100">
                <span>Total</span>
                <span>{formatIDR(cartTotal)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onSubmitDiningCart(cart, cartNote);
                setCart([]);
                setCartNote('');
                setCartOpen(false);
              }}
              className="w-full bg-black text-white py-3 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-neutral-800 cursor-pointer"
            >
              {lang === 'id' ? 'Kirim Pesanan ke Kamar' : 'Submit Room Order'}
            </button>
          </div>
        </div>
      )}

      {/* Standard Request Confirmation Modal (G05) */}
      {activeRequestItem && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4">
          <div className="w-full max-w-[430px] bg-white border-t sm:border border-neutral-200 p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-semibold">
                  {activeRequestItem.department}
                </span>
                <h2 className="font-editorial text-2xl text-black mt-0.5">
                  {t(activeRequestItem.title, lang)}
                </h2>
              </div>
              <button
                onClick={() => setActiveRequestItem(null)}
                className="p-1 text-neutral-400 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between border border-neutral-200 p-3">
              <span className="text-xs font-medium">
                {lang === 'id' ? 'Jumlah' : 'Quantity'}
              </span>
              <div className="inline-flex items-center border border-neutral-300">
                <button
                  onClick={() => setReqQty((q) => Math.max(1, q - 1))}
                  className="px-2.5 py-1 hover:bg-neutral-100 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-xs font-semibold tabular-nums">{reqQty}</span>
                <button
                  onClick={() => setReqQty((q) => q + 1)}
                  className="px-2.5 py-1 hover:bg-neutral-100 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <input
              type="text"
              value={reqNote}
              onChange={(e) => setReqNote(e.target.value)}
              placeholder={lang === 'id' ? 'Tambahkan catatan (opsional)...' : 'Add a note (optional)...'}
              className="w-full border border-neutral-300 px-3 py-2.5 text-xs focus:outline-none focus:border-black"
            />

            <div className="flex items-center justify-between text-xs bg-[#FAFAFA] border border-neutral-200 px-3 py-2.5">
              <span className="text-neutral-500">
                {lang === 'id' ? 'Tujuan Kamar' : 'Target Room'}
              </span>
              <span className="font-semibold text-black tabular-nums">
                {lang === 'id' ? 'Kamar' : 'Room'}{' '}
                {session.verified ? session.room : PROPERTY_INFO.validStay.room}
              </span>
            </div>

            <button
              onClick={() => {
                onSubmitRequest(activeRequestItem, reqQty, reqNote);
                setActiveRequestItem(null);
              }}
              className="w-full bg-black text-white py-3 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-neutral-800 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              {lang === 'id' ? 'Konfirmasi Permintaan' : 'Confirm Request'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
