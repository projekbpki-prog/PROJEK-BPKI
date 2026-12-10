import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Informasi & Peta KIK | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('data/kik');
  return <LegacyPage html={html} />;
}
