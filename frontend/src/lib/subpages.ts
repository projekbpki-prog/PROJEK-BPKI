export type NavCategory =
  | 'beranda'
  | 'profil'
  | 'informasi'
  | 'pendaftaran'
  | 'cobranding'
  | 'pemberdayaan'
  | 'data'
  | 'monetisasi'
  | 'diorama-ip'
  | 'dukungan';

export type SubpageKey =
  | 'profil/tentang'
  | 'profil/tupoksi'
  | 'profil/struktur'
  | 'profil/sejarah'
  | 'profil/dasar-hukum'
  | 'informasi/berita'
  | 'informasi/artikel-edukasi'
  | 'informasi/pengumuman'
  | 'informasi/bimtek'
  | 'informasi/galeri'
  | 'informasi/regulasi'
  | 'informasi/faq'
  | 'data/hki'
  | 'data/cobranding'
  | 'data/kik'
  | 'data/potensi-ig'
  | 'data/peta-sebaran'
  | 'pendaftaran/hki'
  | 'pendaftaran/cobranding'
  | 'pendaftaran/surat-rekomendasi'
  | 'pendaftaran/konsultasi-ki'
  | 'pendaftaran/alur';

const CHEVRON_SVG =
  '<svg class="nav-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

interface NavLinkItem {
  href: string;
  label: string;
}

interface NavGroupItem {
  title: string;
  links: NavLinkItem[];
}

interface NavEntry {
  key: NavCategory;
  label: string;
  ariaLabel?: string;
  href?: string;
  dropClass?: string;
  links?: NavLinkItem[];
  groups?: NavGroupItem[];
}

// Disimpan sementara (Phase 0 — disembunyikan tanpa dihapus)
const LEGACY_MAIN_NAV_ITEMS: NavEntry[] = [
  {
    key: 'beranda',
    label: 'Beranda',
    href: '/',
  },
  {
    key: 'profil',
    label: 'Profil &amp; Informasi',
    ariaLabel: 'Profil dan Informasi Publik',
    dropClass: 'nav-drop-wide nav-drop-mega',
    groups: [
      {
        title: 'A. Profil',
        links: [
          { href: '/profil/tentang', label: 'Visi dan Misi' },
          { href: '/profil/struktur', label: 'Struktur Organisasi' },
          { href: '/profil/tupoksi', label: 'Tupoksi' },
          { href: '/profil/sejarah', label: 'Sejarah' },
          { href: '/profil/dasar-hukum', label: 'Dasar Hukum' },
        ],
      },
      {
        title: 'B. Informasi',
        links: [
          { href: '/informasi/berita', label: 'Berita dan Publikasi' },
          { href: '/informasi/berita#berita-publikasi', label: 'Artikel Edukasi Kekayaan Intelektual' },
          { href: '/informasi/berita#berita-agenda', label: 'Pengumuman dan Agenda Kegiatan' },
          { href: '/informasi/galeri', label: 'Galeri dan Dokumentasi' },
          { href: '/informasi/regulasi', label: 'Regulasi dan Data Informasi KI' },
        ],
      },
    ],
  },
  {
    key: 'pendaftaran',
    label: 'Layanan KI',
    ariaLabel: 'Layanan Rekomendasi dan Fasilitasi',
    dropClass: 'nav-drop-wide nav-drop-mega',
    groups: [
      {
        title: 'A. Layanan',
        links: [
          { href: '/pendaftaran/surat-rekomendasi', label: 'Prosedur Permohonan Surat Rekomendasi KI' },
          { href: '/pendaftaran/hki', label: 'Form Pengajuan Rekomendasi KI' },
          { href: '/penelusuran', label: 'Pelacakan Status Permohonan Real-time' },
        ],
      },
      {
        title: 'B. Fasilitasi',
        links: [
          { href: '/pendaftaran/hki', label: 'Fasilitasi Pendaftaran Merek Dagang' },
          { href: '/pendaftaran/hki', label: 'Fasilitasi Pendaftaran Hak Cipta' },
          { href: '/pendaftaran/konsultasi-ki', label: 'Konsultasi Kekayaan Intelektual' },
          { href: '/penelusuran', label: 'Bantuan Penelusuran Database KI' },
        ],
      },
    ],
  },
  {
    key: 'cobranding',
    label: 'Co-Branding',
    ariaLabel: 'Layanan Co-Branding',
    dropClass: 'nav-drop-wide',
    links: [
      { href: '/pendaftaran/cobranding', label: 'Pendaftaran dan Rekomendasi Co-Branding' },
      { href: '/data/cobranding', label: 'Pelaporan dan Monitoring Penggunaan Logo' },
      { href: '/portal', label: 'Perpanjangan dan Evaluasi Kelayakan' },
    ],
  },
  {
    key: 'pemberdayaan',
    label: 'Pemberdayaan UKM',
    dropClass: 'nav-drop-wide',
    links: [
      { href: '/informasi/bimtek#bimtek-pendaftaran', label: 'Pendaftaran Sosialisasi dan BIMTEK' },
      { href: '/informasi/bimtek#bimtek-kalender', label: 'Kalender Kegiatan' },
      { href: '/informasi/bimtek#bimtek-pendaftaran', label: 'Registrasi Peserta' },
      { href: '/informasi/bimtek#bimtek-evaluasi', label: 'Evaluasi Peserta' },
    ],
  },
  {
    key: 'data',
    label: 'Potensi KIK',
    ariaLabel: 'Potensi Kekayaan Intelektual Komunal',
    dropClass: 'nav-drop-wide',
    links: [
      { href: '/data/kik', label: 'Inventarisasi dan Pendataan KIK' },
      { href: '/data/potensi-ig', label: 'Inventarisasi Indikasi Geografis' },
      { href: '/data/peta-sebaran', label: 'Peta Persebaran KI Kabupaten/Kota se-DIY' },
      { href: '/data/kik#pendaftaran-kik', label: 'Pendaftaran KIK' },
    ],
  },
  {
    key: 'monetisasi',
    label: 'Monetisasi',
    ariaLabel: 'Monetisasi UKM Ekonomi Kreatif',
    dropClass: 'nav-drop-wide nav-drop-end',
    links: [
      { href: '/monetisasi#pilar-inkubasi', label: 'Inkubasi' },
      { href: '/monetisasi#pilar-event', label: 'Pengalaman, Edukasi &amp; Kolaborasi Event' },
      { href: '/monetisasi#pilar-fasilitasi', label: 'Fasilitasi' },
      { href: '/monetisasi#pilar-hak-guna', label: 'Hak Penggunaan Karya' },
    ],
  },
  {
    key: 'diorama-ip',
    label: 'Diorama IP',
    ariaLabel: 'Diorama IP Online',
    dropClass: 'nav-drop-wide nav-drop-end',
    links: [
      { href: '/diorama-ip#diorama-cobranding', label: 'Co-Branding Product Visual' },
      { href: '/diorama-ip#diorama-sertifikat', label: 'Sertifikat IP' },
    ],
  },
  {
    key: 'dukungan',
    label: 'Dukungan',
    dropClass: 'nav-drop-wide nav-drop-end',
    links: [
      { href: '/portal', label: 'Dashboard Pengguna' },
      { href: '/kontak', label: 'Bantuan dan Kontak' },
      { href: '/takon', label: 'Tanya dan Konsultasi (TAKON)' },
    ],
  },
];

// Rebuild bertahap — Lengkap: Beranda + Phase 1–9 (10 menu navigasi + tombol Masuk terpisah)
const REBUILD_NAV_ITEMS: NavEntry[] = [
  {
    key: 'beranda',
    label: 'Beranda',
    href: '/',
  },
  {
    key: 'profil',
    label: 'Profil',
    links: [
      { href: '/profil/tentang', label: 'Visi dan Misi' },
      { href: '/profil/struktur', label: 'Struktur Organisasi' },
      { href: '/profil/tupoksi', label: 'Tupoksi' },
      { href: '/profil/sejarah', label: 'Sejarah' },
      { href: '/profil/dasar-hukum', label: 'Dasar Hukum' },
    ],
  },
  {
    key: 'informasi',
    label: 'Informasi',
    links: [
      { href: '/informasi/berita', label: 'Berita dan Publikasi' },
      { href: '/informasi/artikel-edukasi', label: 'Artikel Edukasi Kekayaan Intelektual' },
      { href: '/informasi/pengumuman', label: 'Pengumuman dan Agenda Kegiatan' },
      { href: '/informasi/galeri', label: 'Galeri dan Dokumentasi' },
      { href: '/informasi/regulasi', label: 'Regulasi dan Data Informasi KI' },
    ],
  },
  {
    key: 'pendaftaran',
    label: 'Layanan KI',
    links: [
      { href: '/pendaftaran/surat-rekomendasi', label: 'Surat &amp; Form Rekomendasi KI' },
      { href: '/penelusuran', label: 'Pelacakan Status Permohonan' },
      { href: '/pendaftaran/hki', label: 'Fasilitasi Merek &amp; Hak Cipta' },
      { href: '/pendaftaran/konsultasi-ki', label: 'Konsultasi Kekayaan Intelektual' },
      { href: '/data/hki', label: 'Bantuan Penelusuran Database KI' },
    ],
  },
  {
    key: 'cobranding',
    label: 'Co-Branding',
    href: '/pendaftaran/cobranding',
  },
  {
    key: 'pemberdayaan',
    label: 'Pemberdayaan',
    href: '/informasi/bimtek',
  },
  {
    key: 'data',
    label: 'Data KIK',
    href: '/data/kik',
  },
  {
    key: 'monetisasi',
    label: 'Monetisasi',
    href: '/monetisasi',
  },
  {
    key: 'diorama-ip',
    label: 'Diorama',
    href: '/diorama-ip',
  },
  {
    key: 'dukungan',
    label: 'Dukungan',
    href: '/dukungan',
  },
];

void LEGACY_MAIN_NAV_ITEMS;

function menuLink(item: NavLinkItem, activePath: string) {
  const baseHref = item.href.split('#')[0] || '/';
  const isExact = !item.href.includes('#') && activePath === baseHref;
  const active = isExact ? ' aria-current="page" data-active="true"' : '';
  return `<a href="${item.href}" role="menuitem"${active}>${item.label}</a>`;
}

