import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});

const basePath = process.env.GITHUB_ACTIONS === 'true' ? '/guest-co' : '';

export const metadata: Metadata = {
  title: 'Guest&Co — Digital Guest Experience',
  description: 'Minimalist modern digital guest service & concierge web app.',
  icons: {
    icon: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${instrumentSerif.variable}`}>
      <body className="bg-white text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
