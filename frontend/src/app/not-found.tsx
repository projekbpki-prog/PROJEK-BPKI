import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flow-section shell">
      <span className="section-kicker">404</span>
      <h1 className="section-title">Halaman tidak ditemukan.</h1>
      <p className="section-sub">Periksa alamat yang Anda buka atau kembali ke beranda JOGJA IP.</p>
      <Link className="btn btn-gold" href="/">
        Kembali ke beranda
      </Link>
    </main>
  );
}
