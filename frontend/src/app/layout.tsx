import type { Metadata } from 'next';
import './globals.css';
import { QueryProvider } from '@/providers/QueryProvider';
import { IntroOverlay } from '@/components/IntroOverlay';
import { RouteProgressBar } from '@/components/RouteProgressBar';

export const metadata: Metadata = {
  title: 'JOGJA IP — Kekayaan Intelektual DIY',
  description:
    'Platform layanan Kekayaan Intelektual Daerah Istimewa Yogyakarta untuk karya, usaha, dan warisan budaya.',
  icons: { icon: '/legacy/jogja-ip-logo.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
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
