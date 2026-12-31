import React, { useMemo, useState } from 'react';
import {
  Search,
  UtensilsCrossed,
  MessageSquare,
  Wifi,
  Clock,
  ArrowUpRight,
  MapPin,
  Phone,
  Sparkles,
  CheckCircle2,
  Lock,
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
  const [guideClicks, setGuideClicks] = useState<Record<string, number>>({});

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

  const handleGuideClick = (guide: LocalGuideItem) => {
    setGuideClicks((prev) => ({
      ...prev,
      [guide.id]: (prev[guide.id] ?? guide.clicks) + 1,
    }));
  };

  return (
    <div className="space-y-7 pb-6">
      {/* Editorial Hero Greeting */}
      <section className="space-y-2 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-medium">
            {PROPERTY_INFO.subtitle[lang]}
          </span>
          {session.verified ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-black bg-neutral-100 px-2 py-0.5">
              <CheckCircle2 className="w-3 h-3" />
              {lang === 'id' ? `Kamar ${session.room}` : `Room ${session.room}`}
            </span>
          ) : (
            <button
              onClick={onOpenVerify}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-600 hover:text-black border border-neutral-200 px-2 py-0.5 cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              {lang === 'id' ? 'Verifikasi Kamar' : 'Verify Room'}
            </button>
          )}
        </div>

        <h1 className="font-editorial text-[34px] leading-[1.08] text-black">
          {session.verified ? (
            <>
              {lang === 'id' ? 'Selamat datang,' : 'Welcome back,'}{' '}
              <span className="italic">{session.guestName.split(' ')[0]}</span>.
            </>
          ) : (
            <>
              {lang === 'id' ? 'Layanan tamu,' : 'Guest services,'}{' '}
              <span className="italic">{lang === 'id' ? 'tanpa jeda.' : 'effortless.'}</span>
            </>
          )}
        </h1>
      </section>

      {/* Bilingual Search Bar (G03) */}
      <section className="relative">
        <div className="flex items-center border border-neutral-300 focus-within:border-black bg-white px-3.5 py-2.5 transition-colors">
          <Search className="w-4 h-4 text-neutral-400 shrink-0 mr-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'id'
                ? 'Cari "handuk", "towel", "gudeg", "spa"...'
                : 'Search "towel", "handuk", "coffee", "spa"...'
            }
            className="w-full text-sm text-black placeholder:text-neutral-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[11px] text-neutral-400 hover:text-black ml-2 cursor-pointer"
            >
              {lang === 'id' ? 'Hapus' : 'Clear'}
            </button>
          )}
        </div>

        {query.trim() !== '' && (
          <div className="mt-2 border border-neutral-200 bg-white divide-y divide-neutral-100">
            {searchResults.length > 0 ? (
              searchResults.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setQuery('');
                    onSelectServiceItem(item);
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-3 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-black">
                      {t(item.title, lang)}
                    </p>
                    <p className="text-xs text-neutral-500 line-clamp-1">
                      {t(item.description, lang)}
                    </p>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    {!item.available ? (
                      <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-neutral-100 text-neutral-500">
                        {lang === 'id' ? 'Habis' : 'Sold Out'}
                      </span>
                    ) : item.price === null ? (
                      <span className="text-[11px] text-neutral-500">
                        {lang === 'id' ? 'Tanya staf' : 'Ask staff'}
                      </span>
                    ) : item.price === 0 ? (
                      <span className="text-[11px] text-neutral-500">
                        {lang === 'id' ? 'Gratis' : 'Complimentary'}
                      </span>
                    ) : (
                      <span className="text-xs font-medium tabular-nums">
                        {formatIDR(item.price)}
                        {item.isPlusPlus ? '++' : ''}
                      </span>
                    )}
                  </div>
                </button>
              ))
            ) : (
              <div className="p-4 space-y-2.5">
                <p className="text-xs text-neutral-500">
                  {lang === 'id'
                    ? `Tidak ditemukan layanan untuk "${query}".`
                    : `No service matched "${query}".`}
                </p>
                <button
                  onClick={() => onOpenConciergeWithPrompt(query)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-black underline underline-offset-4 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'id'
                    ? `Tanya Concierge tentang "${query}"`
                    : `Ask Concierge about "${query}"`}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Primary Quick Shortcuts */}
      <section className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onOpenCategory('dining')}
          className="group border border-black bg-black text-white p-4 text-left flex flex-col justify-between min-h-[104px] hover:bg-neutral-900 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <UtensilsCrossed className="w-4 h-4 text-white/80" />
            <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <div>
            <p className="font-editorial text-xl leading-tight">
              {lang === 'id' ? 'Pesan Makanan' : 'Order Dining'}
            </p>
            <p className="text-[11px] text-white/70 mt-0.5">
              {lang === 'id' ? 'Antar langsung ke kamar' : 'Delivered to your room'}
            </p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('concierge')}
          className="group border border-neutral-200 bg-white text-black p-4 text-left flex flex-col justify-between min-h-[104px] hover:border-black transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <MessageSquare className="w-4 h-4 text-neutral-700" />
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-black transition-colors" />
          </div>
          <div>
            <p className="font-editorial text-xl leading-tight">
              {lang === 'id' ? 'Chat Concierge' : 'AI Concierge'}
            </p>
            <p className="text-[11px] text-neutral-500 mt-0.5">
              {lang === 'id' ? 'AI & staf 24 jam' : 'AI & 24/7 Front Office'}
            </p>
          </div>
        </button>
      </section>

      {/* Room & Stay Essentials Card */}
      <section className="border border-neutral-200 bg-[#FAFAFA] p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5">
          <span className="text-[11px] uppercase tracking-[0.15em] font-semibold text-neutral-500">
            {lang === 'id' ? 'Informasi Kamar' : 'Room Essentials'}
          </span>
          <button
            onClick={() => onNavigateTab('info')}
            className="text-[11px] font-medium text-black underline underline-offset-2 cursor-pointer"
          >
            {lang === 'id' ? 'Direktori' : 'Directory'}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-neutral-500">
              <Wifi className="w-3.5 h-3.5" />
              <span>Wi-Fi</span>
            </div>
            <p className="font-semibold text-black">{PROPERTY_INFO.wifiName}</p>
            <p className="text-[11px] text-neutral-500 tabular-nums">
              Pass: {PROPERTY_INFO.wifiPass}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-neutral-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Sarapan' : 'Breakfast'}</span>
            </div>
            <p className="font-semibold text-black tabular-nums">{breakfastHours}</p>
            <p className="text-[11px] text-neutral-500">
              Check-out {PROPERTY_INFO.checkOutTime}
            </p>
          </div>
        </div>
      </section>

      {/* P1 Promotions */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-2xl text-black">
            {lang === 'id' ? 'Penawaran Pilihan' : 'Curated Offers'}
          </h2>
          <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-400">
            2027
          </span>
        </div>

        <div className="space-y-2.5">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              onClick={() =>
                promo.actionType === 'spa'
                  ? onOpenCategory('spa')
                  : onOpenCategory('front_office')
              }
              className="border border-neutral-200 bg-white p-4 hover:border-black transition-colors cursor-pointer space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.16em] font-semibold px-2 py-0.5 bg-neutral-100 text-black">
                  {t(promo.badge, lang)}
                </span>
                {promo.priceLabel && (
                  <span className="text-xs font-semibold tabular-nums text-black">
                    {promo.priceLabel}
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-black">
                  {t(promo.title, lang)}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {t(promo.subtitle, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* P1 Local Guide */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-2xl text-black">
            {lang === 'id' ? 'Panduan Sekitar' : 'Local Guide'}
          </h2>
          <span className="text-[11px] text-neutral-400">
            {lang === 'id' ? 'Rekomendasi properti' : 'Property picks'}
          </span>
        </div>

        <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
          {LOCAL_GUIDE.map((item) => (
            <div key={item.id} className="p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-semibold">
                  {t(item.category, lang)}
                </span>
                <span className="text-[11px] text-neutral-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {item.distance}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-black">{item.name}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {t(item.description, lang)}
              </p>
              <div className="pt-1 flex items-center justify-between">
                <button
                  onClick={() => handleGuideClick(item)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-black underline underline-offset-2 cursor-pointer"
                >
                  <Phone className="w-3 h-3" />
                  {item.contact}
                </button>
                <span className="text-[10px] text-neutral-400 tabular-nums">
                  {guideClicks[item.id] ?? item.clicks} {lang === 'id' ? 'klik' : 'clicks'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
