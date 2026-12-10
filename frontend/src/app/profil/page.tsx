import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyPage } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Profil' + ' | JOGJA IP' };

export default async function Page() {
  const html = await getLegacyPage('profil');
  return <LegacyPage html={html} />;
}
