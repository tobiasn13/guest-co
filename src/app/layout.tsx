import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const basePath = process.env.GITHUB_ACTIONS === 'true' ? '/guest-co' : '';

export const metadata: Metadata = {
  title: 'The Heirloom Slipi — Guest Experience',
  description: 'Digital guest concierge & services for The Heirloom Slipi, Jakarta Barat.',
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
    <html lang="en" className={plusJakarta.variable}>
      <body className="bg-[#F6F5F2] text-[#111110] antialiased selection:bg-[#111110] selection:text-white">
        {children}
      </body>
    </html>
  );
}
