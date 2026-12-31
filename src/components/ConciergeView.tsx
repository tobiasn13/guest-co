import React, { useEffect, useRef, useState } from 'react';
import {
  Send,
  Phone,
  Bot,
  UserCheck,
  Check,
  X,
  ArrowUpRight,
} from 'lucide-react';
import type {
  ChatMessage,
  Language,
  MainTab,
  ServiceItem,
  StaySession,
} from '../types';
import { PROPERTY_INFO } from '../data/propertyData';
import { nowTime, t } from '../utils/format';

interface ConciergeViewProps {
  lang: Language;
  session: StaySession;
  breakfastHours: string;
  items: ServiceItem[];
  messages: ChatMessage[];
  staffJoined: boolean;
  initialPrompt?: string;
  onClearInitialPrompt: () => void;
  onAddMessage: (msg: ChatMessage) => void;
  onSetStaffJoined: (joined: boolean) => void;
  onNavigateTab: (tab: MainTab) => void;
  onCreateQuickTicket: (item: ServiceItem, qty: number) => string | null;
}

export const ConciergeView: React.FC<ConciergeViewProps> = ({
  lang,
  session,
  breakfastHours,
  items,
  messages,
  staffJoined,
  initialPrompt,
  onClearInitialPrompt,
  onAddMessage,
  onSetStaffJoined,
  onNavigateTab,
  onCreateQuickTicket,
}) => {
  const [input, setInput] = useState('');
  const [confirmedCards, setConfirmedCards] = useState<Record<string, string>>({});
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (initialPrompt) {
      handleSend(initialPrompt);
      onClearInitialPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const topics =
    lang === 'id'
      ? [
          { label: 'Wi-Fi', text: 'Apa password Wi-Fi kamar?' },
          { label: 'Sarapan', text: 'Jam berapa sarapan pagi?' },
          { label: 'Jam Kolam', text: 'Jam buka kolam renang?' },
          { label: 'Minta 2 Handuk', text: 'Minta dua handuk ke kamar' },
          { label: 'Keluhan', text: 'Saya ingin menyampaikan keluhan ke staf' },
        ]
      : [
          { label: 'Wi-Fi', text: 'What is the Wi-Fi password?' },
          { label: 'Breakfast', text: 'What are the breakfast hours?' },
          { label: 'Pool Hours', text: 'When is the pool open?' },
          { label: 'Request 2 Towels', text: 'Please send two towels' },
          { label: 'Report Issue', text: 'I have a complaint and need staff' },
        ];

  const handleSend = (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text) return;
    if (!rawText) setInput('');

    const guestMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'guest',
      text,
      time: nowTime(),
    };
    onAddMessage(guestMsg);

    // If staff already took over, stop AI auto-replies (A03)
    if (staffJoined) return;

    const lower = text.toLowerCase();

    setTimeout(() => {
      // A03: Complaint / human handoff
      if (
        lower.includes('keluhan') ||
        lower.includes('komplain') ||
        lower.includes('staf') ||
        lower.includes('staff') ||
        lower.includes('manusia') ||
        lower.includes('human') ||
        lower.includes('complaint')
      ) {
        onSetStaffJoined(true);
        onAddMessage({
          id: `msg-${Date.now() + 1}`,
          sender: 'staff',
          text:
            lang === 'id'
              ? 'Halo, saya Dewi dari Front Office. Saya telah mengambil alih percakapan ini dan menghentikan balasan otomatis. Ada yang bisa kami bantu segera?'
              : 'Hello, this is Dewi from Front Office. I have taken over this chat and paused automated replies. How may I assist you right away?',
          time: nowTime(),
        });
        return;
      }

      // A02: Action detection (e.g. "Minta dua handuk" / "two towels")
      if (
        lower.includes('handuk') ||
        lower.includes('towel') ||
        lower.includes('bantal') ||
        lower.includes('pillow')
      ) {
        const isPillow = lower.includes('bantal') || lower.includes('pillow');
        const item = items.find((i) => i.id === (isPillow ? 'hk-pillow' : 'hk-towel'));
        const qty =
          lower.includes('dua') || lower.includes('two') || lower.includes('2')
            ? 2
            : lower.includes('tiga') || lower.includes('three') || lower.includes('3')
              ? 3
              : 1;

        if (item) {
          onAddMessage({
            id: `msg-${Date.now() + 1}`,
            sender: 'ai',
            text:
              lang === 'id'
                ? 'Saya menyiapkan ringkasan permintaan berikut. Silakan konfirmasi untuk mengirim tiket ke Housekeeping:'
                : 'I have prepared the request summary below. Please confirm to send the ticket to Housekeeping:',
            time: nowTime(),
            actionCard: {
              itemId: item.id,
              itemTitle: t(item.title, lang),
              qty,
              room: session.verified ? session.room : PROPERTY_INFO.validStay.room,
            },
          });
          return;
        }
      }

      // A01: Wi-Fi
      if (lower.includes('wifi') || lower.includes('wi-fi') || lower.includes('internet')) {
        onAddMessage({
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          text:
            lang === 'id'
              ? `Jaringan Wi-Fi kami adalah "${PROPERTY_INFO.wifiName}" dengan kata sandi "${PROPERTY_INFO.wifiPass}". Tersedia gratis di seluruh area properti.`
              : `Our Wi-Fi network is "${PROPERTY_INFO.wifiName}" with password "${PROPERTY_INFO.wifiPass}". Complimentary across the property.`,
          time: nowTime(),
          sourceLabel: lang === 'id' ? 'Sumber: Info Properti' : 'Source: Property Info',
          sourceTab: 'info',
        });
        return;
      }

      // A01: Breakfast (live from Admin state!)
      if (lower.includes('sarapan') || lower.includes('breakfast') || lower.includes('makan pagi')) {
        onAddMessage({
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          text:
            lang === 'id'
              ? `Sarapan disajikan setiap hari pukul ${breakfastHours} di Pendopo Kitchen & Bar (Lantai Dasar, Sayap Timur).`
              : `Breakfast is served daily from ${breakfastHours} at Pendopo Kitchen & Bar (Ground Floor, East Wing).`,
          time: nowTime(),
          sourceLabel: lang === 'id' ? 'Sumber: Direktori Restoran' : 'Source: Dining Directory',
          sourceTab: 'info',
        });
        return;
      }

      // A01: Pool hours
      if (lower.includes('kolam') || lower.includes('pool') || lower.includes('renang')) {
        onAddMessage({
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          text:
            lang === 'id'
              ? 'Courtyard Lap Pool buka setiap hari pukul 07:00 – 20:00. Handuk kolam tersedia langsung di sisi dek.'
              : 'The Courtyard Lap Pool is open daily from 07:00 – 20:00. Fresh pool towels are provided poolside.',
          time: nowTime(),
          sourceLabel: lang === 'id' ? 'Sumber: Fasilitas' : 'Source: Facilities',
          sourceTab: 'info',
        });
        return;
      }

      // A01: Fallback when data is not found -> direct to staff without fabricating
      onAddMessage({
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text:
          lang === 'id'
            ? 'Informasi tersebut belum tersedia di panduan properti kami. Saya dapat menghubungkan Anda dengan tim Front Office untuk membantu secara langsung.'
            : 'That detail is not listed in our property guide yet. I can connect you directly with our Front Office team to assist.',
        time: nowTime(),
      });
    }, 350);
  };

  const handleConfirmAction = (msgId: string, itemId: string, qty: number) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;
    const ticketId = onCreateQuickTicket(item, qty);
    if (ticketId) {
      setConfirmedCards((prev) => ({ ...prev, [msgId]: ticketId }));
      onAddMessage({
        id: `msg-${Date.now() + 2}`,
        sender: 'ai',
        text:
          lang === 'id'
            ? `Permintaan Anda telah diteruskan ke Housekeeping dengan nomor tiket ${ticketId}. Anda dapat memantau progresnya di tab Orders.`
            : `Your request has been sent to Housekeeping under ticket ${ticketId}. You can track its progress in the Orders tab.`,
        time: nowTime(),
        sourceLabel: lang === 'id' ? 'Lihat Orders' : 'View Orders',
        sourceTab: 'orders',
      });
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-148px)] sm:h-[650px]">
      {/* Transparency Header */}
      <div className="border border-neutral-200 bg-[#FAFAFA] p-3.5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-start gap-2.5">
          {staffJoined ? (
            <UserCheck className="w-4 h-4 text-black mt-0.5 shrink-0" />
          ) : (
            <Bot className="w-4 h-4 text-black mt-0.5 shrink-0" />
          )}
          <div className="text-[11px] leading-snug text-neutral-600">
            {staffJoined ? (
              <span className="font-semibold text-black">
                {lang === 'id'
                  ? 'Staf Front Office bergabung. Balasan otomatis AI dijeda.'
                  : 'Front Office staff joined. AI auto-replies paused.'}
              </span>
            ) : (
              <span>
                {lang === 'id'
                  ? 'AI memakai informasi resmi hotel. Staf dapat bergabung kapan saja.'
                  : 'AI uses live property info. Staff can join anytime.'}
              </span>
            )}
          </div>
        </div>

        <a
          href={`tel:${PROPERTY_INFO.frontOfficePhone}`}
          className="shrink-0 inline-flex items-center gap-1 border border-black px-2.5 py-1.5 text-[11px] font-semibold text-black hover:bg-black hover:text-white transition-colors"
        >
          <Phone className="w-3 h-3" />
          {lang === 'id' ? 'Telepon' : 'Call'}
        </a>
      </div>

      {/* Topic Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3 shrink-0">
        {topics.map((topic) => (
          <button
            key={topic.label}
            onClick={() => handleSend(topic.text)}
            className="shrink-0 border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-black hover:text-black transition-colors cursor-pointer"
          >
            {topic.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-2">
        {messages.map((msg) => {
          const isGuest = msg.sender === 'guest';
          const ticketId = confirmedCards[msg.id];
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isGuest ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] px-3.5 py-2.5 text-xs leading-relaxed ${
                  isGuest
                    ? 'bg-black text-white'
                    : msg.sender === 'staff'
                      ? 'bg-neutral-100 border-l-2 border-black text-black'
                      : 'bg-white border border-neutral-200 text-black'
                }`}
              >
                {msg.sender === 'staff' && (
                  <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-neutral-500 mb-1">
                    Front Office
                  </p>
                )}
                <p>{msg.text}</p>

                {msg.sourceLabel && msg.sourceTab && (
                  <button
                    onClick={() => onNavigateTab(msg.sourceTab!)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold underline underline-offset-2 text-black cursor-pointer"
                  >
                    {msg.sourceLabel}
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                )}

                {msg.actionCard && (
                  <div className="mt-3 border border-neutral-200 bg-[#FAFAFA] p-3 space-y-2.5">
                    <div className="flex justify-between text-[11px] text-neutral-500">
                      <span>{lang === 'id' ? 'Ringkasan Permintaan' : 'Request Summary'}</span>
                      <span className="tabular-nums font-medium text-black">
                        {lang === 'id' ? `Kamar ${msg.actionCard.room}` : `Room ${msg.actionCard.room}`}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-black">
                      {msg.actionCard.qty}× {msg.actionCard.itemTitle}
                    </p>

                    {ticketId ? (
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-black">
                        <Check className="w-3.5 h-3.5" />
                        {lang === 'id' ? `Terkirim (${ticketId})` : `Submitted (${ticketId})`}
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            handleConfirmAction(
                              msg.id,
                              msg.actionCard!.itemId,
                              msg.actionCard!.qty
                            )
                          }
                          className="flex-1 bg-black text-white py-1.5 text-[11px] font-semibold hover:bg-neutral-800 cursor-pointer"
                        >
                          {lang === 'id' ? 'Konfirmasi' : 'Confirm'}
                        </button>
                        <button
                          onClick={() =>
                            setConfirmedCards((prev) => ({
                              ...prev,
                              [msg.id]: 'cancelled',
                            }))
                          }
                          className="px-2.5 border border-neutral-300 text-neutral-600 py-1.5 text-[11px] hover:border-black cursor-pointer"
                          aria-label="Cancel"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <span className="text-[10px] text-neutral-400 mt-1 tabular-nums">
                {msg.time}
              </span>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="pt-2 border-t border-neutral-200 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === 'id'
              ? 'Tulis pertanyaan atau "Minta dua handuk"...'
              : 'Ask a question or "Need two towels"...'
          }
          className="flex-1 border border-neutral-300 px-3 py-2.5 text-xs text-black placeholder:text-neutral-400 focus:outline-none focus:border-black"
        />
        <button
          type="submit"
          className="bg-black text-white p-2.5 hover:bg-neutral-800 transition-colors cursor-pointer"
          aria-label="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
