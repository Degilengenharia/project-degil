/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/vistorias', destination: '/#vistoria', permanent: true },
      { source: '/regularizacao', destination: '/#regularizacao', permanent: true },
      { source: '/consultoria', destination: '/', permanent: true },
    ]
  },
}

module.exports = nextConfig
