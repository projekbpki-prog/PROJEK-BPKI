'use client';

import Image from 'next/image';
import { ActionIcon } from '@/components/ActionIcon';

type CobrandBrand = 'Jogja Mark' | '100% Jogja' | 'Jogja Tradition';
type IpCategory =
  | 'Merek'
  | 'Paten / Paten Sederhana'
  | 'Desain Industri'
  | 'Hak Cipta'
  | 'Rahasia Dagang';

type CobrandGroup = {
  code: string;
  brand: CobrandBrand;
  logo: string;
  tagline: string;
  items: Array<{
    id: string;
    productName: string;
    businessName: string;
    region: string;
    category: string;
    image: string;
    description: string;
  }>;
};

type IpCertificateItem = {
  id: string;
  code: string;
  title: string;
  owner: string;
  category: IpCategory;
  regNumber: string;
  region: string;
  year: string;
  summary: string;
};

const COBRAND_GROUPS: CobrandGroup[] = [
  {
    code: 'A.1 · JOGJA MARK',
    brand: 'Jogja Mark',
    logo: '/legacy/logo-jogja-mark.png',
    tagline:
      'Tanda dan/atau ciri produk Daerah Istimewa Yogyakarta yang terdiri dari bentuk segitiga dan kata "Jogjamark".',
    items: [
      {
        id: 'cb-1',
        productName: 'Njenonkz Sekar Laras',
        businessName: 'Njenonkz Sekar Laras',
        region: 'Kota Yogyakarta',
        category: 'Kuliner & Oleh-Oleh',
        image: '/legacy/umkm/umkm-sekar-laras.jpg',
        description:
          'Produk kuliner khas Yogyakarta penerima rekomendasi co-branding Jogja Mark dengan kemasan modern.',
      },
      {
        id: 'cb-5',
        productName: 'Shen Leather — Tas & Dompet Kulit',
        businessName: 'Shen Leather',
        region: 'Kabupaten Sleman',
        category: 'Kriya Kulit & Fesyen',
        image: '/legacy/umkm/umkm-shen-leather.jpg',
        description:
          'Produk tas dan dompet kulit asli garapan perajin Yogyakarta dengan standar mutu ekspor.',
      },
    ],
  },
  {
    code: 'A.2 · 100% JOGJA',
    brand: '100% Jogja',
    logo: '/legacy/logo-100-jogja.png',
    tagline:
      'Tanda yang menunjukkan identitas dan/atau produk asli Daerah Istimewa Yogyakarta, terdiri dari bentuk lingkaran dan kata "100% Jogja".',
    items: [
      {
        id: 'cb-2',
        productName: 'Lampu Gantung Anyaman',
        businessName: 'Kriya Anyaman Bantul',
        region: 'Kabupaten Bantul',
        category: 'Kriya & Interior',
        image: '/legacy/umkm/umkm-lampu-anyaman.jpg',
        description:
          'Kerajinan lampu gantung anyaman serat alam buatan tangan perajin lokal Yogyakarta.',
      },
      {
        id: 'cb-4',
        productName: 'Gendhis NR Gula Jahe',
        businessName: 'Gendhis NR',
        region: 'Kabupaten Kulon Progo',
        category: 'Minuman Herbal & Pangan Olahan',
        image: '/legacy/umkm/umkm-gula-jahe.jpg',
        description:
          'Olahan gula kelapa dan jahe pilihan asli DIY dalam kemasan higienis siap seduh.',
      },
    ],
  },
  {
    code: 'A.3 · JOGJA TRADITION',
    brand: 'Jogja Tradition',
    logo: '/legacy/logo-jogja-tradition.png',
    tagline:
      'Tanda yang menunjukkan identitas serta ciri pengetahuan tradisional dan/atau ekspresi budaya tradisional khas DIY, terdiri dari bentuk gunungan wayang dan kata "Jogjatradition".',
    items: [
      {
        id: 'cb-3',
        productName: 'Peci Batik Jogokariyan',
        businessName: 'Sentra Peci Batik Jogokariyan',
        region: 'Kota Yogyakarta',
        category: 'Wastra Tradisional',
        image: '/legacy/umkm/umkm-peci-batik.jpg',
        description:
          'Peci batik khas Jogokariyan yang memadukan motif tradisi Yogyakarta dengan jahitan rapi.',
      },
      {
        id: 'cb-6',
        productName: 'YangKung — Sambal Teri & Cumi',
        businessName: 'Dapur YangKung',
        region: 'Kabupaten Gunungkidul',
        category: 'Kuliner Tradisional',
        image: '/legacy/umkm/umkm-sambal-yangkung.jpg',
        description:
          'Sambal teri dan cumi racikan resep rumahan khas Yogyakarta dengan kemasan botol praktis.',
      },
    ],
  },
];

