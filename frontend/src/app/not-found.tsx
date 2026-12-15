import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flow-section shell">
      <div className="flow-heading">
        <span className="section-kicker">404 · Halaman Tidak Tersedia</span>
        <h1 className="section-title">Halaman tidak ditemukan.</h1>
        <p className="section-sub">
          Tautan yang Anda tuju mungkin telah berpindah atau tidak tersedia. Silakan kembali ke
          beranda layanan JOGJA IP.
        </p>
      </div>
      <Link className="btn btn-gold" href="/">
        Kembali ke Beranda
      </Link>
    </main>
  );
}
