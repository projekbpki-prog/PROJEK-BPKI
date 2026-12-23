import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyShellParts } from '@/lib/legacy-page';
import { DukunganClient } from './DukunganClient';

export const metadata: Metadata = { title: 'Dukungan Layanan | JOGJA IP' };

export default async function DukunganPage() {
  const { beforeMain, afterMain } = await getLegacyShellParts('dukungan', '/dukungan');
  return (
    <LegacyPage beforeMain={beforeMain} afterMain={afterMain}>
      <DukunganClient />
    </LegacyPage>
  );
}
