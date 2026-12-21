'use client';

import { useState } from 'react';
import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { ActionIcon } from '@/components/ActionIcon';

type CobrandBrand = 'Semua' | 'Jogja Mark' | '100% Jogja' | 'Jogja Tradition';
type IpCategory =
  | 'Semua'
  | 'Merek'
  | 'Paten / Paten Sederhana'
  | 'Desain Industri'
  | 'Hak Cipta'
  | 'Rahasia Dagang'
  | 'Indikasi Geografis (IG)';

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
  'Indikasi Geografis (IG)',
];

const COBRAND_ITEMS: CobrandShowcase[] = [
  {
    id: 'cb-1',
    productName: 'Njenonkz Sekar Laras',
    businessName: 'Njenonkz Sekar Laras',
    brand: 'Jogja Mark',
    region: 'Kota Yogyakarta',
    category: 'Kuliner & Oleh-Oleh',
    image: '/legacy/umkm/umkm-sekar-laras.jpg',
    description: 'Produk kuliner khas Yogyakarta penerima rekomendasi co-branding Jogja Mark dengan kemasan modern.',
  },
  {
    id: 'cb-2',
    productName: 'Lampu Gantung Anyaman',
    businessName: 'Kriya Anyaman Bantul',
    brand: '100% Jogja',
    region: 'Kabupaten Bantul',
    category: 'Kriya & Interior',
    image: '/legacy/umkm/umkm-lampu-anyaman.jpg',
    description: 'Kerajinan lampu gantung anyaman serat alam buatan tangan perajin lokal Yogyakarta.',
  },
  {
    id: 'cb-3',
    productName: 'Peci Batik Jogokariyan',
    businessName: 'Sentra Peci Batik Jogokariyan',
    brand: 'Jogja Tradition',
    region: 'Kota Yogyakarta',
    category: 'Wastra Tradisional',
    image: '/legacy/umkm/umkm-peci-batik.jpg',
    description: 'Peci batik khas Jogokariyan yang memadukan motif tradisi Yogyakarta dengan jahitan rapi.',
  },
  {
    id: 'cb-4',
    productName: 'Gendhis NR Gula Jahe',
    businessName: 'Gendhis NR',
    brand: '100% Jogja',
    region: 'Kabupaten Kulon Progo',
    category: 'Minuman Herbal & Pangan Olahan',
    image: '/legacy/umkm/umkm-gula-jahe.jpg',
    description: 'Olahan gula kelapa dan jahe pilihan asli DIY dalam kemasan higienis siap seduh.',
  },
  {
    id: 'cb-5',
    productName: 'Shen Leather — Tas & Dompet Kulit',
    businessName: 'Shen Leather',
    brand: 'Jogja Mark',
    region: 'Kabupaten Sleman',
    category: 'Kriya Kulit & Fesyen',
    image: '/legacy/umkm/umkm-shen-leather.jpg',
    description: 'Produk tas dan dompet kulit asli garapan perajin Yogyakarta dengan standar mutu ekspor.',
  },
  {
    id: 'cb-6',
    productName: 'YangKung — Sambal Teri & Cumi',
    businessName: 'Dapur YangKung',
    brand: 'Jogja Tradition',
    region: 'Kabupaten Gunungkidul',
    category: 'Kuliner Tradisional',
    image: '/legacy/umkm/umkm-sambal-yangkung.jpg',
    description: 'Sambal teri dan cumi racikan resep rumahan khas Yogyakarta dengan kemasan botol praktis.',
  },
];

const IP_CERTIFICATES: IpCertificateItem[] = [
  {
    id: 'ip-1',
    title: 'Merek Dagang "SEKAR MENOREH"',
    owner: 'CV Menoreh Artisan',
    category: 'Merek',
    regNumber: 'IDM001124589',
    region: 'Kabupaten Kulon Progo',
    year: '2025',
    summary: 'Pelindungan merek kelas 30 untuk produk teh herbal dan gula kelapa kristal organik.',
  },
  {
    id: 'ip-2',
    title: 'Alat Pengering Biji Kakao Tenaga Surya Hibrida',
    owner: 'Sentra Tani Nglanggeran',
    category: 'Paten / Paten Sederhana',
    regNumber: 'IDS000008412',
    region: 'Kabupaten Gunungkidul',
    year: '2025',
    summary: 'Paten sederhana untuk efisiensi pengeringan kakao higienis skala kelompok tani.',
  },
  {
    id: 'ip-3',
    title: 'Kemasan Lipat Bambu Multi-Sisi',
    owner: 'Studio Kriya Kotagede',
    category: 'Desain Industri',
    regNumber: 'IDD000071204',
    region: 'Kota Yogyakarta',
    year: '2024',
    summary: 'Desain konfigurasi kemasan ramah lingkungan untuk produk kriya perak dan cenderamata.',
  },
  {
    id: 'ip-4',
    title: 'Buku Panduan Motif Batik Kontemporer Sleman',
    owner: 'Komunitas Perajin Batik Sleman',
    category: 'Hak Cipta',
    regNumber: 'EC00202511904',
    region: 'Kabupaten Sleman',
    year: '2025',
    summary: 'Pencatatan ciptaan buku katalog dan dokumentasi visual pengembangan motif batik daerah.',
  },
  {
    id: 'ip-5',
    title: 'Formulasi Bumbu Steril Gudeg Kemasan Kaleng',
    owner: 'UMKM Kuliner Mataram',
    category: 'Rahasia Dagang',
    regNumber: 'RD-DIY-2025-014',
    region: 'Kabupaten Bantul',
    year: '2025',
    summary: 'Metode pengolahan dan komposisi bumbu tahan simpan yang dilindungi melalui perjanjian kerahasiaan usaha.',
  },
  {
    id: 'ip-6',
    title: 'Batik Nitik Yogyakarta & Salak Pondoh Sleman',
    owner: 'MPIG Batik Nitik & MPIG Salak Pondoh DIY',
    category: 'Indikasi Geografis (IG)',
    regNumber: 'IDG000000084',
    region: 'Daerah Istimewa Yogyakarta',
    year: '2024',
    summary: 'Pelindungan Indikasi Geografis (IG) terdaftar DIY yang mengangkat reputasi dan nilai ekonomi komoditas berbasis faktor geografis.',
  },
];

