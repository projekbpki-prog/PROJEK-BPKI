import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  getSubpageMainHtml,
  renderNavbarHtml,
  type NavCategory,
  type SubpageKey,
} from './subpages';

const pageNames = [
  'index',
  'profil',
  'informasi',
  'data',
  'pendaftaran',
  'penelusuran',
  'ruang-takon',
] as const;
export type LegacyPageName = (typeof pageNames)[number];

const legacyPageCategory: Record<LegacyPageName, { category: NavCategory; path: string }> = {
  index: { category: 'beranda', path: '/' },
  profil: { category: 'profil', path: '/profil/tentang' },
  informasi: { category: 'informasi', path: '/informasi/berita' },
  data: { category: 'data', path: '/data/hki' },
  pendaftaran: { category: 'pendaftaran', path: '/pendaftaran/hki' },
  penelusuran: { category: 'dukungan', path: '/penelusuran' },
  'ruang-takon': { category: 'dukungan', path: '/ruang-takon' },
};

function actionIconMarkup(label: string): string {
  const text = label.toLocaleLowerCase('id');
  const paths = /peta|maps|lokasi|sebaran/.test(text)
    ? '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
    : /jadwal|kalender|bimtek|kegiatan/.test(text)
      ? '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17"/>'
      : /takon|tanya|konsultasi|faq|pengaduan/.test(text)
        ? '<path d="M20 11.5a8 8 0 0 1-8 8 8.4 8.4 0 0 1-3.7-.9L4 20l1.4-3.5a8 8 0 1 1 14.6-5Z"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.7-2.5 2-2.5 3.5M12 16.5h.01"/>'
        : /status|lacak|cek|telusur|riwayat|masa berlaku/.test(text)
          ? '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5M8 10.8l1.8 1.8 3.8-4"/>'
          : /daftar|ajukan|permohonan|partisipasi|rekomendasi|layanan baru/.test(text)
            ? '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Z"/><path d="M13 3v7h7M12 13v6m-3-3h6"/>'
            : /unduh|download|sertifikat|dokumen|sumber resmi|prosedur|panduan|hukum|laporan/.test(text)
              ? '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>'
              : /sejarah|perjalanan|profil|visi|misi|tupoksi|struktur|organisasi/.test(text)
                ? '<path d="M4 20V5l8-3 8 3v15M2 20h20M8 9h.01M12 9h.01M16 9h.01M8 13h.01M12 13h.01M16 13h.01M10 20v-3h4v3"/>'
                : '<path d="M5 4h14a2 2 0 0 1 2 2v14H7a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2Z"/><path d="M4 17a3 3 0 0 1 3-3h14M8 8h8m-8 4h5"/>';
  return `<span class="flow-link-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg></span>`;
}

