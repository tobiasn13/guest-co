'use client';

import React, { useMemo, useRef, useState } from 'react';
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

  const slideStyles = [
    'bg-[#171614] text-white',
    'bg-[#2C2620] text-[#FBF8F3]',
    'bg-[#EFECE6] text-[#141413]',
  ];

  const slideAccents = [
    'text-[#D6C3A1]',
    'text-[#E3CFA9]',
    'text-[#6E6557]',
  ];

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
      accentClass: 'bg-[#141413] text-white',
      onClick: () => onOpenCategory('dining'),
    },
    {
      id: 'kong-zi',
      title: 'Kong Zi',
      subtitle: { id: 'Kafe & Teh', en: 'Cafe & Tea' },
      badge: 'KZ',
      accentClass: 'bg-[#ECE7DD] text-[#2A241C]',
      onClick: () => onOpenCategory('dining'),
    },
    {
      id: 'founders',
      title: "Founders'",
      subtitle: { id: 'Bar', en: 'Bar' },
      badge: 'FC',
      accentClass: 'bg-[#2E2620] text-[#E6D3B1]',
      onClick: () => onNavigateTab('info'),
    },
    {
      id: 'around',
      title: 'Around',
      subtitle: { id: 'Eksplor', en: 'Explore' },
      icon: <Compass className="w-[18px] h-[18px] stroke-[1.6]" />,
      accentClass: 'bg-[#F4F2EE] text-[#141413]',
      onClick: () => {
        document.getElementById('whats-around')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'facilities',
      title: 'Facilities',
      subtitle: { id: 'Fasilitas', en: 'Amenities' },
      icon: <Waves className="w-[18px] h-[18px] stroke-[1.6]" />,
      accentClass: 'bg-[#F4F2EE] text-[#141413]',
      onClick: () => onNavigateTab('info'),
    },
    {
      id: 'transport',
      title: 'Transport',
      subtitle: { id: 'Akses', en: 'Transfer' },
      icon: <CarFront className="w-[18px] h-[18px] stroke-[1.6]" />,
      accentClass: 'bg-[#F4F2EE] text-[#141413]',
      onClick: () => onOpenCategory('transport'),
    },
  ];

  return (
    <div className="space-y-8 pb-4">
      {/* 1. Top Section: How can we help you? */}
      <section className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-[0.06em] text-neutral-400">
            {PROPERTY_INFO.locationLabel}
          </span>
          {session.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#141413] text-white px-2.5 py-1 text-[10px] font-medium">
              <CheckCircle2 className="w-3 h-3" />
              Suite {session.room}
            </span>
          ) : (
            <button
              onClick={onOpenVerify}
              className="inline-flex items-center gap-1 rounded-full bg-[#F3F1ED] hover:bg-[#E7E3DC] text-[#141413] px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer"
            >
              <Lock className="w-2.5 h-2.5" />
              {lang === 'id' ? `Suite ${PROPERTY_INFO.validStay.room}` : `Verify Suite`}
            </button>
          )}
        </div>

        <h1 className="text-[32px] leading-[1.08] tracking-[-0.035em] text-[#141413]">
          <span className="font-extralight block">
            {lang === 'id' ? 'Ada yang bisa' : 'How can we'}
          </span>
          <span className="font-bold">
            {lang === 'id' ? 'kami bantu?' : 'help you with?'}
          </span>
        </h1>

        {/* Soft Pill Search Bar */}
        <div className="relative">
          <div className="flex items-center rounded-full bg-[#F5F4F0] border border-transparent focus-within:border-[#141413]/20 focus-within:bg-white px-4 py-3 transition-all">
            <Search className="w-4 h-4 text-neutral-400 shrink-0 mr-3 stroke-[1.75]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari handuk, spa, pasta, bandara...'
                  : 'Search towels, spa, dining, airport...'
              }
              className="w-full text-[13px] font-light text-[#141413] placeholder:text-neutral-400 focus:outline-none bg-transparent"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-[11px] font-medium text-neutral-400 hover:text-black ml-2 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {query.trim() && (
            <div className="mt-2 rounded-2xl border border-neutral-200/80 bg-white shadow-sm overflow-hidden divide-y divide-neutral-100">
              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectServiceItem(item)}
                    className="w-full text-left px-4 py-3 hover:bg-[#F7F6F2] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#141413] truncate">
                        {t(item.title, lang)}
                      </p>
                      <p className="text-[11px] font-light text-neutral-500 truncate mt-0.5">
                        {t(item.description, lang)}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-[11px] font-semibold tabular-nums text-[#141413]">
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
                  <p className="text-xs font-light text-neutral-500">
                    {lang === 'id' ? 'Tidak ditemukan.' : 'No matching item.'}
                  </p>
                  <button
                    onClick={() => onOpenConciergeWithPrompt(query.trim())}
                    className="text-[11px] font-semibold text-[#141413] inline-flex items-center gap-1 cursor-pointer"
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

      {/* 2. Banner Ads Carousel (Offers) */}
      <section className="space-y-3">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5"
        >
          {PROMOTIONS.map((promo, idx) => (
            <button
              key={promo.id}
              onClick={() =>
                promo.actionType === 'spa'
                  ? onOpenCategory('dining')
                  : onNavigateTab('concierge')
              }
              className={`snap-start shrink-0 w-[86%] rounded-3xl p-5 text-left flex flex-col justify-between min-h-[162px] relative overflow-hidden cursor-pointer transition-transform active:scale-[0.985] ${
                slideStyles[idx % slideStyles.length]
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-white/[0.06] blur-2xl"
              />

              <div className="flex items-center justify-between gap-2 relative">
                <span
                  className={`text-[10px] font-semibold tracking-[0.2em] ${
                    slideAccents[idx % slideAccents.length]
                  }`}
                >
                  {t(promo.badge, lang)}
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-70" />
              </div>

              <div className="space-y-1.5 relative mt-5">
                <h2 className="text-[22px] leading-[1.12] tracking-[-0.03em]">
                  <span className="font-bold">{t(promo.title, lang)}</span>
                </h2>
                <p className="text-[12px] font-light opacity-75 leading-relaxed max-w-[260px]">
                  {t(promo.subtitle, lang)}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 relative text-[11px]">
                <span className="font-semibold tabular-nums">
                  {promo.priceLabel}
                </span>
                <span className="font-light opacity-60">{promo.validUntil}</span>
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
                activeSlide === idx ? 'w-5 bg-[#141413]' : 'w-1.5 bg-neutral-300'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 3. Icon Shortcuts: Resto, Cafe, Bar, Around, Facilities, Transport */}
      <section className="space-y-3.5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[18px] tracking-[-0.025em] text-[#141413]">
            <span className="font-extralight">{lang === 'id' ? 'Akses ' : 'Explore '}</span>
            <span className="font-bold">{lang === 'id' ? 'The Heirloom' : 'The Heirloom'}</span>
          </h2>
          <button
            onClick={() => onNavigateTab('services')}
            className="text-[11px] font-medium text-neutral-400 hover:text-[#141413] cursor-pointer"
          >
            {lang === 'id' ? 'Semua' : 'See all'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {quickShortcuts.map((sc) => (
            <button
              key={sc.id}
              onClick={sc.onClick}
              className="group flex flex-col items-center gap-2 rounded-2xl bg-[#FAF9F7] hover:bg-[#F1EFEA] border border-neutral-200/60 py-4 px-2 transition-colors cursor-pointer"
            >
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${sc.accentClass}`}
              >
                {sc.badge ? (
                  <span className="text-[13px] font-bold tracking-[0.06em]">
                    {sc.badge}
                  </span>
                ) : (
                  sc.icon
                )}
              </div>
              <div className="text-center leading-tight">
                <p className="text-[12px] font-semibold text-[#141413]">{sc.title}</p>
                <p className="text-[10px] font-light text-neutral-400 mt-0.5">
                  {t(sc.subtitle, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Wi-Fi & Breakfast Card */}
      <section className="rounded-3xl bg-[#F6F4EF] border border-neutral-200/70 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
            {lang === 'id' ? 'Info Menginap' : 'Stay Essentials'}
          </span>
          <button
            onClick={() => onNavigateTab('info')}
            className="text-[11px] font-medium text-[#141413] hover:opacity-70 inline-flex items-center gap-0.5 cursor-pointer"
          >
            {lang === 'id' ? 'Detail' : 'Details'}
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {/* Wi-Fi row */}
          <div className="flex items-center justify-between gap-3 bg-white rounded-2xl px-4 py-3.5 border border-neutral-200/60">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F4F2EE] flex items-center justify-center shrink-0">
                <Wifi className="w-4 h-4 text-[#141413] stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-light text-neutral-400">Wi-Fi</p>
                <p className="text-[13px] font-bold text-[#141413] truncate">
                  {PROPERTY_INFO.wifiName}
                </p>
                <p className="text-[11px] font-light text-neutral-500 tabular-nums">
                  {PROPERTY_INFO.wifiPass}
                </p>
              </div>
            </div>
            <button
              onClick={handleCopyWifi}
              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#141413] text-white px-3 py-1.5 text-[10px] font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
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
          <div className="flex items-center justify-between gap-3 bg-white rounded-2xl px-4 py-3.5 border border-neutral-200/60">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F4F2EE] flex items-center justify-center shrink-0">
                <Coffee className="w-4 h-4 text-[#141413] stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-light text-neutral-400">
                  {lang === 'id' ? 'Sarapan' : 'Breakfast'} · {PROPERTY_INFO.breakfastVenue}
                </p>
                <p className="text-[13px] font-bold text-[#141413] tabular-nums">
                  {breakfastHours} WIB
                </p>
                <p className="text-[11px] font-light text-neutral-500">
                  Check-out {PROPERTY_INFO.checkOutTime}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What's Around (Museum, MRT, Attractions) */}
      <section id="whats-around" className="space-y-3.5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[20px] tracking-[-0.03em] text-[#141413]">
            <span className="font-extralight">{lang === 'id' ? 'Sekitar ' : "What's "}</span>
            <span className="font-bold">{lang === 'id' ? 'Slipi' : 'around'}</span>
          </h2>
          <span className="text-[11px] font-light text-neutral-400">
            Jakarta Barat
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-1">
          {LOCAL_GUIDE.map((guide: LocalGuideItem) => (
            <div
              key={guide.id}
              className="snap-start shrink-0 w-[216px] rounded-3xl bg-white border border-neutral-200/80 p-4 flex flex-col justify-between gap-4 hover:border-[#141413]/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#F5F4F0] px-2.5 py-1 text-[10px] font-medium text-[#4A463F]">
                  {t(guide.category, lang)}
                </span>
                <span className="text-[10px] font-light text-neutral-400">
                  {guide.distance}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-[15px] font-bold tracking-[-0.02em] text-[#141413] leading-snug">
                  {guide.name}
                </h3>
                <p className="text-[11px] font-light text-neutral-500 leading-relaxed line-clamp-2">
                  {t(guide.description, lang)}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-medium text-neutral-500 pt-1 border-t border-neutral-100">
                <MapPin className="w-3 h-3 text-[#141413]/60 shrink-0" />
                <span className="truncate">{guide.contact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