const IP_CERTIFICATES: IpCertificateItem[] = [
  {
    id: 'ip-1',
    code: 'B.1',
    title: 'Merek Dagang "SEKAR MENOREH"',
    owner: 'CV Menoreh Artisan',
    category: 'Merek',
    regNumber: 'IDM001124589',
    region: 'Kabupaten Kulon Progo',
    year: '2025',
    summary:
      'Pelindungan merek kelas 30 untuk produk teh herbal dan gula kelapa kristal organik asli Daerah Istimewa Yogyakarta.',
  },
  {
    id: 'ip-2',
    code: 'B.2',
    title: 'Alat Pengering Biji Kakao Tenaga Surya Hibrida',
    owner: 'Sentra Tani Nglanggeran',
    category: 'Paten / Paten Sederhana',
    regNumber: 'IDS000008412',
    region: 'Kabupaten Gunungkidul',
    year: '2025',
    summary:
      'Paten sederhana untuk efisiensi pengeringan biji kakao higienis skala kelompok tani ekonomi kreatif.',
  },
  {
    id: 'ip-3',
    code: 'B.3',
    title: 'Kemasan Lipat Bambu Multi-Sisi',
    owner: 'Studio Kriya Kotagede',
    category: 'Desain Industri',
    regNumber: 'IDD000071204',
    region: 'Kota Yogyakarta',
    year: '2024',
    summary:
      'Desain konfigurasi kemasan ramah lingkungan untuk produk kriya perak dan cenderamata khas Yogyakarta.',
  },
  {
    id: 'ip-4',
    code: 'B.4',
    title: 'Buku Panduan Motif Batik Kontemporer Sleman',
    owner: 'Komunitas Perajin Batik Sleman',
    category: 'Hak Cipta',
    regNumber: 'EC00202511904',
    region: 'Kabupaten Sleman',
    year: '2025',
    summary:
      'Pencatatan ciptaan buku katalog dan dokumentasi visual pengembangan motif batik daerah.',
  },
  {
    id: 'ip-5',
    code: 'B.5',
    title: 'Formulasi Bumbu Steril Gudeg Kemasan Kaleng',
    owner: 'UMKM Kuliner Mataram',
    category: 'Rahasia Dagang',
    regNumber: 'RD-DIY-2025-014',
    region: 'Kabupaten Bantul',
    year: '2025',
    summary:
      'Metode pengolahan dan komposisi bumbu tahan simpan yang dilindungi melalui perjanjian kerahasiaan usaha.',
  },
];

