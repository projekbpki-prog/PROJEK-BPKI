import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyShellParts } from '@/lib/legacy-page';
import { PotensiIgClient } from './PotensiIgClient';

export const metadata: Metadata = {
  title: 'Potensi Inventaris IG | JOGJA IP',
  description: 'Potensi Inventaris Data Indikasi Geografis (IG) Daerah Istimewa Yogyakarta.',
};

export default async function DataPotensiIgPage() {
  const { beforeMain, afterMain } = await getLegacyShellParts('data', '/data/potensi-ig');
  return (
    <LegacyPage beforeMain={beforeMain} afterMain={afterMain}>
      <PotensiIgClient />
    </LegacyPage>
  );
}
