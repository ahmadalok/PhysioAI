import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  // A stray lockfile exists in the parent folder on this machine; pin the
  // workspace root so Turbopack does not infer the wrong one.
  turbopack: { root: __dirname },
}

export default nextConfig
