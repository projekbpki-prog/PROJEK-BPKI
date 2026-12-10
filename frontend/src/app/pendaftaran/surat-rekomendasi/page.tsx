import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Surat Rekomendasi KI | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('pendaftaran/surat-rekomendasi');
  return <LegacyPage html={html} />;
}
