import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Flux Kontext',
  description: 'Image context enhancement and comparison'
}

export default function RootBaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  )
}
