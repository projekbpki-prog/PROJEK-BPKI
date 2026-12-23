'use client';

import { ActionIcon } from '@/components/ActionIcon';

export function MonetisasiClient() {
  return (
    <section className="flow-section shell" id="monetisasi-page">
      <div className="flow-heading">
        <span className="section-kicker">Monetisasi · UKM Ekonomi Kreatif</span>
        <h2 className="section-title">Monetisasi UKM Ekonomi Kreatif.</h2>
        <p className="section-sub">
          Empat kategori pendampingan BPKI Dinas Pariwisata DIY bagi pelaku UKM ekonomi kreatif
          pemilik Kekayaan Intelektual dan rekomendasi co-branding agar karya terlindungi sekaligus
          berkembang secara komersial.
        </p>
      </div>

      {/* A. INKUBASI */}
      <div className="req-section" id="pilar-inkubasi">
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              A. INKUBASI
            </span>
            <h3>Inkubasi Usaha Ekonomi Kreatif Berbasis KI</h3>
          </div>
          <a className="flow-link" href="/takon">
            Konsultasi Program Inkubasi <ActionIcon name="consultation" />
          </a>
        </div>
        <div className="flow-grid three">
          <article className="flow-card">
            <span className="flow-index">A.1 · KEUANGAN &amp; SKALA USAHA</span>
            <h4>Struktur Biaya, Harga, dan Unit Ekonomi</h4>
            <p>
              Perhitungan harga pokok produksi (HPP), struktur biaya operasional, penetapan harga
              jual yang sehat, margin usaha, serta proyeksi titik impas dan unit ekonomi produk.
            </p>
          </article>
          <article className="flow-card">
            <span className="flow-index">A.2 · JENAMA &amp; PELINDUNGAN</span>
            <h4>Pengemasan, Penawaran, dan Proteksi KI</h4>
            <p>
              Penyempurnaan standar desain kemasan, penyusunan proposisi penawaran yang kuat, serta
              pengamanan Merek, Desain Industri, dan Hak Cipta produk lokal.
            </p>
          </article>
          <article className="flow-card">
            <span className="flow-index">A.3 · PERTUMBUHAN PASAR</span>
            <h4>Aspek Pasar, Kontrak, dan Ekspansi</h4>
            <p>
              Pemetaan segmen pasar, penyusunan perjanjian kerja sama dagang dan kontrak kemitraan,
              kurasi ritel modern, serta kesiapan ekspansi lintas daerah dan ekspor.
            </p>
          </article>
        </div>
      </div>

      {/* B. PENGALAMAN, EDUKASI, DAN KOLABORASI EVENT */}
      <div className="req-section" id="pilar-event" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              B. PENGALAMAN, EDUKASI, DAN KOLABORASI EVENT
            </span>
            <h3>Skema Kolaborasi &amp; Partisipasi Event</h3>
          </div>
          <a className="flow-link" href="/takon">
            Ajukan Partisipasi Event <ActionIcon name="new" />
          </a>
        </div>
        <div className="flow-grid three">
          <article className="flow-card">
            <span className="flow-index">B.1 · INTERNASIONAL</span>
            <h4>Titip Produk Luar Negeri</h4>
            <p>
              Skema kurasi dan pengiriman sampel produk unggulan UKM DIY bersertifikat HKI untuk
              ditampilkan pada pameran internasional, ASEAN Craft &amp; Heritage Pavilion, dan
              business matching ekspor.
            </p>
            <div className="pergub-meta" style={{ marginTop: 10 }}>
              <span>
                <strong>Cakupan:</strong> Singapura, Malaysia, Jepang &amp; Eropa
              </span>
              <span>
                <strong>Prioritas:</strong> Kriya, fesyen tradisi &amp; pangan siap ekspor
              </span>
            </div>
          </article>
          <article className="flow-card featured">
            <span className="flow-index">B.2 · PAMERAN &amp; BUSINESS MATCHING</span>
            <h4>Partisipasi Langsung</h4>
            <p>
              Keikutsertaan langsung pelaku UKM pada stan pameran daerah, expo nasional (Jakarta,
              Surabaya), hingga forum bisnis internasional dengan pendampingan booth dan temu mitra
              ritel.
            </p>
            <div className="pergub-meta" style={{ marginTop: 10 }}>
              <span>
                <strong>Agenda:</strong> Jogja IP &amp; Ekraf Showcase, Expo Nasional
              </span>
              <span>
                <strong>Sasaran:</strong> UKM terkurasi pemilik KI &amp; Co-Branding
              </span>
            </div>
          </article>
          <article className="flow-card">
            <span className="flow-index">B.3 · LOKAL &amp; GALERI DIY</span>
            <h4>Titip Produk Dalam Daerah</h4>
            <p>
              Skema konsinyasi dan etalase bersama pada galeri mitra Dinas Pariwisata DIY, koridor
              Malioboro, dan titik wisata utama dengan kurasi kemasan dan kelengkapan legalitas
              usaha.
            </p>
            <div className="pergub-meta" style={{ marginTop: 10 }}>
              <span>
                <strong>Lokasi:</strong> Galeri Mitra DIY, Malioboro &amp; Bandara YIA
              </span>
              <span>
                <strong>Jadwal:</strong> Berkelanjutan sepanjang tahun
              </span>
            </div>
          </article>
        </div>
      </div>

      {/* C. FASILITASI */}
      <div className="req-section" id="pilar-fasilitasi" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              C. FASILITASI
            </span>
            <h3>Fasilitasi Pembiayaan &amp; Sarana Produksi</h3>
          </div>
          <a className="flow-link" href="/takon">
            Konsultasi Akses Fasilitasi <ActionIcon name="consultation" />
          </a>
        </div>
        <div className="flow-grid two">
          <article className="flow-card">
            <span className="flow-index">C.1 · AKSES PEMBIAYAAN</span>
            <h4>Kredit Bank Pemerintah</h4>
            <p>
              Pendampingan kesiapan dokumen legalitas usaha, laporan keuangan dasar, serta valuasi
              aset Kekayaan Intelektual sebagai pendukung akses pembiayaan KUR maupun kredit
              komersial perbankan pemerintah.
            </p>
          </article>
          <article className="flow-card">
            <span className="flow-index">C.2 · SARANA &amp; PRASARANA</span>
            <h4>Hibah Alat / Barang</h4>
            <p>
              Informasi, kurasi usulan, dan rekomendasi program bantuan sarana atau peralatan
              produksi bagi UKM ekonomi kreatif dari pemerintah daerah maupun kementerian terkait.
            </p>
          </article>
        </div>
      </div>

      {/* D. HAK PENGGUNAAN KARYA */}
      <div className="req-section" id="pilar-hak-guna" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              D. HAK PENGGUNAAN KARYA
            </span>
            <h3>Optimalisasi Komersialisasi Hak Kekayaan Intelektual</h3>
          </div>
          <a className="flow-link" href="/takon">
            Konsultasi Hak Penggunaan Karya <ActionIcon name="consultation" />
          </a>
        </div>
        <div className="flow-grid two">
          <article className="flow-card">
            <span className="flow-index">D.1 · PERJANJIAN PEMANFAATAN</span>
            <h4>Lisensi</h4>
            <p>
              Pendampingan penyusunan perjanjian lisensi pemanfaatan Merek, Hak Cipta, Paten, atau
              Desain Industri kepada mitra usaha maupun pihak ketiga secara sah dan tercatat di
              DJKI.
            </p>
          </article>
          <article className="flow-card">
            <span className="flow-index">D.2 · IMBALAN EKONOMI KARYA</span>
            <h4>Royalti</h4>
            <p>
              Edukasi skema perhitungan royalti, tata kelola pembagian imbalan ekonomi atas
              pemanfaatan karya intelektual, serta pelindungan hak ekonomi kreator dan pelaku usaha
              DIY.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
