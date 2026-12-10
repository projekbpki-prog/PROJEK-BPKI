import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Peta Sebaran | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('data/peta-sebaran');
  return <LegacyPage html={html} />;
}
