'use client';

import { ActionIcon } from '@/components/ActionIcon';

const WA_OFFICIAL_URL =
  'https://wa.me/628973666886?text=Halo%20BPKI%20Dinas%20Pariwisata%20DIY%2C%20saya%20ingin%20meminta%20bantuan%20layanan%20JOGJA%20IP.';

export function DukunganClient() {
  return (
    <section className="flow-section shell" id="dukungan-page">
      <div className="flow-heading">
        <span className="section-kicker">Dukungan · Layanan &amp; Informasi Publik</span>
        <h2 className="section-title">Pusat Dukungan JOGJA IP.</h2>
        <p className="section-sub">
          Akses langsung Dashboard Pengguna, kanal Bantuan dan Kontak resmi BPKI Dinas Pariwisata
          DIY, layanan konsultasi TAKON, serta informasi standar keamanan dan integrasi data sistem.
        </p>
      </div>

      {/* A. DASHBOARD PENGGUNA */}
      <div className="req-section" id="dukungan-dashboard">
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              A. DASHBOARD PENGGUNA
            </span>
            <h3>Portal Pemohon &amp; Pemantauan Layanan</h3>
          </div>
          <a className="flow-link" href="/portal">
            Buka Portal Pemohon <ActionIcon name="search" />
          </a>
        </div>
        <div className="flow-grid three">
          <article className="flow-card">
            <span className="flow-index">A.1 · PROFIL</span>
            <h4>Manajemen Profil Pemohon</h4>
            <p>
              Pengelolaan informasi identitas pemohon dan data usaha pada Portal Pemohon. Saat ini
              halaman portal menampilkan status sesi aktif dan data profil dalam mode pratinjau
              frontend.
            </p>
            <a className="flow-link" href="/portal" style={{ marginTop: 10 }}>
              Lihat Portal Pemohon <ActionIcon name="file" />
            </a>
          </article>
          <article className="flow-card">
            <span className="flow-index">A.2 · RIWAYAT &amp; HASIL</span>
            <h4>Riwayat Pengajuan dan Hasil Layanan</h4>
            <p>
              Pantau progres permohonan HKI dan Jogja Co-Branding secara real-time menggunakan kode
              referensi pada menu Penelusuran, serta tinjau ringkasan riwayat layanan pada Portal
              Pemohon.
            </p>
            <a className="flow-link" href="/penelusuran" style={{ marginTop: 10 }}>
              Lacak Status Pengajuan <ActionIcon name="search" />
            </a>
          </article>
          <article className="flow-card">
            <span className="flow-index">A.3 · NOTIFIKASI</span>
            <h4>Notifikasi Pesan dari Admin</h4>
            <p>
              Menampilkan informasi pemberitahuan tindak lanjut verifikasi dan jadwal pengingat masa
              berlaku rekomendasi co-branding 3 tahun (periode 1 tahun, H-1 bulan, dan 3 tahun).
              Pengiriman notifikasi push/WA otomatis masih membutuhkan integrasi backend.
            </p>
            <a className="flow-link" href="/portal" style={{ marginTop: 10 }}>
              Cek Notifikasi di Portal <ActionIcon name="guide" />
            </a>
          </article>
        </div>
      </div>

      {/* B. BANTUAN DAN KONTAK */}
      <div className="req-section" id="dukungan-bantuan" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              B. BANTUAN DAN KONTAK
            </span>
            <h3>Kanal Bantuan Resmi BPKI Dinas Pariwisata DIY</h3>
          </div>
          <a className="flow-link" href="/kontak">
            Buka Halaman Kontak Lengkap <ActionIcon name="location" />
          </a>
        </div>
        <div className="flow-grid three">
          <article className="flow-card featured">
            <span className="flow-index">B.1 · KONTAK CEPAT</span>
            <h4>Live Chat / WhatsApp</h4>
            <p>
              Komunikasi langsung dengan petugas layanan melalui WhatsApp resmi BPKI DIY di{' '}
              <strong>+62 897-3666-886</strong>. Widget live chat tertanam di halaman belum
              diintegrasikan sehingga percakapan diarahkan langsung ke WhatsApp resmi.
            </p>
            <a
              className="flow-link"
              href={WA_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 10 }}
            >
              Hubungi via WhatsApp <ActionIcon name="consultation" />
            </a>
          </article>
          <article className="flow-card">
            <span className="flow-index">B.2 · TANYA JAWAB</span>
            <h4>FAQ</h4>
            <p>
              Kumpulan pertanyaan yang paling sering diajukan terkait pendaftaran HKI, syarat
              dokumen wajib, pelacakan kode referensi tanpa akun, serta ketentuan Jogja Co-Branding.
            </p>
            <a className="flow-link" href="/informasi/faq" style={{ marginTop: 10 }}>
              Baca Daftar FAQ <ActionIcon name="guide" />
            </a>
          </article>
          <article className="flow-card">
            <span className="flow-index">B.3 · PENGADUAN</span>
            <h4>Formulir Pengaduan</h4>
            <p>
              Sampaikan masukan, kendala layanan, atau pengaduan resmi secara daring. Formulir
              pengaduan pada halaman Kontak telah terhubung ke sistem antrean pertanyaan BPKI DIY.
            </p>
            <a className="flow-link" href="/kontak" style={{ marginTop: 10 }}>
              Isi Formulir Pengaduan <ActionIcon name="new" />
            </a>
          </article>
        </div>

        <div className="flow-grid two" style={{ marginTop: 18 }}>
          <article className="flow-card">
            <span className="flow-index">B.4 · ALAMAT RESMI</span>
            <h4>Lokasi Kantor</h4>
            <p>
              <strong>Balai Pengelolaan Kekayaan Intelektual (BPKI) — Dinas Pariwisata DIY</strong>
              <br />
              Jl. HOS Cokroaminoto No. 221, Tegalrejo, Kec. Tegalrejo, Kota Yogyakarta, DIY 55244.
            </p>
            <div className="pergub-meta" style={{ marginTop: 8 }}>
              <span>
                <strong>Kontak / WhatsApp:</strong>{' '}
                <a
                  href="https://wa.me/628973666886"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  0897-3666-886
                </a>
              </span>
            </div>
            <a
              className="flow-link"
              href="https://maps.google.com/?q=Jl.+HOS+Cokroaminoto+No.+221,+Tegalrejo,+Kota+Yogyakarta,+DIY+55244"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 10 }}
            >
              Lihat Peta Lokasi Kantor <ActionIcon name="location" />
            </a>
          </article>
          <article className="flow-card">
            <span className="flow-index">B.5 · JADWAL PELAYANAN</span>
            <h4>Informasi Jam Layanan</h4>
            <p>
              Pelayanan tatap muka dan konsultasi petugas tersedia pada hari kerja:
            </p>
            <div className="pergub-meta" style={{ marginTop: 8 }}>
              <span>
                <strong>Senin – Kamis:</strong> 08.00 – 14.00 WIB
              </span>
              <span>
                <strong>Jumat:</strong> 08.00 – 11.00 WIB
              </span>
              <span>
                <strong>Sabtu, Minggu &amp; Hari Libur Nasional:</strong> Tutup
              </span>
            </div>
          </article>
        </div>
      </div>

      {/* C. KONSULTASI */}
      <div className="req-section" id="dukungan-konsultasi" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              C. KONSULTASI
            </span>
            <h3>Layanan Konsultasi Publik JOGJA IP</h3>
          </div>
          <a className="flow-link" href="/takon">
            Buka Halaman TAKON <ActionIcon name="consultation" />
          </a>
        </div>
        <article className="flow-card featured">
          <span className="flow-index">C.1 · KONSULTASI DARING TANPA LOGIN</span>
          <h4>Tanya dan Konsultasi (TAKON)</h4>
          <p>
            Kirimkan pertanyaan seputar pendaftaran Merek, Hak Cipta, Paten, Desain Industri,
            Rahasia Dagang, Data KIK, BIMTEK, maupun Jogja Co-Branding langsung kepada petugas BPKI
            DIY tanpa harus membuat akun terlebih dahulu. Formulir TAKON telah terhubung langsung ke
            server antrean pertanyaan BPKI DIY.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 14 }}>
            <a className="flow-action" href="/takon">
              Kirim Pertanyaan di TAKON
            </a>
            <a className="flow-link" href="/pendaftaran/konsultasi-ki">
              Jadwalkan Konsultasi KI Umum <ActionIcon name="calendar" />
            </a>
          </div>
        </article>
      </div>

      {/* D. KEAMANAN DAN INTEGRASI DATA (Informasi Teknis Publik) */}
      <div className="req-section" id="dukungan-keamanan" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              D. KEAMANAN DAN INTEGRASI DATA
            </span>
            <h3>Informasi Standar Keamanan &amp; Keandalan Sistem</h3>
          </div>
        </div>
        <p className="section-sub" style={{ marginBottom: 18 }}>
          Ringkasan informasi teknis mengenai perlindungan data pengunjung dan tata kelola sistem
          portal JOGJA IP (bersifat informatif bagi publik; pengelolaan teknis dilakukan oleh tim
          administrator sistem).
        </p>
        <div className="flow-grid three">
          <article className="flow-card">
            <span className="flow-index">D.1 · AUTENTIKASI TERPADU</span>
            <h4>Single Sign-On (SSO)</h4>
            <p>
              Rancangan portal mendukung integrasi autentikasi terpadu (SSO) dengan ekosistem
              layanan digital Pemerintah DIY. Saat ini akses akun masih menggunakan sesi internal
              Laravel Sanctum dan integrasi SSO terpadu belum diaktifkan.
            </p>
          </article>
          <article className="flow-card">
            <span className="flow-index">D.2 · ENKRIPSI TRANSPORT</span>
            <h4>Keamanan SSL</h4>
            <p>
              Seluruh komunikasi antara peramban pengguna dan server produksi dirancang menggunakan
              protokol HTTPS/SSL terenkripsi guna melindungi pengiriman data identitas serta berkas
              persyaratan pemohon.
            </p>
          </article>
          <article className="flow-card">
            <span className="flow-index">D.3 · KEBERLANGSUNGAN ARSIP</span>
            <h4>Backup Data</h4>
            <p>
              Data permohonan layanan, arsip pertanyaan konsultasi, dan metadata KIK dikelola dengan
              kebijakan pencadangan berkala pada infrastruktur server BPKI DIY untuk menjaga
              keutuhan informasi layanan publik.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
