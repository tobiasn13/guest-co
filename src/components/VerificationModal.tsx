import React, { useState } from 'react';
import { Lock, X, Sparkles, Phone } from 'lucide-react';
import type { Language } from '../types';
import { PROPERTY_INFO } from '../data/propertyData';

interface VerificationModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onVerified: (guestName: string, room: string, stayCode: string) => void;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({
  lang,
  isOpen,
  onClose,
  onVerified,
}) => {
  const [guestName, setGuestName] = useState('');
  const [room, setRoom] = useState('');
  const [stayCode, setStayCode] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = PROPERTY_INFO.validStay;
    const matchName =
      guestName.trim().toLowerCase() === valid.guestName.toLowerCase() ||
      guestName.trim().toLowerCase() === 'nadia';
    const matchRoom = room.trim() === valid.room;
    const matchCode = stayCode.trim() === valid.stayCode;

    if (matchName && matchRoom && matchCode) {
      setError('');
      onVerified(valid.guestName, valid.room, valid.stayCode);
    } else {
      setError(
        lang === 'id'
          ? 'Data menginap tidak cocok. Pilihan Anda tetap tersimpan—hubungi resepsionis jika butuh bantuan.'
          : 'Stay details do not match. Your selection is saved—please contact Front Office if you need help.'
      );
    }
  };

  const fillDemo = () => {
    setGuestName(PROPERTY_INFO.validStay.guestName);
    setRoom(PROPERTY_INFO.validStay.room);
    setStayCode(PROPERTY_INFO.validStay.stayCode);
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4">
      <div className="w-full max-w-[430px] bg-white border-t sm:border border-neutral-200 p-6 space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-200">
        <div className="flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] text-neutral-500 font-semibold">
              <Lock className="w-3 h-3" />
              {lang === 'id' ? 'Verifikasi Masa Inap' : 'Stay Verification'}
            </div>
            <h2 className="font-editorial text-2xl text-black mt-1">
              {lang === 'id' ? 'Konfirmasi Identitas Tamu' : 'Confirm Your Stay'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-black cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-neutral-600 leading-relaxed">
          {lang === 'id'
            ? 'Masukkan nama tamu, nomor kamar, dan kode menginap dari resepsionis untuk mengirim permintaan atau melihat riwayat pesanan.'
            : 'Enter your guest name, room number, and stay code from reception to submit requests or view your orders.'}
        </p>

        <button
          type="button"
          onClick={fillDemo}
          className="w-full flex items-center justify-between px-3 py-2 bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 hover:border-black transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            {lang === 'id' ? 'Isi Data Demo Otomatis' : 'Auto-fill Demo Stay'}
          </span>
          <span className="text-[11px] text-neutral-500 tabular-nums">
            Nadia · 204 · 2048
          </span>
        </button>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.12em] text-neutral-500 font-medium mb-1">
              {lang === 'id' ? 'Nama Lengkap Tamu' : 'Guest Full Name'}
            </label>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Nadia Pratama"
              className="w-full border border-neutral-300 px-3 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-black"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-neutral-500 font-medium mb-1">
                {lang === 'id' ? 'Nomor Kamar' : 'Room Number'}
              </label>
              <input
                type="text"
                required
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="204"
                className="w-full border border-neutral-300 px-3 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-black tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.12em] text-neutral-500 font-medium mb-1">
                {lang === 'id' ? 'Kode Menginap' : 'Stay Code'}
              </label>
              <input
                type="text"
                required
                value={stayCode}
                onChange={(e) => setStayCode(e.target.value)}
                placeholder="2048"
                className="w-full border border-neutral-300 px-3 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-black tabular-nums"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-neutral-100 border-l-2 border-black text-xs text-neutral-800 space-y-2">
              <p>{error}</p>
              <a
                href={`tel:${PROPERTY_INFO.frontOfficePhone}`}
                className="inline-flex items-center gap-1.5 font-semibold text-black underline underline-offset-2"
              >
                <Phone className="w-3 h-3" />
                {lang === 'id' ? 'Hubungi Front Office' : 'Call Front Office'}
              </a>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-3 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {lang === 'id' ? 'Verifikasi & Lanjutkan' : 'Verify & Continue'}
          </button>
        </form>
      </div>
    </div>
  );
};
