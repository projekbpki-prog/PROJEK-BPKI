'use client';

import { useMemo, useState } from 'react';
import { ActionIcon } from '@/components/ActionIcon';

type IgStatus = 'Terdaftar IG' | 'Potensi IG';

type IgItem = {
  id: string;
  name: string;
  status: IgStatus;
  region: string;
  category: string;
  holderLabel: string;
  holderName: string;
  description: string;
};

const IG_ITEMS: IgItem[] = [
  {
    id: 'batik-nitik',
    name: 'Batik Nitik Yogyakarta',
    status: 'Terdaftar IG',
    region: 'Kabupaten Bantul',
    category: 'Kerajinan / Wastra',
    holderLabel: 'Pengelola',
    holderName: 'MPIG Batik Nitik Yogyakarta',
    description:
      'Batik tulis tradisional khas Kembangsongo/Trimulyo dengan teknik canting cecekan berbentuk titik geometris halus warisan budaya Keraton Yogyakarta.',
  },
  {
    id: 'salak-pondoh',
    name: 'Salak Pondoh Sleman Jogja',
    status: 'Terdaftar IG',
    region: 'Kabupaten Sleman',
    category: 'Pertanian',
    holderLabel: 'Pengelola',
    holderName: 'MPIG Salak Pondoh Sleman',
    description:
      'Salak unggulan lereng Gunung Merapi (Turi, Tempel, Pakem) dengan cita rasa manis renyah serta aroma khas tanah vulkanik.',
  },
  {
    id: 'kopi-merapi',
    name: 'Kopi Robusta & Arabika Lereng Merapi',
    status: 'Potensi IG',
    region: 'Kabupaten Sleman',
    category: 'Perkebunan',
    holderLabel: 'Kelompok',
    holderName: 'Petani Kopi Merapi Cangkringan',
    description:
      'Biji kopi yang tumbuh di tanah abu vulkanik Merapi dengan karakter rasa earthy, manis karamel, dan keasaman seimbang.',
  },
  {
    id: 'gula-menoreh',
    name: 'Gula Kelapa Kristal Menoreh',
    status: 'Potensi IG',
    region: 'Kabupaten Kulon Progo',
    category: 'Olahan Pangan',
    holderLabel: 'Kelompok',
    holderName: 'Koperasi Petani Nira Menoreh',
    description:
      'Gula semut organik dari nira kelapa kawasan Perbukitan Menoreh dengan aroma karamel alami dan daya simpan tinggi.',
  },
  {
    id: 'kakao-nglanggeran',
    name: 'Kakao Fermentasi Nglanggeran',
    status: 'Potensi IG',
    region: 'Kabupaten Gunungkidul',
    category: 'Perkebunan',
    holderLabel: 'Kelompok',
    holderName: 'Petani Kakao Nglanggeran',
    description:
      'Biji kakao fermentasi kawasan Geopark Gunung Api Purba Nglanggeran dengan profil rasa cokelat kuat dan sentuhan buah.',
  },
  {
    id: 'perak-kotagede',
    name: 'Kerajinan Perak Tradisional Kotagede',
    status: 'Potensi IG',
    region: 'Kota Yogyakarta',
    category: 'Kerajinan',
    holderLabel: 'Kelompok',
    holderName: 'Paguyuban Perajin Perak Kotagede',
    description:
      'Kriya perak teknik filigree dan tatahan halus khas kawasan cagar budaya Kotagede yang diwariskan lintas generasi.',
  },
];

const STATUS_OPTIONS: Array<'Semua' | IgStatus> = ['Semua', 'Terdaftar IG', 'Potensi IG'];

const DIY_REGIONS = [
  'Semua wilayah DIY',
  'Kota Yogyakarta',
  'Kabupaten Sleman',
  'Kabupaten Bantul',
  'Kabupaten Kulon Progo',
  'Kabupaten Gunungkidul',
];

export function PotensiIgClient() {
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | IgStatus>('Semua');
  const [selectedRegion, setSelectedRegion] = useState<string>('Semua wilayah DIY');

  const filteredItems = useMemo(
    () =>
      IG_ITEMS.filter((item) => {
        const matchStatus = selectedStatus === 'Semua' || item.status === selectedStatus;
        const matchRegion =
          selectedRegion === 'Semua wilayah DIY' || item.region === selectedRegion;
        return matchStatus && matchRegion;
      }),
    [selectedStatus, selectedRegion],
  );

  return (
    <section className="flow-section shell" id="data-potensi-ig">
      <div className="flow-heading">
        <span className="section-kicker">Data · Potensi Inventaris IG</span>
        <h2 className="section-title">Potensi Inventaris Data Indikasi Geografis (IG) DIY.</h2>
        <p className="section-sub">
          Inventarisasi komoditas dan produk khas Daerah Istimewa Yogyakarta yang terdaftar maupun
          berpotensi didaftarkan sebagai Indikasi Geografis berdasarkan faktor lingkungan geografis
          dan kearifan lokal.
        </p>
      </div>

      {/* Filter Status & Wilayah DIY */}
      <div className="data-filters" style={{ marginBottom: 18 }}>
        <div className="field">
          <span>Status Indikasi Geografis</span>
          <div className="filter-tab-row" role="group" aria-label="Filter status IG">
            {STATUS_OPTIONS.map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={selectedStatus === status}
                className={`filter-tab-btn${selectedStatus === status ? ' is-active' : ''}`}
                onClick={() => setSelectedStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        <label className="field">
          <span>Kabupaten / Kota DIY</span>
          <select
            value={selectedRegion}
            onChange={(event) => setSelectedRegion(event.target.value)}
            aria-label="Filter Kabupaten atau Kota DIY"
          >
            {DIY_REGIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p style={{ fontSize: 13, color: '#5d6679', marginBottom: 16 }} aria-live="polite">
        Menampilkan <strong>{filteredItems.length}</strong> dari {IG_ITEMS.length} data inventaris
        Indikasi Geografis DIY.
      </p>

      {filteredItems.length > 0 ? (
        <div className="flow-grid three">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`flow-card${item.status === 'Terdaftar IG' ? ' featured' : ''}`}
            >
              <span className="flow-index">
                {item.status.toUpperCase()} · {item.region.toUpperCase()}
              </span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="pergub-meta">
                <span>
                  <strong>Kategori:</strong> {item.category}
                </span>
                <span>
                  <strong>{item.holderLabel}:</strong> {item.holderName}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="flow-state" role="status">
          Tidak ada data Indikasi Geografis yang cocok dengan kombinasi filter{' '}
          <strong>{selectedStatus}</strong> dan <strong>{selectedRegion}</strong>.{' '}
          <button
            type="button"
            className="link-button"
            onClick={() => {
              setSelectedStatus('Semua');
              setSelectedRegion('Semua wilayah DIY');
            }}
          >
            Reset filter
          </button>
        </div>
      )}

      <div className="location-note" style={{ marginTop: 22 }}>
        <span>
          Ingin mengajukan inventarisasi atau pendampingan dokumen deskripsi Indikasi Geografis
          (IG)?
        </span>
        <a className="flow-link" href="/pendaftaran/konsultasi-ki">
          Jadwalkan Konsultasi KI Umum <ActionIcon name="consultation" />
        </a>
      </div>
    </section>
  );
}
