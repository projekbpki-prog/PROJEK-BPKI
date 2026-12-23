'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      className="flow-section shell"
      style={{ minHeight: '72dvh', display: 'grid', alignContent: 'center' }}
    >
      <article className="pergub-card">
        <div className="pergub-card-copy">
          <span className="pergub-badge">TERJADI KENDALA</span>
          <h1 className="section-title" style={{ marginTop: 8 }}>
            Maaf, terjadi kesalahan saat memuat halaman.
          </h1>
          <p className="section-sub">
            Sistem mengalami gangguan sementara saat memproses permintaan Anda. Silakan coba muat
            ulang halaman atau kembali ke beranda JOGJA IP.
          </p>
        </div>
        <div className="pergub-card-actions">
          <button type="button" className="btn btn-gold" onClick={() => reset()}>
            Coba lagi
          </button>
          <Link className="flow-action" href="/">
            Kembali ke Beranda
          </Link>
        </div>
      </article>
    </main>
  );
}
