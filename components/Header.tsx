"use client"
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#">
          <Image className="brand__logo" src="https://flux1.ai/logo.svg" alt="Flux.1 AI Logo" width={50} height={37} priority />
          <span className="brand__name">Flux.1 AI</span>
        </a>
        <nav className="nav nav--desktop">
          <Link href="#" className="nav__link">Home</Link>
        </nav>
        <div className="header__actions">
          <button className="btn btn--dark">Sign In</button>
          <button className="icon-btn" aria-label="Open menu" onClick={() => setOpen((v) => !v)}>☰</button>
        </div>
      </div>
      {open && (
        <div className="container" style={{ paddingBottom: 12 }}>
          <Link href="#" className="nav__link">Home</Link>
        </div>
      )}
    </header>
  )
}