function replaceActionArrow(_match: string, opening: string, content: string, closing: string): string {
  if (!/(?:&(?:rarr|#8594|#x2192);|→)\s*$/i.test(content)) return `${opening}${content}${closing}`;
  const label = content.replace(/<[^>]*>/g, ' ').replace(/&(?:rarr|#8594|#x2192);|→/gi, ' ');
  const cleanContent = content.replace(/\s*(?:&(?:rarr|#8594|#x2192);|→)\s*$/i, '').trimEnd();
  return `${opening}${cleanContent}${actionIconMarkup(label)}${closing}`;
}

function normalizeLegacyHtml(html: string, category: NavCategory, activePath: string): string {
  let result = html;
  result = result.replace(/<div class="intro-screen" id="introScreen">[\s\S]*?<\/div>/, '');
  result = result.replace(/(src|poster)="(?!https?:|\/|#)([^"]+)"/g, '$1="/legacy/$2"');
  result = result.replace(
    /url\((?!['"]?(?:https?:|\/|data:))(['"]?)([^)'"\s]+)\1\)/g,
    'url(/legacy/$2)',
  );
  result = result.replace(
    '<button class="login" data-admin-login>Masuk</button>',
    '<a class="login" href="/login">Masuk</a>',
  );
  result = result.replace(
    /<nav class="links" id="navlinks"[^>]*>[\s\S]*?<\/nav>/,
    renderNavbarHtml(category, activePath),
  );

  // Normalize internal legacy links to the new clean App Router paths
  const linkReplacements: Array<[RegExp, string]> = [
    [/href="index\.html(#[^"]*)?"/g, 'href="/$1"'],
    [/href="profil\.html#profil-tupoksi"/g, 'href="/profil/tupoksi"'],
    [/href="profil\.html#profil-organisasi"/g, 'href="/profil/struktur"'],
    [/href="profil\.html#dasar-hukum"/g, 'href="/profil/dasar-hukum"'],
    [/href="profil\.html(#[^"]*)?"/g, 'href="/profil/tentang$1"'],
    [
      /href="informasi\.html#bimtek-(?:detail|kalender|pendaftaran|topik|evaluasi)"/g,
      'href="/informasi/bimtek"',
    ],
    [/href="informasi\.html#faq"/g, 'href="/informasi/faq"'],
    [/href="informasi\.html(#[^"]*)?"/g, 'href="/informasi/berita$1"'],
    [/href="data\.html#peta-kik"/g, 'href="/data/peta-sebaran"'],
    [/href="data\.html#data-kik"/g, 'href="/data/kik"'],
    [/href="data\.html#kik-katalog"/g, 'href="/data/kik"'],
    [/href="data\.html#data-cobrand"/g, 'href="/data/cobranding"'],
    [/href="data\.html(#[^"]*)?"/g, 'href="/data/hki$1"'],
    [/href="pendaftaran\.html#pendaftaran-cobrand"/g, 'href="/pendaftaran/cobranding"'],
    [/href="pendaftaran\.html#layanan-ki-detail"/g, 'href="/pendaftaran/surat-rekomendasi"'],
    [/href="pendaftaran\.html#layanan-rekomendasi"/g, 'href="/pendaftaran/surat-rekomendasi"'],
    [/href="pendaftaran\.html#pendaftaran-hki"/g, 'href="/pendaftaran/hki"'],
    [/href="pendaftaran\.html(#[^"]*)?"/g, 'href="/pendaftaran/hki$1"'],
    [/href="penelusuran\.html(#[^"]*)?"/g, 'href="/penelusuran$1"'],
    [/href="ruang-takon\.html(#[^"]*)?"/g, 'href="/takon$1"'],
  ];

  for (const [pattern, replacement] of linkReplacements) {
    result = result.replace(pattern, replacement);
  }

  // Replace decorative direction arrows with action-specific cues.
  result = result.replace(
    /(<a\b[^>]*class="[^"]*(?:flow-link|editorial-pillar-link)[^"]*"[^>]*>)([\s\S]*?)(<\/a>)/gi,
    replaceActionArrow,
  );
  result = result.replace(/(<a\b[^>]*class="editorial-dir-item"[^>]*>[\s\S]*?)<span class="editorial-dir-arrow"[^>]*>[\s\S]*?<\/span>([\s\S]*?<\/a>)/gi,
    (_match, before: string, after: string) => {
      const label = `${before} ${after}`.replace(/<[^>]*>/g, ' ');
      const icon = /target="_blank"|https?:/i.test(before) ? '<span class="flow-link-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6m0-6-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg></span>' : actionIconMarkup(label);
      return `${before}${icon}${after}`;
    },
  );

  // Use WebP versions for legacy images that have .webp equivalents in public/legacy/
  result = result.replace(
    /(bg-kayu-header-polos|jogja-ip-hero-background|jogja-ip-hero)\.png/gi,
    '$1.webp',
  );

  // Prioritize navbar logo and main hero image; lazy-load and async-decode all other images
  result = result.replace(
    /<img\b([^>]*?)\s*(\/?)>/gi,
    (_match, rawAttrs: string, selfClose: string) => {
      let attrs = rawAttrs;
      const isPriorityImage =
        /jogja-ip-logo\.png|jogja-ip-hero(?:-background)?\.(?:webp|png)/i.test(attrs);

      if (isPriorityImage) {
        if (!/\bfetchpriority=/i.test(attrs)) {
          attrs += ' fetchpriority="high"';
        }
        return `<img${attrs}${selfClose ? ' /' : ''}>`;
      }

      if (!/\bloading=/i.test(attrs)) {
        attrs += ' loading="lazy"';
      }
      if (!/\bdecoding=/i.test(attrs)) {
        attrs += ' decoding="async"';
      }
      return `<img${attrs}${selfClose ? ' /' : ''}>`;
    },
  );

  return result;
}

export async function getLegacyPage(name: LegacyPageName) {
  if (!pageNames.includes(name)) throw new Error(`Unknown legacy page: ${name}`);
  const file = join(process.cwd(), 'src', 'legacy', 'pages', `${name}.body.html`);
  const rawHtml = await readFile(file, 'utf8');
  const { category, path } = legacyPageCategory[name];
  return normalizeLegacyHtml(rawHtml, category, path);
}

export async function getSubpageHtml(key: SubpageKey) {
  const shellFile = join(process.cwd(), 'src', 'legacy', 'pages', 'pendaftaran.body.html');
  const shellHtml = await readFile(shellFile, 'utf8');
  const { category, path, mainHtml } = getSubpageMainHtml(key);
  const replacedMain = shellHtml.replace(/<main>[\s\S]*?<\/main>/, `<main>${mainHtml}</main>`);
  return normalizeLegacyHtml(replacedMain, category, path);
}

export async function getLegacyShellParts(category: NavCategory, activePath: string) {
  const shellFile = join(process.cwd(), 'src', 'legacy', 'pages', 'pendaftaran.body.html');
  const shellHtml = await readFile(shellFile, 'utf8');
  const marker = '<!--__JOGJA_IP_REACT_MAIN__-->';
  const replacedMain = shellHtml.replace(/<main>[\s\S]*?<\/main>/, marker);
  const normalized = normalizeLegacyHtml(replacedMain, category, activePath);
  const [beforeMain = '', afterMain = ''] = normalized.split(marker);
  return { beforeMain, afterMain };
}
