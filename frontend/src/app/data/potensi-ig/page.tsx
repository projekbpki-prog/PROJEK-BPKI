import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = {
  title: 'Potensi Inventaris IG | JOGJA IP',
  description: 'Potensi Inventaris Data Indikasi Geografis (IG) Daerah Istimewa Yogyakarta.',
};

export default async function DataPotensiIgPage() {
  return <LegacyPage html={await getSubpageHtml('data/potensi-ig')} />;
}
