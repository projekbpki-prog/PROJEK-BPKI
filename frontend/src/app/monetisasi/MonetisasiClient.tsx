'use client';

import { useState } from 'react';
import { ActionIcon } from '@/components/ActionIcon';

type EventRegion = 'dalam-daerah' | 'luar-daerah' | 'luar-negeri';

type EventItem = {
  title: string;
  schedule: string;
  location: string;
  scheme: 'Titip Produk' | 'Partisipasi Langsung';
  quota: string;
  notes: string;
};

const EVENT_TABS: Array<{ id: EventRegion; label: string; summary: string }> = [
  {
    id: 'dalam-daerah',
    label: 'Dalam Daerah',
    summary: 'Pameran, festival ekraf, dan kurasi produk lokal di wilayah Daerah Istimewa Yogyakarta.',
  },
  {
    id: 'luar-daerah',
    label: 'Luar Daerah',
    summary: 'Misi dagang dan expo ekonomi kreatif tingkat nasional di kota-kota besar Indonesia.',
  },
  {
    id: 'luar-negeri',
    label: 'Luar Negeri',
    summary: 'Pameran internasional dan business matching ekspor bagi produk bersertifikat KI & rekomendasi co-branding.',
  },
];

const EVENT_DATA: Record<EventRegion, EventItem[]> = {
  'dalam-daerah': [
    {
      title: 'Jogja IP & Ekraf Showcase',
      schedule: 'Triwulan II · Yogyakarta',
      location: 'Jogja Expo Center (JEC)',
      scheme: 'Partisipasi Langsung',
      quota: '30 UKM terkurasi',
      notes: 'Stan pameran langsung bagi UKM penerima rekomendasi co-branding Jogja Mark, 100% Jogja, dan Jogja Tradition.',
    },
    {
      title: 'Pojok Etalase Produk Co-Branding DIY',
      schedule: 'Sepanjang Tahun · Malioboro & Bandara YIA',
      location: 'Galeri Mitra Dinas Pariwisata DIY',
      scheme: 'Titip Produk',
      quota: '50 SKU/periode',
      notes: 'Skema konsinyasi/titip produk dengan kurasi kemasan dan kelengkapan legalitas usaha.',
    },
  ],
  'luar-daerah': [
    {
      title: 'Indonesia Creative Products Expo',
      schedule: 'Triwulan III · Jakarta / Surabaya',
      location: 'Balai Sidang / Convention Hall',
      scheme: 'Partisipasi Langsung',
      quota: '15 UKM ekraf siap pasar',
      notes: 'Pendampingan booth daerah dan temu mitra ritel nasional.',
    },
    {
      title: 'Katalog Bersama Misi Dagang Nusantara',
      schedule: 'Triwulan IV · Bandung & Bali',
      location: 'Paviliun Produk Unggulan DIY',
      scheme: 'Titip Produk',
      quota: '35 SKU produk unggulan',
      notes: 'Pengiriman sampel dan katalog produk UKM untuk dipromosikan oleh tim kurator BPKI DIY.',
    },
  ],
  'luar-negeri': [
    {
      title: 'ASEAN Craft & Heritage Pavilion',
      schedule: 'Semester II · Singapura / Kuala Lumpur',
      location: 'International Trade Center',
      scheme: 'Titip Produk',
      quota: '20 SKU siap ekspor',
      notes: 'Prioritas produk kriya, fesyen tradisi, dan olahan pangan tahan lama bersertifikat HKI.',
    },
    {
      title: 'Global Creative & IP Licensing Forum',
      schedule: 'Jadwal Tahunan · Jepang / Eropa',
      location: 'Paviliun Indonesia',
      scheme: 'Partisipasi Langsung',
      quota: '10 jenama terkurasi',
      notes: 'Business matching langsung dengan buyer internasional dan mitra rekomendasi co-branding desain.',
    },
  ],
};

