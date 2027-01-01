import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const basePath = process.env.GITHUB_ACTIONS === 'true' ? '/guest-co' : '';

export const viewport: Viewport = {
  themeColor: '#1C1B19',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Guest&Co — The Heirloom Slipi',
  description: 'Digital guest concierge & services for The Heirloom Slipi, Jakarta Barat.',
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Guest&Co',
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${basePath}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { url: `${basePath}/icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: `${basePath}/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="bg-[#161514] text-[#F5F3EF] antialiased selection:bg-[#D6C3A1] selection:text-[#161514]">
        {children}
      </body>
    </html>
  );
}
