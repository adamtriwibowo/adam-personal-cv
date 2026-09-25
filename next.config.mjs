/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Allow access from other devices on same network
  turbopack: {},
  devServer: {
    host: '0.0.0.0',
    allowedHosts: 'all',
  },
}

export default nextConfig
