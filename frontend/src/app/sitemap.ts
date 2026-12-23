import type { MetadataRoute } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jogjaip.jogjaprov.go.id').replace(
  /\/$/,
  '',
);

const publicRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/profil', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/profil/tentang', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/profil/sejarah', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/profil/tupoksi', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/profil/struktur', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/profil/dasar-hukum', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/informasi', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/informasi/berita', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/informasi/pengumuman', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/informasi/artikel-edukasi', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/informasi/bimtek', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/informasi/galeri', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/informasi/regulasi', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/informasi/faq', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/data', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/data/hki', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/data/cobranding', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/data/kik', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/data/peta-sebaran', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/data/potensi-ig', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/pendaftaran', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/pendaftaran/alur', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/pendaftaran/hki', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/pendaftaran/cobranding', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/pendaftaran/surat-rekomendasi', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/pendaftaran/konsultasi-ki', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/penelusuran', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/monetisasi', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/diorama-ip', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/dukungan', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/takon', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/kontak', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/portal', changeFrequency: 'monthly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return publicRoutes.map(({ path, changeFrequency, priority }) => ({
    url: path === '/' ? siteUrl : `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
