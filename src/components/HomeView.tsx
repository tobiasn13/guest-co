'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Wifi,
  Coffee,
  ArrowUpRight,
  MapPin,
  Check,
  Copy,
  Compass,
  Waves,
  CarFront,
  Sparkles,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import type {
  CategoryId,
  Language,
  LocalGuideItem,
  MainTab,
  ServiceItem,
  StaySession,
} from '../types';
import { LOCAL_GUIDE, PROMOTIONS, PROPERTY_INFO } from '../data/propertyData';
import { formatIDR, t } from '../utils/format';

interface HomeViewProps {
  lang: Language;
  session: StaySession;
  breakfastHours: string;
  items: ServiceItem[];
  onNavigateTab: (tab: MainTab) => void;
  onOpenCategory: (cat: CategoryId) => void;
  onSelectServiceItem: (item: ServiceItem) => void;
  onOpenConciergeWithPrompt: (prompt: string) => void;
  onOpenVerify: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  session,
  breakfastHours,
  items,
  onNavigateTab,
  onOpenCategory,
  onSelectServiceItem,
  onOpenConciergeWithPrompt,
  onOpenVerify,
}) => {
  const [query, setQuery] = useState('');
  const [copiedWifi, setCopiedWifi] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const aroundRef = useRef<HTMLDivElement>(null);
  const aroundPausedRef = useRef(false);
  const aroundAnimRef = useRef<number | null>(null);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  // Smooth eased auto-slide 1 card right every 5s with seamless infinite loop
  useEffect(() => {
    const el = aroundRef.current;
    if (!el) return;

    const CARD_STEP = 236; // 224px card width + 12px gap
    const SINGLE_SET_WIDTH = LOCAL_GUIDE.length * CARD_STEP;
    const DURATION_MS = 950;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animateStep = () => {
      if (!aroundRef.current || aroundPausedRef.current) return;
      const node = aroundRef.current;

      // Wrap seamlessly before animating if already in the cloned half
      if (node.scrollLeft >= SINGLE_SET_WIDTH) {
        node.scrollLeft -= SINGLE_SET_WIDTH;
      }

      const start = node.scrollLeft;
      const target = start + CARD_STEP;
      const startTime = performance.now();

      const tick = (now: number) => {
        if (aroundPausedRef.current || !aroundRef.current) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / DURATION_MS);
        const eased = easeInOutCubic(progress);
        aroundRef.current.scrollLeft = start + (target - start) * eased;

        if (progress < 1) {
          aroundAnimRef.current = requestAnimationFrame(tick);
        } else if (aroundRef.current.scrollLeft >= SINGLE_SET_WIDTH) {
          aroundRef.current.scrollLeft -= SINGLE_SET_WIDTH;
        }
      };

      aroundAnimRef.current = requestAnimationFrame(tick);
    };

    const interval = setInterval(animateStep, 5000);
    return () => {
      clearInterval(interval);
      if (aroundAnimRef.current !== null) {
        cancelAnimationFrame(aroundAnimRef.current);
      }
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return items.filter((item) => {
      const inTitle =
        item.title.id.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q);
      const inDesc =
        item.description.id.toLowerCase().includes(q) ||
        item.description.en.toLowerCase().includes(q);
      const inSyn = item.synonyms.some((s) => s.toLowerCase().includes(q));
      return inTitle || inDesc || inSyn;
    });
  }, [query, items]);

  const handleCopyWifi = async () => {
    try {
      await navigator.clipboard.writeText(PROPERTY_INFO.wifiPass);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopiedWifi(true);
    setTimeout(() => setCopiedWifi(false), 1800);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const width = el.clientWidth * 0.86;
    if (width <= 0) return;
    const idx = Math.round(el.scrollLeft / width);
    setActiveSlide(Math.max(0, Math.min(PROMOTIONS.length - 1, idx)));
  };

  const quickShortcuts: {
    id: string;
    title: string;
    subtitle: { id: string; en: string };
    badge?: string;
    icon?: React.ReactNode;
    accentClass: string;
    onClick: () => void;
  }[] = [
    {
      id: 'le-piatto',
      title: 'Le Piatto',
      subtitle: { id: 'Resto', en: 'Dining' },
      badge: 'LP',
      accentClass: 'bg-[#F5F3EF] text-[#1C1B19]',
      onClick: () => onOpenCategory('dining'),
    },
    {
      id: 'kong-zi',
      title: 'Kong Zi',
      subtitle: { id: 'Kafe & Teh', en: 'Cafe & Tea' },
      badge: 'KZ',
      accentClass: 'bg-[#38322A] text-[#E6D3B1]',
      onClick: () => onOpenCategory('dining'),
    },
    {
      id: 'founders',
      title: "Founders'",
      subtitle: { id: 'Bar', en: 'Bar' },
      badge: 'FC',
      accentClass: 'bg-[#2E2A25] text-[#D6C3A1]',
      onClick: () => onNavigateTab('info'),
    },
    {
      id: 'around',
      title: 'Around',
      subtitle: { id: 'Eksplor', en: 'Explore' },
      icon: <Compass className="w-[18px] h-[18px] stroke-[1.6]" />,
      accentClass: 'bg-[#302F2C] text-[#F5F3EF]',
      onClick: () => {
        document.getElementById('whats-around')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'facilities',
      title: 'Facilities',
      subtitle: { id: 'Fasilitas', en: 'Amenities' },
      icon: <Waves className="w-[18px] h-[18px] stroke-[1.6]" />,
      accentClass: 'bg-[#302F2C] text-[#F5F3EF]',
      onClick: () => onNavigateTab('info'),
    },
    {
      id: 'transport',
      title: 'Transport',
      subtitle: { id: 'Akses', en: 'Transfer' },
      icon: <CarFront className="w-[18px] h-[18px] stroke-[1.6]" />,
      accentClass: 'bg-[#302F2C] text-[#F5F3EF]',
      onClick: () => onOpenCategory('transport'),
    },
  ];

  return (
    <div className="space-y-8 pb-4">
      {/* 1. Top Section: How can we help you? */}
      <section className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-[0.06em] text-[#A8A29A]">
            {PROPERTY_INFO.locationLabel}
          </span>
          {session.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D6C3A1] text-[#1C1B19] px-2.5 py-1 text-[10px] font-semibold">
              <CheckCircle2 className="w-3 h-3" />
              Suite {session.room}
            </span>
          ) : (
            <button
              onClick={onOpenVerify}
              className="inline-flex items-center gap-1 rounded-full bg-[#2B2A27] hover:bg-[#35332F] border border-white/[0.08] text-[#F5F3EF] px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer"
            >
              <Lock className="w-2.5 h-2.5 text-[#D6C3A1]" />
              {lang === 'id' ? `Suite ${PROPERTY_INFO.validStay.room}` : 'Verify Suite'}
            </button>
          )}
        </div>

        <h1 className="text-[32px] leading-[1.08] tracking-[-0.035em] text-[#F5F3EF]">
          <span className="font-extralight block text-white/80">
            {lang === 'id' ? 'Ada yang bisa' : 'How can we'}
          </span>
          <span className="font-bold">
            {lang === 'id' ? 'kami bantu?' : 'help you with?'}
          </span>
        </h1>

        {/* Soft Pill Search Bar */}
        <div className="relative">
          <div className="flex items-center rounded-full bg-[#272623] border border-white/[0.08] focus-within:border-[#D6C3A1]/60 focus-within:bg-[#2E2D29] px-4 py-3 transition-all">
            <Search className="w-4 h-4 text-[#A8A29A] shrink-0 mr-3 stroke-[1.75]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari handuk, spa, pasta, bandara...'
                  : 'Search towels, spa, dining, airport...'
              }
              className="w-full text-[13px] font-light text-[#F5F3EF] placeholder:text-[#8E887F] focus:outline-none bg-transparent"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-[11px] font-medium text-[#A8A29A] hover:text-white ml-2 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {query.trim() && (
            <div className="mt-2 rounded-2xl border border-white/[0.08] bg-[#272623] shadow-xl overflow-hidden divide-y divide-white/[0.06]">
              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectServiceItem(item)}
                    className="w-full text-left px-4 py-3 hover:bg-[#32302C] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#F5F3EF] truncate">
                        {t(item.title, lang)}
                      </p>
                      <p className="text-[11px] font-light text-[#A8A29A] truncate mt-0.5">
                        {t(item.description, lang)}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-[11px] font-semibold tabular-nums text-[#D6C3A1]">
                        {item.price === null
                          ? lang === 'id'
                            ? 'Tanya staf'
                            : 'Ask staff'
                          : item.price === 0
                            ? lang === 'id'
                              ? 'Gratis'
                              : 'Complimentary'
                            : `${formatIDR(item.price)}${item.isPlusPlus ? '++' : ''}`}
                      </span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-4 flex items-center justify-between gap-3">
                  <p className="text-xs font-light text-[#A8A29A]">
                    {lang === 'id' ? 'Tidak ditemukan.' : 'No matching item.'}
                  </p>
                  <button
                    onClick={() => onOpenConciergeWithPrompt(query.trim())}
                    className="text-[11px] font-semibold text-[#D6C3A1] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    {lang === 'id' ? 'Tanya Concierge' : 'Ask Concierge'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 2. Banner Ads Carousel (Offers) — Full-Bleed Image + Text Overlay */}
      <section className="space-y-3">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pr-5 -mr-5"
        >
          {PROMOTIONS.map((promo) => (
            <button
              key={promo.id}
              onClick={() =>
                promo.actionType === 'spa'
                  ? onOpenCategory('dining')
                  : onNavigateTab('concierge')
              }
              className="snap-start shrink-0 w-[86%] rounded-3xl p-5 text-left flex flex-col justify-between min-h-[196px] relative overflow-hidden cursor-pointer transition-transform active:scale-[0.985] border border-white/[0.08] bg-[#252421] text-white"
            >
              {promo.image && (
                <img
                  src={`${basePath}${promo.image}`}
                  alt={t(promo.title, lang)}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500"
                />
              )}

              {/* Smooth editorial dark scrim overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35"
              />

              <div className="flex items-center justify-between gap-2 relative">
                <span className="rounded-full bg-black/40 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[9px] font-semibold tracking-[0.18em] text-[#E6D3B1]">
                  {t(promo.badge, lang)}
                </span>
                <div className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              <div className="space-y-1.5 relative mt-8">
                <h2 className="text-[22px] leading-[1.12] tracking-[-0.03em] text-white">
                  <span className="font-bold">{t(promo.title, lang)}</span>
                </h2>
                <p className="text-[12px] font-light text-white/80 leading-relaxed max-w-[260px]">
                  {t(promo.subtitle, lang)}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 relative text-[11px]">
                <span className="font-semibold tabular-nums text-[#E6D3B1]">
                  {promo.priceLabel}
                </span>
                <span className="font-light text-white/70">{promo.validUntil}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Carousel dots */}
        <div className="flex items-center gap-1.5">
          {PROMOTIONS.map((p, idx) => (
            <span
              key={p.id}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeSlide === idx ? 'w-5 bg-[#D6C3A1]' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 3. Icon Shortcuts: Resto, Cafe, Bar, Around, Facilities, Transport */}
      <section className="space-y-3.5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[18px] tracking-[-0.025em] text-[#F5F3EF]">
            <span className="font-extralight text-white/75">{lang === 'id' ? 'Akses ' : 'Explore '}</span>
            <span className="font-bold">The Heirloom</span>
          </h2>
          <button
            onClick={() => onNavigateTab('services')}
            className="text-[11px] font-medium text-[#A8A29A] hover:text-[#F5F3EF] cursor-pointer"
          >
            {lang === 'id' ? 'Semua' : 'See all'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-x-2 gap-y-5 pt-1">
          {quickShortcuts.map((sc) => (
            <button
              key={sc.id}
              onClick={sc.onClick}
              className="group flex flex-col items-center gap-2 py-1 px-1 transition-opacity hover:opacity-80 cursor-pointer"
            >
              <div className="h-9 flex items-center justify-center transition-transform group-hover:scale-110">
                {sc.badge ? (
                  <span className="text-[22px] font-bold tracking-[-0.04em] text-[#D6C3A1]">
                    {sc.badge}
                  </span>
                ) : (
                  <span className="text-[#F5F3EF] [&>svg]:w-[22px] [&>svg]:h-[22px] [&>svg]:stroke-[1.5]">
                    {sc.icon}
                  </span>
                )}
              </div>
              <div className="text-center leading-tight">
                <p className="text-[12px] font-semibold text-[#F5F3EF]">{sc.title}</p>
                <p className="text-[10px] font-light text-[#A8A29A] mt-0.5">
                  {t(sc.subtitle, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Wi-Fi & Breakfast Card */}
      <section className="rounded-3xl bg-[#252421] border border-white/[0.07] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6C3A1]">
            {lang === 'id' ? 'Info Menginap' : 'Stay Essentials'}
          </span>
          <button
            onClick={() => onNavigateTab('info')}
            className="text-[11px] font-medium text-[#F5F3EF] hover:opacity-70 inline-flex items-center gap-0.5 cursor-pointer"
          >
            {lang === 'id' ? 'Detail' : 'Details'}
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {/* Wi-Fi row */}
          <div className="flex items-center justify-between gap-3 bg-[#1E1D1B] rounded-2xl px-4 py-3.5 border border-white/[0.06]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#2E2D29] flex items-center justify-center shrink-0">
                <Wifi className="w-4 h-4 text-[#D6C3A1] stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-light text-[#A8A29A]">Wi-Fi</p>
                <p className="text-[13px] font-bold text-[#F5F3EF] truncate">
                  {PROPERTY_INFO.wifiName}
                </p>
                <p className="text-[11px] font-light text-[#A8A29A] tabular-nums">
                  {PROPERTY_INFO.wifiPass}
                </p>
              </div>
            </div>
            <button
              onClick={handleCopyWifi}
              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#F5F3EF] text-[#1C1B19] px-3 py-1.5 text-[10px] font-semibold hover:bg-[#E6D3B1] transition-colors cursor-pointer"
            >
              {copiedWifi ? (
                <>
                  <Check className="w-3 h-3" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* Breakfast row */}
          <div className="flex items-center justify-between gap-3 bg-[#1E1D1B] rounded-2xl px-4 py-3.5 border border-white/[0.06]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#2E2D29] flex items-center justify-center shrink-0">
                <Coffee className="w-4 h-4 text-[#D6C3A1] stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-light text-[#A8A29A]">
                  {lang === 'id' ? 'Sarapan' : 'Breakfast'} · {PROPERTY_INFO.breakfastVenue}
                </p>
                <p className="text-[13px] font-bold text-[#F5F3EF] tabular-nums">
                  {breakfastHours} WIB
                </p>
                <p className="text-[11px] font-light text-[#A8A29A]">
                  Check-out {PROPERTY_INFO.checkOutTime}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What's Around — Full-Bleed Image Cards with Text Overlay */}
      <section id="whats-around" className="space-y-3.5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[20px] tracking-[-0.03em] text-[#F5F3EF]">
            <span className="font-extralight text-white/75">{lang === 'id' ? 'Sekitar ' : "What's "}</span>
            <span className="font-bold">{lang === 'id' ? 'Slipi' : 'around'}</span>
          </h2>
          <span className="text-[11px] font-light text-[#A8A29A]">
            Jakarta Barat
          </span>
        </div>

        <div
          ref={aroundRef}
          onMouseEnter={() => { aroundPausedRef.current = true; }}
          onMouseLeave={() => { aroundPausedRef.current = false; }}
          onTouchStart={() => { aroundPausedRef.current = true; }}
          onTouchEnd={() => {
            setTimeout(() => { aroundPausedRef.current = false; }, 1500);
          }}
          className="flex gap-3 overflow-x-auto no-scrollbar pr-5 -mr-5 pb-1"
        >
          {[...LOCAL_GUIDE, ...LOCAL_GUIDE].map((guide: LocalGuideItem, idx: number) => (
            <div
              key={`${guide.id}-${idx}`}
              className="shrink-0 w-[224px] h-[272px] rounded-3xl border border-white/[0.08] p-4 flex flex-col justify-between relative overflow-hidden bg-[#252421]"
            >
              {guide.image && (
                <img
                  src={`${basePath}${guide.image}`}
                  alt={guide.name}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
                />
              )}

              {/* Dark bottom & top scrim for ultra-crisp text overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-black/45"
              />

              <div className="relative flex items-center justify-between gap-2">
                <span className="rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-medium text-[#E6D3B1]">
                  {t(guide.category, lang)}
                </span>
                <span className="text-[10px] font-light text-white/85 drop-shadow-sm">
                  {guide.distance}
                </span>
              </div>

              <div className="relative space-y-2">
                <div className="space-y-1">
                  <h3 className="text-[17px] font-bold tracking-[-0.025em] text-white leading-tight">
                    {guide.name}
                  </h3>
                  <p className="text-[11px] font-light text-white/75 leading-relaxed line-clamp-2">
                    {t(guide.description, lang)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] font-medium text-white/80 pt-2 border-t border-white/15">
                  <MapPin className="w-3 h-3 text-[#D6C3A1] shrink-0" />
                  <span className="truncate">{guide.contact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
