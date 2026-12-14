import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Alur Tahapan Permohonan | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('pendaftaran/alur');
  return <LegacyPage html={html} />;
}
