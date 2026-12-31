import React, { useState } from 'react';
import { Lock, Clock, CheckCircle2, XCircle, Phone } from 'lucide-react';
import type { Language, OrderTicket, SpaBooking, StaySession } from '../types';
import { PROPERTY_INFO } from '../data/propertyData';
import { formatIDR } from '../utils/format';

interface OrdersViewProps {
  lang: Language;
  session: StaySession;
  orders: OrderTicket[];
  bookings: SpaBooking[];
  onOpenVerify: () => void;
  onCancelOrder: (ticketId: string) => void;
  onCancelBooking: (bookingId: string) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  lang,
  session,
  orders,
  bookings,
  onOpenVerify,
  onCancelOrder,
  onCancelBooking,
}) => {
  const [subTab, setSubTab] = useState<'active' | 'completed' | 'bookings'>('active');

  if (!session.verified) {
    return (
      <div className="py-12 px-4 text-center space-y-5">
        <div className="w-12 h-12 mx-auto border border-neutral-200 bg-[#FAFAFA] flex items-center justify-center">
          <Lock className="w-5 h-5 text-black" />
        </div>
        <div className="space-y-2 max-w-[300px] mx-auto">
          <h1 className="font-editorial text-3xl text-black">
            {lang === 'id' ? 'Riwayat Terkunci' : 'Orders Locked'}
          </h1>
          <p className="text-xs text-neutral-500 leading-relaxed">
            {lang === 'id'
              ? 'Verifikasi nama, nomor kamar, dan kode menginap untuk melihat status pesanan serta notifikasi Anda.'
              : 'Verify your name, room number, and stay code to view your live orders and notifications.'}
          </p>
        </div>
        <button
          onClick={onOpenVerify}
          className="bg-black text-white px-6 py-3 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-neutral-800 cursor-pointer"
        >
          {lang === 'id' ? 'Verifikasi Masa Inap' : 'Verify Stay'}
        </button>
      </div>
    );
  }

  const activeOrders = orders.filter(
    (o) => o.status === 'Baru' || o.status === 'Diterima' || o.status === 'Diproses'
  );
  const completedOrders = orders.filter(
    (o) => o.status === 'Selesai' || o.status === 'Ditolak' || o.status === 'Dibatalkan'
  );

  const visibleOrders = subTab === 'active' ? activeOrders : completedOrders;

  return (
    <div className="space-y-5 pb-6">
      <div>
        <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-medium">
          {lang === 'id' ? `Kamar ${session.room} · ${session.guestName}` : `Room ${session.room} · ${session.guestName}`}
        </span>
        <h1 className="font-editorial text-3xl text-black mt-1">
          {lang === 'id' ? 'Pesanan & Reservasi' : 'Orders & Bookings'}
        </h1>
      </div>

      {/* Sub-tabs */}
      <div className="grid grid-cols-3 border border-neutral-200 bg-[#FAFAFA] p-1">
        {(
          [
            { id: 'active', label: lang === 'id' ? `Aktif (${activeOrders.length})` : `Active (${activeOrders.length})` },
            { id: 'completed', label: lang === 'id' ? `Selesai (${completedOrders.length})` : `Completed (${completedOrders.length})` },
            { id: 'bookings', label: lang === 'id' ? `Reservasi (${bookings.length})` : `Bookings (${bookings.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
              subTab === t.id ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'bookings' ? (
        bookings.length === 0 ? (
          <div className="border border-neutral-200 p-8 text-center text-xs text-neutral-500">
            {lang === 'id' ? 'Belum ada reservasi terjadwal.' : 'No scheduled bookings yet.'}
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((bk) => (
              <div key={bk.id} className="border border-neutral-200 bg-white p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tabular-nums text-neutral-500">
                    {bk.id}
                  </span>
                  <span
                    className={`text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 font-semibold ${
                      bk.status === 'Dikonfirmasi'
                        ? 'bg-black text-white'
                        : bk.status === 'Menunggu hotel'
                          ? 'bg-neutral-100 text-black border border-neutral-300'
                          : 'bg-neutral-100 text-neutral-500'
                    }`}
                  >
                    {bk.status}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-black">{bk.treatmentName}</h3>
                <p className="text-xs text-neutral-600 tabular-nums">
                  {bk.date} · {bk.slot} · {bk.participants}{' '}
                  {lang === 'id' ? 'peserta' : 'guest(s)'} · {formatIDR(bk.pricePerReservation)}++
                </p>
                {bk.notes && <p className="text-[11px] text-neutral-500">“{bk.notes}”</p>}

                {bk.status === 'Menunggu hotel' && (
                  <div className="pt-1 flex justify-end">
                    <button
                      onClick={() => onCancelBooking(bk.id)}
                      className="text-[11px] text-neutral-500 hover:text-black underline underline-offset-2 cursor-pointer"
                    >
                      {lang === 'id' ? 'Batalkan Reservasi' : 'Cancel Booking'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      ) : visibleOrders.length === 0 ? (
        <div className="border border-neutral-200 p-8 text-center text-xs text-neutral-500">
          {subTab === 'active'
            ? lang === 'id'
              ? 'Tidak ada pesanan atau permintaan aktif.'
              : 'No active orders or requests.'
            : lang === 'id'
              ? 'Belum ada riwayat pesanan selesai.'
              : 'No completed orders yet.'}
        </div>
      ) : (
        <div className="space-y-3">
          {visibleOrders.map((order) => (
            <div key={order.id} className="border border-neutral-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold tabular-nums text-black">{order.id}</span>
                  <span className="text-[11px] text-neutral-400 tabular-nums">
                    · {order.createdAt}
                  </span>
                </div>
                <span
                  className={`text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 font-semibold ${
                    order.status === 'Selesai' || order.status === 'Diproses'
                      ? 'bg-black text-white'
                      : order.status === 'Baru' || order.status === 'Diterima'
                        ? 'bg-neutral-100 text-black border border-neutral-300'
                        : 'bg-neutral-100 text-neutral-500'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="space-y-1">
                {order.items.map((line, i) => (
                  <div key={i} className="flex justify-between text-xs text-black">
                    <span>
                      <span className="font-semibold">{line.qty}×</span> {line.title}
                    </span>
                    {line.price !== null && line.price > 0 && (
                      <span className="tabular-nums text-neutral-600">
                        {formatIDR(line.price * line.qty)}
                      </span>
                    )}
                  </div>
                ))}
                {order.total > 0 && (
                  <div className="flex justify-between text-xs font-semibold text-black pt-1 border-t border-neutral-100 tabular-nums">
                    <span>Total (incl. ++ )</span>
                    <span>{formatIDR(order.total)}</span>
                  </div>
                )}
              </div>

              {order.rejectionReason && (
                <div className="p-2.5 bg-neutral-100 border-l-2 border-black text-[11px] text-neutral-700 flex items-start gap-1.5">
                  <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id' ? 'Alasan:' : 'Reason:'} {order.rejectionReason}
                  </span>
                </div>
              )}

              {/* Timeline */}
              <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                <span className="flex items-center gap-1">
                  {order.status === 'Selesai' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                  ) : (
                    <Clock className="w-3.5 h-3.5" />
                  )}
                  {order.department} · {order.updatedAt}
                </span>

                {order.status === 'Baru' ? (
                  <button
                    onClick={() => onCancelOrder(order.id)}
                    className="text-neutral-600 hover:text-black underline underline-offset-2 cursor-pointer"
                  >
                    {lang === 'id' ? 'Batalkan' : 'Cancel'}
                  </button>
                ) : order.status === 'Diterima' || order.status === 'Diproses' ? (
                  <a
                    href={`tel:${PROPERTY_INFO.frontOfficePhone}`}
                    className="inline-flex items-center gap-1 text-neutral-600 hover:text-black underline underline-offset-2"
                  >
                    <Phone className="w-3 h-3" />
                    {lang === 'id' ? 'Hubungi Staf' : 'Contact Staff'}
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
