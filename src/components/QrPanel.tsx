import React from 'react';
import { QrCode, ShieldCheck, Smartphone, SlidersHorizontal } from 'lucide-react';
import type { Language, StaySession } from '../types';
import { PROPERTY_INFO } from '../data/propertyData';

interface QrPanelProps {
  lang: Language;
  session: StaySession;
  showStaffPanel: boolean;
  onToggleStaffPanel: () => void;
  activeTicketCount: number;
}

export const QrPanel: React.FC<QrPanelProps> = ({
  lang,
  session,
  showStaffPanel,
  onToggleStaffPanel,
  activeTicketCount,
}) => {
  return (
    <aside className="hidden lg:flex flex-col justify-between w-[340px] shrink-0 border-r border-white/[0.08] bg-[#191817] p-8 h-full overflow-y-auto text-[#F5F3EF]">
      <div className="space-y-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A8A29A] font-medium">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D6C3A1]" />
            Guest&amp;Co
          </div>
          <h1 className="font-editorial text-4xl text-[#F5F3EF] mt-2 leading-none font-bold">
            {PROPERTY_INFO.name}
          </h1>
          <p className="text-xs text-[#A8A29A] mt-1.5 font-light">
            {PROPERTY_INFO.subtitle[lang]}
          </p>
        </div>

        {/* Minimalist QR Card */}
        <div className="bg-[#23221F] border border-white/[0.08] rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#D6C3A1] font-semibold">
              {lang === 'id' ? 'QR Suite 1208' : 'Suite 1208 QR'}
            </span>
            <Smartphone className="w-4 h-4 text-[#A8A29A]" />
          </div>

          {/* Crisp Geometric SVG QR Code */}
          <div className="aspect-square w-full bg-white border border-neutral-100 p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full text-black"
              aria-label="Room 204 QR Code"
            >
              {/* Top-left finder */}
              <rect x="6" y="6" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="5" />
              <rect x="15" y="15" width="14" height="14" fill="currentColor" />
              {/* Top-right finder */}
              <rect x="82" y="6" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="5" />
              <rect x="91" y="15" width="14" height="14" fill="currentColor" />
              {/* Bottom-left finder */}
              <rect x="6" y="82" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="5" />
              <rect x="15" y="91" width="14" height="14" fill="currentColor" />
              {/* Data modules */}
              <rect x="46" y="8" width="6" height="6" fill="currentColor" />
              <rect x="58" y="8" width="6" height="6" fill="currentColor" />
              <rect x="70" y="14" width="6" height="6" fill="currentColor" />
              <rect x="46" y="22" width="12" height="6" fill="currentColor" />
              <rect x="64" y="28" width="12" height="6" fill="currentColor" />
              <rect x="8" y="46" width="6" height="12" fill="currentColor" />
              <rect x="20" y="52" width="12" height="6" fill="currentColor" />
              <rect x="40" y="46" width="18" height="6" fill="currentColor" />
              <rect x="64" y="46" width="6" height="18" fill="currentColor" />
              <rect x="76" y="52" width="12" height="6" fill="currentColor" />
              <rect x="94" y="46" width="18" height="6" fill="currentColor" />
              <rect x="100" y="58" width="12" height="6" fill="currentColor" />
              <rect x="14" y="64" width="18" height="6" fill="currentColor" />
              <rect x="40" y="64" width="12" height="12" fill="currentColor" />
              <rect x="58" y="70" width="12" height="6" fill="currentColor" />
              <rect x="76" y="70" width="18" height="6" fill="currentColor" />
              <rect x="46" y="84" width="6" height="12" fill="currentColor" />
              <rect x="58" y="84" width="18" height="6" fill="currentColor" />
              <rect x="82" y="84" width="12" height="12" fill="currentColor" />
              <rect x="102" y="84" width="10" height="6" fill="currentColor" />
              <rect x="46" y="104" width="18" height="8" fill="currentColor" />
              <rect x="70" y="100" width="12" height="12" fill="currentColor" />
              <rect x="90" y="104" width="22" height="8" fill="currentColor" />
            </svg>
          </div>

          <p className="text-xs text-neutral-500 leading-relaxed">
            {lang === 'id'
              ? 'Pindai QR di kamar untuk membuka layanan tamu di ponsel tanpa instalasi aplikasi.'
              : 'Scan the in-room QR to open guest services on mobile with zero app install.'}
          </p>
        </div>

        {/* Demo Stay Info */}
        <div className="bg-white border border-neutral-200 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
              {lang === 'id' ? 'Kredensial Demo' : 'Demo Stay'}
            </span>
            {session.verified ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-black">
                <ShieldCheck className="w-3.5 h-3.5" />
                {lang === 'id' ? 'Terverifikasi' : 'Verified'}
              </span>
            ) : (
              <span className="text-[11px] text-neutral-400">
                {lang === 'id' ? 'Belum verifikasi' : 'Unverified'}
              </span>
            )}
          </div>
          <div className="text-xs text-neutral-700 space-y-1 tabular-nums">
            <div className="flex justify-between">
              <span className="text-neutral-400">{lang === 'id' ? 'Nama' : 'Name'}</span>
              <span className="font-medium">{PROPERTY_INFO.validStay.guestName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">{lang === 'id' ? 'Kamar' : 'Room'}</span>
              <span className="font-medium">{PROPERTY_INFO.validStay.room}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">{lang === 'id' ? 'Kode Menginap' : 'Stay Code'}</span>
              <span className="font-medium">{PROPERTY_INFO.validStay.stayCode}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Staff & Admin Switch */}
      <div className="pt-6 border-t border-neutral-200 space-y-3">
        <button
          onClick={onToggleStaffPanel}
          className={`w-full flex items-center justify-between px-4 py-3 text-xs font-medium border transition-colors cursor-pointer ${
            showStaffPanel
              ? 'bg-black text-white border-black'
              : 'bg-white text-black border-neutral-300 hover:border-black'
          }`}
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {lang === 'id' ? 'Antrean Staf & Admin' : 'Staff Queue & Admin'}
          </span>
          {activeTicketCount > 0 && (
            <span
              className={`px-1.5 py-0.5 text-[10px] tabular-nums ${
                showStaffPanel ? 'bg-white text-black' : 'bg-black text-white'
              }`}
            >
              {activeTicketCount}
            </span>
          )}
        </button>
        <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
          <QrCode className="w-3.5 h-3.5" />
          <span>Plus Jakarta Sans</span>
        </div>
      </div>
    </aside>
  );
};
