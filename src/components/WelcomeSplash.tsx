'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronUp, CloudSun } from 'lucide-react';
import type { Language } from '../types';
import { PROPERTY_INFO } from '../data/propertyData';

interface WelcomeSplashProps {
  lang: Language;
  guestName: string;
  visible: boolean;
  onDismiss: () => void;
}

function getJakartaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }
}

function getJakartaDate(lang: Language): string {
  try {
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
      timeZone: 'Asia/Jakarta',
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(new Date());
  } catch {
    return '';
  }
}

export const WelcomeSplash: React.FC<WelcomeSplashProps> = ({
  lang,
  guestName,
  visible,
  onDismiss,
}) => {
  const [time, setTime] = useState<string>('10:30');
  const [dateLabel, setDateLabel] = useState<string>('');
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startYRef = useRef<number | null>(null);
  const dragYRef = useRef(0);
  const startTimeRef = useRef(0);

  useEffect(() => {
    const update = () => {
      setTime(getJakartaTime());
      setDateLabel(getJakartaDate(lang));
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, [lang]);

  const firstName = guestName.trim().split(' ')[0] || 'Toby';

  const startDrag = (clientY: number) => {
    startYRef.current = clientY;
    startTimeRef.current = performance.now();
    dragYRef.current = 0;
    setIsDragging(true);
  };

  const moveDrag = (clientY: number) => {
    if (startYRef.current === null) return;
    const delta = clientY - startYRef.current;
    if (delta < 0) {
      dragYRef.current = delta;
      setDragY(delta);
    }
  };

  const endDrag = () => {
    if (startYRef.current === null) return;
    const delta = dragYRef.current;
    const elapsed = Math.max(1, performance.now() - startTimeRef.current);
    const velocity = Math.abs(delta) / elapsed; // px/ms

    if (delta < -65 || (delta < -25 && velocity > 0.35)) {
      onDismiss();
    }
    startYRef.current = null;
    dragYRef.current = 0;
    setIsDragging(false);
    setDragY(0);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY > 24 && visible) {
      onDismiss();
    }
  };

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const suiteImageSrc = `${basePath}/images/suite-hero.jpg`;

  return (
    <div
      onTouchStart={(e) => {
        if (e.touches[0]) startDrag(e.touches[0].clientY);
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) moveDrag(e.touches[0].clientY);
      }}
      onTouchEnd={endDrag}
      onTouchCancel={endDrag}
      onPointerDown={(e) => {
        if (e.pointerType === 'touch') return;
        startDrag(e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        moveDrag(e.clientY);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'touch') return;
        endDrag();
      }}
      onPointerCancel={(e) => {
        if (e.pointerType === 'touch') return;
        endDrag();
      }}
      onWheel={handleWheel}
      style={{
        transform: visible
          ? `translateY(${dragY}px)`
          : 'translateY(-105%)',
        transition: isDragging
          ? 'none'
          : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease',
      }}
      className={`absolute inset-0 z-30 flex flex-col justify-between px-7 py-10 bg-[#10100F] text-white select-none touch-none overflow-hidden ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Full-bleed suite bedroom photo with subtle Ken Burns zoom-in */}
      <img
        key={visible ? 'splash-visible' : 'splash-hidden'}
        src={suiteImageSrc}
        alt="The Heirloom Slipi Suite"
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
        className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center ${
          visible ? 'animate-suite-zoom' : ''
        }`}
      />

      {/* Refined dark editorial gradient scrim for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75"
      />

      {/* Top Brand + Location */}
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/55">
            {PROPERTY_INFO.locationLabel}
          </p>
          <p className="text-sm font-semibold tracking-[-0.02em] text-white mt-0.5">
            {PROPERTY_INFO.name}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/10 px-3 py-1.5 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6C3A1]" />
          <span className="text-[10px] font-light tracking-wide text-white/80">
            Suite {PROPERTY_INFO.validStay.room}
          </span>
        </div>
      </div>

      {/* Center Greeting: Hi, Toby! */}
      <div className="relative my-auto space-y-6">
        <div className="inline-flex items-center gap-2 text-[11px] font-light text-white/65 tracking-wide">
          <CloudSun className="w-3.5 h-3.5 text-[#D6C3A1]" />
          <span>{PROPERTY_INFO.weather.city}</span>
          <span className="text-white/25">·</span>
          <span className="tabular-nums font-medium text-white/85">
            {PROPERTY_INFO.weather.temp}C
          </span>
          <span className="text-white/25">·</span>
          <span>{PROPERTY_INFO.weather.condition[lang]}</span>
        </div>

        <div className="space-y-1">
          <h1 className="text-[64px] leading-[0.94] tracking-[-0.045em] font-extralight text-white/90">
            Hi,
          </h1>
          <p className="text-[64px] leading-[0.96] tracking-[-0.045em] font-bold text-white">
            {firstName}!
          </p>
        </div>

        <div className="flex items-center gap-3 text-[12px] text-white/50 font-light pt-1">
          <span className="tabular-nums text-white/85 font-semibold">{time} WIB</span>
          {dateLabel && (
            <>
              <span className="w-1 h-1 rounded-full bg-white/25" />
              <span>{dateLabel}</span>
            </>
          )}
        </div>
      </div>

      {/* Minimalist Swipe-Up Thin Animated Arrow Indicator */}
      <div className="relative flex flex-col items-center gap-1.5 pt-4 pb-2 pointer-events-none">
        <ChevronUp className="w-6 h-6 text-white/85 stroke-[1.25] animate-slide-hint" />
        <span className="text-[10px] font-extralight uppercase tracking-[0.26em] text-white/60">
          {lang === 'id' ? 'Geser ke atas' : 'Slide up'}
        </span>
      </div>
    </div>
  );
};
