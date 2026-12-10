import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Katalog Data HKI | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('data/hki');
  return <LegacyPage html={html} />;
}
