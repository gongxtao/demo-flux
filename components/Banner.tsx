"use client"
import { useState, useEffect } from 'react'

export default function Banner() {
  const [open, setOpen] = useState(true)
  useEffect(() => {
    const v = typeof window !== 'undefined' ? window.localStorage.getItem('banner_closed') : null
    if (v === '1') setOpen(false)
  }, [])
  const close = () => {
    setOpen(false)
    if (typeof window !== 'undefined') window.localStorage.setItem('banner_closed', '1')
  }
  if (!open) return null
  return (
    <div className="banner" id="banner">
      <div className="banner__content">
        <span className="banner__highlight">Black Friday Annual Sale!</span>
        <span>Get 50% off</span>
        <a className="banner__link" href="https://flux1.ai/price" target="_blank" rel="noopener">Claim Now →</a>
        <button className="banner__dismiss" id="bannerDismiss" aria-label="Dismiss" onClick={close}>×</button>
      </div>
    </div>
  )
}
