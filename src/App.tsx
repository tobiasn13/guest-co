'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Home,
  MessageSquare,
  LayoutGrid,
  ClipboardList,
  Info,
  SlidersHorizontal,
  CheckCircle2,
} from 'lucide-react';
import type {
  CategoryId,
  ChatMessage,
  Language,
  MainTab,
  OrderTicket,
  ServiceItem,
  SpaBooking,
  StaySession,
} from './types';
import {
  INITIAL_BOOKINGS,
  INITIAL_ORDERS,
  INITIAL_SERVICE_ITEMS,
  PROPERTY_INFO,
} from './data/propertyData';
import { nowTime, t } from './utils/format';
import { QrPanel } from './components/QrPanel';
import { VerificationModal } from './components/VerificationModal';
import { HomeView } from './components/HomeView';
import { ConciergeView } from './components/ConciergeView';
import { ServicesView } from './components/ServicesView';
import { OrdersView } from './components/OrdersView';
import { InfoView } from './components/InfoView';
import { StaffAdminPanel } from './components/StaffAdminPanel';
import { WelcomeSplash } from './components/WelcomeSplash';
import { InstallPrompt } from './components/InstallPrompt';

const IDLE_TIMEOUT_MS = 45_000;

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);

  const [session, setSession] = useState<StaySession>({
    verified: false,
    guestName: '',
    room: '',
    stayCode: '',
  });
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const [items, setItems] = useState<ServiceItem[]>(INITIAL_SERVICE_ITEMS);
  const [breakfastHours, setBreakfastHours] = useState(PROPERTY_INFO.defaultBreakfastHours);
  const [orders, setOrders] = useState<OrderTicket[]>(INITIAL_ORDERS);
  const [bookings, setBookings] = useState<SpaBooking[]>(INITIAL_BOOKINGS);
  const [ticketSeq, setTicketSeq] = useState(1209);
  const [bookingSeq, setBookingSeq] = useState(201);

  const [showStaffPanel, setShowStaffPanel] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Concierge state
  const [staffJoined, setStaffJoined] = useState(false);
  const [conciergePrompt, setConciergePrompt] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: 'Hi Toby, welcome to The Heirloom Slipi. Ask me anything about dining, facilities, or request room service.',
      time: '09:00',
    },
  ]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [activeTab, selectedCategory]);

  // Return to full-screen welcome splash when idle
  useEffect(() => {
    if (showWelcome) return;

    let timer: ReturnType<typeof setTimeout>;
    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setShowWelcome(true);
      }, IDLE_TIMEOUT_MS);
    };

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'pointermove',
      'keydown',
      'wheel',
      'touchstart',
    ];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, { passive: true }));
    resetTimer();

    return () => {
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [showWelcome]);

  // Keep browser history in sync so Back navigates to previous in-app screen
  const isPoppingRef = useRef(false);
  const navStateRef = useRef({
    activeTab,
    selectedCategory,
    showWelcome,
    verifyModalOpen,
    showStaffPanel,
  });

  useEffect(() => {
    navStateRef.current = {
      activeTab,
      selectedCategory,
      showWelcome,
      verifyModalOpen,
      showStaffPanel,
    };
  }, [activeTab, selectedCategory, showWelcome, verifyModalOpen, showStaffPanel]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.history.replaceState(
      { guestCo: true, activeTab: 'home', selectedCategory: null },
      ''
    );

    const handlePopState = (e: PopStateEvent) => {
      isPoppingRef.current = true;
      const current = navStateRef.current;

      // Priority 1: close modals/panels first
      if (current.verifyModalOpen) {
        setVerifyModalOpen(false);
        setPendingAction(null);
        window.history.pushState(
          {
            guestCo: true,
            activeTab: current.activeTab,
            selectedCategory: current.selectedCategory,
          },
          ''
        );
        return;
      }

      if (current.showStaffPanel) {
        setShowStaffPanel(false);
        window.history.pushState(
          {
            guestCo: true,
            activeTab: current.activeTab,
            selectedCategory: current.selectedCategory,
          },
          ''
        );
        return;
      }

      // Priority 2: restore popped in-app tab/category without re-opening splash
      const state = e.state;
      if (state && state.guestCo) {
        const nextTab = (state.activeTab ?? 'home') as MainTab;
        const nextCat = (state.selectedCategory ?? null) as CategoryId | null;
        if (
          nextTab === 'home' &&
          nextCat === null &&
          current.activeTab === 'home' &&
          current.selectedCategory === null &&
          !current.showWelcome
        ) {
          setShowWelcome(true);
          window.history.pushState(
            { guestCo: true, activeTab: 'home', selectedCategory: null },
            ''
          );
          return;
        }
        setActiveTab(nextTab);
        setSelectedCategory(nextCat);
        setShowWelcome(false);
        return;
      }

      // Priority 3: step back gracefully inside the app instead of leaving
      if (current.selectedCategory) {
        setSelectedCategory(null);
        window.history.pushState(
          { guestCo: true, activeTab: current.activeTab, selectedCategory: null },
          ''
        );
      } else if (current.activeTab !== 'home') {
        setActiveTab('home');
        setSelectedCategory(null);
        window.history.pushState(
          { guestCo: true, activeTab: 'home', selectedCategory: null },
          ''
        );
      } else if (!current.showWelcome) {
        setShowWelcome(true);
        window.history.pushState(
          { guestCo: true, activeTab: 'home', selectedCategory: null },
          ''
        );
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }
    const prev = window.history.state;
    if (
      prev &&
      prev.guestCo &&
      prev.activeTab === activeTab &&
      prev.selectedCategory === selectedCategory
    ) {
      return;
    }
    window.history.pushState(
      { guestCo: true, activeTab, selectedCategory },
      ''
    );
  }, [activeTab, selectedCategory]);

  const requireVerified = (action: () => void) => {
    if (session.verified) {
      action();
    } else {
      setPendingAction(() => action);
      setVerifyModalOpen(true);
    }
  };

  const handleVerified = (guestName: string, room: string, stayCode: string) => {
    setSession({ verified: true, guestName, room, stayCode });
    setVerifyModalOpen(false);
    showToast(
      lang === 'id'
        ? `Terverifikasi: Kamar ${room}`
        : `Verified: Room ${room}`
    );
    if (pendingAction) {
      const fn = pendingAction;
      setPendingAction(null);
      fn();
    }
  };

  const createTicket = (
    department: ServiceItem['department'],
    categoryLabel: string,
    lines: OrderTicket['items'],
    note?: string,
    totals?: { subtotal: number; serviceCharge: number; tax: number; total: number }
  ): string => {
    const id = `GK-${ticketSeq}`;
    setTicketSeq((s) => s + 1);
    const time = nowTime();
    const room = session.room || PROPERTY_INFO.validStay.room;
    const guestName = session.guestName || PROPERTY_INFO.validStay.guestName;

    const newTicket: OrderTicket = {
      id,
      room,
      guestName,
      categoryLabel,
      department,
      items: lines,
      subtotal: totals?.subtotal ?? 0,
      serviceCharge: totals?.serviceCharge ?? 0,
      tax: totals?.tax ?? 0,
      total: totals?.total ?? 0,
      note,
      status: 'Baru',
      createdAt: time,
      updatedAt: time,
      isPaid: false,
      events: [{ status: 'Baru', actor: `Tamu (Kamar ${room})`, time }],
    };

    setOrders((prev) => [newTicket, ...prev]);
    showToast(
      lang === 'id' ? `Tiket ${id} dikirim ke ${department}` : `Ticket ${id} sent to ${department}`
    );
    return id;
  };

  const handleSubmitRequest = (item: ServiceItem, qty: number, note: string) => {
    requireVerified(() => {
      createTicket(
        item.department,
        item.categoryId,
        [{ itemId: item.id, title: t(item.title, lang), qty, price: item.price, note }],
        note
      );
      setActiveTab('orders');
    });
  };

  const handleSubmitDiningCart = (
    lines: { item: ServiceItem; qty: number; note: string }[],
    note: string
  ) => {
    requireVerified(() => {
      const subtotal = lines.reduce((sum, l) => sum + (l.item.price ?? 0) * l.qty, 0);
      const serviceCharge = Math.round(subtotal * 0.1);
      const tax = Math.round((subtotal + serviceCharge) * 0.11);
      const total = subtotal + serviceCharge + tax;

      createTicket(
        'Dining',
        'dining',
        lines.map((l) => ({
          itemId: l.item.id,
          title: t(l.item.title, lang),
          qty: l.qty,
          price: l.item.price,
        })),
        note,
        { subtotal, serviceCharge, tax, total }
      );
      setActiveTab('orders');
    });
  };

  const handleSubmitSpaBooking = (
    treatmentName: string,
    date: string,
    slot: string,
    participants: number,
    notes: string
  ) => {
    requireVerified(() => {
      const id = `BK-${bookingSeq}`;
      setBookingSeq((s) => s + 1);
      const room = session.room || PROPERTY_INFO.validStay.room;
      const guestName = session.guestName || PROPERTY_INFO.validStay.guestName;

      const newBooking: SpaBooking = {
        id,
        treatmentName,
        date,
        slot,
        participants,
        pricePerReservation: 350000,
        notes,
        status: 'Menunggu hotel',
        room,
        guestName,
        createdAt: nowTime(),
      };
      setBookings((prev) => [newBooking, ...prev]);
      showToast(
        lang === 'id'
          ? `Reservasi ${id} menunggu konfirmasi hotel`
          : `Booking ${id} awaiting hotel confirmation`
      );
      setActiveTab('orders');
    });
  };

  const handleQuickConciergeTicket = (item: ServiceItem, qty: number): string | null => {
    if (!session.verified) {
      setVerifyModalOpen(true);
      return null;
    }
    return createTicket(item.department, item.categoryId, [
      { itemId: item.id, title: t(item.title, lang), qty, price: item.price },
    ]);
  };

  const handleAdvanceOrder = (
    ticketId: string,
    nextStatus: 'Diterima' | 'Diproses' | 'Selesai'
  ) => {
    const time = nowTime();
    setOrders((prev) =>
      prev.map((o) =>
        o.id === ticketId
          ? {
              ...o,
              status: nextStatus,
              updatedAt: time,
              events: [...o.events, { status: nextStatus, actor: 'Staf', time }],
            }
          : o
      )
    );
  };

  const handleRejectOrder = (ticketId: string, reason: string) => {
    const time = nowTime();
    setOrders((prev) =>
      prev.map((o) =>
        o.id === ticketId
          ? {
              ...o,
              status: 'Ditolak',
              rejectionReason: reason,
              updatedAt: time,
              events: [...o.events, { status: 'Ditolak', actor: 'Staf', time }],
            }
          : o
      )
    );
  };

  const handleCancelOrder = (ticketId: string) => {
    const time = nowTime();
    setOrders((prev) =>
      prev.map((o) =>
        o.id === ticketId && o.status === 'Baru'
          ? {
              ...o,
              status: 'Dibatalkan',
              updatedAt: time,
              events: [...o.events, { status: 'Dibatalkan', actor: 'Tamu', time }],
            }
          : o
      )
    );
  };

  const activeTicketCount = orders.filter(
    (o) => o.status === 'Baru' || o.status === 'Diterima' || o.status === 'Diproses'
  ).length;

  const navItems: { id: MainTab; label: { id: string; en: string }; icon: React.ReactNode }[] = [
    { id: 'home', label: { id: 'Home', en: 'Home' }, icon: <Home className="w-[18px] h-[18px]" /> },
    {
      id: 'concierge',
      label: { id: 'Concierge', en: 'Concierge' },
      icon: <MessageSquare className="w-[18px] h-[18px]" />,
    },
    {
      id: 'services',
      label: { id: 'Services', en: 'Services' },
      icon: <LayoutGrid className="w-[18px] h-[18px]" />,
    },
    {
      id: 'orders',
      label: { id: 'Orders', en: 'Orders' },
      icon: <ClipboardList className="w-[18px] h-[18px]" />,
    },
    { id: 'info', label: { id: 'Info', en: 'Info' }, icon: <Info className="w-[18px] h-[18px]" /> },
  ];

  return (
    <div className="h-[100dvh] overflow-hidden bg-[#161514] text-[#F5F3EF] flex justify-center">
      {/* Desktop Left QR & Stay Info Panel */}
      <QrPanel
        lang={lang}
        session={session}
        showStaffPanel={showStaffPanel}
        onToggleStaffPanel={() => setShowStaffPanel((s) => !s)}
        activeTicketCount={activeTicketCount}
      />

      {/* Centered Mobile Guest App Viewport (360-430px) */}
      <main className="flex-1 flex justify-center bg-[#1E1D1B] lg:bg-[#161514] h-full overflow-hidden">
        <div className="w-full max-w-[430px] bg-[#1E1D1B] lg:border-x lg:border-white/[0.08] flex flex-col h-full overflow-hidden relative">
          {/* First-open Install-to-Phone PWA Notification */}
          <InstallPrompt lang={lang} />

          {/* Full-screen Welcome Splash Slide (Hi, Toby!) */}
          <WelcomeSplash
            lang={lang}
            guestName={session.guestName || PROPERTY_INFO.validStay.guestName}
            visible={showWelcome}
            onDismiss={() => setShowWelcome(false)}
          />

          {/* Top Bar */}
          <header className="shrink-0 z-20 bg-[#1E1D1B]/95 backdrop-blur-md border-b border-white/[0.07] px-5 py-3.5 flex items-center justify-between">
            <button
              onClick={() => {
                if (activeTab === 'home' && !selectedCategory) {
                  setShowWelcome(true);
                } else {
                  setActiveTab('home');
                  setSelectedCategory(null);
                }
              }}
              className="text-[17px] tracking-[-0.03em] text-[#F5F3EF] cursor-pointer"
            >
              <span className="font-extralight text-white/80">The </span>
              <span className="font-bold">Heirloom</span>
            </button>

            <div className="flex items-center gap-2">
              {/* Language Toggle */}
              <div className="inline-flex rounded-full bg-[#2A2926] p-0.5 text-[10px] font-semibold border border-white/[0.06]">
                <button
                  onClick={() => setLang('id')}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    lang === 'id' ? 'bg-[#D6C3A1] text-[#1C1B19]' : 'text-[#A8A29A] hover:text-white'
                  }`}
                >
                  ID
                </button>
                <button
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    lang === 'en' ? 'bg-[#D6C3A1] text-[#1C1B19]' : 'text-[#A8A29A] hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Mobile Staff Toggle */}
              <button
                onClick={() => setShowStaffPanel((s) => !s)}
                className="lg:hidden p-2 rounded-full bg-[#2A2926] text-[#F5F3EF] hover:bg-[#35332F] border border-white/[0.06] cursor-pointer"
                aria-label="Toggle Staff Queue"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </button>
            </div>
          </header>

          {/* Toast */}
          {toast && (
            <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#F5F3EF] text-[#1C1B19] rounded-full px-4 py-2 text-xs font-semibold flex items-center gap-2 shadow-xl">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{toast}</span>
            </div>
          )}

          {/* View Body */}
          <div
            ref={scrollRef}
            className={
              activeTab === 'concierge'
                ? 'soft-dark-panel flex-1 min-h-0 px-5 py-4 flex flex-col overflow-hidden'
                : activeTab === 'home'
                  ? 'flex-1 min-h-0 px-5 pt-5 pb-20 overflow-y-auto overscroll-contain'
                  : 'soft-dark-panel flex-1 min-h-0 px-5 pt-5 pb-20 overflow-y-auto overscroll-contain'
            }
          >
            {activeTab === 'home' && (
              <HomeView
                lang={lang}
                session={session}
                breakfastHours={breakfastHours}
                items={items}
                onNavigateTab={(tab) => {
                  setActiveTab(tab);
                  setSelectedCategory(null);
                }}
                onOpenCategory={(cat) => {
                  setSelectedCategory(cat);
                  setActiveTab('services');
                }}
                onSelectServiceItem={(item) => {
                  setSelectedCategory(item.categoryId);
                  setActiveTab('services');
                }}
                onOpenConciergeWithPrompt={(prompt) => {
                  setConciergePrompt(prompt);
                  setActiveTab('concierge');
                }}
                onOpenVerify={() => setVerifyModalOpen(true)}
              />
            )}

            {activeTab === 'concierge' && (
              <ConciergeView
                lang={lang}
                session={session}
                breakfastHours={breakfastHours}
                items={items}
                messages={messages}
                staffJoined={staffJoined}
                initialPrompt={conciergePrompt}
                onClearInitialPrompt={() => setConciergePrompt(undefined)}
                onAddMessage={(msg) => setMessages((prev) => [...prev, msg])}
                onSetStaffJoined={setStaffJoined}
                onNavigateTab={setActiveTab}
                onCreateQuickTicket={handleQuickConciergeTicket}
              />
            )}

            {activeTab === 'services' && (
              <ServicesView
                lang={lang}
                session={session}
                items={items}
                selectedCategory={selectedCategory}
                bookings={bookings}
                onSelectCategory={setSelectedCategory}
                onSubmitDiningCart={handleSubmitDiningCart}
                onSubmitRequest={handleSubmitRequest}
                onSubmitSpaBooking={handleSubmitSpaBooking}
              />
            )}

            {activeTab === 'orders' && (
              <OrdersView
                lang={lang}
                session={session}
                orders={orders}
                bookings={bookings}
                onOpenVerify={() => setVerifyModalOpen(true)}
                onCancelOrder={handleCancelOrder}
                onCancelBooking={(id) =>
                  setBookings((prev) =>
                    prev.map((b) => (b.id === id ? { ...b, status: 'Dibatalkan' } : b))
                  )
                }
              />
            )}

            {activeTab === 'info' && (
              <InfoView
                lang={lang}
                breakfastHours={breakfastHours}
                onNavigateTab={(tab) => {
                  setActiveTab(tab);
                  setSelectedCategory(null);
                }}
              />
            )}
          </div>

          {/* Fixed Bottom Navigation (5 Tabs) */}
          <nav className="shrink-0 z-20 bg-[#1E1D1B]/95 backdrop-blur-md border-t border-white/[0.08] grid grid-cols-5">
            {navItems.map((nav) => {
              const isActive = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => {
                    setActiveTab(nav.id);
                    if (nav.id !== 'services') setSelectedCategory(null);
                  }}
                  className={`relative py-2.5 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    isActive ? 'text-[#F5F3EF]' : 'text-[#8C867E] hover:text-white/80'
                  }`}
                >
                  {isActive && (
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-[#D6C3A1]" />
                  )}
                  <div className="relative">
                    {nav.icon}
                    {nav.id === 'orders' && activeTicketCount > 0 && session.verified && (
                      <span className="absolute -top-1 -right-2 bg-[#D6C3A1] text-[#1C1B19] text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center tabular-nums">
                        {activeTicketCount}
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] tracking-wide ${isActive ? 'font-semibold' : 'font-light'}`}>
                    {t(nav.label, lang)}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </main>

      {/* Staff Queue & Admin Side Panel */}
      {showStaffPanel && (
        <div className="fixed inset-0 z-40 lg:static lg:inset-auto flex justify-end bg-black/40 lg:bg-transparent">
          <StaffAdminPanel
            lang={lang}
            orders={orders}
            bookings={bookings}
            items={items}
            breakfastHours={breakfastHours}
            onClose={() => setShowStaffPanel(false)}
            onAdvanceOrder={handleAdvanceOrder}
            onRejectOrder={handleRejectOrder}
            onUpdateBookingStatus={(id, status) =>
              setBookings((prev) =>
                prev.map((b) => (b.id === id ? { ...b, status } : b))
              )
            }
            onToggleItemAvailability={(itemId) =>
              setItems((prev) =>
                prev.map((i) => (i.id === itemId ? { ...i, available: !i.available } : i))
              )
            }
            onUpdateBreakfastHours={(hours) => {
              setBreakfastHours(hours);
              showToast(
                lang === 'id'
                  ? `Jam sarapan diperbarui: ${hours}`
                  : `Breakfast hours updated: ${hours}`
              );
            }}
          />
        </div>
      )}

      {/* Stay Verification Modal (G02) */}
      <VerificationModal
        lang={lang}
        isOpen={verifyModalOpen}
        onClose={() => {
          setVerifyModalOpen(false);
          setPendingAction(null);
        }}
        onVerified={handleVerified}
      />
    </div>
  );
}

export default App;
