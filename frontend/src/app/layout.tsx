import type { Metadata, Viewport } from 'next';
import { DM_Sans, Manrope, Playfair_Display } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/providers/QueryProvider';
import { IntroOverlay } from '@/components/IntroOverlay';
import { RouteProgressBar } from '@/components/RouteProgressBar';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#10204a',
};

export const metadata: Metadata = {
  title: 'JOGJA IP — Kekayaan Intelektual DIY',
  description:
    'Platform layanan Kekayaan Intelektual Daerah Istimewa Yogyakarta untuk karya, usaha, dan warisan budaya.',
  icons: { icon: '/legacy/jogja-ip-logo.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${manrope.variable} ${playfairDisplay.variable}`}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/legacy/site.css" />
        <link rel="stylesheet" href="https://unpkg.com/maplibre-gl@6.21.0/dist/maplibre-gl.css" />
      </head>
      <body>
        <QueryProvider>
          <RouteProgressBar />
          <IntroOverlay />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
