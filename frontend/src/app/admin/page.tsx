import type { Metadata } from 'next';
import Link from 'next/link';
import { LegacyPage } from '@/components/LegacyPage';
import { getLegacyShellParts } from '@/lib/legacy-page';

export const metadata: Metadata = { title: 'Admin | JOGJA IP' };

export default async function AdminPage() {
  const { beforeMain, afterMain } = await getLegacyShellParts('beranda', '/admin');
  return (
    <LegacyPage beforeMain={beforeMain} afterMain={afterMain}>
      <section className="flow-section shell">
        <div className="flow-heading">
          <span className="section-kicker">Area Pengelola</span>
          <h1 className="section-title">Ruang Kerja Administrator BPKI DIY.</h1>
          <p className="section-sub">
            Verifikasi pengajuan layanan, tanggapan Ruang TAKON, serta publikasi jadwal BIMTEK
            dikelola melalui sesi terautentikasi pengelola JOGJA IP.
          </p>
        </div>
        <article className="pergub-card">
          <div className="pergub-card-copy">
            <span className="pergub-badge">AKSES TERAUTENTIKASI</span>
            <h3>Masuk sebagai Administrator BPKI DIY</h3>
            <p>
              Kelola register permohonan HKI &amp; Co-Branding, jawab pertanyaan Ruang TAKON, dan
              perbarui jadwal BIMTEK dari satu dashboard responsif.
            </p>
          </div>
          <div className="pergub-card-actions">
            <a className="btn btn-gold" href="/login">
              Masuk ke Ruang Pengelola
            </a>
            <Link className="flow-action" href="/">
              Kembali ke Beranda
            </Link>
          </div>
        </article>
      </section>
    </LegacyPage>
  );
}
