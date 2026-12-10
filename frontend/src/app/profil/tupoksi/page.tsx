import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Tugas & Fungsi | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('profil/tupoksi');
  return <LegacyPage html={html} />;
}
