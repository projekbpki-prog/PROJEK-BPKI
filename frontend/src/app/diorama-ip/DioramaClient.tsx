'use client';

import { useState } from 'react';

type CobrandBrand = 'Semua' | 'Jogja Mark' | '100% Jogja' | 'Jogja Tradition';
type IpCategory =
  | 'Semua'
  | 'Merek'
  | 'Paten / Paten Sederhana'
  | 'Desain Industri'
  | 'Hak Cipta'
  | 'Rahasia Dagang';

type CobrandShowcase = {
  id: string;
  productName: string;
  businessName: string;
  brand: Exclude<CobrandBrand, 'Semua'>;
  region: string;
  category: string;
  image: string;
  description: string;
};

type IpCertificateItem = {
  id: string;
  title: string;
  owner: string;
  category: Exclude<IpCategory, 'Semua'>;
  regNumber: string;
  region: string;
  year: string;
  summary: string;
};

const COBRAND_FILTERS: CobrandBrand[] = ['Semua', 'Jogja Mark', '100% Jogja', 'Jogja Tradition'];

const IP_FILTERS: IpCategory[] = [
  'Semua',
  'Merek',
  'Paten / Paten Sederhana',
  'Desain Industri',
  'Hak Cipta',
  'Rahasia Dagang',
];

const COBRAND_ITEMS: CobrandShowcase[] = [
  {
    id: 'cb-1',
    productName: 'Kopi Merapi Panggang Lokal',
    businessName: 'Roastery Lereng Merapi',
    brand: 'Jogja Mark',
    region: 'Kabupaten Sleman',
    category: 'Kuliner & Minuman',
    image: '/legacy/logo-jogja-mark.png',
    description: 'Produk kopi arabika dan robusta lereng Merapi dengan kemasan berlisensi Jogja Mark.',
  },
  {
    id: 'cb-2',
    productName: 'Tas Anyaman Pandan Mataram',
    businessName: 'Kriya Lestari Bantul',
    brand: '100% Jogja',
    region: 'Kabupaten Bantul',
    category: 'Kriya & Fesyen',
    image: '/legacy/logo-100-jogja.png',
    description: 'Kerajinan anyaman serat alam 100% diproduksi perajin lokal Bantul.',
  },
  {
    id: 'cb-3',
    productName: 'Batik Tulis Motif Nitik Klasik',
    businessName: 'Sanggar Sekar Jagad',
    brand: 'Jogja Tradition',
    region: 'Kota Yogyakarta',
    category: 'Wastra Tradisional',
    image: '/legacy/logo-jogja-tradition.png',
    description: 'Karya batik tulis berbasis pengetahuan tradisional dengan rekomendasi Dinas Kebudayaan DIY.',
  },
  {
    id: 'cb-4',
    productName: 'Gula Semut Organik Menoreh',
    businessName: 'Koperasi Tani Samigaluh',
    brand: '100% Jogja',
    region: 'Kabupaten Kulon Progo',
    category: 'Pangan Olahan',
    image: '/legacy/jogja-ip-hero-umkm.jpg',
    description: 'Pemanis alami nira kelapa Perbukitan Menoreh bersertifikat merek dan standar pangan.',
  },
  {
    id: 'cb-5',
    productName: 'Wedang Uwuh Rempah Keraton',
    businessName: 'Jamu Pusaka Imogiri',
    brand: 'Jogja Tradition',
    region: 'Kabupaten Bantul',
    category: 'Herbal Tradisional',
    image: '/legacy/logo-jogja-tradition.png',
    description: 'Racikan minuman rempah tradisional Yogyakarta dalam kemasan siap seduh modern.',
  },
  {
    id: 'cb-6',
    productName: 'Cokelat Artisan Gunungkidul',
    businessName: 'Nglanggeran Cacao Craft',
    brand: 'Jogja Mark',
    region: 'Kabupaten Gunungkidul',
    category: 'Kuliner Unggulan',
    image: '/legacy/logo-jogja-mark.png',
    description: 'Produk cokelat olahan kakao lokal Gunungkidul dengan identitas visual Jogja Mark.',
  },
];

const IP_CERTIFICATES: IpCertificateItem[] = [
  {
    id: 'ip-1',
    title: 'Merek Dagang "SEKAR MENOREH"',
    owner: 'CV Menoreh Artisan',
    category: 'Merek',
    regNumber: 'IDM001124589 (Contoh)',
    region: 'Kabupaten Kulon Progo',
    year: '2025',
    summary: 'Perlindungan merek kelas 30 untuk produk teh herbal dan gula semut organik.',
  },
  {
    id: 'ip-2',
    title: 'Alat Pengering Biji Kakao Tenaga Surya Hibrida',
    owner: 'Sentra Tani Nglanggeran',
    category: 'Paten / Paten Sederhana',
    regNumber: 'IDS000008412 (Contoh)',
    region: 'Kabupaten Gunungkidul',
    year: '2025',
    summary: 'Paten sederhana untuk efisiensi pengeringan kakao higienis skala kelompok tani.',
  },
  {
    id: 'ip-3',
    title: 'Kemasan Lipat Bambu Multi-Sisi',
    owner: 'Studio Kriya Kotagede',
    category: 'Desain Industri',
    regNumber: 'IDD000071204 (Contoh)',
    region: 'Kota Yogyakarta',
    year: '2024',
    summary: 'Desain konfigurasi kemasan ramah lingkungan untuk produk perak dan cenderamata.',
  },
  {
    id: 'ip-4',
    title: 'Buku Panduan Motif Batik Kontemporer Sleman',
    owner: 'Komunitas Perajin Batik Sleman',
    category: 'Hak Cipta',
    regNumber: 'EC00202511904 (Contoh)',
    region: 'Kabupaten Sleman',
    year: '2025',
    summary: 'Pencatatan ciptaan buku katalog dan dokumentasi visual motif batik modern.',
  },
  {
    id: 'ip-5',
    title: 'Formulasi Fermentasi Bumbu Gudeg Kaleng',
    owner: 'UMKM Kuliner Mataram',
    category: 'Rahasia Dagang',
    regNumber: 'RD-DIY-2025-014 (Contoh)',
    region: 'Kabupaten Bantul',
    year: '2025',
    summary: 'Metode pengolahan dan komposisi bumbu steril yang dilindungi secara internal usaha.',
  },
];

