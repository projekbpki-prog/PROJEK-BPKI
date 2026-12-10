export const metadata = { title: 'Portal Pemohon | JOGJA IP' };

export default function ApplicantPortalPage() {
  return (
    <main className="flow-section shell">
      <span className="section-kicker">Portal pemohon</span>
      <h1 className="section-title">Layanan akun pemohon</h1>
      <p className="section-sub">
        Portal dan akses berdasarkan peran memerlukan autentikasi serta API Laravel. Data atau
        status akun tidak ditampilkan sebelum integrasi tersedia.
      </p>
      <a className="btn btn-gold" href="/login">
        Kembali ke login bersama
      </a>
    </main>
  );
}
