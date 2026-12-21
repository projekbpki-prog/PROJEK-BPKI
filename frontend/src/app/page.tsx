import type { Metadata } from 'next';
import { IntroOverlay } from '@/components/IntroOverlay';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyPage } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Beranda' + ' | JOGJA IP' };

export default async function Page() {
  const html = await getLegacyPage('index');
  return (
    <>
      <IntroOverlay />
      <LegacyPage html={html} />
    </>
  );
}
