import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Pendaftaran Co-Branding | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('pendaftaran/cobranding');
  return <LegacyPage html={html} />;
}
