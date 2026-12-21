import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyPage } from '@/lib/legacy-page';

export const metadata = {
  title: 'TAKON | JOGJA IP',
  description: 'Kanal tanya cepat dan pengaduan masyarakat BPKI Dinas Pariwisata DIY.',
};

export default async function TakonPage() {
  return <LegacyPage html={await getLegacyPage('ruang-takon')} />;
}
