import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Artikel Edukasi Kekayaan Intelektual | JOGJA IP' };

export default async function InformasiArtikelEdukasiPage() {
  const html = await getSubpageHtml('informasi/artikel-edukasi');
  return <LegacyPage html={html} />;
}
