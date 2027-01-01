import React, { useState } from 'react';
import { MapPin, Clock, Wifi, ArrowUpRight, Copy, Check } from 'lucide-react';
import type { FacilityCategory, Language, MainTab } from '../types';
import { INITIAL_FACILITIES, PROPERTY_INFO } from '../data/propertyData';
import { t } from '../utils/format';

interface InfoViewProps {
  lang: Language;
  breakfastHours: string;
  onNavigateTab: (tab: MainTab) => void;
}

export const InfoView: React.FC<InfoViewProps> = ({
  lang,
  breakfastHours,
  onNavigateTab,
}) => {
  const [filter, setFilter] = useState<'all' | FacilityCategory>('all');
  const [copiedWifi, setCopiedWifi] = useState(false);

  const filters: { id: 'all' | FacilityCategory; label: { id: string; en: string } }[] = [
    { id: 'all', label: { id: 'Semua', en: 'All' } },
    { id: 'dining', label: { id: 'Restoran', en: 'Dining' } },
    { id: 'wellness', label: { id: 'Spa', en: 'Wellness' } },
    { id: 'facilities', label: { id: 'Fasilitas', en: 'Facilities' } },
    { id: 'policies', label: { id: 'Kebijakan', en: 'Policies' } },
  ];

  const visibleFacilities =
    filter === 'all'
      ? INITIAL_FACILITIES
      : INITIAL_FACILITIES.filter((f) => f.category === filter);

  const handleCopyWifi = () => {
    navigator.clipboard?.writeText(PROPERTY_INFO.wifiPass);
    setCopiedWifi(true);
    setTimeout(() => setCopiedWifi(false), 1800);
  };

  return (
    <div className="space-y-6 pb-6">
      <div>
        <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-medium">
          {lang === 'id' ? 'Direktori Properti' : 'Property Directory'}
        </span>
        <h1 className="font-editorial text-3xl text-black mt-1">
          {lang === 'id' ? 'Informasi & Fasilitas' : 'Info & Facilities'}
        </h1>
      </div>

      {/* Essential Quick Info: Wi-Fi & Breakfast */}
      <div className="grid grid-cols-1 gap-3">
        <div className="border border-neutral-200 bg-[#FAFAFA] p-4 flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              <Wifi className="w-3.5 h-3.5" />
              Wi-Fi Access
            </div>
            <p className="text-sm font-semibold text-black">{PROPERTY_INFO.wifiName}</p>
            <p className="text-xs text-neutral-500 tabular-nums">
              Password: <span className="text-black font-medium">{PROPERTY_INFO.wifiPass}</span>
            </p>
          </div>
          <button
            onClick={handleCopyWifi}
            className="border border-neutral-300 bg-white px-3 py-1.5 text-[11px] font-medium text-black hover:border-black flex items-center gap-1.5 cursor-pointer"
          >
            {copiedWifi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedWifi ? (lang === 'id' ? 'Disalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}
          </button>
        </div>

        <div className="border border-neutral-200 bg-white p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              {lang === 'id' ? 'Jam Sarapan Harian' : 'Daily Breakfast'}
            </span>
            <p className="text-sm font-semibold text-black mt-0.5 tabular-nums">
              {breakfastHours}
            </p>
            <p className="text-xs text-neutral-500">The Heiress · Lobby Level</p>
          </div>
          <span className="text-[10px] uppercase tracking-[0.15em] px-2 py-1 bg-black text-white font-semibold rounded-full">
            {lang === 'id' ? 'Setiap Hari' : 'Daily'}
          </span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              filter === f.id
                ? 'bg-black text-white border-black'
                : 'bg-white text-neutral-600 border-neutral-200 hover:border-black'
            }`}
          >
            {t(f.label, lang)}
          </button>
        ))}
      </div>

      {/* Facilities List */}
      <div className="space-y-3.5">
        {visibleFacilities.map((fac) => (
          <div key={fac.id} className="rounded-3xl overflow-hidden border border-neutral-200 bg-white">
            {fac.image && (
              <div className="relative h-40 w-full overflow-hidden bg-[#1E1D1B]">
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${fac.image}`}
                  alt={t(fac.name, lang)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                />
                <span
                  className={`absolute top-3 right-3 text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full font-semibold backdrop-blur-md ${
                    fac.isOpen
                      ? 'bg-[#D6C3A1] text-[#1C1B19]'
                      : 'bg-black/55 text-white/85 border border-white/15'
                  }`}
                >
                  {fac.isOpen
                    ? lang === 'id'
                      ? 'Buka'
                      : 'Open'
                    : lang === 'id'
                      ? 'Tutup'
                      : 'Closed'}
                </span>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-xl font-bold tracking-[-0.025em] text-white leading-tight">
                    {t(fac.name, lang)}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-white/80 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#D6C3A1]" />
                    <span>{t(fac.location, lang)}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="p-4 space-y-3">
              {!fac.image && (
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-xl text-black">
                      {t(fac.name, lang)}
                    </h3>
                    <div className="flex items-center gap-3 text-[11px] text-neutral-500 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {t(fac.location, lang)}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full font-semibold ${
                      fac.isOpen
                        ? 'bg-black text-white'
                        : 'bg-neutral-100 text-neutral-500 border border-neutral-200'
                    }`}
                  >
                    {fac.isOpen
                      ? lang === 'id'
                        ? 'Buka'
                        : 'Open'
                      : lang === 'id'
                        ? 'Tutup'
                        : 'Closed'}
                  </span>
                </div>
              )}

            <p className="text-xs text-neutral-600 leading-relaxed">
              {t(fac.description, lang)}
            </p>

            <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
              <div className="text-[11px] text-neutral-500 flex items-center gap-1.5 tabular-nums">
                <Clock className="w-3 h-3" />
                <span>{fac.hours}</span>
                {!fac.isOpen && fac.nextOpen && (
                  <span className="text-neutral-400">· {t(fac.nextOpen, lang)}</span>
                )}
              </div>

              {fac.actionLabel && fac.actionTab && (
                <button
                  onClick={() => onNavigateTab(fac.actionTab!)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-black underline underline-offset-2 cursor-pointer"
                >
                  {t(fac.actionLabel, lang)}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
