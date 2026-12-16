import { imageHosts } from './image-hosts.config.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',

  // Rutas que publican las promociones mientras la tienda utiliza el catálogo local.
  async redirects() {
    return [
      { source: '/products', destination: '/catalog', permanent: false },
      { source: '/offers', destination: '/catalog?filter=ofertas', permanent: false },
      {
        source: '/products/:slug',
        destination: '/catalog?promotion=:slug',
        permanent: false,
      },
    ];
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    remotePatterns: imageHosts,
    minimumCacheTTL: 60,
    qualities: [75, 85, 100],
  },
};
export default nextConfig;
