import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyShellParts } from '@/lib/legacy-page';
import { KontakClient } from './KontakClient';

export const metadata: Metadata = { title: 'Kontak & Live Chat WA | JOGJA IP' };

export default async function KontakPage() {
  const { beforeMain, afterMain } = await getLegacyShellParts('dukungan', '/kontak');
  return (
    <LegacyPage beforeMain={beforeMain} afterMain={afterMain}>
      <KontakClient />
    </LegacyPage>
  );
}
