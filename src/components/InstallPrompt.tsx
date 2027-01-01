'use client';

import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import type { Language } from '../types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface InstallPromptProps {
  lang: Language;
}

const STORAGE_KEY = 'heirloom_install_prompt_dismissed';

export const InstallPrompt: React.FC<InstallPromptProps> = ({ lang }) => {
  const [visible, setVisible] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);

  const isIos =
    typeof window !== 'undefined' && /iPad|iPhone|iPod/.test(window.navigator.userAgent);

  useEffect(() => {
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window.navigator as any).standalone === true;

    if (isStandalone) return;

    try {
      if (localStorage.getItem(STORAGE_KEY) === 'true') return;
    } catch {
      // Ignore storage restrictions
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Show first-open install notification even if browser doesn't emit beforeinstallprompt (e.g., iOS Safari)
    const timer = setTimeout(() => {
      setVisible(true);
    }, 900);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      clearTimeout(timer);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        handleDismiss();
      }
      setDeferredPrompt(null);
      return;
    }
    setShowInstructions((s) => !s);
  };

  if (!visible) return null;

  return (
    <div className="absolute top-3 left-3 right-3 z-40 rounded-2xl bg-[#141413]/92 backdrop-blur-md text-white border border-white/15 p-3.5 shadow-xl">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-white text-[#141413] flex items-center justify-center shrink-0">
          <Download className="w-4 h-4 stroke-[2]" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-bold tracking-[-0.01em] leading-tight">
            {lang === 'id' ? 'Pasang Aplikasi The Heirloom' : 'Install The Heirloom App'}
          </p>
          <p className="text-[11px] font-light text-white/70 mt-0.5 leading-snug">
            {lang === 'id'
              ? 'Tambahkan ke layar utama HP untuk akses cepat selama menginap.'
              : 'Add to your home screen for instant access during your stay.'}
          </p>

          {showInstructions && (
            <div className="mt-2 rounded-xl bg-white/10 px-2.5 py-2 text-[10px] font-light text-white/90 flex items-center gap-1.5 leading-snug">
              <Share className="w-3 h-3 shrink-0 text-[#D6C3A1]" />
              <span>
                {isIos
                  ? lang === 'id'
                    ? 'Ketuk tombol Share di Safari, lalu pilih "Add to Home Screen".'
                    : 'Tap Share in Safari, then choose "Add to Home Screen".'
                  : lang === 'id'
                    ? 'Buka menu browser (⋮), lalu pilih "Install app" / "Tambahkan ke layar utama".'
                    : 'Open your browser menu (⋮), then choose "Install app" or "Add to Home screen".'}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 mt-2.5">
            <button
              onClick={handleInstallClick}
              className="rounded-full bg-white text-[#141413] px-3.5 py-1 text-[11px] font-semibold hover:bg-[#EAE6DF] transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Install' : 'Install'}
            </button>
            <button
              onClick={handleDismiss}
              className="rounded-full px-2.5 py-1 text-[11px] font-light text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Nanti' : 'Later'}
            </button>
          </div>
        </div>

        <button
          onClick={handleDismiss}
          className="text-white/50 hover:text-white p-0.5 cursor-pointer"
          aria-label="Close install notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
