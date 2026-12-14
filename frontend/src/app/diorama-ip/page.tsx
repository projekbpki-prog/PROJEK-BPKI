import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyShellParts } from '@/lib/legacy-page';
import { DioramaClient } from './DioramaClient';

export const metadata: Metadata = { title: 'Diorama IP Online | JOGJA IP' };

export default async function DioramaIpPage() {
  const { beforeMain, afterMain } = await getLegacyShellParts('diorama-ip', '/diorama-ip');
  return (
    <LegacyPage beforeMain={beforeMain} afterMain={afterMain}>
      <DioramaClient />
    </LegacyPage>
  );
}
