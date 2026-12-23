'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';
import { ActionIcon } from '@/components/ActionIcon';
import { createSubmission } from '@/services/api/workflows';
import { getValidationErrors } from '@/services/api/auth';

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

const SURVEY_STORAGE_KEY = 'jogjaIpSurveySubmitted';
const SURVEY_UPDATED_EVENT = 'jogja-ip:survey-updated';

function subscribeSurveyStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(SURVEY_UPDATED_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(SURVEY_UPDATED_EVENT, callback);
  };
}

function getSurveySnapshot(): string | null {
  try {
    return sessionStorage.getItem(SURVEY_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSurveySnapshot(): string | null {
  return null;
}

function parseSurveySnapshot(raw: string | null): { rating: number; reference: string } | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { rating?: unknown; reference?: unknown };
    if (
      typeof parsed.rating === 'number' &&
      parsed.rating >= 1 &&
      parsed.rating <= 5 &&
      typeof parsed.reference === 'string' &&
      parsed.reference.length > 0
    ) {
      return { rating: parsed.rating, reference: parsed.reference };
    }
  } catch {
    // Ignore malformed sessionStorage entry
  }
  return null;
}

export function KontakClient() {
  const [complaintRef, setComplaintRef] = useState<string | null>(null);
  const [complaintError, setComplaintError] = useState<string | null>(null);
  const [complaintPending, setComplaintPending] = useState(false);
  const [pendingRating, setPendingRating] = useState<number | null>(null);
  const [surveyPending, setSurveyPending] = useState(false);
  const [fallbackSubmitted, setFallbackSubmitted] = useState<{
    rating: number;
    reference: string;
  } | null>(null);
  const [surveyError, setSurveyError] = useState<string | null>(null);

  const persistedSurveyRaw = useSyncExternalStore(
    subscribeSurveyStorage,
    getSurveySnapshot,
    getServerSurveySnapshot,
  );
  const persistedSurvey = parseSurveySnapshot(persistedSurveyRaw);
  const activeSurvey = persistedSurvey ?? fallbackSubmitted;
  const rating = activeSurvey?.rating ?? pendingRating;
  const surveyRef = activeSurvey?.reference ?? null;
  const surveySubmitted = activeSurvey !== null;

  const handleComplaint = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setComplaintPending(true);
    setComplaintError(null);
    setComplaintRef(null);

    try {
      const formData = new FormData(form);
      const rawTopic = String(formData.get('topic') ?? 'Pengaduan Umum');
      formData.set('topic', `Pengaduan: ${rawTopic}`);
      const submission = await createSubmission(formData, 'TAKON');
      setComplaintRef(submission.reference);
      form.reset();
    } catch (error) {
      const fieldErrors = getValidationErrors(error);
      const firstError = Object.values(fieldErrors)[0]?.[0];
      setComplaintError(
        firstError ?? 'Pengaduan belum dapat dikirim ke server. Periksa koneksi lalu coba lagi.',
      );
    } finally {
      setComplaintPending(false);
    }
  };

  const handleSurvey = async (score: number) => {
    if (surveyPending || surveySubmitted) return;
    setPendingRating(score);
    setSurveyPending(true);
    setSurveyError(null);

    try {
      const formData = new FormData();
      formData.set('name', 'Responden Survei Kepuasan');
      formData.set('email', 'survei@jogjaip.go.id');
      formData.set('phone', '0274562682');
      formData.set('topic', 'Survei Kepuasan');
      formData.set(
        'message',
        `Penilaian Indeks Kepuasan Masyarakat Portal JOGJA IP: ${score}/5 bintang.`,
      );
      const result = await createSubmission(formData, 'TAKON');
      const submittedPayload = { rating: score, reference: result.reference };
      setFallbackSubmitted(submittedPayload);
      try {
        sessionStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(submittedPayload));
        window.dispatchEvent(new Event(SURVEY_UPDATED_EVENT));
      } catch {
        // Ignore sessionStorage quota/privacy errors
      }
    } catch (error) {
      setPendingRating(null);
      const fieldErrors = getValidationErrors(error);
      const firstError = Object.values(fieldErrors)[0]?.[0];
      setSurveyError(
        firstError ?? 'Penilaian belum dapat tersimpan ke server. Periksa koneksi lalu coba lagi.',
      );
    } finally {
      setSurveyPending(false);
    }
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
            hari kerja (Senin–Kamis 08.00–14.00 WIB; Jumat 08.00–11.00 WIB).
          </p>
          <div className="pergub-meta" style={{ margin: '8px 0 12px' }}>
            <span>
              <strong>WhatsApp:</strong> 0897-3666-886
            </span>
            <span>
              <strong>Alamat:</strong> Jl. HOS Cokroaminoto No. 221, Tegalrejo, Kec. Tegalrejo, Kota
              Yogyakarta, DIY 55244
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
            <a className="flow-action" href="/takon">
              Buka TAKON
            </a>
          </div>
        </article>

        <article className="flow-card">
          <span className="flow-index">KUNJUNGAN &amp; PENILAIAN LAYANAN</span>
          <h3>Indeks Kepuasan Masyarakat</h3>
          <div className="sebaran-summary-row" style={{ marginBottom: 10 }}>
            <div>
              <span>Total Kunjungan Portal</span>
              <strong>14.820</strong>
            </div>
            <div>
              <span>Skor Kepuasan Layanan</span>
              <strong>4,8 / 5,0</strong>
            </div>
          </div>
          <p style={{ fontSize: 12, color: '#5d6679', marginBottom: 12 }}>
            * Angka kunjungan portal dan skor IKM di atas merupakan data rekapitulasi berkala
            (statis), belum terhubung ke analitik kunjungan real-time.
          </p>
          <p style={{ marginBottom: 10 }}>
            {surveySubmitted
              ? 'Anda telah memberikan penilaian layanan pada sesi ini.'
              : 'Bagaimana pengalaman Anda menggunakan layanan JOGJA IP?'}
          </p>
          <div className="filter-tab-row" role="group" aria-label="Survei kepuasan layanan">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                disabled={surveyPending || surveySubmitted}
                aria-pressed={rating === star}
                aria-label={`Beri nilai ${star} dari 5 bintang`}
                className={`filter-tab-btn${rating === star ? ' is-active' : ''}`}
                onClick={() => handleSurvey(star)}
              >
                {star} ★
              </button>
            ))}
          </div>
          {surveyError && (
            <div className="flow-state" style={{ marginTop: 10 }} role="alert">
              {surveyError}
            </div>
          )}
          {surveyRef && (
            <div className="flow-state" style={{ marginTop: 10 }} role="status">
              Terima kasih atas penilaian Anda ({rating}/5). Penilaian sesi ini telah tersimpan ke
              server BPKI DIY (<strong>{surveyRef}</strong>).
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
                <span>Email Aktif *</span>
                <input name="email" type="email" required placeholder="nama@email.com" />
              </label>
              <label className="field">
                <span>Nomor WhatsApp *</span>
                <input name="phone" type="tel" required placeholder="08xxxxxxxxxx" />
              </label>
              <label className="field">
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
            <button
              className="btn btn-gold"
              type="submit"
              disabled={complaintPending}
              style={{ marginTop: 10 }}
            >
              {complaintPending ? 'Mengirim Pengaduan...' : 'Kirim Pengaduan'}
            </button>
            {complaintError && (
              <div className="flow-state" style={{ marginTop: 12 }} role="alert">
                {complaintError}
              </div>
            )}
            {complaintRef && (
              <div className="flow-state" style={{ marginTop: 12 }} role="status">
                Pengaduan berhasil dikirim ke server BPKI DIY dengan nomor tiket{' '}
                <strong>{complaintRef}</strong>. Tim kami akan menindaklanjuti melalui kontak Anda.
              </div>
            )}
          </form>
        </article>

        <article className="flow-card">
          <span className="flow-index">PETA KANTOR LAYANAN</span>
          <h3>Dinas Pariwisata DIY — Balai Pengelolaan Kekayaan Intelektual</h3>
          <p>
            Jl. HOS Cokroaminoto No. 221, Tegalrejo, Kec. Tegalrejo, Kota Yogyakarta, DIY 55244.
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
            href="https://maps.google.com/?q=Jl.+HOS+Cokroaminoto+No.+221,+Tegalrejo,+Kota+Yogyakarta,+DIY+55244"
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