export function DioramaClient() {
  const [brandFilter, setBrandFilter] = useState<CobrandBrand>('Semua');
  const [ipFilter, setIpFilter] = useState<IpCategory>('Semua');
  const [selectedItem, setSelectedItem] = useState<CobrandShowcase | null>(null);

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
        <span className="section-kicker">Diorama KI Online</span>
        <h2 className="section-title">Etalase Visual Produk Co-Branding &amp; 6 Kategori KI.</h2>
        <p className="section-sub">
          Jelajahi etalase produk penerima rekomendasi co-branding Jogja Co-Branding serta portofolio
          Diorama KI Online mencakup Hak Cipta, Merek, Paten/Paten Sederhana, Desain Industri,
          Rahasia Dagang, dan Indikasi Geografis (IG).
        </p>
      </div>

      {/* Etalase 1: Co-Branding Product Visual */}
      <div className="req-section" id="diorama-cobranding">
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              BAGIAN 01 · KATALOG PRODUK CO-BRANDING
            </span>
            <h3>Produk UMKM penerima rekomendasi co-branding Jogja Co-Branding</h3>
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
                <Image
                  src={item.image}
                  alt={item.productName}
                  width={720}
                  height={480}
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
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
                onClick={() => setSelectedItem(item)}
              >
                Lihat ringkasan etalase <ActionIcon name="guide" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Etalase 2: Sertifikat IP (Editorial Archival Ledger) */}
      <div className="req-section" id="diorama-sertifikat" style={{ marginTop: 28 }}>
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              BAGIAN 02 · REGISTER KLASIFIKASI KEKAYAAN INTELEKTUAL
            </span>
            <h3>Portofolio Enam Kategori Sertifikat KI (Diorama KI Online)</h3>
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

        <div className="editorial-ledger" role="region" aria-label="Daftar portofolio sertifikat KI">
          <div className="editorial-ledger-head" aria-hidden="true">
            <span>Klasifikasi</span>
            <span>Objek KI &amp; Pemegang Hak</span>
            <span>Nomor Pencatatan</span>
            <span>Wilayah &amp; Tahun</span>
          </div>
          {visibleIp.map((cert) => (
            <article key={cert.id} className="editorial-ledger-row">
              <div className="editorial-ledger-code" data-label="Klasifikasi">
                {cert.category}
              </div>
              <div className="editorial-ledger-main" data-label="Objek KI & Pemegang Hak">
                <h4>{cert.title}</h4>
                <p>{cert.summary}</p>
                <span className="editorial-ledger-owner">Pemegang hak: {cert.owner}</span>
              </div>
              <div className="editorial-ledger-meta" data-label="Nomor Pencatatan">
                <strong>{cert.regNumber}</strong>
                <small>Arsip Klasifikasi KI</small>
              </div>
              <div className="editorial-ledger-meta" data-label="Wilayah & Tahun">
                {cert.region}
                <small>Tahun {cert.year}</small>
              </div>
            </article>
          ))}
          <div className="editorial-ledger-foot">
            Catatan: Nomor pencatatan di atas merupakan ilustrasi format arsip publik untuk enam
            klasifikasi layanan Kekayaan Intelektual yang difasilitasi BPKI DIY.
          </div>
        </div>
      </div>

      <Dialog.Root
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="diorama-dialog-overlay">
            <Dialog.Content className="diorama-dialog-content">
              <Dialog.Close className="diorama-dialog-close" aria-label="Tutup ringkasan etalase">
                <X size={20} aria-hidden="true" />
              </Dialog.Close>
              {selectedItem && (
                <>
                  <div className="diorama-dialog-media">
                    <Image
                      src={selectedItem.image}
                      alt={selectedItem.productName}
                      width={960}
                      height={600}
                      sizes="(max-width: 680px) 92vw, 600px"
                    />
                  </div>
                  <span className="flow-index">{selectedItem.brand.toUpperCase()}</span>
                  <Dialog.Title className="diorama-dialog-title">
                    {selectedItem.productName}
                  </Dialog.Title>
                  <Dialog.Description className="diorama-dialog-desc">
                    {selectedItem.description}
                  </Dialog.Description>
                  <div className="pergub-meta">
                    <span>
                      <strong>Pelaku Usaha:</strong> {selectedItem.businessName}
                    </span>
                    <span>
                      <strong>Kategori:</strong> {selectedItem.category}
                    </span>
                    <span>
                      <strong>Wilayah:</strong> {selectedItem.region}
                    </span>
                  </div>
                  <div className="diorama-dialog-actions">
                    <a className="btn btn-gold" href="/pendaftaran/cobranding">
                      Ajukan Rekomendasi Co-Branding
                    </a>
                    <Dialog.Close asChild>
                      <button type="button" className="flow-action">
                        Tutup
                      </button>
                    </Dialog.Close>
                  </div>
                </>
              )}
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog.Portal>
      </Dialog.Root>

      <div className="location-note" style={{ marginTop: 22 }}>
        <span>Ingin produk atau sertifikat KI Anda tampil di Diorama KI Online BPKI DIY?</span>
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
