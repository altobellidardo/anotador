import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Next 16 blocks dev assets requested from a different origin than the one
  // the server started with. Without this, opening `next dev` from a phone on
  // the LAN returns 403 for every chunk and the page never hydrates.
  allowedDevOrigins: ['192.168.0.*'],
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'clsx', 'tailwind-merge'],
  },
}

export default nextConfig