export function DioramaClient() {
  return (
    <section className="flow-section shell" id="diorama-ip-page">
      <div className="flow-heading">
        <span className="section-kicker">Diorama IP Online</span>
        <h2 className="section-title">Co-Branding Product Visual &amp; Sertifikat IP.</h2>
        <p className="section-sub">
          Etalase visual produk penerima rekomendasi co-branding Jogja Mark, 100% Jogja, dan Jogja
          Tradition serta portofolio lima kategori Sertifikat IP (Merek, Paten/Paten Sederhana,
          Desain Industri, Hak Cipta, dan Rahasia Dagang).
        </p>
      </div>

      {/* A. CO-BRANDING PRODUCT VISUAL */}
      <div className="req-section" id="diorama-cobranding">
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              A. CO-BRANDING PRODUCT VISUAL
            </span>
            <h3>Etalase Produk Jogja Mark, 100% Jogja &amp; Jogja Tradition</h3>
          </div>
          <a className="flow-link" href="/pendaftaran/cobranding">
            Daftar Jogja Co-Branding <ActionIcon name="new" />
          </a>
        </div>

        <div style={{ display: 'grid', gap: 22 }}>
          {COBRAND_GROUPS.map((group) => (
            <div key={group.brand} className="flow-card" style={{ padding: 20 }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 14,
                  paddingBottom: 12,
                  borderBottom: '1px solid var(--line)',
                }}
              >
                <div>
                  <span className="flow-index" style={{ marginBottom: 2 }}>
                    {group.code}
                  </span>
                  <h4 style={{ margin: '2px 0 4px' }}>{group.brand}</h4>
                  <p style={{ margin: 0 }}>{group.tagline}</p>
                </div>
                <Image
                  src={group.logo}
                  alt={`Logo ${group.brand}`}
                  width={120}
                  height={64}
                  style={{ height: 52, width: 'auto', objectFit: 'contain' }}
                />
              </div>

              <div className="flow-grid two">
                {group.items.map((item) => (
                  <article key={item.id} className="flow-card diorama-card">
                    <div className="diorama-thumb">
                      <Image
                        src={item.image}
                        alt={item.productName}
                        width={720}
                        height={480}
                        sizes="(max-width: 720px) 100vw, 50vw"
                      />
                    </div>
                    <span className="flow-index">{item.category.toUpperCase()}</span>
                    <h4>{item.productName}</h4>
                    <p>{item.description}</p>
                    <div className="pergub-meta" style={{ marginTop: 8 }}>
                      <span>
                        <strong>Pelaku Usaha:</strong> {item.businessName}
                      </span>
                      <span>
                        <strong>Wilayah:</strong> {item.region}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* B. SERTIFIKAT IP */}
      <div className="req-section" id="diorama-sertifikat" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              B. SERTIFIKAT IP
            </span>
            <h3>Portofolio Lima Kategori Sertifikat Kekayaan Intelektual</h3>
          </div>
          <a className="flow-link" href="/pendaftaran/hki">
            Ajukan Pendaftaran HKI <ActionIcon name="new" />
          </a>
        </div>

        <div className="editorial-ledger" role="region" aria-label="Daftar portofolio sertifikat IP">
          <div className="editorial-ledger-head" aria-hidden="true">
            <span>Kategori Sertifikat IP</span>
            <span>Objek KI &amp; Pemegang Hak</span>
            <span>Nomor Pencatatan</span>
            <span>Wilayah &amp; Tahun</span>
          </div>
          {IP_CERTIFICATES.map((cert) => (
            <article key={cert.id} className="editorial-ledger-row">
              <div className="editorial-ledger-code" data-label="Kategori Sertifikat IP">
                {cert.code} · {cert.category}
              </div>
              <div className="editorial-ledger-main" data-label="Objek KI & Pemegang Hak">
                <h4>{cert.title}</h4>
                <p>{cert.summary}</p>
                <span className="editorial-ledger-owner">Pemegang hak: {cert.owner}</span>
              </div>
              <div className="editorial-ledger-meta" data-label="Nomor Pencatatan">
                <strong>{cert.regNumber}</strong>
                <small>Arsip Sertifikat IP</small>
              </div>
              <div className="editorial-ledger-meta" data-label="Wilayah & Tahun">
                {cert.region}
                <small>Tahun {cert.year}</small>
              </div>
            </article>
          ))}
          <div className="editorial-ledger-foot">
            Catatan: Menampilkan seluruh lima kategori Sertifikat IP (Merek, Paten / Paten
            Sederhana, Desain Industri, Hak Cipta, dan Rahasia Dagang) secara langsung tanpa filter
            tersembunyi.
          </div>
        </div>
      </div>
    </section>
  );
}
