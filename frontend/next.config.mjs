/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
    experimental: {
    viewTransition: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
