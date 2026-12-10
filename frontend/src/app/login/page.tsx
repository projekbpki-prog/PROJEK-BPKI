import type { Metadata } from 'next';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyPage } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Masuk | JOGJA IP' };

export default async function LoginPage() {
  const html = await getLegacyPage('index');
  return <LegacyPage html={html} openLogin />;
}
