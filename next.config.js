/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for Cloudflare (Workers static assets). Output goes to ./out
  output: 'export',
  images: {
    // next/image optimisation needs a server; images are already .webp in /public
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.instagram.com',
      },
    ],
  },
  // Cache headers for /images and /fonts now live in public/_headers
  // (headers() is not supported with output: 'export').
}

module.exports = nextConfig
