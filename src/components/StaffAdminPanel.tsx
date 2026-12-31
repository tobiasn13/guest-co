import React, { useState } from 'react';
import { X, Check, Clock, AlertCircle } from 'lucide-react';
import type {
  Department,
  Language,
  OrderTicket,
  ServiceItem,
  SpaBooking,
} from '../types';
import { t } from '../utils/format';

interface StaffAdminPanelProps {
  lang: Language;
  orders: OrderTicket[];
  bookings: SpaBooking[];
  items: ServiceItem[];
  breakfastHours: string;
  onClose: () => void;
  onAdvanceOrder: (ticketId: string, nextStatus: 'Diterima' | 'Diproses' | 'Selesai') => void;
  onRejectOrder: (ticketId: string, reason: string) => void;
  onUpdateBookingStatus: (bookingId: string, status: 'Dikonfirmasi' | 'Ditolak') => void;
  onToggleItemAvailability: (itemId: string) => void;
  onUpdateBreakfastHours: (hours: string) => void;
}

export const StaffAdminPanel: React.FC<StaffAdminPanelProps> = ({
  lang,
  orders,
  bookings,
  items,
  breakfastHours,
  onClose,
  onAdvanceOrder,
  onRejectOrder,
  onUpdateBookingStatus,
  onToggleItemAvailability,
  onUpdateBreakfastHours,
}) => {
  const [panelTab, setPanelTab] = useState<'queue' | 'admin'>('queue');
  const [deptFilter, setDeptFilter] = useState<'All' | Department>('All');
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [hoursDraft, setHoursDraft] = useState(breakfastHours);

  const departments: ('All' | Department)[] = [
    'All',
    'Housekeeping',
    'Dining',
    'Engineering',
    'Front Office',
    'Spa',
    'Concierge',
  ];

  const filteredOrders =
    deptFilter === 'All' ? orders : orders.filter((o) => o.department === deptFilter);

  return (
    <aside className="w-full lg:w-[400px] shrink-0 border-l border-neutral-200 bg-[#FAFAFA] flex flex-col h-screen sticky top-0 z-40">
      {/* Header */}
      <div className="p-5 bg-white border-b border-neutral-200 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500 font-semibold">
            O01–O04 · Operations
          </span>
          <h2 className="font-editorial text-2xl text-black">
            {lang === 'id' ? 'Antrean Staf & Admin' : 'Staff Queue & Admin'}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-neutral-400 hover:text-black cursor-pointer"
          aria-label="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Mode Switch */}
      <div className="grid grid-cols-2 border-b border-neutral-200 bg-white">
        <button
          onClick={() => setPanelTab('queue')}
          className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
            panelTab === 'queue'
              ? 'border-black text-black'
              : 'border-transparent text-neutral-400 hover:text-black'
          }`}
        >
          {lang === 'id' ? `Antrean (${orders.length})` : `Queue (${orders.length})`}
        </button>
        <button
          onClick={() => setPanelTab('admin')}
          className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
            panelTab === 'admin'
              ? 'border-black text-black'
              : 'border-transparent text-neutral-400 hover:text-black'
          }`}
        >
          {lang === 'id' ? 'Admin Katalog & Jam' : 'Catalog & Hours'}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {panelTab === 'queue' ? (
          <>
            {/* Department Filters */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
              {departments.map((d) => (
                <button
                  key={d}
                  onClick={() => setDeptFilter(d)}
                  className={`shrink-0 px-2.5 py-1 text-[11px] font-medium border cursor-pointer ${
                    deptFilter === d
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-neutral-600 border-neutral-200 hover:border-black'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Spa Bookings awaiting hotel */}
            {bookings.filter((b) => b.status === 'Menunggu hotel').length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-semibold">
                  {lang === 'id' ? 'Reservasi Menunggu Konfirmasi' : 'Pending Bookings'}
                </span>
                {bookings
                  .filter((b) => b.status === 'Menunggu hotel')
                  .map((bk) => (
                    <div key={bk.id} className="bg-white border border-neutral-200 p-3.5 space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>
                          {bk.id} · {lang === 'id' ? `Kamar ${bk.room}` : `Room ${bk.room}`}
                        </span>
                        <span className="tabular-nums">{bk.slot}</span>
                      </div>
                      <p className="text-xs text-neutral-600">
                        {bk.treatmentName} ({bk.date}, {bk.participants} pax)
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => onUpdateBookingStatus(bk.id, 'Dikonfirmasi')}
                          className="flex-1 bg-black text-white py-1.5 text-[11px] font-semibold cursor-pointer"
                        >
                          {lang === 'id' ? 'Konfirmasi' : 'Confirm'}
                        </button>
                        <button
                          onClick={() => onUpdateBookingStatus(bk.id, 'Ditolak')}
                          className="px-3 border border-neutral-300 text-[11px] hover:border-black cursor-pointer"
                        >
                          {lang === 'id' ? 'Tolak' : 'Reject'}
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* Order Tickets */}
            <div className="space-y-3">
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-white border border-neutral-200 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold tabular-nums">{order.id}</span>
                      <span className="text-[11px] text-neutral-500">
                        · {lang === 'id' ? `Kamar ${order.room}` : `Room ${order.room}`}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-neutral-100 font-semibold">
                      {order.status}
                    </span>
                  </div>

                  <div className="text-xs text-black space-y-0.5">
                    {order.items.map((i, idx) => (
                      <div key={idx}>
                        <span className="font-semibold">{i.qty}×</span> {i.title}
                      </div>
                    ))}
                  </div>

                  {order.status === 'Baru' && (
                    <div className="flex items-center gap-1.5 text-[11px] text-neutral-500">
                      <AlertCircle className="w-3.5 h-3.5 text-black" />
                      <span>
                        {lang === 'id'
                          ? 'Target terima awal: 5 menit'
                          : 'Initial acceptance SLA: 5 min'}
                      </span>
                    </div>
                  )}

                  {/* Actions */}
                  {order.status === 'Baru' && (
                    <div className="space-y-2 pt-1">
                      <div className="flex gap-2">
                        <button
                          onClick={() => onAdvanceOrder(order.id, 'Diterima')}
                          className="flex-1 bg-black text-white py-1.5 text-[11px] font-semibold hover:bg-neutral-800 cursor-pointer"
                        >
                          {lang === 'id' ? 'Terima Tugas' : 'Accept Ticket'}
                        </button>
                        <button
                          onClick={() => setRejectingId(order.id)}
                          className="px-3 border border-neutral-300 text-[11px] hover:border-black cursor-pointer"
                        >
                          {lang === 'id' ? 'Tolak' : 'Reject'}
                        </button>
                      </div>

                      {rejectingId === order.id && (
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder={lang === 'id' ? 'Alasan penolakan...' : 'Rejection reason...'}
                            className="flex-1 border border-neutral-300 px-2.5 py-1 text-[11px] focus:outline-none focus:border-black"
                          />
                          <button
                            onClick={() => {
                              onRejectOrder(
                                order.id,
                                rejectReason.trim() ||
                                  (lang === 'id' ? 'Stok habis' : 'Out of stock')
                              );
                              setRejectingId(null);
                              setRejectReason('');
                            }}
                            className="bg-black text-white px-2.5 py-1 text-[11px] cursor-pointer"
                          >
                            OK
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {order.status === 'Diterima' && (
                    <button
                      onClick={() => onAdvanceOrder(order.id, 'Diproses')}
                      className="w-full bg-black text-white py-1.5 text-[11px] font-semibold hover:bg-neutral-800 cursor-pointer"
                    >
                      {lang === 'id' ? 'Mulai Proses' : 'Start Processing'}
                    </button>
                  )}

                  {order.status === 'Diproses' && (
                    <button
                      onClick={() => onAdvanceOrder(order.id, 'Selesai')}
                      className="w-full bg-black text-white py-1.5 text-[11px] font-semibold hover:bg-neutral-800 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      {lang === 'id' ? 'Tandai Selesai' : 'Mark Completed'}
                    </button>
                  )}

                  {order.status === 'Selesai' && (
                    <div className="flex items-center gap-1 text-[11px] text-neutral-500">
                      <Clock className="w-3 h-3" />
                      {lang === 'id' ? 'Selesai pukul' : 'Completed at'} {order.updatedAt}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Admin Controls (O04) */
          <div className="space-y-6">
            <div className="bg-white border border-neutral-200 p-4 space-y-2.5">
              <label className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                {lang === 'id' ? 'Jam Sarapan (Live Sync ke AI)' : 'Breakfast Hours (Live AI Sync)'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hoursDraft}
                  onChange={(e) => setHoursDraft(e.target.value)}
                  className="flex-1 border border-neutral-300 px-3 py-2 text-xs tabular-nums focus:outline-none focus:border-black"
                />
                <button
                  onClick={() => onUpdateBreakfastHours(hoursDraft)}
                  className="bg-black text-white px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  {lang === 'id' ? 'Simpan' : 'Save'}
                </button>
              </div>
              <p className="text-[11px] text-neutral-500">
                {lang === 'id'
                  ? 'Perubahan langsung terbaca oleh Home, Info, dan AI Concierge.'
                  : 'Updates reflect immediately in Home, Info, and AI Concierge.'}
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                {lang === 'id' ? 'Ketersediaan Stok Katalog' : 'Catalog Stock Availability'}
              </span>
              <div className="bg-white border border-neutral-200 divide-y divide-neutral-100">
                {items.slice(0, 7).map((item) => (
                  <div key={item.id} className="p-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-black">{t(item.title, lang)}</p>
                      <p className="text-[10px] text-neutral-400">{item.department}</p>
                    </div>
                    <button
                      onClick={() => onToggleItemAvailability(item.id)}
                      className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold border cursor-pointer ${
                        item.available
                          ? 'bg-black text-white border-black'
                          : 'bg-neutral-100 text-neutral-500 border-neutral-300'
                      }`}
                    >
                      {item.available
                        ? lang === 'id'
                          ? 'Tersedia'
                          : 'In Stock'
                        : lang === 'id'
                          ? 'Habis'
                          : 'Sold Out'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
