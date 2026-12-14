import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Galeri Foto & Video | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('informasi/galeri');
  return <LegacyPage html={html} />;
}
