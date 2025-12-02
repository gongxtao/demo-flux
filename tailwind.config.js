module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        dark: '#0f172a',
        muted: '#64748b',
        bannerBg: '#0b1220',
        bannerAccent: '#f97316'
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.08)'
      },
      borderRadius: {
        xl: '1rem'
      }
    }
  },
  plugins: []
}
