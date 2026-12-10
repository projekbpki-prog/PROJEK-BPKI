import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyPage } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Ruang Takon' + ' | JOGJA IP' };

export default async function Page() {
  const html = await getLegacyPage('ruang-takon');
  return <LegacyPage html={html} />;
}
