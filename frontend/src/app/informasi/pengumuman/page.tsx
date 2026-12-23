import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Pengumuman dan Agenda Kegiatan | JOGJA IP' };

export default async function InformasiPengumumanPage() {
  const html = await getSubpageHtml('informasi/pengumuman');
  return <LegacyPage html={html} />;
}
