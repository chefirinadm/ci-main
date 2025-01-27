const path = require('path')
const crypto = require('crypto')

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      }
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,  // Cache for 1 year
    deviceSizes: [640, 750, 828, 1080, 1200],  // Optimized breakpoints
    imageSizes: [16, 32, 48, 64, 96],  // Reduced sizes
    domains: ['chefirinauae.com'],
    path: '/_next/image',
    loader: 'default',
    disableStaticImages: false,
    dangerouslyAllowSVG: false,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    unoptimized: false,
  },
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          minSize: 20000,
          maxSize: 70000,
          cacheGroups: {
            default: false,
            vendors: false,
            commons: {
              name: 'commons',
              chunks: 'all',
              minChunks: 2,
            },
            shared: {
              name: (module, chunks) => {
                return crypto
                  .createHash('sha1')
                  .update(chunks.map(c => c.name).join('_'))
                  .digest('hex')
                  .substring(0, 8);
              },
              enforce: true,
              priority: 10,
            },
          },
        },
      }
    }
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, './app'),
    }
    return config
  },
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
    workerThreads: true,
    optimizePackageImports: ['framer-motion', 'react-icons'],
    optimizeServerReact: true,
    optimizeImages: true,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  swcMinify: true,
  optimizeFonts: true,
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
  httpAgentOptions: {
    keepAlive: true,
  },
}

module.exports = nextConfig 