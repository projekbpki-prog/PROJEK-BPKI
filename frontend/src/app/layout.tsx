import type { Metadata, Viewport } from 'next';
import { DM_Sans, Manrope, Playfair_Display } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/providers/QueryProvider';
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jogjaip.jogjaprov.go.id';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'JOGJA IP — Kekayaan Intelektual DIY',
  description:
    'Platform layanan Kekayaan Intelektual Daerah Istimewa Yogyakarta untuk karya, usaha, dan warisan budaya.',
  icons: { icon: '/legacy/jogja-ip-logo.png' },
  openGraph: {
    title: 'JOGJA IP — Kekayaan Intelektual DIY',
    description:
      'Platform layanan Kekayaan Intelektual Daerah Istimewa Yogyakarta untuk karya, usaha, dan warisan budaya.',
    locale: 'id_ID',
    type: 'website',
    images: ['/legacy/jogja-ip-hero.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JOGJA IP — Kekayaan Intelektual DIY',
    description:
      'Platform layanan Kekayaan Intelektual Daerah Istimewa Yogyakarta untuk karya, usaha, dan warisan budaya.',
    images: ['/legacy/jogja-ip-hero.webp'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${manrope.variable} ${playfairDisplay.variable}`}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/legacy/site.css" />
      </head>
      <body>
        <QueryProvider>
          <RouteProgressBar />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
