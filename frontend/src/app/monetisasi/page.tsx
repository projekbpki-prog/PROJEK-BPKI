import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyShellParts } from '@/lib/legacy-page';
import { MonetisasiClient } from './MonetisasiClient';

export const metadata: Metadata = { title: 'Monetisasi UKM Ekonomi Kreatif | JOGJA IP' };

export default async function MonetisasiPage() {
  const { beforeMain, afterMain } = await getLegacyShellParts('monetisasi', '/monetisasi');
  return (
    <LegacyPage beforeMain={beforeMain} afterMain={afterMain}>
      <MonetisasiClient />
    </LegacyPage>
  );
}
