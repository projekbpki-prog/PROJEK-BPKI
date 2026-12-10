export const metadata = { title: 'Admin | JOGJA IP' };

export default function AdminPage() {
  return (
    <main className="flow-section shell">
      <span className="section-kicker">Area pengelola</span>
      <h1 className="section-title">Dashboard admin</h1>
      <p className="section-sub">
        Pengajuan layanan, pesan TAKON, dan jadwal BIMTEK dikelola melalui sesi admin dan API JOGJA
        IP.
      </p>
      <a className="btn btn-gold" href="/login">
        Masuk melalui halaman login admin
      </a>
    </main>
  );
}