export function DioramaClient() {
  const [brandFilter, setBrandFilter] = useState<CobrandBrand>('Semua');
  const [ipFilter, setIpFilter] = useState<IpCategory>('Semua');
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  const visibleCobrand =
    brandFilter === 'Semua'
      ? COBRAND_ITEMS
      : COBRAND_ITEMS.filter((item) => item.brand === brandFilter);

  const visibleIp =
    ipFilter === 'Semua'
      ? IP_CERTIFICATES
      : IP_CERTIFICATES.filter((item) => item.category === ipFilter);

  return (
    <section className="flow-section shell" id="diorama-ip-page">
      <div className="flow-heading">
        <span className="section-kicker">Diorama IP Online</span>
        <h2 className="section-title">Etalase Visual Produk Co-Branding &amp; Sertifikat IP.</h2>
        <p className="section-sub">
          Jelajahi etalase produk berlisensi Jogja Co-Branding serta contoh portofolio sertifikat
          Kekayaan Intelektual pelaku ekonomi kreatif Daerah Istimewa Yogyakarta.
        </p>
      </div>

      {/* Etalase 1: Co-Branding Product Visual */}
      <div className="req-section" id="diorama-cobranding">
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              ETALASE 01 · CO-BRANDING PRODUCT VISUAL
            </span>
            <h3>Produk Berlisensi Jogja Co-Branding</h3>
          </div>
          <div className="filter-tab-row" role="group" aria-label="Filter logo Co-Branding">
            {COBRAND_FILTERS.map((brand) => (
              <button
                key={brand}
                type="button"
                className={`filter-tab-btn${brandFilter === brand ? ' is-active' : ''}`}
                onClick={() => setBrandFilter(brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div className="flow-grid three">
          {visibleCobrand.map((item) => (
            <article key={item.id} className="flow-card diorama-card">
              <div className="diorama-thumb">
                <img src={item.image} alt={item.productName} />
              </div>
              <span className="flow-index">{item.brand.toUpperCase()}</span>
              <h3>{item.productName}</h3>
              <p>{item.description}</p>
              <div className="pergub-meta" style={{ marginTop: 6 }}>
                <span>
                  <strong>Pelaku Usaha:</strong> {item.businessName}
                </span>
                <span>
                  <strong>Wilayah:</strong> {item.region}
                </span>
              </div>
              <button
                type="button"
                className="flow-link diorama-detail-btn"
                onClick={() =>
                  setSelectedTitle(
                    selectedTitle === item.id ? null : `${item.productName} — ${item.brand} (${item.businessName}, ${item.region})`,
                  )
                }
              >
                Lihat ringkasan etalase &rarr;
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Etalase 2: Sertifikat IP */}
      <div className="req-section" id="diorama-sertifikat" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              ETALASE 02 · SERTIFIKAT KEKAYAAN INTELEKTUAL
            </span>
            <h3>Portofolio 5 Kategori Sertifikat IP</h3>
          </div>
          <div className="filter-tab-row" role="group" aria-label="Filter kategori Sertifikat IP">
            {IP_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-tab-btn${ipFilter === cat ? ' is-active' : ''}`}
                onClick={() => setIpFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flow-grid three">
          {visibleIp.map((cert) => (
            <article key={cert.id} className="flow-card">
              <span className="flow-index">{cert.category.toUpperCase()}</span>
              <h3>{cert.title}</h3>
              <p>{cert.summary}</p>
              <div className="pergub-meta" style={{ marginTop: 8 }}>
                <span>
                  <strong>Pemilik:</strong> {cert.owner}
                </span>
                <span>
                  <strong>Nomor:</strong> {cert.regNumber}
                </span>
                <span>
                  <strong>Wilayah:</strong> {cert.region} ({cert.year})
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedTitle && (
        <div className="flow-state" style={{ marginTop: 20 }} role="status">
          <strong>Detail Etalase:</strong> {selectedTitle}
        </div>
      )}

      <div className="location-note" style={{ marginTop: 22 }}>
        <span>Ingin produk atau sertifikat KI Anda tampil di Diorama IP Online BPKI DIY?</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a className="btn btn-gold" href="/pendaftaran/cobranding">
            Daftar Co-Branding
          </a>
          <a className="flow-action" href="/pendaftaran/hki">
            Daftar HKI
          </a>
        </div>
      </div>
    </section>
  );
}
