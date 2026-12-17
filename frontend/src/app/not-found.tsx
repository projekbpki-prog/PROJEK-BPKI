import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flow-section shell" style={{ minHeight: '72dvh', display: 'grid', alignContent: 'center' }}>
      <article className="pergub-card">
        <div className="pergub-card-copy">
          <span className="pergub-badge">404 · HALAMAN TIDAK TERSEDIA</span>
          <h1 className="section-title" style={{ marginTop: 8 }}>
            Halaman tidak ditemukan.
          </h1>
          <p className="section-sub">
            Tautan yang Anda tuju mungkin telah berpindah atau tidak tersedia. Silakan kembali ke
            beranda atau akses layanan utama JOGJA IP.
          </p>
        </div>
        <div className="pergub-card-actions">
          <Link className="btn btn-gold" href="/">
            Kembali ke Beranda
          </Link>
          <Link className="flow-action" href="/ruang-takon">
            Buka Ruang TAKON
          </Link>
        </div>
      </article>
    </main>
  );
}
