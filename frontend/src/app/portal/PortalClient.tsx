'use client';

import { useEffect, useState } from 'react';
import { fetchCurrentUser } from '@/services/api/auth';
import type { AuthenticatedUser } from '@/features/auth/types';
import { ActionIcon } from '@/components/ActionIcon';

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
    docLabel: 'Surat Rekomendasi Co-Branding Jogja Mark.pdf',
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
    time: 'Jadwal WA Otomatis · Periode 1 Tahun',
    title: 'Pengingat WhatsApp Pelaporan Berkala Co-Branding (Periode 1 Tahun)',
    body: 'Notifikasi otomatis dikirim ke nomor WhatsApp terdaftar pada tahun ke-1 untuk pelaporan perkembangan usaha & foto kemasan terbaru.',
  },
  {
    time: 'Jadwal WA Otomatis · H-1 Bulan',
    title: 'Pengingat Perpanjangan Rekomendasi Co-Branding (1 Bulan Sebelum Berakhir)',
    body: 'Sistem mengirim pengingat otomatis via WhatsApp 1 bulan sebelum masa berlaku 3 tahun Rekomendasi Co-Branding berakhir.',
  },
  {
    time: 'Jadwal WA Otomatis · Periode 3 Tahun',
    title: 'Evaluasi Akhir & Pembaruan Rekomendasi Co-Branding (Periode 3 Tahun)',
    body: 'Notifikasi WhatsApp otomatis pada akhir periode 3 tahun guna memastikan perpanjangan dan keberlanjutan penggunaan logo Jogja Co-Branding.',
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
        <span className="section-kicker">Dukungan · Portal Pemohon</span>
        <h2 className="section-title">Ruang Layanan Pemohon &amp; Pelaku Usaha.</h2>
        <p className="section-sub">
          Pantau riwayat permohonan, unduh surat rekomendasi atau e-sertifikat pelatihan, serta
          periksa pemberitahuan berkala dari petugas BPKI DIY.
        </p>
      </div>

      {/* Auth Banner */}
      <article className="pergub-card" style={{ marginBottom: 24 }}>
        <div className="pergub-card-copy">
          <span className="pergub-badge">
            {authChecked
              ? user
                ? 'SESI AKTIF'
                : 'MODE PRATINJAU PUBLIK'
              : 'MEMERIKSA SESI'}
          </span>
          <h3>
            {user
              ? `Selamat datang, ${user.name}`
              : 'Masuk untuk Mengakses Berkas Permohonan Anda'}
          </h3>
          <p>
            {user
              ? `Terhubung sebagai ${user.email}. Identitas akun di bawah menggunakan sesi aktif Anda, sedangkan daftar riwayat dan jadwal notifikasi saat ini masih berupa data pratinjau/contoh karena endpoint portal pemohon khusus belum tersedia di backend.`
              : 'Silakan masuk menggunakan akun terdaftar. Tampilan di bawah menggunakan data pratinjau/contoh untuk memperlihatkan struktur layanan akun pemohon dan jadwal pengingat WA otomatis.'}
          </p>
        </div>
        <div className="pergub-card-actions">
          {!user ? (
            <a className="btn btn-gold" href="/login">
              Masuk Akun
            </a>
          ) : (
            <a className="btn btn-gold" href="/penelusuran">
              Lacak Status Berkas
            </a>
          )}
          <a className="flow-link" href="/pendaftaran/hki">
            Ajukan Permohonan Baru <ActionIcon name="new" />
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
            <span className="flow-index">
              {user ? 'IDENTITAS AKUN AKTIF · PROFIL USAHA (PRATINJAU)' : 'CONTOH DATA PRATINJAU · IDENTITAS USAHA'}
            </span>
            <h3>{user ? user.name : 'Roastery Lereng Merapi (Contoh Profil UKM)'}</h3>
            <div className="pergub-meta" style={{ marginTop: 8 }}>
              <span>
                <strong>Surel ({user ? 'Akun Aktif' : 'Contoh'}):</strong>{' '}
                {user ? user.email : 'kontak@roasterylerengmerapi.id'}
              </span>
              <span>
                <strong>NIB (Contoh):</strong> 0220102938475
              </span>
              <span>
                <strong>Wilayah (Contoh):</strong> Kabupaten Sleman, DIY
              </span>
              <span>
                <strong>Rekomendasi Co-Branding (Contoh):</strong> Jogja Mark (Masa Berlaku 3 Tahun)
              </span>
              <span>
                <strong>Pengingat WA Otomatis (Masa Berlaku 3 Tahun):</strong> Periode 1 Tahun · 1 Bulan Sebelum Berakhir (H-1 Bulan) · Periode 3 Tahun
              </span>
            </div>
          </article>
          <article className="flow-card">
            <span className="flow-index">PENGINGAT WHATSAPP OTOMATIS · MASA BERLAKU 3 TAHUN</span>
            <h3>Pelaporan Berkala &amp; Pengingat Masa Berlaku</h3>
            <p>
              Rekomendasi co-branding memiliki <strong>masa berlaku 3 tahun</strong>, dengan
              notifikasi WhatsApp otomatis pada <strong>periode 1 tahun</strong>,{' '}
              <strong>1 bulan sebelum masa berlaku berakhir (H-1 bulan)</strong>, dan{' '}
              <strong>periode 3 tahun</strong>.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
              <a className="flow-action" href="/pendaftaran/cobranding">
                Pelaporan Co-Branding
              </a>
              <a className="flow-link" href="/informasi/bimtek">
                Informasi E-Sertifikat BIMTEK <ActionIcon name="file" />
              </a>
            </div>
          </article>
        </div>
      )}

      {activeTab === 'riwayat' && (
        <div>
          <div className="flow-state" style={{ marginBottom: 14 }}>
            <strong>Data Pratinjau / Contoh:</strong> Daftar di bawah merupakan simulasi tampilan
            riwayat pemohon. Untuk melacak permohonan nyata Anda secara real-time, gunakan halaman{' '}
            <a className="link-button" href="/penelusuran">
              Penelusuran Status
            </a>{' '}
            dengan kode referensi.
          </div>
          <div className="editorial-ledger" role="region" aria-label="Riwayat pengajuan permohonan">
            <div className="editorial-ledger-head" aria-hidden="true">
              <span>Kode Referensi</span>
              <span>Objek Permohonan &amp; Layanan</span>
              <span>Tanggal &amp; Status</span>
              <span>Dokumen Keluaran</span>
            </div>
            {SAMPLE_SUBMISSIONS.map((sub) => (
              <article key={sub.ref} className="editorial-ledger-row">
                <div className="editorial-ledger-code" data-label="Kode Referensi">
                  {sub.ref}
                </div>
                <div className="editorial-ledger-main" data-label="Objek Permohonan & Layanan">
                  <h4>{sub.title}</h4>
                  <p>{sub.service}</p>
                </div>
                <div className="editorial-ledger-meta" data-label="Tanggal & Status">
                  <strong>{sub.status}</strong>
                  <small>{sub.date}</small>
                </div>
                <div className="editorial-ledger-meta" data-label="Dokumen Keluaran">
                  <a className="flow-link" href={user ? '/penelusuran' : '/login'}>
                    {user ? `Unduh ${sub.docLabel}` : 'Masuk untuk mengunduh'}{' '}
                    <ActionIcon name={user ? 'download' : 'external'} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'notifikasi' && (
        <div>
          <div className="flow-state" style={{ marginBottom: 14 }}>
            <strong>Data Pratinjau / Contoh:</strong> Ilustrasi jadwal notifikasi WhatsApp otomatis
            masa berlaku 3 tahun (periode 1 tahun, 1 bulan sebelum masa berlaku berakhir / H-1 bulan,
            dan periode 3 tahun).
          </div>
          <div className="editorial-feed" role="region" aria-label="Pemberitahuan petugas BPKI DIY">
            {SAMPLE_NOTIFICATIONS.map((notif) => (
              <article key={notif.title} className="editorial-feed-item">
                <span className="editorial-feed-time">{notif.time}</span>
                <div className="editorial-feed-body">
                  <h4>{notif.title}</h4>
                  <p>{notif.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
