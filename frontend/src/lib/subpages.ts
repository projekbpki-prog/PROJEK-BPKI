export type NavCategory =
  'beranda' | 'profil' | 'informasi' | 'data' | 'pendaftaran' | 'penelusuran' | 'ruang-takon';

export type SubpageKey =
  | 'profil/tentang'
  | 'profil/tupoksi'
  | 'profil/struktur'
  | 'informasi/berita'
  | 'informasi/bimtek'
  | 'informasi/faq'
  | 'data/hki'
  | 'data/cobranding'
  | 'data/kik'
  | 'data/peta-sebaran'
  | 'pendaftaran/hki'
  | 'pendaftaran/cobranding'
  | 'pendaftaran/surat-rekomendasi';

const CHEVRON_SVG =
  '<svg class="nav-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function menuLink(href: string, label: string, activePath: string) {
  const active = activePath === href ? ' aria-current="page" data-active="true"' : '';
  return `<a href="${href}" role="menuitem"${active}>${label}</a>`;
}

export function renderNavbarHtml(activeCategory: NavCategory, activePath = ''): string {
  const is = (cat: NavCategory) => activeCategory === cat;
  const linkAttr = (cat: NavCategory) => (is(cat) ? ' aria-current="page" data-active="true"' : '');
  const dropAttr = (cat: NavCategory) => (is(cat) ? ' data-active="true"' : '');
  const summaryAttr = (cat: NavCategory) => (is(cat) ? ' aria-current="page"' : '');

  return `<nav class="links" id="navlinks" aria-label="Navigasi utama">
<a href="/" data-nav-key="beranda"${linkAttr('beranda')}>Beranda</a>
<details class="nav-drop" data-nav-key="profil"${dropAttr('profil')}>
  <summary${summaryAttr('profil')}><span>Profil</span>${CHEVRON_SVG}</summary>
  <div class="drop-menu" role="menu">
    ${menuLink('/profil/tentang', 'Tentang &amp; Visi Misi', activePath)}
    ${menuLink('/profil/tupoksi', 'Tugas &amp; Fungsi', activePath)}
    ${menuLink('/profil/struktur', 'Struktur Organisasi', activePath)}
  </div>
</details>
<details class="nav-drop" data-nav-key="informasi"${dropAttr('informasi')}>
  <summary${summaryAttr('informasi')}><span>Informasi</span>${CHEVRON_SVG}</summary>
  <div class="drop-menu" role="menu">
    ${menuLink('/informasi/berita', 'Berita &amp; Agenda', activePath)}
    ${menuLink('/informasi/bimtek', 'BIMTEK &amp; Pelatihan', activePath)}
    ${menuLink('/informasi/faq', 'Panduan &amp; FAQ', activePath)}
  </div>
</details>
<details class="nav-drop nav-drop-wide" data-nav-key="data"${dropAttr('data')}>
  <summary${summaryAttr('data')}><span>Data</span>${CHEVRON_SVG}</summary>
  <div class="drop-menu" role="menu">
    ${menuLink('/data/hki', 'Katalog Data HKI', activePath)}
    ${menuLink('/data/cobranding', 'Katalog Co-Branding', activePath)}
    ${menuLink('/data/kik', 'Informasi &amp; Peta KIK', activePath)}
    ${menuLink('/data/peta-sebaran', 'Peta Sebaran', activePath)}
  </div>
</details>
<details class="nav-drop nav-drop-wide" data-nav-key="pendaftaran"${dropAttr('pendaftaran')}>
  <summary${summaryAttr('pendaftaran')}><span>Pendaftaran</span>${CHEVRON_SVG}</summary>
  <div class="drop-menu" role="menu">
    ${menuLink('/pendaftaran/hki', 'Pendaftaran HKI', activePath)}
    ${menuLink('/pendaftaran/cobranding', 'Pendaftaran Co-Branding', activePath)}
    ${menuLink('/pendaftaran/surat-rekomendasi', 'Surat Rekomendasi KI', activePath)}
  </div>
</details>
<a href="/penelusuran" data-nav-key="penelusuran"${linkAttr('penelusuran')}>Penelusuran</a>
<a href="/ruang-takon" data-nav-key="ruang-takon"${linkAttr('ruang-takon')}>Ruang TAKON</a>
</nav>`;
}