function menuGroup(group: NavGroupItem, activePath: string) {
  return `<div class="nav-menu-group"><span class="nav-menu-group-title">${group.title}</span>${group.links
    .map((item) => menuLink(item, activePath))
    .join('')}</div>`;
}

export function renderNavbarHtml(activeCategory: NavCategory, activePath = ''): string {
  const is = (cat: NavCategory) => activeCategory === cat;
  const linkAttr = (cat: NavCategory) => (is(cat) ? ' aria-current="page" data-active="true"' : '');
  const dropAttr = (cat: NavCategory) => (is(cat) ? ' data-active="true"' : '');
  const summaryAttr = (cat: NavCategory) => (is(cat) ? ' aria-current="page"' : '');

  const itemsHtml = REBUILD_NAV_ITEMS.map((entry) => {
    if (entry.href && !entry.links && !entry.groups) {
      return `<a href="${entry.href}" data-nav-key="${entry.key}"${linkAttr(entry.key)}>${entry.label}</a>`;
    }
    const classes = ['nav-drop', entry.dropClass].filter(Boolean).join(' ');
    const aria = entry.ariaLabel ? ` aria-label="${entry.ariaLabel}"` : '';
    const inner = entry.groups
      ? entry.groups.map((g) => menuGroup(g, activePath)).join('')
      : (entry.links ?? []).map((item) => menuLink(item, activePath)).join('');
    return `<details class="${classes}" data-nav-key="${entry.key}"${dropAttr(entry.key)}>
  <summary${summaryAttr(entry.key)}${aria}><span>${entry.label}</span>${CHEVRON_SVG}</summary>
  <div class="drop-menu" role="menu">
    ${inner}
  </div>
</details>`;
  }).join('\n');

  return `<nav class="links" id="navlinks" aria-label="Navigasi utama">
<div class="nav-drawer-header">
  <a href="/" class="brand drawer-brand" aria-label="Jogja IP beranda">
    <span class="brandmark"><img src="/legacy/jogja-ip-logo.png" alt="Emblem JOGJA IP" /></span>
    <span class="brandname">
      jogja IP
      <small>KEKAYAAN INTELEKTUAL</small>
    </span>
  </a>
  <div class="drawer-header-actions">
    <a class="login drawer-login" href="/login">Masuk</a>
    <button class="drawer-close" id="drawerClose" type="button" aria-label="Tutup menu">&times;</button>
  </div>
</div>
<div class="nav-drawer-menu">
${itemsHtml}
</div>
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
    <span class="section-kicker">Profil · Visi &amp; Misi</span>
    <h2 class="section-title">Balai Pengelolaan Kekayaan Intelektual DIY.</h2>
    <p class="section-sub">Visi dan Misi resmi Balai Pengelolaan Kekayaan Intelektual (BPKI) Dinas Pariwisata Daerah Istimewa Yogyakarta dalam membangun ekosistem Kekayaan Intelektual yang terlindungi dan berdaya saing.</p>
  </div>

  <div class="visi-misi-grid" id="visi-misi">
    <article class="flow-card featured visi-card">
      <span class="flow-index">01 · VISI</span>
      <h3>Visi BPKI DIY</h3>
      <p class="visi-quote">&ldquo;Terwujudnya ekosistem Kekayaan Intelektual Daerah Istimewa Yogyakarta yang terlindungi, berdaya saing, dan bermartabat bagi kesejahteraan masyarakat.&rdquo;</p>
      <p>Menjadikan Kekayaan Intelektual personal maupun komunal sebagai pilar inovasi, pelindungan warisan budaya, dan penggerak ekonomi kreatif Yogyakarta.</p>
    </article>
    <article class="flow-card misi-card">
      <span class="flow-index">02 · MISI</span>
      <h3>4 Misi Utama Layanan</h3>
      <ol class="misi-list">
        <li>Menyelenggarakan layanan konsultasi, penelusuran, rekomendasi, dan fasilitasi pendaftaran Kekayaan Intelektual yang cepat, transparan, dan mudah diakses masyarakat serta pelaku UKM.</li>
        <li>Menguatkan kapasitas pelaku UKM, kreator ekonomi kreatif, dan komunitas melalui sosialisasi, BIMTEK, pendampingan rekomendasi co-branding, serta strategi monetisasi Kekayaan Intelektual.</li>
        <li>Menginventarisasi, mendokumentasikan, dan melindungi Kekayaan Intelektual Komunal (EBT, Pengetahuan Tradisional, Sumber Daya Genetik, dan Indikasi Asal) di seluruh kabupaten/kota se-DIY.</li>
        <li>Mengembangkan dan memperluas pemanfaatan program Jogja Co-Branding (<em>Jogja Mark</em>, <em>100% Jogja</em>, dan <em>Jogja Tradition</em>) untuk meningkatkan daya saing produk lokal di pasar nasional maupun global.</li>
      </ol>
    </article>
  </div>

  <div class="editorial-directory" style="margin-top:26px">
    <a class="editorial-dir-item" href="/profil/sejarah">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">01 · SEJARAH</span>
        <h3>Sejarah Pembentukan</h3>
        <p>Perjalanan kelembagaan BPKI DIY sejak ditetapkannya Pergub DIY Nomor 75 Tahun 2023.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" href="/profil/dasar-hukum">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">02 · REGULASI</span>
        <h3>Dasar Hukum</h3>
        <p>Empat landasan regulasi daerah dan nasional yang menaungi BPKI DIY, KIK, serta Jogja Co-Branding.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" href="/profil/tupoksi">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">03 · TATA KELOLA</span>
        <h3>Tugas Pokok &amp; Fungsi</h3>
        <p>Rincian mandat pelayanan teknis dan empat fungsi operasional BPKI Dinas Pariwisata DIY.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" href="/profil/struktur">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">04 · ORGANISASI</span>
        <h3>Struktur Organisasi</h3>
        <p>Bagan susunan pimpinan balai, subbagian tata usaha, jabatan fungsional, dan seksi layanan KI.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
  </div>
</section>`,
      };

    case 'profil/sejarah':
      return {
        category: 'profil',
        path: '/profil/sejarah',
        mainHtml: `<section class="flow-section shell" id="profil-sejarah">
  <div class="flow-heading">
    <span class="section-kicker">Profil · Sejarah Pembentukan</span>
    <h2 class="section-title">Sejarah &amp; Perjalanan BPKI DIY.</h2>
    <p class="section-sub">Latar belakang pembentukan Balai Pengelolaan Kekayaan Intelektual Daerah Istimewa Yogyakarta sebagai pusat layanan KI daerah.</p>
  </div>

  <div class="editorial-split">
    <aside class="editorial-split-aside">
      <span class="flow-index">TONGGAK KELEMBAGAAN</span>
      <dl class="editorial-meta-box" style="margin-top:10px">
        <dt>Penetapan Resmi</dt>
        <dd>29 November 2023</dd>
        <dt>Payung Hukum</dt>
        <dd>Peraturan Gubernur DIY Nomor 75 Tahun 2023</dd>
        <dt>Induk Instansi</dt>
        <dd>Dinas Pariwisata Daerah Istimewa Yogyakarta</dd>
        <dt>Mandat Utama</dt>
        <dd>Fasilitasi HKI, Inventarisasi KIK &amp; Rekomendasi Co-Branding</dd>
      </dl>
    </aside>
    <article class="editorial-prose">
      <span class="flow-index">CATATAN SEJARAH</span>
      <h3>Dari Inisiatif Pelindungan Karya Lokal Menuju Layanan Terpadu JOGJA IP</h3>
      <p>Daerah Istimewa Yogyakarta tumbuh sebagai pusat kebudayaan, pendidikan, serta kegiatan usaha mikro dan ekonomi kreatif yang hidup. Keragaman karya cipta, merek usaha, desain kriya, hingga warisan budaya komunal membutuhkan pendampingan hukum yang tertata agar nilai ekonomi dan martabat karya masyarakat tetap terjaga.</p>
      <p>Berangkat dari kebutuhan tersebut, Pemerintah Daerah Daerah Istimewa Yogyakarta melalui Dinas Pariwisata membentuk unit kerja teknis yang mendampingi masyarakat dalam penelusuran, pendaftaran Hak Kekayaan Intelektual (HKI), serta penguatan identitas produk daerah melalui skema Jogja Co-Branding.</p>
      <p>Kelembagaan ini ditetapkan secara resmi melalui <strong>Peraturan Gubernur DIY Nomor 75 Tahun 2023</strong> pada 29 November 2023 tentang Pembentukan, Susunan Organisasi, Tugas, Fungsi, dan Tata Kerja Unit Pelaksana Teknis pada Dinas Pariwisata DIY, yang melahirkan <strong>Balai Pengelolaan Kekayaan Intelektual (BPKI) DIY</strong>.</p>
      <p>Seiring berjalannya pelayanan, BPKI DIY memperluas jangkauan kerja meliputi inventarisasi Kekayaan Intelektual Komunal (KIK) di lima kabupaten/kota, penyelenggaraan bimbingan teknis (BIMTEK), penerbitan surat rekomendasi KI, hingga fasilitasi komersialisasi karya bagi pelaku usaha lokal.</p>
      <p style="margin-bottom:22px">Melalui portal layanan publik <strong>JOGJA IP</strong>, masyarakat kini dapat mempelajari regulasi, mengajukan permohonan secara daring tanpa akun, memantau status berkas dengan kode referensi, serta berkonsultasi langsung bersama petugas melalui TAKON.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px">
        <a class="btn btn-gold" href="/profil/dasar-hukum">Lihat Dasar Hukum</a>
        <a class="flow-action" href="/profil/struktur">Bagan Struktur Organisasi</a>
      </div>
    </article>
  </div>
</section>`,
      };

    case 'profil/dasar-hukum':
      return {
        category: 'profil',
        path: '/profil/dasar-hukum',
        mainHtml: `<section class="flow-section shell" id="profil-dasar-hukum">
  <div class="flow-heading">
    <span class="section-kicker">Profil · Dasar Hukum</span>
    <h2 class="section-title">Landasan Regulasi BPKI DIY.</h2>
    <p class="section-sub">Empat payung hukum utama yang mengatur kelembagaan BPKI DIY, perlindungan Kekayaan Intelektual Komunal, sistem KI nasional, dan Jogja Co-Branding.</p>
  </div>

  <div class="flow-grid two" style="gap:20px">
    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">01 · KELEMBAGAAN BPKI</span>
        <h3>Peraturan Gubernur DIY Nomor 75 Tahun 2023</h3>
        <p>Tentang Pembentukan, Susunan Organisasi, Tugas, Fungsi, dan Tata Kerja Unit Pelaksana Teknis pada Dinas Pariwisata DIY. Menjadi dasar hukum resmi berdirinya Balai Pengelolaan Kekayaan Intelektual (BPKI) DIY sejak 29 November 2023.</p>
        <div class="pergub-meta">
          <span><strong>Lingkup:</strong> Kelembagaan &amp; Tupoksi</span>
          <span><strong>Status:</strong> Berlaku</span>
        </div>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="https://jdih.jogjaprov.go.id/" target="_blank" rel="noopener noreferrer">Buka JDIH DIY</a>
      </div>
    </article>

    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">02 · KEKAYAAN INTELEKTUAL KOMUNAL</span>
        <h3>Peraturan Pemerintah Nomor 56 Tahun 2022</h3>
        <p>Tentang Kekayaan Intelektual Komunal (KIK). Mengatur pelindungan defensif, inventarisasi, dan pemanfaatan Ekspresi Budaya Tradisional (EBT), Pengetahuan Tradisional (PT), Sumber Daya Genetik (SDG), serta Indikasi Asal.</p>
        <div class="pergub-meta">
          <span><strong>Lingkup:</strong> KIK Nasional &amp; Daerah</span>
          <span><strong>Status:</strong> Berlaku</span>
        </div>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="/data/kik">Lihat Katalog KIK DIY</a>
      </div>
    </article>

    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">03 · UU KI &amp; EKONOMI KREATIF</span>
        <h3>Undang-Undang KI &amp; Ekonomi Kreatif Nasional</h3>
        <p>Mencakup UU Nomor 28 Tahun 2014 (Hak Cipta), UU Nomor 20 Tahun 2016 (Merek &amp; Indikasi Geografis), UU Nomor 13 Tahun 2016 (Paten), UU Nomor 31 Tahun 2000 (Desain Industri), UU Nomor 30 Tahun 2000 (Rahasia Dagang), dan UU Nomor 24 Tahun 2019 (Ekonomi Kreatif).</p>
        <div class="pergub-meta">
          <span><strong>Lingkup:</strong> Pelindungan &amp; Monetisasi KI</span>
          <span><strong>Status:</strong> Berlaku</span>
        </div>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="/informasi/regulasi">Unduh Daftar Regulasi</a>
      </div>
    </article>

    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">04 · JOGJA CO-BRANDING</span>
        <h3>Peraturan Gubernur DIY Nomor 72 Tahun 2024</h3>
        <p>Tentang Pengelolaan dan Pemanfaatan Merek Bersama (<em>Co-Branding</em>) Daerah Istimewa Yogyakarta, yang mengatur rekomendasi co-branding penggunaan identitas <strong>Jogja Mark</strong>, <strong>100% Jogja</strong>, dan <strong>Jogja Tradition</strong> bagi pelaku usaha serta produk lokal.</p>
        <div class="pergub-meta">
          <span><strong>Lingkup:</strong> Rekomendasi Co-Branding &amp; Pelaporan</span>
          <span><strong>Status:</strong> Berlaku</span>
        </div>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="/pendaftaran/cobranding">Ajukan Co-Branding</a>
      </div>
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

  <div class="editorial-strip four">
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">FUNGSI 01</span>
      <h3>Perencanaan &amp; Ketatausahaan</h3>
      <p>Penyusunan rencana program kerja, pengelolaan keuangan, kepegawaian, persuratan, kearsipan, serta evaluasi kinerja balai.</p>
    </article>
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">FUNGSI 02</span>
      <h3>Layanan &amp; Fasilitasi HKI</h3>
      <p>Konsultasi, penelusuran awal pangkalan data KI, fasilitasi pendaftaran Merek, Hak Cipta, Paten, Desain Industri, dan surat rekomendasi.</p>
      <a class="flow-link" href="/pendaftaran/hki" style="margin-top:auto">Pendaftaran HKI &rarr;</a>
    </article>
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">FUNGSI 03</span>
      <h3>Pemberdayaan &amp; Co-Branding</h3>
  <p>Sosialisasi, bimbingan teknis UKM, fasilitasi rekomendasi co-branding, serta pemantauan penggunaan identitas resmi Jogja Co-Branding.</p>
      <a class="flow-link" href="/informasi/bimtek" style="margin-top:auto">Jadwal BIMTEK &rarr;</a>
    </article>
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">FUNGSI 04</span>
      <h3>Pelindungan &amp; Data KIK</h3>
      <p>Inventarisasi, pendokumentasian, dan pemetaan Kekayaan Intelektual Komunal di lima kabupaten/kota se-DIY.</p>
      <a class="flow-link" href="/data/peta-sebaran" style="margin-top:auto">Peta Sebaran &rarr;</a>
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
    <div class="org-chart-toolbar">
      <span class="org-chart-hint">Geser atau perbesar bagan untuk melihat detail unit organisasi.</span>
      <div class="org-chart-controls" role="group" aria-label="Kontrol perbesaran bagan organisasi">
        <button class="org-zoom-btn" type="button" data-org-zoom="out" aria-label="Perkecil bagan">&minus;</button>
        <button class="org-zoom-btn" type="button" data-org-zoom="reset" data-org-zoom-label aria-label="Reset ukuran bagan">100%</button>
        <button class="org-zoom-btn" type="button" data-org-zoom="in" aria-label="Perbesar bagan">+</button>
      </div>
    </div>
    <div class="org-chart-viewport">
      <div class="org-chart-stage">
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
    </div>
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
      <p>Melaksanakan layanan konsultasi TAKON, penelusuran awal, fasilitasi pendaftaran HKI, serta inventarisasi KIK.</p>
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
    <span class="section-kicker">Informasi · Berita &amp; Publikasi</span>
    <h2 class="section-title">Edukasi KI dan agenda kegiatan BPKI DIY.</h2>
    <p class="section-sub">Artikel edukasi Kekayaan Intelektual (Merek, Hak Cipta, Paten) serta pengumuman agenda sosialisasi dan fasilitasi UKM.</p>
  </div>
  <div class="flow-grid two" style="margin-bottom:24px">
    <article class="flow-card featured" id="berita-edukasi">
      <span class="flow-index">RUBRIK EDUKASI KI</span>
      <h3>Mengenal Merek, Hak Cipta, Paten, dan Desain Industri</h3>
      <p>Pengantar praktis mengenai bentuk pelindungan hukum Kekayaan Intelektual bagi pelaku usaha serta dokumen awal yang perlu disiapkan sebelum pengajuan.</p>
      <div class="pergub-meta" style="margin:8px 0 4px">
        <span><strong>Klasifikasi:</strong> Merek · Hak Cipta · Paten · Desain Industri</span>
      </div>
      <a class="flow-link" href="/pendaftaran/alur">Alur Permohonan &rarr;</a>
    </article>
    <article class="flow-card" id="berita-agenda">
      <span class="flow-index">AGENDA KEGIATAN</span>
      <h3>Sosialisasi Wilayah &amp; Klinik Konsultasi KI</h3>
      <p>Informasi jadwal sosialisasi di kabupaten/kota se-DIY, bimbingan teknis pengemasan dan merek, serta pendampingan pemberkasan bagi pelaku UKM.</p>
      <div class="pergub-meta" style="margin:8px 0 4px">
        <span><strong>Program:</strong> Sosialisasi Daerah &amp; BIMTEK</span>
      </div>
      <a class="flow-link" href="/informasi/bimtek">Kalender BIMTEK &rarr;</a>
    </article>
  </div>
  <div class="editorial-directory">
    <a class="editorial-dir-item" id="berita-galeri" href="/informasi/galeri">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">01 · ARSIP VISUAL</span>
        <h3>Galeri Foto &amp; Video Kegiatan</h3>
        <p>Dokumentasi kegiatan fasilitasi UKM, pameran produk Co-Branding, dan sosialisasi KI di wilayah DIY.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" id="berita-dokumen" href="/informasi/regulasi">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">02 · PUSTAKA REGULASI</span>
        <h3>Regulasi &amp; Panduan Pengguna</h3>
        <p>Kumpulan peraturan daerah, peraturan nasional Kekayaan Intelektual, serta panduan penggunaan portal JOGJA IP.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" id="berita-faq" href="/informasi/faq">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">03 · TANYA JAWAB</span>
        <h3>Pertanyaan yang Sering Diajukan (FAQ)</h3>
        <p>Penjelasan ringkas mengenai pengajuan tanpa akun, pelacakan kode referensi, dan ketentuan rekomendasi co-branding.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" href="/takon">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">04 · KONSULTASI</span>
        <h3>Tanya Petugas di TAKON</h3>
        <p>Ajukan pertanyaan langsung kepada petugas BPKI DIY apabila membutuhkan arahan spesifik atas karya atau merek Anda.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
  </div>
</section>`,
      };

    case 'informasi/artikel-edukasi':
      return {
        category: 'informasi',
        path: '/informasi/artikel-edukasi',
        mainHtml: `<section class="flow-section shell" id="informasi-artikel-edukasi">
  <div class="flow-heading">
    <span class="section-kicker">Informasi · Artikel Edukasi KI</span>
    <h2 class="section-title">Artikel Edukasi Kekayaan Intelektual.</h2>
    <p class="section-sub">Panduan edukatif mengenai pentingnya pendaftaran Merek, Hak Cipta, dan Paten bagi pelaku UMKM, kreator, serta inovator di Daerah Istimewa Yogyakarta.</p>
  </div>
  <div class="flow-grid three" style="margin-bottom:24px">
    <article class="flow-card featured">
      <span class="flow-index">EDUKASI 01 · MEREK</span>
      <h3>Pentingnya Pendaftaran Merek Dagang bagi UMKM</h3>
      <p>Pendaftaran Merek memberikan hak eksklusif atas nama, logo, dan identitas usaha Anda sehingga terlindungi dari peniruan sekaligus meningkatkan kepercayaan konsumen dan akses kemitraan ritel.</p>
      <a class="flow-link" href="/pendaftaran/hki">Pelajari Fasilitasi Merek &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">EDUKASI 02 · HAK CIPTA</span>
      <h3>Pencatatan Hak Cipta untuk Karya Seni &amp; Literasi</h3>
      <p>Karya batik kontemporer, musik, tari, fotografi, buku, hingga desain grafis memperoleh bukti hukum pencatatan ciptaan yang kuat untuk komersialisasi dan pencegahan pembajakan.</p>
      <a class="flow-link" href="/pendaftaran/hki#fasilitasi-hak-cipta">Pelajari Fasilitasi Hak Cipta &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">EDUKASI 03 · PATEN &amp; DESAIN</span>
      <h3>Melindungi Invensi Teknologi &amp; Desain Produk</h3>
      <p>Paten dan Paten Sederhana melindungi solusi teknologi produksi, sementara Desain Industri melindungi tampilan bentuk dan konfigurasi kemasan produk kreatif Anda.</p>
      <a class="flow-link" href="/pendaftaran/surat-rekomendasi">Lihat Surat Rekomendasi KI &rarr;</a>
    </article>
  </div>
  <div class="editorial-directory">
    <a class="editorial-dir-item" href="/informasi/regulasi">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">01 · REGULASI &amp; PANDUAN</span>
        <h3>Dokumen Regulasi &amp; Panduan Pengguna</h3>
        <p>Akses dasar hukum Kekayaan Intelektual dan panduan penggunaan portal JOGJA IP.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" href="/takon">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">02 · KONSULTASI</span>
        <h3>Tanya Petugas di TAKON</h3>
        <p>Masih ragu menentukan jenis pelindungan KI untuk karya Anda? Tanyakan langsung kepada tim BPKI DIY.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
  </div>
</section>`,
      };

    case 'informasi/pengumuman':
      return {
        category: 'informasi',
        path: '/informasi/pengumuman',
        mainHtml: `<section class="flow-section shell" id="informasi-pengumuman">
  <div class="flow-heading">
    <span class="section-kicker">Informasi · Pengumuman &amp; Agenda</span>
    <h2 class="section-title">Pengumuman dan Agenda Kegiatan.</h2>
    <p class="section-sub">Informasi pengumuman kegiatan terbaru, jadwal sosialisasi Kekayaan Intelektual, serta agenda pendampingan UKM di lima kabupaten/kota se-DIY.</p>
  </div>
  <div class="flow-grid three" style="margin-bottom:24px">
    <article class="flow-card featured">
      <span class="flow-index">PENGUMUMAN 01 · FASILITASI KI</span>
      <h3>Pembukaan Pendampingan &amp; Surat Rekomendasi KI</h3>
      <p>Pelaku UMKM dan kreator berdomisili DIY dapat mengajukan permohonan Surat Rekomendasi KI maupun Fasilitasi Merek &amp; Hak Cipta secara daring tanpa login.</p>
      <a class="flow-link" href="/pendaftaran/surat-rekomendasi">Ajukan Rekomendasi KI &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">PENGUMUMAN 02 · SOSIALISASI &amp; BIMTEK</span>
      <h3>Agenda Sosialisasi &amp; Bimbingan Teknis UKM</h3>
      <p>Pantau jadwal resmi kegiatan sosialisasi, pelatihan branding, dan BIMTEK Kekayaan Intelektual pada halaman Pemberdayaan UMKM.</p>
      <a class="flow-link" href="/informasi/bimtek">Buka Kalender BIMTEK &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">PENGUMUMAN 03 · CO-BRANDING</span>
      <h3>Kurasi &amp; Pendaftaran Jogja Co-Branding</h3>
      <p>Pendaftaran rekomendasi co-branding Jogja Mark, 100% Jogja, dan Jogja Tradition dibuka bagi produk lokal DIY yang memenuhi legalitas usaha.</p>
      <a class="flow-link" href="/pendaftaran/cobranding">Lihat Persyaratan Co-Branding &rarr;</a>
    </article>
  </div>
  <div class="editorial-directory">
    <a class="editorial-dir-item" href="/informasi/berita">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">01 · PUBLIKASI</span>
        <h3>Berita dan Publikasi BPKI DIY</h3>
        <p>Kembali ke halaman ringkasan berita dan publikasi resmi Balai Pengelolaan Kekayaan Intelektual DIY.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
    <a class="editorial-dir-item" href="/informasi/galeri">
      <div class="editorial-dir-copy">
        <span class="editorial-dir-num">02 · DOKUMENTASI</span>
        <h3>Galeri Foto dan Video Kegiatan</h3>
        <p>Lihat dokumentasi kegiatan sosialisasi, BIMTEK, dan pameran fasilitasi UKM BPKI DIY.</p>
      </div>
      <span class="editorial-dir-arrow" aria-hidden="true">&rarr;</span>
    </a>
  </div>
</section>`,
      };

    case 'informasi/bimtek':
      return {
        category: 'pemberdayaan',
        path: '/informasi/bimtek',
        mainHtml: `<section class="flow-section shell" id="bimtek-detail">
  <div class="flow-heading">
    <span class="section-kicker">Pemberdayaan UMKM · BIMTEK &amp; Sosialisasi</span>
    <h2 class="section-title">BIMTEK &amp; Sosialisasi Kekayaan Intelektual.</h2>
    <p class="section-sub">Kalender kegiatan resmi terhubung langsung dengan sistem BPKI DIY, dilengkapi pendaftaran kuota, materi pelatihan, dan seksi Evaluasi Peserta.</p>
  </div>
  <div class="flow-grid three">
    <article class="flow-card" id="bimtek-kalender"><span class="flow-index">KALENDER RESMI</span><h3>Jadwal kegiatan</h3><p>Kalender memuat topik, waktu, lokasi, kuota, dan persyaratan kegiatan yang diumumkan pengelola.</p><div class="flow-state">Jadwal kegiatan akan ditampilkan saat agenda resmi tersedia.</div></article>
    <article class="flow-card featured" id="bimtek-pendaftaran"><span class="flow-index">PENDAFTARAN</span><h3>Daftar kegiatan</h3><p>Pilih sosialisasi atau BIMTEK yang tersedia, tentukan topik, lalu daftarkan peserta selama kuota masih mencukupi.</p><a class="flow-action" href="/takon">Hubungi panitia kegiatan</a></article>
    <article class="flow-card" id="bimtek-topik"><span class="flow-index">TOPIK PELATIHAN</span><h3>Materi pendampingan UKM</h3><p>Topik meliputi Strategi Branding, Manajemen Kekayaan Intelektual, Pendaftaran Merek, Desain Kemasan, dan Legalitas Usaha.</p><a class="flow-action" href="/takon">Tanyakan topik kegiatan</a></article>
  </div>

  <div class="req-section" id="bimtek-evaluasi" style="margin-top:28px">
    <div class="req-header">
      <div>
        <span class="flow-index" style="margin-bottom:4px">EVALUASI PESERTA BIMTEK</span>
        <h3>Kuesioner, Pre-test / Post-test &amp; E-Sertifikat</h3>
      </div>
      <span class="pergub-badge">TAHAP PASCA-PELATIHAN</span>
    </div>
    <div class="flow-grid three">
      <article class="flow-card">
        <span class="flow-index">01 · KUESIONER</span>
        <h3>Kuesioner Evaluasi Kegiatan</h3>
        <p>Peserta memberikan umpan balik terkait materi, narasumber, dan penyelenggaraan BIMTEK sebagai dasar peningkatan kualitas layanan BPKI DIY.</p>
        <div class="flow-state">Tautan kuesioner dibuka otomatis setelah sesi BIMTEK selesai.</div>
      </article>
      <article class="flow-card">
        <span class="flow-index">02 · PRE-TEST &amp; POST-TEST</span>
        <h3>Uji Pemahaman Materi</h3>
        <p>Mengukur peningkatan pemahaman peserta mengenai perlindungan Merek, Hak Cipta, Paten, dan pemanfaatan Co-Branding sebelum dan sesudah pelatihan.</p>
        <div class="flow-state">Nilai ambang kelulusan post-test minimal 70 untuk penerbitan sertifikat.</div>
      </article>
      <article class="flow-card featured">
        <span class="flow-index">03 · E-SERTIFIKAT</span>
        <h3>Informasi &amp; Unduh E-Sertifikat</h3>
        <p>Peserta yang hadir penuh dan menyelesaikan kuesioner serta post-test berhak mengunduh E-Sertifikat resmi dari BPKI Dinas Pariwisata DIY.</p>
        <a class="flow-action" href="/portal">Cek &amp; Unduh di Portal Pemohon</a>
      </article>
    </div>
  </div>
</section>`,
      };

    case 'informasi/galeri':
      return {
        category: 'informasi',
        path: '/informasi/galeri',
        mainHtml: `<section class="flow-section shell" id="informasi-galeri">
  <div class="flow-heading">
    <span class="section-kicker">Informasi · Galeri Foto &amp; Video</span>
    <h2 class="section-title">Dokumentasi Fasilitasi &amp; Pemberdayaan UKM.</h2>
    <p class="section-sub">Rekaman kegiatan bimbingan teknis, sosialisasi Kekayaan Intelektual, pameran produk Co-Branding, serta pendampingan komunitas kreatif di DIY.</p>
  </div>

  <div class="flow-grid three" style="gap:20px">
    <article class="flow-card" style="padding:0;overflow:hidden">
      <img src="/legacy/jogja-ip-hero-umkm.jpg" alt="Pendampingan UKM Ekonomi Kreatif DIY" style="width:100%;height:190px;object-fit:cover;display:block">
      <div style="padding:20px">
        <span class="flow-index">FOTO · FASILITASI UKM</span>
        <h3>Klinik Konsultasi &amp; Pendaftaran Merek UKM</h3>
        <p>Pendampingan langsung penelusuran merek dan kelengkapan dokumen bagi pelaku UMKM kuliner serta kriya di Yogyakarta.</p>
      </div>
    </article>
    <article class="flow-card" style="padding:0;overflow:hidden">
      <img src="/legacy/jogja-ip-hero.webp" alt="Ekosistem Kekayaan Intelektual Yogyakarta" loading="lazy" decoding="async" style="width:100%;height:190px;object-fit:cover;display:block">
      <div style="padding:20px">
        <span class="flow-index">FOTO · SOSIALISASI</span>
        <h3>Sosialisasi Ekosistem KI &amp; Co-Branding DIY</h3>
        <p>Pemaparan manfaat rekomendasi co-branding Jogja Mark, 100% Jogja, dan Jogja Tradition untuk meningkatkan daya saing produk daerah.</p>
      </div>
    </article>
    <article class="flow-card" style="padding:0;overflow:hidden">
      <video controls preload="metadata" poster="/legacy/jogja-ip-hero-umkm.jpg" style="width:100%;height:190px;object-fit:cover;display:block;background:#10204a">
        <source src="/legacy/JOGJA_IP_logo_intro.mp4" type="video/mp4">
      </video>
      <div style="padding:20px">
        <span class="flow-index">VIDEO · PROFIL LAYANAN</span>
        <h3>Video Pengenalan Platform JOGJA IP</h3>
        <p>Gambaran ringkas identitas visual dan kanal layanan digital satu pintu Balai Pengelolaan Kekayaan Intelektual DIY.</p>
      </div>
    </article>
  </div>

  <div class="location-note" style="margin-top:22px">
    <span>Ingin mengikuti agenda pelatihan atau sosialisasi BPKI DIY berikutnya?</span>
    <a class="flow-link" href="/informasi/bimtek">Lihat Jadwal BIMTEK &rarr;</a>
  </div>
</section>`,
      };

    case 'informasi/regulasi':
      return {
        category: 'informasi',
        path: '/informasi/regulasi',
        mainHtml: `<section class="flow-section shell" id="informasi-regulasi">
  <div class="flow-heading">
    <span class="section-kicker">Informasi · Regulasi &amp; User Manual</span>
    <h2 class="section-title">Pusat Unduhan Regulasi &amp; Panduan Pengguna.</h2>
    <p class="section-sub">Akses dokumen peraturan perundang-undangan Kekayaan Intelektual serta User Manual penggunaan layanan digital JOGJA IP.</p>
  </div>

  <div class="flow-grid two" style="gap:20px">
    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">REGULASI DAERAH</span>
        <h3>Pergub DIY No. 75 Tahun 2023</h3>
        <p>Pembentukan, Susunan Organisasi, Tugas, Fungsi, dan Tata Kerja Unit Pelaksana Teknis pada Dinas Pariwisata DIY (BPKI DIY).</p>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="https://jdih.jogjaprov.go.id/" target="_blank" rel="noopener noreferrer">Unduh di JDIH DIY</a>
      </div>
    </article>

    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">REGULASI CO-BRANDING</span>
        <h3>Pergub DIY No. 72 Tahun 2024</h3>
        <p>Pengelolaan dan Pemanfaatan Merek Bersama (<em>Co-Branding</em>) DIY: Jogja Mark, 100% Jogja, dan Jogja Tradition.</p>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="https://jdih.jogjaprov.go.id/" target="_blank" rel="noopener noreferrer">Unduh di JDIH DIY</a>
      </div>
    </article>

    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">REGULASI NASIONAL</span>
        <h3>PP No. 56 Tahun 2022 &amp; UU KI</h3>
        <p>Peraturan Pemerintah tentang Kekayaan Intelektual Komunal (KIK) serta kumpulan UU Hak Cipta, Merek, Paten, Desain Industri, dan Ekraf.</p>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="https://peraturan.bpk.go.id/" target="_blank" rel="noopener noreferrer">Arsip JDIH BPK</a>
      </div>
    </article>

    <article class="pergub-card">
      <div class="pergub-card-copy">
        <span class="pergub-badge">PANDUAN PENGGUNA</span>
        <h3>User Manual Platform JOGJA IP</h3>
        <p>Panduan langkah demi langkah pengajuan HKI, Surat Rekomendasi KI, Co-Branding, pelacakan status berkas, dan konsultasi TAKON.</p>
      </div>
      <div class="pergub-card-actions">
        <a class="btn btn-gold" href="/pendaftaran/alur">Baca Alur Permohonan</a>
        <a class="flow-link" href="/informasi/faq">Lihat FAQ &rarr;</a>
      </div>
    </article>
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
    <details class="faq-item" open><summary>Apakah informasi dan formulir layanan publik bisa digunakan tanpa login?</summary><p>Ya. Semua informasi publik, formulir pendaftaran HKI, pendaftaran Co-Branding, penelusuran status, dan TAKON dapat digunakan langsung tanpa perlu membuat akun atau login.</p></details>
    <details class="faq-item"><summary>Bagaimana cara memantau status pengajuan HKI atau Co-Branding?</summary><p>Simpan kode referensi yang muncul setelah mengirim formulir, lalu masukkan kode tersebut pada menu <a class="link-button" href="/penelusuran">Penelusuran</a> untuk melihat status terbaru, waktu pembaruan, dan catatan petugas.</p></details>
    <details class="faq-item"><summary>Bagaimana cara mengakses data KIK dan peta sebaran wilayah DIY?</summary><p>Anda dapat menjelajahi katalog KIK di halaman <a class="link-button" href="/data/kik">Informasi &amp; Peta KIK</a> atau melihat sebaran HKI dan Co-Branding per kabupaten/kota di <a class="link-button" href="/data/peta-sebaran">Peta Sebaran</a>.</p></details>
    <details class="faq-item"><summary>Apa perbedaan Jogja Mark, 100% Jogja, dan Jogja Tradition?</summary><p>Ketiganya merupakan identitas dalam program Jogja Co-Branding DIY. Penjelasan lengkap dan formulir pengajuan rekomendasi co-branding tersedia di halaman <a class="link-button" href="/pendaftaran/cobranding">Pendaftaran Co-Branding</a>.</p></details>
    <details class="faq-item"><summary>Ke mana saya dapat berkonsultasi jika masih memiliki pertanyaan?</summary><p>Silakan kirim pertanyaan melalui formulir publik <a class="link-button" href="/takon">TAKON</a> dan petugas BPKI DIY akan menindaklanjuti pesan Anda.</p></details>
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
    <h2 class="section-title">Produk dan usaha penerima rekomendasi co-branding Jogja Co-Branding.</h2>
    <p class="section-sub">Data program, produk, dan pelaku usaha penerima rekomendasi co-branding ditampilkan setelah disetujui pengelola untuk publikasi.</p>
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
  <div class="flow-grid four" style="margin-bottom:26px">
    <article class="flow-card" id="kik-ebt"><span class="flow-index">01 · EBT</span><h3>Ekspresi Budaya Tradisional</h3><p>Inventarisasi ekspresi budaya seperti tarian, upacara adat, batik tradisional, dan seni pertunjukan khas Yogyakarta.</p><a class="flow-link" href="/data/peta-sebaran">Lihat di Peta Sebaran &rarr;</a></article>
    <article class="flow-card" id="kik-pt"><span class="flow-index">02 · PT</span><h3>Pengetahuan Tradisional</h3><p>Pendataan pengetahuan tradisional, termasuk kuliner khas, jamu, kerajinan, dan kearifan lokal masyarakat DIY.</p><a class="flow-link" href="/data/peta-sebaran">Lihat di Peta Sebaran &rarr;</a></article>
    <article class="flow-card" id="kik-sdg"><span class="flow-index">03 · SDG</span><h3>Sumber Daya Genetik</h3><p>Pendataan sumber daya genetik asli wilayah Daerah Istimewa Yogyakarta untuk pelindungan defensif dan pelestarian.</p><a class="flow-link" href="/data/peta-sebaran">Lihat di Peta Sebaran &rarr;</a></article>
    <article class="flow-card" id="kik-indikasi-asal"><span class="flow-index">04 · INDIKASI GEOGRAFIS (IG)</span><h3>Inventarisasi Indikasi Geografis (IG)</h3><p>Pendataan potensi dan produk Indikasi Geografis serta Indikasi Asal khas kabupaten/kota di Daerah Istimewa Yogyakarta.</p><a class="flow-link" href="/data/potensi-ig">Lihat Inventarisasi IG &rarr;</a></article>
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
          <option value="indikasi-asal">Indikasi Asal</option>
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

  <div class="req-section" id="pendaftaran-kik" style="margin-top:28px">
    <div class="req-header">
      <div>
        <span class="flow-index" style="margin-bottom:4px">FITUR USULAN · PENDAFTARAN KIK</span>
        <h3>Pendaftaran &amp; Pencatatan Kekayaan Intelektual Komunal (KIK)</h3>
      </div>
      <a class="flow-link" href="/pendaftaran/konsultasi-ki">Jadwalkan Pendampingan KIK &rarr;</a>
    </div>
    <div class="flow-grid two">
      <article class="flow-card">
        <span class="flow-index">01 · SYARAT PENGUSULAN KIK</span>
        <h4>Dokumen Pendukung Pencatatan</h4>
        <p>Komunitas adat, pelaku budaya, kelompok masyarakat, atau pemerintah daerah di DIY dapat mengusulkan pencatatan EBT, PT, SDG, dan Indikasi Asal dengan menyiapkan deskripsi objek KIK, asal wilayah, dokumentasi foto/video, serta identitas komunitas pengampu.</p>
      </article>
      <article class="flow-card featured">
        <span class="flow-index">02 · KANAL PENDAFTARAN</span>
        <h4>Ajukan Usulan Pencatatan ke BPKI DIY</h4>
        <p>Sampaikan usulan objek KIK untuk diverifikasi dan didampingi menuju pencatatan resmi pusat data KIK Nasional bersama tim Seksi Layanan KI BPKI Dinas Pariwisata DIY.</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:12px">
          <a class="flow-action" href="/takon">Kirim Usulan KIK via TAKON</a>
          <a class="flow-link" href="/data/potensi-ig">Lihat Inventarisasi IG &rarr;</a>
        </div>
      </article>
    </div>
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
    <span class="section-kicker">Layanan Fasilitasi · Merek Dagang &amp; Hak Cipta</span>
    <h2 class="section-title">Fasilitasi Pendaftaran Merek Dagang &amp; Hak Cipta.</h2>
    <p class="section-sub">Layanan fasilitasi pendaftaran HKI bagi pelaku usaha lokal, kreator seni, dan penulis literasi di DIY. Untuk permohonan Surat Rekomendasi KI, gunakan halaman <a href="/pendaftaran/surat-rekomendasi">Surat Rekomendasi KI</a>.</p>
  </div>

  <div class="flow-grid two" style="margin-bottom:24px" id="fasilitasi-merek">
    <article class="flow-card featured">
      <span class="flow-index">FASILITASI MEREK DAGANG · APBD / DANA KEISTIMEWAAN DIY</span>
      <h3>Fasilitasi APBD / Dana Keistimewaan DIY</h3>
      <p>Dukungan fasilitasi pendaftaran Merek Dagang bagi pelaku usaha lokal berdomisili DIY yang didanai melalui APBD / Dana Keistimewaan DIY sesuai kuota program tahun berjalan.</p>
    </article>
    <article class="flow-card">
      <span class="flow-index">FASILITASI MEREK DAGANG · APBN / KEMENTERIAN</span>
      <h3>Fasilitasi APBN / Kementerian</h3>
      <p>Pendampingan akses program fasilitasi pendaftaran Merek Dagang dari DJKI Kemenkumham dan kementerian teknis terkait bagi pelaku UMKM ekonomi kreatif DIY.</p>
    </article>
  </div>

  <div class="flow-grid two" style="margin-bottom:24px" id="fasilitasi-hak-cipta">
    <article class="flow-card featured">
      <span class="flow-index">FASILITASI HAK CIPTA · KARYA SENI &amp; LITERASI</span>
      <h3>Fasilitasi Pendaftaran Hak Cipta</h3>
      <p>Pendampingan pencatatan Hak Cipta untuk karya seni (batik, musik, tari, fotografi, kriya, desain grafis) dan karya literasi (buku, modul, naskah budaya, program komputer) milik kreator DIY.</p>
      <a class="flow-link" href="#formHki">Ajukan Fasilitasi Hak Cipta &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">PENDAMPINGAN TAMBAHAN</span>
      <h3>Konsultasi KI &amp; Penelusuran Database KI</h3>
      <p>Bimbingan klasifikasi kelas barang/jasa serta pengecekan awal kemiripan merek pada pangkalan data KI sebelum pengajuan fasilitasi.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px">
        <a class="flow-link" href="/pendaftaran/konsultasi-ki">Konsultasi KI &rarr;</a>
        <a class="flow-link" href="/data/hki">Penelusuran Database KI &rarr;</a>
      </div>
    </article>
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
          <li>Surat Pernyataan kepemilikan karya / merek bermeterai.</li>
          <li>Softcopy Etiket / Contoh / Logo merek, Foto produk &amp; kemasan, atau Dokumen KI.</li>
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
      <label class="field"><span>NIK (Sesuai KTP DIY) *</span><input name="nik" required pattern="[0-9]{16}" maxlength="16" placeholder="16 digit NIK sesuai KTP DIY"><small>Wajib diisi (16 digit NIK pemohon berdomisili DIY).</small></label>
      <label class="field"><span>Nama usaha atau instansi (Opsional)</span><input name="organization" placeholder="Nama usaha / instansi jika ada"></label>
      <label class="field"><span>Nomor Induk Berusaha / NIB (Opsional bagi perorangan non-usaha)</span><input name="nib" placeholder="Nomor NIB Berbasis Risiko (OSS)"><small>Wajib diisi bagi pelaku usaha / badan hukum; opsional bagi pemohon perorangan non-usaha.</small></label>
      <label class="field"><span>Email *</span><input name="email" type="email" required></label>
      <label class="field"><span>Nomor telepon / WhatsApp *</span><input name="phone" type="tel" required></label>
      <label class="field"><span>Kabupaten / kota *</span><select name="region" required><option value="">Pilih wilayah</option><option>Kota Yogyakarta</option><option>Kabupaten Sleman</option><option>Kabupaten Bantul</option><option>Kabupaten Kulon Progo</option><option>Kabupaten Gunungkidul</option></select></label>
      <label class="field"><span>Jenis KI *</span><select name="kind" required><option value="">Pilih jenis KI</option><option>Merek</option><option>Hak Cipta</option><option>Paten</option><option>Desain Industri</option><option>Indikasi Geografis</option><option>Lainnya</option></select></label>
      <label class="field full"><span>Alamat *</span><textarea name="address" rows="2" required></textarea></label>
      <label class="field"><span>Judul atau nama karya *</span><input name="title" required></label>
      <label class="field full"><span>Deskripsi karya *</span><textarea name="description" rows="3" required></textarea></label>
      <label class="field full"><span>Dokumen pendukung (KTP, NIB, Surat Pernyataan, Etiket/Logo, Foto Produk)</span><input name="documents[]" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple><small>Format PDF/JPG/JPEG/PNG; maksimal 5 MB per file. Unggah KTP, NIB, Surat Pernyataan bermeterai, dan contoh karya/merek.</small></label>
      <label class="consent full"><input type="checkbox" name="consent" required><span>Saya menyetujui penggunaan data untuk memproses permohonan ini.</span></label>
    </div>
    <button class="btn btn-gold" type="submit">Kirim pengajuan HKI</button>
  </form>
</section>`,
      };

    case 'pendaftaran/cobranding':
      return {
        category: 'cobranding',
        path: '/pendaftaran/cobranding',
        mainHtml: `<section class="flow-section shell" id="pendaftaran-cobrand">
  <div class="flow-heading">
    <span class="section-kicker">Pendaftaran · Jogja Co-Branding</span>
    <h2 class="section-title">Daftarkan produk dan usaha Anda.</h2>
    <p class="section-sub">Program Co-Branding: Jogja Mark, 100% Jogja, dan Jogja Tradition. Klik logo untuk melihat penjelasan program sebelum mengisi formulir.</p>
  </div>
  <div class="cobrand-logo-grid" aria-label="Identitas program Jogja Co-Branding">
    <article class="cobrand-logo-card"><button class="cobrand-logo-button" type="button" aria-expanded="false" aria-controls="desc-jogja-mark"><img src="/legacy/logo-jogja-mark.png" alt="Logo Jogja Mark"><span>Lihat keterangan Jogja Mark</span></button><div class="cobrand-logo-description" id="desc-jogja-mark" hidden><h3>Jogja Mark</h3><p>Jogja Mark adalah tanda dan/atau ciri produk Daerah Istimewa Yogyakarta yang terdiri dari bentuk segitiga dan kata &ldquo;Jogjamark&rdquo;.</p></div></article>
    <article class="cobrand-logo-card"><button class="cobrand-logo-button" type="button" aria-expanded="false" aria-controls="desc-100-jogja"><img src="/legacy/logo-100-jogja.png" alt="Logo 100% Jogja"><span>Lihat keterangan 100% Jogja</span></button><div class="cobrand-logo-description" id="desc-100-jogja" hidden><h3>100% Jogja</h3><p>100% Jogja adalah tanda yang menunjukkan identitas dan/atau produk Daerah Istimewa Yogyakarta, terdiri dari bentuk lingkaran dan kata &ldquo;100% Jogja&rdquo;.</p></div></article>
    <article class="cobrand-logo-card"><button class="cobrand-logo-button" type="button" aria-expanded="false" aria-controls="desc-jogja-tradition"><img src="/legacy/logo-jogja-tradition.png" alt="Logo Jogja Tradition"><span>Lihat keterangan Jogja Tradition</span></button><div class="cobrand-logo-description" id="desc-jogja-tradition" hidden><h3>Jogja Tradition</h3><p>Jogja Tradition adalah tanda yang menunjukkan identitas dan ciri pengetahuan tradisional dan/atau ekspresi budaya tradisional khas Daerah Istimewa Yogyakarta, terdiri dari bentuk gunungan wayang dan kata &ldquo;Jogjatradition&rdquo;.</p></div></article>
  </div>

  <div class="flow-grid two" style="margin-bottom:22px">
    <article class="flow-card">
      <span class="flow-index">KEWAJIBAN PASCA-REKOMENDASI CO-BRANDING</span>
      <h3>Pelaporan UKM Berkala (Periode 1 Tahun &amp; 3 Tahun)</h3>
      <p>Penerima rekomendasi co-branding Jogja Co-Branding wajib menyampaikan laporan perkembangan usaha, omzet, serta foto implementasi logo pada kemasan secara berkala pada <strong>periode 1 tahun</strong> dan <strong>periode 3 tahun</strong> melalui Portal Pemohon maupun kontak resmi BPKI DIY.</p>
      <a class="flow-link" href="/portal">Kelola Laporan di Portal Pemohon &rarr;</a>
    </article>
    <article class="flow-card featured">
      <span class="flow-index">PENGINGAT WHATSAPP OTOMATIS · MASA BERLAKU 3 TAHUN</span>
      <h3>Masa Berlaku 3 Tahun &amp; Pengingat WA Otomatis</h3>
      <p>Rekomendasi co-branding berlaku selama <strong>3 (tiga) tahun</strong>. Sistem menjadwalkan pengingat otomatis ke nomor WhatsApp pemohon pada <strong>periode 1 tahun</strong>, <strong>1 bulan sebelum masa berlaku berakhir (H-1 Bulan)</strong>, dan <strong>periode 3 tahun</strong>.</p>
      <a class="flow-link" href="/portal">Lihat Jadwal Pengingat di Portal &rarr;</a>
    </article>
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
          <li>Mengirimkan foto implementasi Co-Branding pada kemasan ke nomor WA <strong>0897-3666-886</strong> (BPKI), paling lambat 1 bulan setelah Surat Rekomendasi Co-Branding dibuat.</li>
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
          <li>Mengirimkan foto implementasi Co-Branding pada kemasan ke nomor WA <strong>0897-3666-886</strong> (BPKI), paling lambat 1 bulan setelah Surat Rekomendasi Co-Branding dibuat.</li>
        </ol>
        <div class="req-note"><strong>Catatan:</strong> Untuk poin 3–7 dijadikan 1 file PDF.</div>
      </article>
    </div>
  </div>

  <form class="public-form" id="formCobrand">
    <div class="form-grid">
      <label class="field"><span>Nama pemohon *</span><input name="applicant" required></label>
      <label class="field"><span>Nama usaha *</span><input name="organization" required></label>
      <label class="field"><span>Nomor Induk Berusaha (NIB) *</span><input name="nib" required placeholder="Nomor NIB Berbasis Risiko (OSS)"><small>Wajib diisi sesuai persyaratan NIB Berbasis Risiko bagi pemohon perorangan maupun badan hukum.</small></label>
      <label class="field"><span>Email *</span><input name="email" type="email" required></label>
      <label class="field"><span>Nomor WhatsApp (Wajib untuk Pengingat 3 Tahun) *</span><input name="phone" type="tel" placeholder="Contoh: 081234567890" required><small>Nomor WA aktif untuk pengingat otomatis masa berlaku 3 tahun (periode 1 tahun, H-1 bulan sebelum berakhir, dan periode 3 tahun).</small></label>
      <label class="field"><span>Wilayah usaha *</span><select name="region" required><option value="">Pilih wilayah</option><option>Kota Yogyakarta</option><option>Kabupaten Sleman</option><option>Kabupaten Bantul</option><option>Kabupaten Kulon Progo</option><option>Kabupaten Gunungkidul</option></select></label>
      <label class="field"><span>Program Co-Branding *</span><select name="program" required><option value="">Pilih program</option><option>Jogja Mark</option><option>100% Jogja</option><option>Jogja Tradition</option></select></label>
      <label class="field full"><span>Alamat usaha *</span><textarea name="address" rows="2" required></textarea></label>
      <label class="field"><span>Nama produk *</span><input name="title" required></label>
      <label class="field"><span>Kategori produk *</span><input name="category" required></label>
      <label class="field full"><span>Informasi legalitas usaha *</span><textarea name="legal" rows="2" placeholder="Contoh: NIB, nomor izin, bentuk badan usaha" required></textarea></label>
      <label class="field full"><span>Dokumen pendukung (KTP, NIB, Surat Pernyataan, Foto Produk &amp; Kemasan, Legalitas)</span><input name="documents[]" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple><small>Format PDF/JPG/JPEG/PNG; maksimal 5 MB per file. Unggah KTP, NIB, Surat Pernyataan bermeterai, foto produk/kemasan, dan sertifikasi produk.</small></label>
      <label class="consent full"><input type="checkbox" name="wa_reminder_consent" required><span>Saya bersedia menerima pengingat otomatis via WhatsApp terkait masa berlaku rekomendasi co-branding 3 tahun (periode 1 tahun, 1 bulan sebelum berakhir, dan periode 3 tahun).</span></label>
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
    <span class="section-kicker">Layanan · Rekomendasi KI</span>
    <h2 class="section-title">Permohonan Surat Rekomendasi Kekayaan Intelektual.</h2>
    <p class="section-sub">Layanan penerbitan surat rekomendasi Kekayaan Intelektual bagi pelaku UMK, kreator, dan lembaga di DIY untuk memperoleh insentif tarif atau akses program fasilitasi pemerintah.</p>
  </div>

  <div class="flow-grid four" style="margin-bottom:24px">
    <article class="flow-card featured">
      <span class="flow-index">JENIS 01</span>
      <h3>Rekomendasi Merek</h3>
      <p>Untuk pelaku UMK dan produsen lokal yang mengajukan pendaftaran merek dagang atau merek jasa guna melindungi identitas usaha.</p>
      <a class="flow-link" href="#formRekomendasi">Ajukan Rekomendasi Merek &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">JENIS 02</span>
      <h3>Rekomendasi Paten / Paten Sederhana</h3>
      <p>Untuk inventor, peneliti, maupun pelaku industri di DIY yang mengajukan pelindungan invensi teknologi atau produk baru.</p>
      <a class="flow-link" href="#formRekomendasi">Ajukan Rekomendasi Paten &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">JENIS 03</span>
      <h3>Rekomendasi Desain Industri</h3>
      <p>Untuk kreator produk kriya, kemasan, furnitur, dan manufaktur kreatif yang melindungi tampilan bentuk atau konfigurasi produk.</p>
      <a class="flow-link" href="#formRekomendasi">Ajukan Rekomendasi Desain &rarr;</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">JENIS 04</span>
      <h3>Rekomendasi Rahasia Dagang</h3>
      <p>Untuk pelaku usaha yang memiliki formula, resep, metode produksi, atau informasi bisnis bernilai ekonomi yang dijaga kerahasiaannya.</p>
      <a class="flow-link" href="#formRekomendasi">Ajukan Rekomendasi Rahasia Dagang &rarr;</a>
    </article>
  </div>

  <div class="flow-grid three">
    <article class="flow-card featured" id="layanan-rekomendasi">
      <span class="flow-index">01 · PROSEDUR</span>
      <h3>Alur Pengajuan Rekomendasi</h3>
      <ol>
        <li>Siapkan identitas pemohon (KTP/NIK DIY), legalitas usaha (NIB/surat UMK), dan uraian/visual objek KI.</li>
        <li>Isi <strong>Form Pengajuan Rekomendasi KI</strong> di bawah ini tanpa perlu login.</li>
        <li>Petugas BPKI DIY memverifikasi berkas dan menerbitkan surat rekomendasi.</li>
      </ol>
      <a class="flow-action" href="#formRekomendasi">Isi Form Rekomendasi KI</a>
    </article>
    <article class="flow-card">
      <span class="flow-index">02 · PERSYARATAN</span>
      <h3>Dokumen yang Dibutuhkan</h3>
      <ul>
        <li>KTP pemohon berdomisili di DIY</li>
        <li>NIB atau Surat Keterangan Usaha Mikro/Kecil</li>
        <li>Etiket merek, deskripsi invensi, atau visual objek KI</li>
        <li>Surat pernyataan kepemilikan karya/merek</li>
      </ul>
    </article>
    <article class="flow-card flow-process">
      <span class="flow-index">03 · PEMANTAUAN REAL-TIME</span>
      <h3>Lacak Status &amp; Konsultasi</h3>
      <p>Pantau perkembangan verifikasi surat rekomendasi secara real-time menggunakan kode referensi atau konsultasikan kendala Anda melalui TAKON.</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px">
        <a class="flow-action" href="/penelusuran">Lacak status real-time</a>
        <a class="flow-link" href="/takon">Tanya via TAKON &rarr;</a>
      </div>
    </article>
  </div>

  <div class="req-section" style="margin-top:28px">
    <div class="req-header">
      <div>
        <span class="flow-index" style="margin-bottom:4px">FORMULIR RESMI · SURAT REKOMENDASI KI</span>
        <h3>Form Pengajuan Rekomendasi Kekayaan Intelektual</h3>
      </div>
    </div>
    <form class="public-form" id="formRekomendasi">
      <div class="form-grid">
        <label class="field"><span>Nama pemohon *</span><input name="applicant" required></label>
        <label class="field"><span>Nama usaha / instansi *</span><input name="organization" required></label>
        <label class="field"><span>Nomor Induk Berusaha (NIB) / UMK *</span><input name="nib" required placeholder="Nomor NIB atau Keterangan UMK"></label>
        <label class="field"><span>Email *</span><input name="email" type="email" required></label>
        <label class="field"><span>Nomor WhatsApp *</span><input name="phone" type="tel" placeholder="Contoh: 081234567890" required></label>
        <label class="field"><span>Kabupaten / kota *</span><select name="region" required><option value="">Pilih wilayah</option><option>Kota Yogyakarta</option><option>Kabupaten Sleman</option><option>Kabupaten Bantul</option><option>Kabupaten Kulon Progo</option><option>Kabupaten Gunungkidul</option></select></label>
        <label class="field"><span>Jenis Rekomendasi KI *</span><select name="category" required><option value="">Pilih jenis rekomendasi</option><option>Rekomendasi Merek</option><option>Rekomendasi Paten / Paten Sederhana</option><option>Rekomendasi Desain Industri</option><option>Rekomendasi Rahasia Dagang</option></select></label>
        <label class="field"><span>Nama merek / judul objek KI *</span><input name="title" required></label>
        <label class="field full"><span>Uraian singkat objek KI &amp; tujuan surat rekomendasi *</span><textarea name="description" rows="3" required></textarea></label>
        <label class="field full"><span>Dokumen persyaratan (KTP DIY, NIB/UMK, Etiket/Visual Objek KI, Surat Pernyataan)</span><input name="documents[]" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple><small>Format PDF/JPG/JPEG/PNG; maksimal 5 MB per file.</small></label>
        <label class="consent full"><input type="checkbox" name="consent" required><span>Saya menyatakan data dan dokumen permohonan Surat Rekomendasi KI yang disampaikan adalah benar.</span></label>
      </div>
      <button class="btn btn-gold" type="submit">Kirim Pengajuan Rekomendasi KI</button>
    </form>
  </div>
</section>`,
      };

    case 'pendaftaran/alur':
      return {
        category: 'pendaftaran',
        path: '/pendaftaran/alur',
        mainHtml: `<section class="flow-section shell" id="pendaftaran-alur">
  <div class="flow-heading">
    <span class="section-kicker">Layanan · Alur Tahapan Permohonan</span>
    <h2 class="section-title">5 Tahap Permohonan &amp; Dokumen Wajib.</h2>
    <p class="section-sub">Panduan lengkap alur pengajuan layanan Rekomendasi KI, Fasilitasi HKI, dan Jogja Co-Branding di BPKI DIY.</p>
  </div>

  <div class="editorial-strip five" style="margin-bottom:26px">
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">TAHAP 01</span>
      <h3>Pemilihan Kanal</h3>
      <p>Pemohon memilih jenis layanan pada portal JOGJA IP: Rekomendasi KI, Fasilitasi HKI, atau rekomendasi co-branding.</p>
    </article>
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">TAHAP 02</span>
      <h3>Penelusuran Awal</h3>
      <p>Pemeriksaan kesesuaian domisili DIY, klasifikasi objek KI, serta pengecekan kemiripan pada pangkalan data KI.</p>
    </article>
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">TAHAP 03</span>
      <h3>Pengajuan Berkas</h3>
      <p>Pengisian formulir permohonan daring dan pengunggahan dokumen persyaratan dalam format PDF, JPG, atau PNG.</p>
    </article>
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">TAHAP 04</span>
      <h3>Verifikasi Petugas</h3>
      <p>Pemeriksaan kelengkapan administrasi dan substansi berkas; perkembangan dapat dipantau melalui kode referensi.</p>
    </article>
    <article class="editorial-strip-step">
      <span class="editorial-strip-num">TAHAP 05</span>
      <h3>Penerbitan Dokumen</h3>
      <p>Penerbitan Surat Rekomendasi KI, fasilitasi pendaftaran DJKI, atau persetujuan hak penggunaan logo Co-Branding.</p>
    </article>
  </div>

  <div class="req-section">
    <div class="req-header">
      <div>
        <span class="flow-index" style="margin-bottom:4px">KELENGKAPAN BERKAS</span>
        <h3>3 Kelompok Dokumen Wajib</h3>
      </div>
      <a class="flow-link" href="/penelusuran">Lacak Status Permohonan &rarr;</a>
    </div>
    <div class="flow-grid three">
      <article class="req-card">
        <span class="req-badge">KELOMPOK 01</span>
        <h4>Identitas Pemohon &amp; Surat Pernyataan</h4>
        <ul class="req-list">
          <li>Scan KTP elektronik (NIK 16 digit) pemohon atau Direktur Utama berdomisili di wilayah DIY.</li>
          <li><strong>Surat Pernyataan bermeterai</strong> (kepemilikan karya/merek atau pernyataan Co-Branding) dengan meterai 10.000 sebanyak 1 lembar.</li>
          <li>Surat permohonan pengajuan (khusus Co-Branding, disiapkan/diprint oleh BPKI Dispar DIY).</li>
        </ul>
      </article>
      <article class="req-card">
        <span class="req-badge req-badge-navy">KELOMPOK 02</span>
        <h4>Legalitas Usaha (NIB) &amp; Legalitas Produk</h4>
        <ul class="req-list">
          <li>Scan Izin Usaha <strong>NIB Berbasis Risiko</strong> (PDF lengkap) atau surat keterangan UMK.</li>
          <li>Legalitas/sertifikasi produk pendukung (BPOM / Halal / PIRT / SNI / SVLK) untuk pengajuan Co-Branding.</li>
          <li>Akta Pendirian/Perubahan, SK Menkum, dan NPWP Badan Hukum (khusus pemohon berbadan hukum, digabung dalam 1 file PDF).</li>
        </ul>
      </article>
      <article class="req-card">
        <span class="req-badge">KELOMPOK 03</span>
        <h4>Etiket / Logo, Foto Produk &amp; Dokumen KI</h4>
        <ul class="req-list">
          <li>Softcopy etiket/contoh/logo merek beresolusi jelas atau dokumen uraian karya/invensi KI.</li>
          <li>Foto produk &amp; kemasan usaha (serta surat rekomendasi Dinas Kebudayaan DIY khusus program <em>Jogja Tradition</em>).</li>
          <li>Format unggahan daring: PDF, JPG, JPEG, atau PNG (maksimal 5 MB per file).</li>
        </ul>
      </article>
    </div>
  </div>

  <div class="location-note" style="margin-top:20px">
    <span>Siap mengajukan permohonan Anda sekarang?</span>
    <div style="display:flex;flex-wrap:wrap;gap:10px">
      <a class="btn btn-gold" href="/pendaftaran/hki">Ajukan Layanan HKI</a>
      <a class="flow-action" href="/pendaftaran/cobranding">Ajukan Co-Branding</a>
    </div>
  </div>
</section>`,
      };

    case 'data/potensi-ig':
      return {
        category: 'data',
        path: '/data/potensi-ig',
        mainHtml: `<section class="flow-section shell" id="data-potensi-ig">
  <div class="flow-heading">
    <span class="section-kicker">Data · Potensi Inventaris IG</span>
    <h2 class="section-title">Potensi Inventaris Data Indikasi Geografis (IG) DIY.</h2>
    <p class="section-sub">Inventarisasi komoditas dan produk khas Daerah Istimewa Yogyakarta yang terdaftar maupun berpotensi didaftarkan sebagai Indikasi Geografis berdasarkan faktor lingkungan geografis dan kearifan lokal.</p>
  </div>
  <div class="flow-grid three">
    <article class="flow-card featured">
      <span class="flow-index">TERDAFTAR IG · KABUPATEN BANTUL</span>
      <h3>Batik Nitik Yogyakarta</h3>
      <p>Batik tulis tradisional khas Kembangsongo/Trimulyo dengan teknik canting cecekan berbentuk titik geometris halus warisan budaya Keraton Yogyakarta.</p>
      <div class="pergub-meta"><span><strong>Kategori:</strong> Kerajinan / Wastra</span><span><strong>Pengelola:</strong> MPIG Batik Nitik Yogyakarta</span></div>
    </article>
    <article class="flow-card featured">
      <span class="flow-index">TERDAFTAR IG · KABUPATEN SLEMAN</span>
      <h3>Salak Pondoh Sleman Jogja</h3>
      <p>Salak unggulan lereng Gunung Merapi (Turi, Tempel, Pakem) dengan cita rasa manis renyah serta aroma khas tanah vulkanik.</p>
      <div class="pergub-meta"><span><strong>Kategori:</strong> Pertanian</span><span><strong>Pengelola:</strong> MPIG Salak Pondoh Sleman</span></div>
    </article>
    <article class="flow-card">
      <span class="flow-index">POTENSI IG · KABUPATEN SLEMAN</span>
      <h3>Kopi Robusta &amp; Arabika Lereng Merapi</h3>
      <p>Biji kopi yang tumbuh di tanah abu vulkanik Merapi dengan karakter rasa earthy, manis karamel, dan keasaman seimbang.</p>
      <div class="pergub-meta"><span><strong>Kategori:</strong> Perkebunan</span><span><strong>Kelompok:</strong> Petani Kopi Merapi Cangkringan</span></div>
    </article>
    <article class="flow-card">
      <span class="flow-index">POTENSI IG · KABUPATEN KULON PROGO</span>
      <h3>Gula Kelapa Kristal Menoreh</h3>
      <p>Gula semut organik dari nira kelapa kawasan Perbukitan Menoreh dengan aroma karamel alami dan daya simpan tinggi.</p>
      <div class="pergub-meta"><span><strong>Kategori:</strong> Olahan Pangan</span><span><strong>Kelompok:</strong> Koperasi Petani Nira Menoreh</span></div>
    </article>
    <article class="flow-card">
      <span class="flow-index">POTENSI IG · KABUPATEN GUNUNGKIDUL</span>
      <h3>Kakao Fermentasi Nglanggeran</h3>
      <p>Biji kakao fermentasi kawasan Geopark Gunung Api Purba Nglanggeran dengan profil rasa cokelat kuat dan sentuhan buah.</p>
      <div class="pergub-meta"><span><strong>Kategori:</strong> Perkebunan</span><span><strong>Kelompok:</strong> Petani Kakao Nglanggeran</span></div>
    </article>
    <article class="flow-card">
      <span class="flow-index">POTENSI IG · KOTA YOGYAKARTA</span>
      <h3>Kerajinan Perak Tradisional Kotagede</h3>
      <p>Kriya perak teknik filigree dan tatahan halus khas kawasan cagar budaya Kotagede yang diwariskan lintas generasi.</p>
      <div class="pergub-meta"><span><strong>Kategori:</strong> Kerajinan</span><span><strong>Kelompok:</strong> Paguyuban Perajin Perak Kotagede</span></div>
    </article>
  </div>
  <div class="location-note" style="margin-top:22px">
    <span>Ingin mengajukan inventarisasi atau pendampingan dokumen deskripsi Indikasi Geografis (IG)?</span>
    <a class="flow-link" href="/pendaftaran/konsultasi-ki">Jadwalkan Konsultasi KI Umum &rarr;</a>
  </div>
</section>`,
      };

    case 'pendaftaran/konsultasi-ki':
      return {
        category: 'pendaftaran',
        path: '/pendaftaran/konsultasi-ki',
        mainHtml: `<section class="flow-section shell" id="konsultasi-ki-umum">
  <div class="flow-heading">
    <span class="section-kicker">Layanan · Konsultasi KI Umum</span>
    <h2 class="section-title">Layanan Konsultasi Kekayaan Intelektual (Umum).</h2>
    <p class="section-sub">Layanan pendampingan mendalam dan konsultasi terjadwal (tatap muka di kantor BPKI DIY maupun daring) — terpisah dari kanal tanya cepat TAKON.</p>
  </div>
  <div class="flow-grid three">
    <article class="flow-card featured">
      <span class="flow-index">01 · MEREK &amp; DESAIN</span>
      <h3>Penelusuran Awal Merek &amp; Desain Industri</h3>
      <p>Pemeriksaan kemiripan nama merek pada kelas barang/jasa DJKI serta kelayakan kebaruan desain kemasan atau produk UMKM.</p>
    </article>
    <article class="flow-card">
      <span class="flow-index">02 · HAK CIPTA &amp; PATEN</span>
      <h3>Pendampingan Hak Cipta &amp; Paten Sederhana</h3>
      <p>Arahan penyusunan deskripsi paten sederhana, pencatatan ciptaan buku, motif batik, perangkat lunak, dan karya seni.</p>
    </article>
    <article class="flow-card">
      <span class="flow-index">03 · KIK, IG &amp; CO-BRANDING</span>
      <h3>KIK, Potensi IG &amp; Jogja Co-Branding</h3>
      <p>Pendampingan inventarisasi KIK, penyusunan dokumen deskripsi IG, serta evaluasi kesiapan pengajuan rekomendasi co-branding.</p>
    </article>
  </div>
  <article class="pergub-card" style="margin-top:24px">
    <div class="pergub-card-copy">
      <span class="pergub-badge">JADWAL &amp; LOKASI KLINIK KI</span>
      <h3>Kantor BPKI Dinas Pariwisata DIY — Jl. HOS Cokroaminoto No. 221, Tegalrejo, Kec. Tegalrejo, Kota Yogyakarta, DIY 55244</h3>
      <p>Senin–Kamis 08.00–14.00 WIB; Jumat 08.00–11.00 WIB. Seluruh layanan Konsultasi KI Umum tidak dipungut biaya (gratis).</p>
      <div class="pergub-meta"><span><strong>WhatsApp Resmi:</strong> 0897-3666-886</span><span><strong>Kanal Tanya Cepat:</strong> TAKON (terpisah)</span></div>
    </div>
    <div class="pergub-card-actions">
      <a class="btn btn-gold" href="https://wa.me/628973666886?text=Halo%20BPKI%20DIY%2C%20saya%20ingin%20menjadwalkan%20Konsultasi%20KI%20Umum." target="_blank" rel="noopener noreferrer">Jadwalkan via WhatsApp</a>
      <a class="flow-link" href="/takon">Atau kirim pertanyaan singkat di TAKON &rarr;</a>
    </div>
  </article>
</section>`,
      };
  }
}
