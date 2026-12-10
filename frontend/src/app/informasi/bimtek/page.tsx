import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'BIMTEK & Pelatihan | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('informasi/bimtek');
  return <LegacyPage html={html} />;
}
