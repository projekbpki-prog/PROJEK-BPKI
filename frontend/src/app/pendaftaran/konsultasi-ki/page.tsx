import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getSubpageHtml } from '@/lib/legacy-page';

export const metadata: Metadata = {
  title: 'Konsultasi KI Umum | JOGJA IP',
  description:
    'Layanan Konsultasi Kekayaan Intelektual Umum terjadwal di BPKI Dinas Pariwisata DIY, terpisah dari TAKON.',
};

export default async function KonsultasiKiPage() {
  return <LegacyPage html={await getSubpageHtml('pendaftaran/konsultasi-ki')} />;
}
