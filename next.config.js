/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ['@lancedb/lancedb'],
  async redirects() {
    // The site is now a single resume page; old section routes point to their anchors.
    return [
      { source: '/about', destination: '/#summary', permanent: false },
      { source: '/experience', destination: '/#experience', permanent: false },
      { source: '/projects', destination: '/#products', permanent: false },
      { source: '/agentic-lab', destination: '/#products', permanent: false },
      { source: '/contact', destination: '/', permanent: false },
      { source: '/Girish_April_2026.pdf', destination: '/Girish_Watwani_Resume.pdf', permanent: false },
    ]
  },
}

module.exports = nextConfig
