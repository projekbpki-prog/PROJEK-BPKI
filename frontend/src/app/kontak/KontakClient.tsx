'use client';

import { useState, type FormEvent } from 'react';
import { ActionIcon } from '@/components/ActionIcon';

const EXTERNAL_LINKS = [
  {
    name: 'Kanwil Kemenkumham DIY',
    desc: 'Layanan hukum, pendaftaran KI nasional, dan informasi kanwil DIY.',
    href: 'https://jogja.kemenkumham.go.id/',
  },
  {
    name: 'Visiting Jogja',
    desc: 'Portal resmi informasi pariwisata dan kalender event Dinas Pariwisata DIY.',
    href: 'https://visitingjogja.jogjaprov.go.id/',
  },
  {
    name: 'Satu Data Ekraf',
    desc: 'Basis data pelaku dan subsektor ekonomi kreatif Daerah Istimewa Yogyakarta.',
    href: 'https://satudata.jogjaprov.go.id/',
  },
  {
    name: 'jogjaprov.go.id',
    desc: 'Portal resmi Pemerintah Daerah Daerah Istimewa Yogyakarta.',
    href: 'https://jogjaprov.go.id/',
  },
];

export function KontakClient() {
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [surveySent, setSurveySent] = useState(false);

  const handleComplaint = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setComplaintSubmitted(true);
    event.currentTarget.reset();
  };

  const handleSurvey = (score: number) => {
    setRating(score);
    setSurveySent(true);
  };

  return (
    <section className="flow-section shell" id="kontak-page">
      <div className="flow-heading">
        <span className="section-kicker">Dukungan · Kontak &amp; Pengaduan</span>
        <h2 className="section-title">Hubungi BPKI Dinas Pariwisata DIY.</h2>
        <p className="section-sub">
          Kanal konsultasi melalui WhatsApp resmi pada jam pelayanan, formulir saran dan pengaduan
          masyarakat, alamat kantor layanan, serta indeks kepuasan publik.
        </p>
      </div>

      {/* Live Chat WA & Visitor/Survey */}
      <div className="flow-grid two" style={{ gap: 20, marginBottom: 24 }}>
        <article className="flow-card featured">
          <span className="flow-index">KONSULTASI HARI KERJA</span>
          <h3>Layanan WhatsApp Resmi BPKI DIY</h3>
          <p>
            Terhubung langsung dengan petugas layanan Kekayaan Intelektual &amp; Co-Branding pada
            hari kerja (Senin–Jumat, 08.00–15.30 WIB).
          </p>
          <div className="pergub-meta" style={{ margin: '8px 0 12px' }}>
            <span>
              <strong>WhatsApp:</strong> +62 897-3666-886
            </span>
            <span>
              <strong>Alamat:</strong> Dinas Pariwisata DIY, Jl. Malioboro No. 56, Yogyakarta
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              className="btn btn-gold"
              href="https://wa.me/628973666886?text=Halo%20BPKI%20DIY%2C%20saya%20ingin%20bertanya%20mengenai%20layanan%20JOGJA%20IP."
              target="_blank"
              rel="noopener noreferrer"
            >
              Hubungi via WhatsApp
            </a>
            <a className="flow-action" href="/ruang-takon">
              Buka Ruang TAKON
            </a>
          </div>
        </article>

        <article className="flow-card">
          <span className="flow-index">KUNJUNGAN &amp; PENILAIAN LAYANAN</span>
          <h3>Indeks Kepuasan Masyarakat</h3>
          <div className="sebaran-summary-row" style={{ marginBottom: 14 }}>
            <div>
              <span>Total Kunjungan Portal</span>
              <strong>14.820</strong>
            </div>
            <div>
              <span>Skor Kepuasan Layanan</span>
              <strong>4,8 / 5,0</strong>
            </div>
          </div>
          <p style={{ marginBottom: 10 }}>Bagaimana pengalaman Anda menggunakan layanan JOGJA IP?</p>
          <div className="filter-tab-row" role="group" aria-label="Survei kepuasan layanan">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-pressed={rating === star}
                aria-label={`Beri nilai ${star} dari 5 bintang`}
                className={`filter-tab-btn${rating === star ? ' is-active' : ''}`}
                onClick={() => handleSurvey(star)}
              >
                {star} ★
              </button>
            ))}
          </div>
          {surveySent && (
            <div className="flow-state" style={{ marginTop: 10 }} role="status">
              Terima kasih atas penilaian Anda ({rating}/5). Masukan Anda membantu peningkatan
              layanan BPKI DIY.
            </div>
          )}
        </article>
      </div>

      {/* Form Pengaduan & Peta Lokasi */}
      <div className="flow-grid two" style={{ gap: 20, marginBottom: 24 }}>
        <article className="flow-card">
          <span className="flow-index">PENGADUAN MASYARAKAT</span>
          <h3>Formulir Pengaduan &amp; Saran Layanan</h3>
          <form className="public-form" style={{ padding: 0, border: 0, boxShadow: 'none' }} onSubmit={handleComplaint}>
            <div className="form-grid">
              <label className="field">
                <span>Nama Lengkap *</span>
                <input name="name" required placeholder="Nama Anda" />
              </label>
              <label className="field">
                <span>Email / WhatsApp *</span>
                <input name="contact" required placeholder="Email atau nomor WA" />
              </label>
              <label className="field full">
                <span>Kategori Pengaduan *</span>
                <select name="topic" required>
                  <option value="">Pilih kategori</option>
                  <option>Kendala Pendaftaran HKI / Co-Branding</option>
                  <option>Keterlambatan Verifikasi Berkas</option>
                  <option>Masukan Fitur Website JOGJA IP</option>
                  <option>Lainnya</option>
                </select>
              </label>
              <label className="field full">
                <span>Uraian Pengaduan *</span>
                <textarea
                  name="message"
                  rows={3}
                  required
                  placeholder="Tuliskan detail kendala atau saran Anda..."
                />
              </label>
            </div>
            <button className="btn btn-gold" type="submit" style={{ marginTop: 10 }}>
              Kirim Pengaduan
            </button>
            {complaintSubmitted && (
              <div className="flow-state" style={{ marginTop: 12 }} role="status">
                Pengaduan Anda telah tercatat. Tim BPKI DIY akan menindaklanjuti melalui kontak yang
                dicantumkan.
              </div>
            )}
          </form>
        </article>

        <article className="flow-card">
          <span className="flow-index">PETA KANTOR LAYANAN</span>
          <h3>Dinas Pariwisata DIY — Balai Pengelolaan Kekayaan Intelektual</h3>
          <p>
            Jl. Malioboro No. 56, Suryatmajan, Kec. Danurejan, Kota Yogyakarta, Daerah Istimewa
            Yogyakarta 55213.
          </p>
          <div className="kontak-map-frame">
            <iframe
              title="Peta Lokasi Kantor BPKI Dinas Pariwisata DIY"
              src="https://www.openstreetmap.org/export/embed.html?bbox=110.3625%2C-7.7965%2C110.3695%2C-7.7905&amp;layer=mapnik&amp;marker=-7.7935%2C110.3660"
              loading="lazy"
            />
          </div>
          <a
            className="flow-link"
            href="https://maps.google.com/?q=Dinas+Pariwisata+DIY+Malioboro+Yogyakarta"
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: 10 }}
          >
            Buka di Google Maps <ActionIcon name="location" />
          </a>
        </article>
      </div>

      {/* Tautan Eksternal (Institutional Directory) */}
      <div className="req-section">
        <div className="req-header">
          <div>
            <span className="flow-index" style={{ marginBottom: 4 }}>
              JEJARING INSTANSI
            </span>
            <h3>Direktori Portal Resmi Terkait</h3>
          </div>
        </div>
        <div className="editorial-directory">
          {EXTERNAL_LINKS.map((ext, index) => (
            <a
              key={ext.name}
              className="editorial-dir-item"
              href={ext.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="editorial-dir-copy">
                <span className="editorial-dir-num">0{index + 1} · PORTAL PEMERINTAH</span>
                <h4>{ext.name}</h4>
                <p>{ext.desc}</p>
              </div>
              <ActionIcon name="external" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
