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
    [/href="ruang-takon\.html(#[^"]*)?"/g, 'href="/ruang-takon$1"'],
  ];

  for (const [pattern, replacement] of linkReplacements) {
    result = result.replace(pattern, replacement);
  }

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
