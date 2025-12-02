"use client"
import { useState } from 'react'
import { useKontext } from '../lib/useKontextState'

export default function UrlInput() {
  const [open, setOpen] = useState(false)
  const { state, setImageUrl } = useKontext()
  return (
    <div className="mt-4">
      <button className="text-primary" onClick={() => setOpen((v) => !v)}>
        {open ? 'Hide URL' : 'Input URL'}
      </button>
      {open && (
        <input value={state.imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://" className="mt-2 w-full border rounded px-3 py-2" />
      )}
    </div>
  )
}
