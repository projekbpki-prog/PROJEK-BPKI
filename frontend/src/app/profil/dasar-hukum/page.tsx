import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Dasar Hukum | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('profil/dasar-hukum');
  return <LegacyPage html={html} />;
}
