'use client';

import { useEffect, useState } from 'react';
import { fetchCurrentUser } from '@/services/api/auth';
import type { AuthenticatedUser } from '@/features/auth/types';

type PortalTab = 'profil' | 'riwayat' | 'notifikasi';

const SAMPLE_SUBMISSIONS = [
  {
    ref: 'HKI-2026-0142',
    service: 'Fasilitasi Merek',
    title: 'Merek "Kopi Lereng Merapi"',
    date: '12 Jan 2026',
    status: 'Terverifikasi',
    docLabel: 'Surat Rekomendasi KI.pdf',
  },
  {
    ref: 'CB-2026-0089',
    service: 'Jogja Co-Branding (Jogja Mark)',
    title: 'Kemasan Kopi Panggang 250g',
    date: '03 Feb 2026',
    status: 'Aktif (Masa 3 Tahun)',
    docLabel: 'Sertifikat Lisensi Jogja Mark.pdf',
  },
  {
    ref: 'BIMTEK-2026-031',
    service: 'BIMTEK Strategi Branding',
    title: 'Evaluasi & Post-test Peserta',
    date: '20 Feb 2026',
    status: 'Lulus (Skor 88)',
    docLabel: 'E-Sertifikat BIMTEK.pdf',
  },
];

const SAMPLE_NOTIFICATIONS = [
  {
    time: 'Hari ini · 09:15 WIB',
    title: 'Pengingat Laporan Berkala Co-Branding (6 Bulan)',
    body: 'Mohon unggah laporan perkembangan omzet dan foto kemasan terbaru sebelum periode semester berakhir.',
  },
  {
    time: '3 hari lalu',
    title: 'Surat Rekomendasi KI Siap Diunduh',
    body: 'Berkas permohonan HKI-2026-0142 telah selesai diverifikasi oleh petugas BPKI DIY.',
  },
  {
    time: '1 minggu lalu',
    title: 'Pengingat Perpanjangan Lisensi (H-1 Bulan)',
    body: 'Sistem akan mengirim pengingat otomatis 1 bulan sebelum masa berlaku 3 tahun Co-Branding berakhir.',
  },
];

export function PortalClient() {
  const [user, setUser] = useState<AuthenticatedUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState<PortalTab>('profil');

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((res) => {
        if (active) setUser(res);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="flow-section shell" id="portal-pemohon">
      <div className="flow-heading">
        <span className="section-kicker">Dukungan · Portal Pemohon (User Area)</span>
        <h2 className="section-title">Dashboard Layanan Pemohon &amp; UKM.</h2>
        <p className="section-sub">
          Kelola profil UKM, pantau riwayat pengajuan, unduh dokumen rekomendasi/e-sertifikat, dan
          baca notifikasi resmi dari petugas BPKI DIY.
        </p>
      </div>

      {/* Auth Banner */}
      <article className="pergub-card" style={{ marginBottom: 24 }}>
        <div className="pergub-card-copy">
          <span className="pergub-badge">
            {authChecked
              ? user
                ? 'SESI TERAUTENTIKASI'
                : 'BELUM MASUK AKUN'
              : 'MEMERIKSA SESI...'}
          </span>
          <h3>
            {user
              ? `Selamat datang, ${user.name}`
              : 'Masuk untuk Mengakses Data Akun Pemohon Anda'}
          </h3>
          <p>
            {user
              ? `Terhubung sebagai ${user.email}. Anda dapat memantau riwayat pengajuan, mengunduh dokumen resmi, dan melihat notifikasi admin.`
              : 'Untuk melihat data permohonan pribadi dan mengunduh dokumen resmi, silakan masuk melalui halaman login bersama. Di bawah ini adalah pratinjau struktur Dashboard User Area.'}
          </p>
        </div>
        <div className="pergub-card-actions">
          {!user ? (
            <a className="btn btn-gold" href="/login">
              Masuk ke Akun (/login)
            </a>
          ) : (
            <a className="btn btn-gold" href="/penelusuran">
              Lacak Status Berkas
            </a>
          )}
          <a className="flow-link" href="/pendaftaran/hki">
            Ajukan Layanan Baru &rarr;
          </a>
        </div>
      </article>

      {/* Dashboard Tabs */}
      <div className="filter-tab-row" role="tablist" aria-label="Menu Portal Pemohon" style={{ marginBottom: 20 }}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'profil'}
          className={`filter-tab-btn${activeTab === 'profil' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('profil')}
        >
          Profil UKM
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'riwayat'}
          className={`filter-tab-btn${activeTab === 'riwayat' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('riwayat')}
        >
          Riwayat Pengajuan &amp; Unduh Dokumen
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'notifikasi'}
          className={`filter-tab-btn${activeTab === 'notifikasi' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('notifikasi')}
        >
          Notifikasi Admin ({SAMPLE_NOTIFICATIONS.length})
        </button>
      </div>

      {activeTab === 'profil' && (
        <div className="flow-grid two" style={{ gap: 20 }}>
          <article className="flow-card">
            <span className="flow-index">IDENTITAS USAHA</span>
            <h3>{user ? user.name : 'Contoh UKM: Roastery Lereng Merapi'}</h3>
            <div className="pergub-meta" style={{ marginTop: 8 }}>
              <span>
                <strong>Email:</strong> {user ? user.email : 'umkm@jogjaip.example'}
              </span>
              <span>
                <strong>NIB:</strong> 0220102938475 (Contoh)
              </span>
              <span>
                <strong>Wilayah:</strong> Kabupaten Sleman, DIY
              </span>
              <span>
                <strong>Status Lisensi:</strong> Jogja Mark (Berlaku 3 Tahun)
              </span>
            </div>
          </article>
          <article className="flow-card featured">
            <span className="flow-index">AKSES CEPAT</span>
            <h3>Layanan Pemohon Terintegrasi</h3>
            <p>
              Lengkapi dokumen legalitas usaha Anda atau laporkan perkembangan berkala Co-Branding
              setiap 6 bulan / 1 tahun.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
              <a className="flow-action" href="/pendaftaran/cobranding">
                Pelaporan Co-Branding
              </a>
              <a className="flow-link" href="/informasi/bimtek">
                Cek E-Sertifikat BIMTEK &rarr;
              </a>
            </div>
          </article>
        </div>
      )}

      {activeTab === 'riwayat' && (
        <div className="flow-grid three">
          {SAMPLE_SUBMISSIONS.map((sub) => (
            <article key={sub.ref} className="flow-card">
              <span className="flow-index">{sub.ref}</span>
              <h3>{sub.title}</h3>
              <p>{sub.service}</p>
              <div className="pergub-meta" style={{ marginTop: 6 }}>
                <span>
                  <strong>Tanggal:</strong> {sub.date}
                </span>
                <span>
                  <strong>Status:</strong> {sub.status}
                </span>
              </div>
              <a
                className="flow-link"
                href={user ? '/penelusuran' : '/login'}
                style={{ marginTop: 10 }}
              >
                {user ? `Unduh ${sub.docLabel}` : `Masuk untuk unduh ${sub.docLabel}`} &rarr;
              </a>
            </article>
          ))}
        </div>
      )}

      {activeTab === 'notifikasi' && (
        <div className="flow-grid three">
          {SAMPLE_NOTIFICATIONS.map((notif) => (
            <article key={notif.title} className="flow-card">
              <span className="flow-index">{notif.time.toUpperCase()}</span>
              <h3>{notif.title}</h3>
              <p>{notif.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