export function getSubpageMainHtml(key: SubpageKey): {
  category: NavCategory;
  path: string;
  mainHtml: string;
} {
  switch (key) {
    case 'profil/tentang':
      return {
        category: 'profil',
        path: '/profil/tentang',
        mainHtml: `<section class="flow-section shell" id="profil-tentang">
  <div class="flow-heading">
    <span class="section-kicker">Profil · Tentang &amp; Visi Misi</span>
    <h2 class="section-title">Balai Pengelolaan Kekayaan Intelektual DIY.</h2>
    <p class="section-sub">Landasan hukum, visi, dan misi layanan Kekayaan Intelektual di Daerah Istimewa Yogyakarta untuk melindungi karya, usaha, dan warisan budaya.</p>
  </div>

  <article class="pergub-card" id="dasar-hukum">
    <div class="pergub-card-copy">
      <span class="pergub-badge">DASAR HUKUM RESMI</span>
      <h3>Peraturan Gubernur DIY Nomor 75 Tahun 2023</h3>
      <p>Tentang Pembentukan, Susunan Organisasi, Tugas, Fungsi, dan Tata Kerja Unit Pelaksana Teknis pada Dinas Pariwisata Daerah Istimewa Yogyakarta — menjadi dasar pembentukan dan penyelenggaraan layanan <strong>Balai Pengelolaan Kekayaan Intelektual (BPKI) DIY</strong>. Ditetapkan di Yogyakarta pada 29 November 2023.</p>
      <div class="pergub-meta">
        <span><strong>Nomor:</strong> 75 Tahun 2023</span>
        <span><strong>Status:</strong> Berlaku</span>
        <span><strong>Penerbit:</strong> Pemerintah Daerah DIY</span>
      </div>
    </div>
    <div class="pergub-card-actions">
      <a class="btn btn-gold" href="https://jdih.jogjaprov.go.id/" target="_blank" rel="noopener noreferrer">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>Unduh PDF Resmi</span>
      </a>
      <a class="flow-link" href="https://peraturan.bpk.go.id/Search?keywords=Peraturan+Gubernur+DIY+Nomor+75+Tahun+2023" target="_blank" rel="noopener noreferrer">Lihat arsip JDIH BPK &rarr;</a>
    </div>
  </article>

  <div class="visi-misi-grid" id="visi-misi">
    <article class="flow-card featured visi-card">
      <span class="flow-index">01 · VISI</span>
      <h3>Visi JOGJA IP &amp; BPKI DIY</h3>
      <p class="visi-quote">&ldquo;Terwujudnya ekosistem Kekayaan Intelektual Daerah Istimewa Yogyakarta yang terlindungi, berdaya saing, dan bermartabat bagi kesejahteraan masyarakat.&rdquo;</p>
      <p>Mendorong pemanfaatan kekayaan intelektual personal maupun komunal sebagai motor penggerak ekonomi kreatif dan pelestarian budaya Yogyakarta.</p>
    </article>
    <article class="flow-card misi-card">
      <span class="flow-index">02 · MISI</span>
      <h3>Misi Layanan</h3>
      <ol class="misi-list">
        <li>Menyelenggarakan layanan konsultasi, penelusuran, dan fasilitasi pendaftaran Kekayaan Intelektual yang mudah diakses masyarakat.</li>
        <li>Menguatkan kapasitas pelaku UKM, kreator, dan komunitas melalui sosialisasi, BIMTEK, serta pendampingan komersialisasi KI.</li>
        <li>Menginventarisasi dan melindungi Kekayaan Intelektual Komunal (EBT, PT, dan SDG) di seluruh kabupaten/kota se-DIY.</li>
        <li>Mengembangkan program Jogja Co-Branding (Jogja Mark, 100% Jogja, dan Jogja Tradition) untuk memperluas daya saing produk lokal.</li>
      </ol>
    </article>
  </div>

  <div class="flow-grid three" style="margin-top:22px">
    <article class="flow-card">
      <span class="flow-index">IDENTITAS</span>
      <h3>Sejarah JOGJA IP</h3>
      <p>Platform digital satu pintu yang mengintegrasikan layanan pendaftaran HKI, lisensi Co-Branding, katalog KIK, serta konsultasi publik Ruang TAKON.</p>
      <a class="flow-link" href="/pendaftaran/hki">Mulai layanan HKI &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">TATA KELOLA</span>
      <h3>Tugas &amp; Fungsi</h3>
      <p>Pelajari rincian tugas pokok dan fungsi Balai Pengelolaan Kekayaan Intelektual DIY sesuai Pergub DIY Nomor 75 Tahun 2023.</p>
      <a class="flow-link" href="/profil/tupoksi">Lihat Tugas &amp; Fungsi &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">ORGANISASI</span>
      <h3>Struktur Organisasi</h3>
      <p>Kenali susunan unit kerja dan peran masing-masing seksi pengelola layanan Kekayaan Intelektual di BPKI DIY.</p>
      <a class="flow-link" href="/profil/struktur">Lihat Bagan Struktur &rarr;</a>
    </article>
  </div>
</section>`,
      };

    case 'profil/tupoksi':
      return {
        category: 'profil',
        path: '/profil/tupoksi',
        mainHtml: `<section class="flow-section shell" id="profil-tupoksi-page">
  <div class="flow-heading">
    <span class="section-kicker">Profil · Tugas &amp; Fungsi</span>
    <h2 class="section-title">Tugas Pokok dan Fungsi BPKI DIY.</h2>
    <p class="section-sub">Berdasarkan Peraturan Gubernur DIY Nomor 75 Tahun 2023, Balai Pengelolaan Kekayaan Intelektual (BPKI) DIY menyelenggarakan sebagian kegiatan teknis operasional dan penunjang di bidang pengelolaan Kekayaan Intelektual.</p>
  </div>

  <article class="pergub-card" style="margin-bottom:22px">
    <div class="pergub-card-copy">
      <span class="pergub-badge">TUGAS POKOK</span>
      <h3>Pelayanan, Fasilitasi, dan Pengembangan Kekayaan Intelektual</h3>
      <p>Melaksanakan pengelolaan, pelayanan, pemberdayaan, fasilitasi perlindungan, serta pengembangan pemanfaatan Kekayaan Intelektual (HKI, KIK, dan Jogja Co-Branding) di wilayah Daerah Istimewa Yogyakarta.</p>
    </div>
    <div class="pergub-card-actions">
      <a class="flow-action" href="/profil/struktur">Lihat Struktur Organisasi</a>
    </div>
  </article>

  <div class="flow-grid four">
    <article class="flow-card">
      <span class="flow-index">FUNGSI 01</span>
      <h3>Perencanaan &amp; Ketatausahaan</h3>
      <p>Menyusun rencana program kerja, mengelola urusan keuangan, kepegawaian, surat-menyurat, arsip, serta evaluasi dan pelaporan kinerja balai.</p>
    </article>
    <article class="flow-card featured">
      <span class="flow-index">FUNGSI 02</span>
      <h3>Layanan &amp; Fasilitasi HKI</h3>
      <p>Menyelenggarakan layanan konsultasi, penelusuran awal pangkalan data KI, pendampingan pendaftaran Merek, Hak Cipta, Paten, Desain Industri, dan surat rekomendasi KI.</p>
      <a class="flow-link" href="/pendaftaran/hki">Buka Pendaftaran HKI &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">FUNGSI 03</span>
      <h3>Pemberdayaan &amp; Co-Branding</h3>
      <p>Melaksanakan sosialisasi, BIMTEK, penguatan kapasitas UKM/komunitas kreatif, serta fasilitasi lisensi dan monitoring penggunaan identitas Jogja Co-Branding.</p>
      <a class="flow-link" href="/informasi/bimtek">Lihat Jadwal BIMTEK &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">FUNGSI 04</span>
      <h3>Perlindungan &amp; Data KIK</h3>
      <p>Melaksanakan inventarisasi, pendokumentasian, dan pemetaan Kekayaan Intelektual Komunal (EBT, Pengetahuan Tradisional, dan Sumber Daya Genetik) di seluruh DIY.</p>
      <a class="flow-link" href="/data/peta-sebaran">Jelajahi Peta Sebaran &rarr;</a>
    </article>
  </div>
</section>`,
      };

    case 'profil/struktur':
      return {
        category: 'profil',
        path: '/profil/struktur',
        mainHtml: `<section class="flow-section shell" id="profil-struktur-page">
  <div class="flow-heading">
    <span class="section-kicker">Profil · Struktur Organisasi</span>
    <h2 class="section-title">Struktur Organisasi BPKI DIY.</h2>
    <p class="section-sub">Susunan organisasi Balai Pengelolaan Kekayaan Intelektual Daerah Istimewa Yogyakarta sesuai Peraturan Gubernur DIY Nomor 75 Tahun 2023.</p>
  </div>

  <div class="org-chart-card" aria-label="Bagan Struktur Organisasi BPKI DIY">
    <svg class="org-chart-svg" viewBox="0 0 960 430" role="img" aria-labelledby="orgChartTitle orgChartDesc" xmlns="http://www.w3.org/2000/svg">
      <title id="orgChartTitle">Bagan Struktur Organisasi Balai Pengelolaan Kekayaan Intelektual DIY</title>
      <desc id="orgChartDesc">Kepala Balai memimpin dengan garis koordinasi putus-putus ke Jabatan Fungsional, garis komando ke Subbagian Tata Usaha, serta cabang bawah ke Seksi Pemberdayaan dan Pengembangan Kekayaan Intelektual dan Seksi Layanan Kekayaan Intelektual.</desc>

      <!-- Garis penghubung utama -->
      <line x1="480" y1="92" x2="480" y2="278" stroke="#10204a" stroke-width="2.5"/>
      <!-- Garis putus-putus ke Jabatan Fungsional (kiri) -->
      <line x1="480" y1="176" x2="328" y2="176" stroke="#c58a3b" stroke-width="2.5" stroke-dasharray="7 5"/>
      <!-- Garis solid ke Subbagian Tata Usaha (kanan) -->
      <line x1="480" y1="176" x2="632" y2="176" stroke="#10204a" stroke-width="2.5"/>
      <!-- Cabang bawah ke 2 Seksi -->
      <line x1="250" y1="278" x2="710" y2="278" stroke="#10204a" stroke-width="2.5"/>
      <line x1="250" y1="278" x2="250" y2="314" stroke="#10204a" stroke-width="2.5"/>
      <line x1="710" y1="278" x2="710" y2="314" stroke="#10204a" stroke-width="2.5"/>

      <!-- Titik simpul emas -->
      <circle cx="480" cy="176" r="4.5" fill="#c58a3b"/>
      <circle cx="480" cy="278" r="4.5" fill="#c58a3b"/>

      <!-- 1. KEPALA BALAI -->
      <g>
        <rect x="315" y="22" width="330" height="70" rx="14" fill="#10204a" stroke="#c58a3b" stroke-width="2.5"/>
        <text x="480" y="53" text-anchor="middle" fill="#efcc80" font-family="Manrope, sans-serif" font-size="16" font-weight="800" letter-spacing="0.06em">KEPALA BALAI</text>
        <text x="480" y="74" text-anchor="middle" fill="#d9e0ef" font-family="DM Sans, sans-serif" font-size="11.5" font-weight="500">Balai Pengelolaan Kekayaan Intelektual DIY</text>
      </g>

      <!-- 2. JABATAN FUNGSIONAL (garis putus-putus) -->
      <g>
        <rect x="44" y="140" width="284" height="72" rx="13" fill="#fdf8ef" stroke="#c58a3b" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="186" y="172" text-anchor="middle" fill="#10204a" font-family="Manrope, sans-serif" font-size="14" font-weight="800" letter-spacing="0.04em">JABATAN FUNGSIONAL</text>
        <text x="186" y="193" text-anchor="middle" fill="#677084" font-family="DM Sans, sans-serif" font-size="11" font-weight="500">Kelompok Jabatan Fungsional</text>
      </g>

      <!-- 3. SUBBAGIAN TATA USAHA -->
      <g>
        <rect x="632" y="140" width="284" height="72" rx="13" fill="#fffdf8" stroke="#10204a" stroke-width="2"/>
        <rect x="632" y="140" width="284" height="6" rx="3" fill="#c58a3b"/>
        <text x="774" y="173" text-anchor="middle" fill="#10204a" font-family="Manrope, sans-serif" font-size="14" font-weight="800" letter-spacing="0.04em">SUBBAGIAN TATA USAHA</text>
        <text x="774" y="194" text-anchor="middle" fill="#677084" font-family="DM Sans, sans-serif" font-size="11" font-weight="500">Administrasi, Keuangan &amp; Perencanaan</text>
      </g>

      <!-- 4. SEKSI PEMBERDAYAAN DAN PENGEMBANGAN KEKAYAAN INTELEKTUAL -->
      <g>
        <rect x="44" y="314" width="412" height="90" rx="14" fill="#fffdf8" stroke="#10204a" stroke-width="2"/>
        <rect x="44" y="314" width="412" height="6" rx="3" fill="#c58a3b"/>
        <text x="250" y="348" text-anchor="middle" fill="#10204a" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" letter-spacing="0.03em">SEKSI PEMBERDAYAAN DAN PENGEMBANGAN</text>
        <text x="250" y="368" text-anchor="middle" fill="#10204a" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" letter-spacing="0.03em">KEKAYAAN INTELEKTUAL</text>
        <text x="250" y="389" text-anchor="middle" fill="#677084" font-family="DM Sans, sans-serif" font-size="11" font-weight="500">BIMTEK, Co-Branding &amp; Pengembangan Potensi KI</text>
      </g>

      <!-- 5. SEKSI LAYANAN KEKAYAAN INTELEKTUAL -->
      <g>
        <rect x="504" y="314" width="412" height="90" rx="14" fill="#fffdf8" stroke="#10204a" stroke-width="2"/>
        <rect x="504" y="314" width="412" height="6" rx="3" fill="#c58a3b"/>
        <text x="710" y="352" text-anchor="middle" fill="#10204a" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" letter-spacing="0.03em">SEKSI LAYANAN</text>
        <text x="710" y="372" text-anchor="middle" fill="#10204a" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" letter-spacing="0.03em">KEKAYAAN INTELEKTUAL</text>
        <text x="710" y="391" text-anchor="middle" fill="#677084" font-family="DM Sans, sans-serif" font-size="11" font-weight="500">Konsultasi, Fasilitasi Pendaftaran HKI &amp; Data KIK</text>
      </g>
    </svg>
  </div>

  <div class="org-cards-grid" aria-label="Penjelasan ringkas unit organisasi">
    <article class="org-unit-card">
      <span class="flow-index">01 · PIMPINAN</span>
      <h3>Kepala Balai</h3>
      <p>Memimpin, mengoordinasikan, dan bertanggung jawab atas penyelenggaraan seluruh tugas serta fungsi BPKI DIY.</p>
    </article>
    <article class="org-unit-card">
      <span class="flow-index">02 · FUNGSIONAL</span>
      <h3>Jabatan Fungsional</h3>
      <p>Melaksanakan tugas teknis khusus secara profesional di bidang analisis, edukasi, dan pendampingan Kekayaan Intelektual.</p>
    </article>
    <article class="org-unit-card">
      <span class="flow-index">03 · KESEKRETARIATAN</span>
      <h3>Subbagian Tata Usaha</h3>
      <p>Mengelola perencanaan program, administrasi keuangan, kepegawaian, kearsipan, dan rumah tangga balai.</p>
    </article>
    <article class="org-unit-card">
      <span class="flow-index">04 · PEMBERDAYAAN</span>
      <h3>Seksi Pemberdayaan &amp; Pengembangan KI</h3>
      <p>Menyelenggarakan sosialisasi, BIMTEK, fasilitasi Jogja Co-Branding, dan penguatan komersialisasi KI.</p>
    </article>
    <article class="org-unit-card">
      <span class="flow-index">05 · LAYANAN</span>
      <h3>Seksi Layanan KI</h3>
      <p>Melaksanakan layanan konsultasi Ruang TAKON, penelusuran awal, fasilitasi pendaftaran HKI, serta inventarisasi KIK.</p>
    </article>
  </div>
</section>`,
      };

    case 'informasi/berita':
      return {
        category: 'informasi',
        path: '/informasi/berita',
        mainHtml: `<section class="flow-section shell" id="berita-publikasi">
  <div class="flow-heading">
    <span class="section-kicker">Informasi · Berita &amp; Agenda</span>
    <h2 class="section-title">Informasi untuk pelaku usaha dan komunitas.</h2>
    <p class="section-sub">Artikel edukasi, agenda kegiatan, dokumentasi fasilitasi UKM, dan dokumen panduan resmi tersedia dari satu tempat.</p>
  </div>
  <div class="flow-grid four">
    <article class="flow-card" id="berita-edukasi"><span class="flow-index">ARTIKEL EDUKASI</span><h3>Merek, hak cipta, dan paten</h3><p>Materi pengantar tentang fungsi perlindungan KI dan langkah awal menyiapkan pengajuan.</p><a class="flow-link" href="/pendaftaran/hki">Baca panduan layanan &rarr;</a></article>
    <article class="flow-card" id="berita-agenda"><span class="flow-index">PENGUMUMAN</span><h3>Agenda sosialisasi</h3><p>Pengumuman kegiatan dan agenda sosialisasi ditampilkan bersama tanggal dan informasi pendaftaran setelah diterbitkan pengelola.</p><a class="flow-link" href="/informasi/bimtek">Lihat kalender BIMTEK &rarr;</a></article>
    <article class="flow-card" id="berita-galeri"><span class="flow-index">GALERI</span><h3>Dokumentasi fasilitasi UKM</h3><p>Ruang foto dan video dokumentasi program pemberdayaan serta fasilitasi UKM di seluruh wilayah DIY.</p><a class="flow-link" href="/informasi/bimtek">Jelajahi program UKM &rarr;</a></article>
    <article class="flow-card" id="berita-dokumen"><span class="flow-index">DOKUMEN PUBLIK</span><h3>Regulasi dan panduan pengguna</h3><p>Dokumen regulasi Pergub DIY Nomor 75 Tahun 2023, panduan layanan, dan user manual disediakan untuk dibaca atau diunduh.</p><a class="flow-link" href="/profil/tentang#dasar-hukum">Lihat Pergub 75/2023 &rarr;</a></article>
  </div>
</section>`,
      };

    case 'informasi/bimtek':
      return {
        category: 'informasi',
        path: '/informasi/bimtek',
        mainHtml: `<section class="flow-section shell" id="bimtek-detail">
  <div class="flow-heading">
    <span class="section-kicker">Informasi · BIMTEK &amp; Pelatihan</span>
    <h2 class="section-title">Sosialisasi dan BIMTEK Kekayaan Intelektual.</h2>
    <p class="section-sub">Temukan alur kegiatan dari kalender resmi, pendaftaran sesuai kuota, pemilihan topik pelatihan, hingga evaluasi peserta.</p>
  </div>
  <div class="flow-grid four">
    <article class="flow-card" id="bimtek-kalender"><span class="flow-index">KALENDER</span><h3>Jadwal kegiatan</h3><p>Kalender memuat topik, waktu, lokasi, kuota, dan persyaratan kegiatan yang diumumkan pengelola.</p><div class="flow-state">Jadwal kegiatan akan ditampilkan saat agenda resmi tersedia.</div></article>
    <article class="flow-card featured" id="bimtek-pendaftaran"><span class="flow-index">PENDAFTARAN</span><h3>Daftar kegiatan</h3><p>Pilih sosialisasi atau BIMTEK, tentukan topik, lalu daftarkan peserta selama kuota masih tersedia.</p><a class="flow-action" href="/ruang-takon">Hubungi panitia kegiatan</a></article>
    <article class="flow-card" id="bimtek-topik"><span class="flow-index">TOPIK</span><h3>Pilih materi pelatihan</h3><p>Topik meliputi Strategi Branding, Manajemen Kekayaan Intelektual, Pendaftaran Merek, dan Legalitas Usaha.</p><a class="flow-action" href="/ruang-takon">Tanyakan topik kegiatan</a></article>
    <article class="flow-card" id="bimtek-evaluasi"><span class="flow-index">EVALUASI</span><h3>Pre-test, post-test, dan e-sertifikat</h3><p>Isi evaluasi kegiatan dan tes pemahaman. Peserta yang memenuhi evaluasi dapat mengunduh e-sertifikat melalui portal.</p><a class="flow-action" href="/penelusuran">Lacak status pengajuan</a></article>
  </div>
</section>`,
      };

    case 'informasi/faq':
      return {
        category: 'informasi',
        path: '/informasi/faq',
        mainHtml: `<section class="flow-section shell" id="faq">
  <div class="flow-heading">
    <span class="section-kicker">Informasi · Panduan &amp; FAQ</span>
    <h2 class="section-title">Pertanyaan yang sering diajukan.</h2>
    <p class="section-sub">Panduan ringkas mengenai penggunaan layanan publik JOGJA IP, pendaftaran HKI, Co-Branding, dan penelusuran status.</p>
  </div>
  <article class="flow-card" id="bantuan-faq">
    <span class="flow-index">FAQ LAYANAN</span>
    <h3>Pertanyaan umum</h3>
    <details class="faq-item" open><summary>Apakah informasi dan formulir layanan publik bisa digunakan tanpa login?</summary><p>Ya. Semua informasi publik, formulir pendaftaran HKI, pendaftaran Co-Branding, penelusuran status, dan Ruang TAKON dapat digunakan langsung tanpa perlu membuat akun atau login.</p></details>
    <details class="faq-item"><summary>Bagaimana cara memantau status pengajuan HKI atau Co-Branding?</summary><p>Simpan kode referensi yang muncul setelah mengirim formulir, lalu masukkan kode tersebut pada menu <a class="link-button" href="/penelusuran">Penelusuran</a> untuk melihat status terbaru, waktu pembaruan, dan catatan petugas.</p></details>
    <details class="faq-item"><summary>Bagaimana cara mengakses data KIK dan peta sebaran wilayah DIY?</summary><p>Anda dapat menjelajahi katalog KIK di halaman <a class="link-button" href="/data/kik">Informasi &amp; Peta KIK</a> atau melihat sebaran HKI dan Co-Branding per kabupaten/kota di <a class="link-button" href="/data/peta-sebaran">Peta Sebaran</a>.</p></details>
    <details class="faq-item"><summary>Apa perbedaan Jogja Mark, 100% Jogja, dan Jogja Tradition?</summary><p>Ketiganya merupakan identitas dalam program Jogja Co-Branding DIY. Penjelasan lengkap dan formulir pengajuan lisensi tersedia di halaman <a class="link-button" href="/pendaftaran/cobranding">Pendaftaran Co-Branding</a>.</p></details>
    <details class="faq-item"><summary>Ke mana saya dapat berkonsultasi jika masih memiliki pertanyaan?</summary><p>Silakan kirim pertanyaan melalui formulir publik <a class="link-button" href="/ruang-takon">Ruang TAKON</a> dan petugas BPKI DIY akan menindaklanjuti pesan Anda.</p></details>
  </article>
</section>`,
      };

    case 'data/hki':
      return {
        category: 'data',
        path: '/data/hki',
        mainHtml: `<section class="flow-section shell" id="data-hki">
  <div class="flow-heading">
    <span class="section-kicker">Data · Katalog Data HKI</span>
    <h2 class="section-title">Katalog Data HKI DIY.</h2>
    <p class="section-sub">Cari informasi Kekayaan Intelektual berdasarkan kata kunci, jenis KI, atau kabupaten/kota di Daerah Istimewa Yogyakarta.</p>
  </div>
  <div id="hkiRegionBanner" class="region-detail-banner" hidden></div>
  <div class="data-filters">
    <label class="field"><span>Kata kunci</span><input id="hkiSearch" placeholder="Cari nama karya atau pemohon"></label>
    <label class="field"><span>Jenis KI</span><select id="hkiType"><option>Semua jenis</option><option>Merek</option><option>Hak Cipta</option><option>Paten</option><option>Desain Industri</option></select></label>
    <label class="field"><span>Wilayah</span><select id="hkiRegion"><option>Semua wilayah DIY</option><option>Kota Yogyakarta</option><option>Kabupaten Sleman</option><option>Kabupaten Bantul</option><option>Kabupaten Kulon Progo</option><option>Kabupaten Gunungkidul</option></select></label>
  </div>
  <div class="flow-grid four" id="hkiResults" aria-live="polite"></div>
  <div class="location-note" style="margin-top:20px">
    <span>Ingin melihat persebaran HKI dan Co-Branding per kabupaten/kota secara visual?</span>
    <a class="flow-link" href="/data/peta-sebaran">Buka Peta Sebaran DIY &rarr;</a>
  </div>
</section>`,
      };

    case 'data/cobranding':
      return {
        category: 'data',
        path: '/data/cobranding',
        mainHtml: `<section class="flow-section shell" id="data-cobrand">
  <div class="flow-heading">
    <span class="section-kicker">Data · Katalog Co-Branding</span>
    <h2 class="section-title">Produk dan usaha berlisensi Jogja Co-Branding.</h2>
    <p class="section-sub">Data program, produk, dan pelaku usaha berlisensi ditampilkan setelah disetujui pengelola untuk publikasi.</p>
  </div>
  <div class="program-row"><span>Jogja Mark</span><span>100% Jogja</span><span>Jogja Tradition</span></div>
  <div class="data-filters">
    <label class="field"><span>Kata kunci</span><input id="cbSearch" placeholder="Cari nama produk atau usaha"></label>
    <label class="field"><span>Program</span><select id="cbProgram"><option>Semua program</option><option>Jogja Mark</option><option>100% Jogja</option><option>Jogja Tradition</option></select></label>
  </div>
  <div class="flow-grid four" id="cbResults" aria-live="polite"></div>
  <div class="location-note" style="margin-top:20px">
    <span>Ingin mendaftarkan produk atau usaha Anda dalam program Jogja Co-Branding?</span>
    <a class="flow-link" href="/pendaftaran/cobranding">Daftar Co-Branding &rarr;</a>
  </div>
</section>`,
      };

    case 'data/kik':
      return {
        category: 'data',
        path: '/data/kik',
        mainHtml: `<section class="flow-section shell" id="data-kik">
  <div class="flow-heading">
    <span class="section-kicker">Data · Kekayaan Intelektual Komunal</span>
    <h2 class="section-title">Informasi &amp; Peta KIK Yogyakarta.</h2>
    <p class="section-sub">Jelajahi kategori inventarisasi Kekayaan Intelektual Komunal serta peta wilayah Daerah Istimewa Yogyakarta.</p>
  </div>
  <div class="flow-grid three" style="margin-bottom:26px">
    <article class="flow-card" id="kik-ebt"><span class="flow-index">EBT</span><h3>Ekspresi Budaya Tradisional</h3><p>Inventarisasi ekspresi budaya seperti tarian, upacara adat, batik tradisional, dan seni pertunjukan khas Yogyakarta.</p><a class="flow-link" href="/data/peta-sebaran">Lihat di Peta Sebaran &rarr;</a></article>
    <article class="flow-card" id="kik-pt"><span class="flow-index">PT</span><h3>Pengetahuan Tradisional</h3><p>Pendataan pengetahuan tradisional, termasuk kuliner khas, jamu, kerajinan, dan kearifan lokal masyarakat DIY.</p><a class="flow-link" href="/data/peta-sebaran">Lihat di Peta Sebaran &rarr;</a></article>
    <article class="flow-card" id="kik-sdg"><span class="flow-index">SDG</span><h3>Sumber Daya Genetik</h3><p>Pendataan sumber daya genetik asli wilayah Daerah Istimewa Yogyakarta untuk pelindungan defensif dan pelestarian.</p><a class="flow-link" href="/data/peta-sebaran">Lihat di Peta Sebaran &rarr;</a></article>
  </div>
  <div class="map-two-col" id="peta-kik">
    <div class="map-col-left">
      <div class="map-style-switch" role="group" aria-label="Jenis peta">
        <button class="map-style-button" type="button" data-map-style="default" aria-pressed="true"><span class="map-preview map-preview-default" aria-hidden="true"></span><span>Default</span></button>
        <button class="map-style-button" type="button" data-map-style="satellite" aria-pressed="false"><span class="map-preview map-preview-satellite" aria-hidden="true"></span><span>Satelit</span></button>
      </div>
      <div id="kikMap" data-map-mode="kik" role="application" aria-label="Peta sebaran KIK di Daerah Istimewa Yogyakarta"></div>
    </div>
    <aside class="flow-card flow-process map-col-right" id="kik-katalog">
      <span class="flow-index">FILTER WILAYAH</span>
      <h3>Saring Kategori &amp; Wilayah</h3>
      <p>Pilih kategori KIK dan kabupaten/kota untuk memfokuskan peta ke wilayah tujuan di DIY.</p>
      <label class="flow-label">Kategori
        <select id="kikCategory">
          <option value="all">Semua kategori</option>
          <option value="ebt">Ekspresi Budaya Tradisional (EBT)</option>
          <option value="pt">Pengetahuan Tradisional (PT)</option>
          <option value="sdg">Sumber Daya Genetik (SDG)</option>
        </select>
      </label>
      <label class="flow-label">Kabupaten / kota
        <select id="kikRegion">
          <option value="Semua wilayah DIY">Semua wilayah DIY</option>
          <option value="Kota Yogyakarta">Kota Yogyakarta</option>
          <option value="Kabupaten Sleman">Kabupaten Sleman</option>
          <option value="Kabupaten Bantul">Kabupaten Bantul</option>
          <option value="Kabupaten Kulon Progo">Kabupaten Kulon Progo</option>
          <option value="Kabupaten Gunungkidul">Kabupaten Gunungkidul</option>
        </select>
      </label>
      <div class="flow-state" id="kikState">Arahkan kursor pada penanda wilayah untuk melihat ringkasan data DIY, atau pilih kabupaten/kota untuk fokus peta.</div>
    </aside>
  </div>
</section>`,
      };

    case 'data/peta-sebaran':
      return {
        category: 'data',
        path: '/data/peta-sebaran',
        mainHtml: `<section class="flow-section shell" id="peta-sebaran">
  <div class="flow-heading">
    <span class="section-kicker">Data · Peta Sebaran DIY</span>
    <h2 class="section-title">Peta Sebaran HKI &amp; Co-Branding DIY.</h2>
    <p class="section-sub">Arahkan kursor ke penanda kabupaten/kota untuk melihat ringkasan jumlah HKI dan Co-Branding, atau gunakan panel filter wilayah di sebelah kanan.</p>
  </div>

  <div class="map-two-col">
    <div class="map-col-left">
      <div class="map-style-switch" role="group" aria-label="Jenis peta">
        <button class="map-style-button" type="button" data-map-style="default" aria-pressed="true"><span class="map-preview map-preview-default" aria-hidden="true"></span><span>Default</span></button>
        <button class="map-style-button" type="button" data-map-style="satellite" aria-pressed="false"><span class="map-preview map-preview-satellite" aria-hidden="true"></span><span>Satelit</span></button>
      </div>
      <div id="kikMap" data-map-mode="sebaran" role="application" aria-label="Peta sebaran HKI dan Co-Branding di Daerah Istimewa Yogyakarta"></div>
    </div>

    <aside class="flow-card flow-process map-col-right" id="sebaran-filter-panel">
      <span class="flow-index">FILTER WILAYAH</span>
      <h3>Filter Kategori &amp; Kabupaten/Kota</h3>
      <p>Pilih kategori data dan wilayah DIY untuk memfokuskan peta secara interaktif.</p>
      <label class="flow-label">Kategori
        <select id="kikCategory">
          <option value="all">Semua Kategori (HKI &amp; Co-Branding)</option>
          <option value="hki">Hak Kekayaan Intelektual (HKI)</option>
          <option value="cobranding">Jogja Co-Branding</option>
          <option value="kik">Kekayaan Intelektual Komunal (KIK)</option>
        </select>
      </label>
      <label class="flow-label">Kabupaten / kota
        <select id="kikRegion">
          <option value="Semua wilayah DIY">Semua wilayah DIY</option>
          <option value="Kabupaten Kulon Progo">Kabupaten Kulon Progo</option>
          <option value="Kabupaten Bantul">Kabupaten Bantul</option>
          <option value="Kabupaten Gunungkidul">Kabupaten Gunungkidul</option>
          <option value="Kabupaten Sleman">Kabupaten Sleman</option>
          <option value="Kota Yogyakarta">Kota Yogyakarta</option>
        </select>
      </label>
      <div class="sebaran-summary-row">
        <div><span>Total HKI DIY</span><strong>5.740</strong></div>
        <div><span>Total Co-Branding</span><strong>1.506</strong></div>
      </div>
      <div class="flow-state" id="kikState">Menampilkan 5 wilayah kabupaten/kota di Daerah Istimewa Yogyakarta. Arahkan kursor pada marker untuk melihat detail.</div>
    </aside>
  </div>
</section>`,
      };

    case 'pendaftaran/hki':
      return {
        category: 'pendaftaran',
        path: '/pendaftaran/hki',
        mainHtml: `<section class="flow-section shell" id="pendaftaran-hki">
  <div class="flow-heading">
    <span class="section-kicker">Pendaftaran · Layanan HKI</span>
    <h2 class="section-title">Ajukan layanan HKI tanpa login.</h2>
    <p class="section-sub">Pelajari prosedur dan persyaratan pendaftaran HKI di bawah ini, lalu isi formulir identitas pemohon serta unggah dokumen pendukung (PDF, JPG, JPEG, atau PNG maksimal 5 MB per file).</p>
  </div>

  <div class="req-section" id="syarat-hki">
    <div class="req-header">
      <div>
        <span class="flow-index" style="margin-bottom:4px">PROSEDUR &amp; PERSYARATAN</span>
        <h3>Prosedur Pendaftaran HKI</h3>
      </div>
      <a class="flow-link" href="https://jogjaki.jogjaprov.go.id/prosedur-pendaftaran-HKI.asp" target="_blank" rel="noopener noreferrer">Sumber resmi Prosedur HKI &rarr;</a>
    </div>
    <div class="req-grid">
      <article class="req-card">
        <span class="req-badge">PEMOHON PERORANGAN</span>
        <h4>Persyaratan Pemohon</h4>
        <ol class="req-list">
          <li>Scan KTP wilayah DIY.</li>
          <li>Scan Izin Usaha (NIB Berbasis Risiko) PDF lengkap.</li>
          <li>Softcopy Etiket / Contoh / Logo merek / Dokumen KI.</li>
          <li>Meterai 10.000 sebanyak 1 lembar.</li>
        </ol>
      </article>
      <article class="req-card">
        <span class="req-badge req-badge-navy">PEMOHON BADAN HUKUM</span>
        <h4>Jika Pemohon Badan Hukum dilengkapi dengan:</h4>
        <ol class="req-list">
          <li>Scan KTP Direktur Utama (wilayah DIY).</li>
          <li>Scan Izin Usaha (NIB Berbasis Risiko) PDF lengkap.</li>
          <li>Scan Akta Pendirian Badan Hukum PDF lengkap.</li>
          <li>Scan Akta Perubahan Badan Hukum Terakhir (jika ada) PDF lengkap.</li>
          <li>Scan SK Pendirian Badan Hukum (Menkum) PDF lengkap.</li>
          <li>Scan NPWP Badan Hukum.</li>
          <li>Softcopy Etiket / Contoh / Logo merek / Dokumen KI.</li>
          <li>Meterai 10.000 sebanyak 1 lembar.</li>
        </ol>
        <div class="req-note"><strong>Catatan:</strong> Untuk poin 2–6 dijadikan 1 file PDF.</div>
      </article>
    </div>
  </div>

  <form class="public-form" id="formHki">
    <div class="form-grid">
      <label class="field"><span>Nama pemohon *</span><input name="applicant" required></label>
      <label class="field"><span>Nama usaha atau instansi</span><input name="organization"></label>
      <label class="field"><span>Email *</span><input name="email" type="email" required></label>
      <label class="field"><span>Nomor telepon *</span><input name="phone" type="tel" required></label>
      <label class="field"><span>Kabupaten / kota *</span><select name="region" required><option value="">Pilih wilayah</option><option>Kota Yogyakarta</option><option>Kabupaten Sleman</option><option>Kabupaten Bantul</option><option>Kabupaten Kulon Progo</option><option>Kabupaten Gunungkidul</option></select></label>
      <label class="field"><span>Jenis KI *</span><select name="kind" required><option value="">Pilih jenis KI</option><option>Merek</option><option>Hak Cipta</option><option>Paten</option><option>Desain Industri</option><option>Indikasi Geografis</option><option>Lainnya</option></select></label>
      <label class="field full"><span>Alamat *</span><textarea name="address" rows="2" required></textarea></label>
      <label class="field"><span>Judul atau nama karya *</span><input name="title" required></label>
      <label class="field full"><span>Deskripsi karya *</span><textarea name="description" rows="3" required></textarea></label>
      <label class="field full"><span>Dokumen pendukung</span><input name="documents[]" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple><small>Format PDF/JPG/JPEG/PNG; maksimal 5 MB per file. Berkas diunggah secara privat dan hanya dapat diakses petugas berwenang.</small></label>
      <label class="consent full"><input type="checkbox" name="consent" required><span>Saya menyetujui penggunaan data untuk memproses permohonan ini.</span></label>
    </div>
    <button class="btn btn-gold" type="submit">Kirim pengajuan HKI</button>
  </form>
</section>`,
      };

    case 'pendaftaran/cobranding':
      return {
        category: 'pendaftaran',
        path: '/pendaftaran/cobranding',
        mainHtml: `<section class="flow-section shell" id="pendaftaran-cobrand">
  <div class="flow-heading">
    <span class="section-kicker">Pendaftaran · Jogja Co-Branding</span>
    <h2 class="section-title">Daftarkan produk dan usaha Anda.</h2>
    <p class="section-sub">Program Co-Branding: Jogja Mark, 100% Jogja, dan Jogja Tradition. Klik logo untuk melihat penjelasan program sebelum mengisi formulir.</p>
  </div>
  <div class="cobrand-logo-grid" aria-label="Identitas program Jogja Co-Branding">
    <article class="cobrand-logo-card"><button class="cobrand-logo-button" type="button" aria-expanded="false" aria-controls="desc-co-branding"><img src="/legacy/logo-co-branding-diy.png" alt="Logo Co Branding DIY"><span>Lihat keterangan Co-Branding</span></button><div class="cobrand-logo-description" id="desc-co-branding" hidden><h3>Co-Branding</h3><p>Co-Branding adalah tanda dan/atau ciri produk yang ditampilkan berdampingan dengan tanda lain yang dimiliki produk, dan/atau pengetahuan tradisional, dan/atau ekspresi budaya tradisional di Daerah Istimewa Yogyakarta.</p></div></article>
    <article class="cobrand-logo-card"><button class="cobrand-logo-button" type="button" aria-expanded="false" aria-controls="desc-jogja-mark"><img src="/legacy/logo-jogja-mark.png" alt="Logo Jogja Mark"><span>Lihat keterangan Jogja Mark</span></button><div class="cobrand-logo-description" id="desc-jogja-mark" hidden><h3>Jogja Mark</h3><p>Jogja Mark adalah tanda dan/atau ciri produk Daerah Istimewa Yogyakarta yang terdiri dari bentuk segitiga dan kata &ldquo;Jogjamark&rdquo;.</p></div></article>
    <article class="cobrand-logo-card"><button class="cobrand-logo-button" type="button" aria-expanded="false" aria-controls="desc-100-jogja"><img src="/legacy/logo-100-jogja.png" alt="Logo 100% Jogja"><span>Lihat keterangan 100% Jogja</span></button><div class="cobrand-logo-description" id="desc-100-jogja" hidden><h3>100% Jogja</h3><p>100% Jogja adalah tanda yang menunjukkan identitas dan/atau produk Daerah Istimewa Yogyakarta, terdiri dari bentuk lingkaran dan kata &ldquo;100% Jogja&rdquo;.</p></div></article>
    <article class="cobrand-logo-card"><button class="cobrand-logo-button" type="button" aria-expanded="false" aria-controls="desc-jogja-tradition"><img src="/legacy/logo-jogja-tradition.png" alt="Logo Jogja Tradition"><span>Lihat keterangan Jogja Tradition</span></button><div class="cobrand-logo-description" id="desc-jogja-tradition" hidden><h3>Jogja Tradition</h3><p>Jogja Tradition adalah tanda yang menunjukkan identitas dan ciri pengetahuan tradisional dan/atau ekspresi budaya tradisional khas Daerah Istimewa Yogyakarta, terdiri dari bentuk gunungan wayang dan kata &ldquo;Jogjatradition&rdquo;.</p></div></article>
  </div>
  <div class="flow-state quota-note" style="margin-bottom:18px"><strong>Kuota fasilitasi:</strong> informasi kuota akan ditampilkan setelah ditetapkan pengelola.</div>

  <div class="req-section" id="syarat-cobranding">
    <div class="req-header">
      <div>
        <span class="flow-index" style="margin-bottom:4px">PROSEDUR &amp; PERSYARATAN</span>
        <h3>Prosedur Pendaftaran Co-Branding</h3>
      </div>
      <a class="flow-link" href="https://jogjaki.jogjaprov.go.id/prosedur-pendaftaran-co-branding.asp" target="_blank" rel="noopener noreferrer">Sumber resmi Prosedur Co-Branding &rarr;</a>
    </div>
    <div class="req-grid">
      <article class="req-card">
        <span class="req-badge">PEMOHON PERORANGAN</span>
        <h4>Persyaratan Pemohon</h4>
        <ol class="req-list">
          <li>Scan KTP wilayah DIY.</li>
          <li>Scan Izin Usaha (NIB Berbasis Risiko) PDF lengkap.</li>
          <li>Scan Legalitas Produk (BPOM / Halal / PIRT / SNI / SVLK dan sertifikasi lain terkait produk) PDF lengkap.</li>
          <li>Softcopy Etiket / Contoh / Logo merek yang telah didaftarkan Merek dan tidak ditolak.</li>
          <li>Surat permohonan pengajuan Rekomendasi Co-Branding (diprint oleh BPKI Dispar DIY).</li>
          <li>Surat pernyataan bermeterai (diprint oleh BPKI Dispar DIY).</li>
          <li>Meterai 10.000 sebanyak 1 lembar.</li>
          <li>Surat rekomendasi dari Dinas Kebudayaan DIY (khusus untuk <em>Jogja Tradition</em>).</li>
          <li>Mengirimkan foto implementasi Co-Branding pada kemasan ke nomor WA <strong>0897 3666 886</strong> (BPKI), paling lambat 1 bulan setelah Surat Rekomendasi Co-Branding dibuat.</li>
        </ol>
      </article>
      <article class="req-card">
        <span class="req-badge req-badge-navy">PEMOHON BADAN HUKUM</span>
        <h4>Jika Pemohon Badan Hukum</h4>
        <ol class="req-list">
          <li>Scan KTP Direktur Utama wilayah DIY.</li>
          <li>Scan Legalitas Produk (BPOM / Halal / PIRT / SNI / SVLK dan sertifikasi lain terkait produk) PDF lengkap.</li>
          <li>Scan Izin Usaha (NIB Berbasis Risiko) PDF lengkap.</li>
          <li>Scan Akta Pendirian Badan Hukum PDF lengkap.</li>
          <li>Scan Akta Perubahan Badan Hukum Terakhir (jika ada) PDF lengkap.</li>
          <li>Scan SK Pendirian Badan Hukum (Menkum) PDF lengkap.</li>
          <li>Scan NPWP Badan Hukum.</li>
          <li>Softcopy Etiket / Contoh / Logo merek yang telah didaftarkan Merek dan tidak ditolak.</li>
          <li>Surat permohonan pengajuan Rekomendasi Co-Branding (diprint oleh BPKI Dispar DIY).</li>
          <li>Surat pernyataan bermeterai (diprint oleh BPKI Dispar DIY).</li>
          <li>Meterai 10.000 sebanyak 1 lembar.</li>
          <li>Surat rekomendasi dari Dinas Kebudayaan DIY (khusus untuk <em>Jogja Tradition</em>).</li>
          <li>Mengirimkan foto implementasi Co-Branding pada kemasan ke nomor WA <strong>0897 3666 886</strong> (BPKI), paling lambat 1 bulan setelah Surat Rekomendasi Co-Branding dibuat.</li>
        </ol>
        <div class="req-note"><strong>Catatan:</strong> Untuk poin 3–7 dijadikan 1 file PDF.</div>
      </article>
    </div>
  </div>

  <form class="public-form" id="formCobrand">
    <div class="form-grid">
      <label class="field"><span>Nama pemohon *</span><input name="applicant" required></label>
      <label class="field"><span>Nama usaha *</span><input name="organization" required></label>
      <label class="field"><span>Email *</span><input name="email" type="email" required></label>
      <label class="field"><span>Nomor WhatsApp *</span><input name="phone" type="tel" required></label>
      <label class="field"><span>Wilayah usaha *</span><select name="region" required><option value="">Pilih wilayah</option><option>Kota Yogyakarta</option><option>Kabupaten Sleman</option><option>Kabupaten Bantul</option><option>Kabupaten Kulon Progo</option><option>Kabupaten Gunungkidul</option></select></label>
      <label class="field"><span>Program Co-Branding *</span><select name="program" required><option value="">Pilih program</option><option>Jogja Mark</option><option>100% Jogja</option><option>Jogja Tradition</option></select></label>
      <label class="field full"><span>Alamat usaha *</span><textarea name="address" rows="2" required></textarea></label>
      <label class="field"><span>Nama produk *</span><input name="title" required></label>
      <label class="field"><span>Kategori produk *</span><input name="category" required></label>
      <label class="field full"><span>Informasi legalitas usaha *</span><textarea name="legal" rows="2" placeholder="Contoh: NIB, nomor izin, bentuk badan usaha" required></textarea></label>
      <label class="field full"><span>Dokumen pendukung</span><input name="documents[]" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple><small>Format PDF/JPG/JPEG/PNG; maksimal 5 MB per file. Berkas diunggah secara privat dan hanya dapat diakses petugas berwenang.</small></label>
      <label class="consent full"><input type="checkbox" name="consent" required><span>Saya menyetujui persyaratan program dan penggunaan data untuk memproses pengajuan.</span></label>
    </div>
    <button class="btn btn-gold" type="submit">Kirim pendaftaran Co-Branding</button>
  </form>
</section>`,
      };

    case 'pendaftaran/surat-rekomendasi':
      return {
        category: 'pendaftaran',
        path: '/pendaftaran/surat-rekomendasi',
        mainHtml: `<section class="flow-section shell" id="layanan-rekomendasi-page">
  <div class="flow-heading">
    <span class="section-kicker">Pendaftaran · Surat Rekomendasi KI</span>
    <h2 class="section-title">Permohonan Surat Rekomendasi Kekayaan Intelektual.</h2>
    <p class="section-sub">Layanan penerbitan surat rekomendasi Kekayaan Intelektual bagi pelaku UMK, kreator, dan lembaga di DIY untuk kebutuhan insentif tarif atau program fasilitasi pemerintah.</p>
  </div>
  <div class="flow-grid three">
    <article class="flow-card featured" id="layanan-rekomendasi">
      <span class="flow-index">01 · PROSEDUR</span>
      <h3>Alur Pengajuan Rekomendasi</h3>
      <ol>
        <li>Siapkan identitas pemohon, NIB / surat keterangan UMK, dan draf merek atau karya.</li>
        <li>Ajukan permohonan melalui formulir pendaftaran HKI tanpa perlu login.</li>
        <li>Petugas BPKI DIY memverifikasi berkas dan menerbitkan surat rekomendasi.</li>
      </ol>
      <a class="flow-action" href="/pendaftaran/hki">Ajukan sekarang</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">02 · PERSYARATAN</span>
      <h3>Dokumen yang Dibutuhkan</h3>
      <ul>
        <li>KTP pemohon berdomisili di DIY</li>
        <li>NIB atau Surat Keterangan Usaha Mikro/Kecil</li>
        <li>Etiket merek atau contoh karya yang diajukan</li>
        <li>Surat pernyataan kepemilikan karya/merek</li>
      </ul>
    </article>
    <article class="flow-card flow-process">
      <span class="flow-index">03 · PEMANTAUAN</span>
      <h3>Lacak Status &amp; Konsultasi</h3>
      <p>Pantau perkembangan verifikasi surat rekomendasi menggunakan kode referensi atau konsultasikan kendala Anda melalui Ruang TAKON.</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px">
        <a class="flow-action" href="/penelusuran">Lacak status</a>
        <a class="flow-link" href="/ruang-takon">Tanya via Ruang TAKON &rarr;</a>
      </div>
    </article>
  </div>
</section>`,
      };
  }
}