export function MonetisasiClient() {
  const [activeRegion, setActiveRegion] = useState<EventRegion>('dalam-daerah');
  const currentTab = EVENT_TABS.find((t) => t.id === activeRegion) ?? EVENT_TABS[0];
  const currentEvents = EVENT_DATA[activeRegion];

  return (
    <section className="flow-section shell" id="monetisasi-page">
      <div className="flow-heading">
        <span className="section-kicker">Monetisasi · Pengembangan Usaha</span>
        <h2 className="section-title">Penguatan Nilai Ekonomi Kekayaan Intelektual.</h2>
        <p className="section-sub">
          Empat skema pendampingan BPKI Dinas Pariwisata DIY bagi pelaku UKM pemilik sertifikat HKI
          dan rekomendasi co-branding agar karya terlindungi sekaligus berkembang secara komersial.
        </p>
      </div>

      {/* Pilar 1: Inkubasi (Connected Architectural Strip) */}
      <div className="req-section" id="pilar-inkubasi">
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              PILAR 01 · INKUBASI USAHA BERBASIS KI
            </span>
            <h3>Empat Tahap Pendampingan Inkubasi</h3>
          </div>
          <a className="flow-link" href="/takon">
            Konsultasi Program Inkubasi <ActionIcon name="consultation" />
          </a>
        </div>
        <div className="editorial-strip four">
          <article className="editorial-strip-step">
            <span className="editorial-strip-num">01 · VALIDASI</span>
            <h4>Pemetaan Nilai &amp; Model Usaha</h4>
            <p>
              Penajaman keunggulan produk berbasis KI, sasaran pasar, serta sumber pendapatan usaha
              yang berkelanjutan.
            </p>
          </article>
          <article className="editorial-strip-step">
            <span className="editorial-strip-num">02 · KEUANGAN</span>
            <h4>Struktur Biaya &amp; Penetapan Harga</h4>
            <p>
              Perhitungan harga pokok produksi, penentuan harga jual yang sehat, margin usaha, dan
              proyeksi titik impas.
            </p>
          </article>
          <article className="editorial-strip-step">
            <span className="editorial-strip-num">03 · JENAMA &amp; KI</span>
            <h4>Standar Kemasan &amp; Pelindungan KI</h4>
            <p>
              Penyempurnaan desain kemasan, identitas visual jenama, serta pengamanan Merek dan
              Desain Industri.
            </p>
          </article>
          <article className="editorial-strip-step">
            <span className="editorial-strip-num">04 · PEMASARAN</span>
            <h4>Kemitraan Ritel &amp; Perluasan Pasar</h4>
            <p>
              Penyusunan perjanjian kerja sama dagang, kurasi ritel modern, serta kesiapan pameran
              lintas daerah.
            </p>
          </article>
        </div>
      </div>

      {/* Pilar 2: Kolaborasi Event */}
      <div className="req-section" id="pilar-event" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              PILAR 02 · PENGALAMAN, EDUKASI &amp; KOLABORASI EVENT
            </span>
            <h3>Jadwal &amp; Skema Partisipasi Event</h3>
          </div>
          <div className="filter-tab-row" role="tablist" aria-label="Wilayah kolaborasi event">
            {EVENT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeRegion === tab.id}
                className={`filter-tab-btn${activeRegion === tab.id ? ' is-active' : ''}`}
                onClick={() => setActiveRegion(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <p className="section-sub" style={{ marginBottom: 18 }}>
          {currentTab.summary}
        </p>
        <div className="flow-grid two">
          {currentEvents.map((ev) => (
            <article key={ev.title} className="flow-card">
              <span className="flow-index">{ev.scheme.toUpperCase()}</span>
              <h3>{ev.title}</h3>
              <p>{ev.notes}</p>
              <div className="pergub-meta" style={{ marginTop: 8 }}>
                <span>
                  <strong>Jadwal:</strong> {ev.schedule}
                </span>
                <span>
                  <strong>Lokasi:</strong> {ev.location}
                </span>
                <span>
                  <strong>Kuota:</strong> {ev.quota}
                </span>
              </div>
              <a className="flow-link" href="/takon" style={{ marginTop: 10 }}>
                Ajukan Partisipasi ({ev.scheme}) <ActionIcon name="new" />
              </a>
            </article>
          ))}
        </div>
      </div>

      {/* Pilar 3 & 4: Fasilitasi & Hak Penggunaan Karya */}
      <div className="flow-grid two" style={{ marginTop: 28, gap: 20 }}>
        <article className="flow-card" id="pilar-fasilitasi">
          <span className="flow-index">PILAR 03 · FASILITASI PEMBIAYAAN &amp; SARANA</span>
          <h3>Akses Kredit Bank Pemerintah &amp; Hibah Alat/Barang</h3>
          <p>
            BPKI DIY menjembatani pelaku UKM pemilik sertifikat KI dan rekomendasi co-branding untuk
            mengakses skema pembiayaan perbankan pemerintah serta program hibah peralatan produksi.
          </p>
          <ul className="req-list" style={{ marginTop: 8 }}>
            <li>
              <strong>Kredit Bank Pemerintah:</strong> Pendampingan kesiapan dokumen legalitas usaha
              dan valuasi aset KI sebagai pendukung akses pembiayaan KUR/komersial.
            </li>
            <li>
              <strong>Hibah Alat / Barang:</strong> Informasi dan rekomendasi program bantuan sarana
              produksi dari pemerintah daerah maupun kementerian terkait.
            </li>
          </ul>
          <a className="flow-action" href="/takon" style={{ marginTop: 14 }}>
            Konsultasi Akses Fasilitasi
          </a>
        </article>

        <article className="flow-card" id="pilar-hak-guna">
          <span className="flow-index">PILAR 04 · HAK PENGGUNAAN KARYA</span>
          <h3>Pendampingan Rekomendasi Co-Branding &amp; Royalti</h3>
          <p>
            Optimalkan nilai komersial karya cipta, merek, paten, maupun desain industri melalui
            perjanjian pemanfaatan hak yang adil dan tercatat secara hukum.
          </p>
          <ul className="req-list" style={{ marginTop: 8 }}>
            <li>
              <strong>Hak Penggunaan:</strong> Pendampingan rekomendasi co-branding dan penyusunan
              perjanjian rekomendasi co-branding penggunaan merek atau karya kepada pihak ketiga/mitra produksi.
            </li>
            <li>
              <strong>Skema Royalti:</strong> Edukasi mekanisme perhitungan royalti, pencatatan
              perjanjian rekomendasi co-branding di DJKI, dan perlindungan hak ekonomi kreator.
            </li>
          </ul>
          <a className="flow-action" href="/takon" style={{ marginTop: 14 }}>
            Konsultasi Rekomendasi Co-Branding &amp; Royalti
          </a>
        </article>
      </div>
    </section>
  );
}
