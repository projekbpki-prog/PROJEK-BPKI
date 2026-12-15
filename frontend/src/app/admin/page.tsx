export const metadata = { title: 'Admin | JOGJA IP' };

export default function AdminPage() {
  return (
    <main className="flow-section shell">
      <div className="flow-heading">
        <span className="section-kicker">Area Pengelola</span>
        <h1 className="section-title">Ruang Kerja Administrator BPKI DIY.</h1>
        <p className="section-sub">
          Verifikasi pengajuan layanan, tanggapan Ruang TAKON, serta publikasi jadwal BIMTEK
          dikelola melalui sesi terautentikasi pengelola JOGJA IP.
        </p>
      </div>
      <a className="btn btn-gold" href="/login">
        Masuk ke Ruang Pengelola
      </a>
    </main>
  );
}
