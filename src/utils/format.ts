import type { Language, LocalizedText } from '../types';

export function t(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('Rp', 'Rp');
}

export function nowTime(): string {
  const d = new Date();
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

export function getNextSevenDays(lang: Language): { value: string; label: string; day: string }[] {
  const days = [];
  const base = new Date('2027-01-01T09:00:00');
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const value = d.toISOString().slice(0, 10);
    const day = d.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', { weekday: 'short' });
    const label = d.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
    });
    days.push({ value, label, day });
  }
  return days;
}
