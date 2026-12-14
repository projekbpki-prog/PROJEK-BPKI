import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Regulasi & User Manual | JOGJA IP' };

export default async function Page() {
  const html = await getSubpageHtml('informasi/regulasi');
  return <LegacyPage html={html} />;
}
