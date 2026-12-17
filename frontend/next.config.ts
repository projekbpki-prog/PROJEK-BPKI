import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Support the 127.0.0.1 URL used by the local browser as well as localhost.
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  async rewrites() {
    return [
      { source: '/index.html', destination: '/' },
      { source: '/profil.html', destination: '/profil' },
      { source: '/informasi.html', destination: '/informasi' },
      { source: '/data.html', destination: '/data' },
      { source: '/pendaftaran.html', destination: '/pendaftaran' },
      { source: '/penelusuran.html', destination: '/penelusuran' },
      { source: '/ruang-takon.html', destination: '/ruang-takon' },
    ];
  },
};

export default nextConfig;
