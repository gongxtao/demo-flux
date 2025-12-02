const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'flux1.ai' },
      { protocol: 'https', hostname: 's.magicaitool.com', pathname: '/**' }
    ]
  }
}
module.exports = nextConfig
