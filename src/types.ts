export type Language = 'id' | 'en';

export type MainTab = 'home' | 'concierge' | 'services' | 'orders' | 'info';

export interface LocalizedText {
  id: string;
  en: string;
}

export type Department =
  | 'Dining'
  | 'Housekeeping'
  | 'Engineering'
  | 'Front Office'
  | 'Spa'
  | 'Concierge';

export type CategoryId =
  | 'dining'
  | 'housekeeping'
  | 'worship'
  | 'repairs'
  | 'laundry'
  | 'kids'
  | 'front_office'
  | 'transport'
  | 'spa'
  | 'assistance';

export interface ServiceCategory {
  id: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  department: Department;
}

export interface ServiceItem {
  id: string;
  categoryId: CategoryId;
  title: LocalizedText;
  description: LocalizedText;
  synonyms: string[];
  /** null = "Tanya staf / Ask staff", 0 = Complimentary/Free, >0 = IDR */
  price: number | null;
  isPlusPlus?: boolean;
  available: boolean;
  hours?: string;
  department: Department;
  isDining?: boolean;
  isSpaBooking?: boolean;
  image?: string;
}

export type FacilityCategory = 'dining' | 'wellness' | 'facilities' | 'policies';

export interface Facility {
  id: string;
  name: LocalizedText;
  category: FacilityCategory;
  location: LocalizedText;
  hours: string;
  isOpen: boolean;
  nextOpen?: LocalizedText;
  description: LocalizedText;
  actionLabel?: LocalizedText;
  actionTab?: MainTab;
  image?: string;
}

export interface Promotion {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  priceLabel?: string;
  validUntil: string;
  actionType: 'spa' | 'late_checkout' | 'dining';
  image?: string;
}

export interface LocalGuideItem {
  id: string;
  name: string;
  category: LocalizedText;
  distance: string;
  description: LocalizedText;
  contact: string;
  clicks: number;
  image?: string;
}

export type OrderStatus =
  | 'Baru'
  | 'Diterima'
  | 'Diproses'
  | 'Selesai'
  | 'Ditolak'
  | 'Dibatalkan';

export interface StatusEvent {
  status: OrderStatus;
  actor: string;
  time: string;
}

export interface OrderItemLine {
  itemId: string;
  title: string;
  qty: number;
  price: number | null;
  note?: string;
}

export interface OrderTicket {
  id: string;
  room: string;
  guestName: string;
  categoryLabel: string;
  department: Department;
  items: OrderItemLine[];
  subtotal: number;
  serviceCharge: number;
  tax: number;
  total: number;
  note?: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  rejectionReason?: string;
  isPaid: boolean;
  assignedStaff?: string;
  events: StatusEvent[];
}

export type BookingStatus =
  | 'Menunggu hotel'
  | 'Dikonfirmasi'
  | 'Ditolak'
  | 'Dibatalkan';

export interface SpaBooking {
  id: string;
  treatmentName: string;
  date: string;
  slot: string;
  participants: number;
  pricePerReservation: number;
  notes?: string;
  status: BookingStatus;
  room: string;
  guestName: string;
  createdAt: string;
}

export interface ChatActionCard {
  itemId: string;
  itemTitle: string;
  qty: number;
  room: string;
  confirmed?: boolean;
  ticketId?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'guest' | 'staff' | 'system';
  text: string;
  time: string;
  sourceLabel?: string;
  sourceTab?: MainTab;
  actionCard?: ChatActionCard;
}

export interface StaySession {
  verified: boolean;
  guestName: string;
  room: string;
  stayCode: string;
}
