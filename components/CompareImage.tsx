"use client"
import Image from 'next/image'
import { useKontext } from '../lib/useKontextState'
import { useEffect, useRef, useState } from 'react'

export default function CompareImage({ beforeSrc }: { beforeSrc: string }) {
  const { state } = useKontext()
  const ref = useRef<HTMLDivElement | null>(null)
  const [dragging, setDragging] = useState(false)
  const posRef = useRef(50)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--pos', posRef.current + '%')
  }, [])

  const setPosCSS = (v: number) => {
    posRef.current = v
    const el = ref.current
    if (!el) return
    if (rafRef.current == null) {
      rafRef.current = window.requestAnimationFrame(() => {
        el.style.setProperty('--pos', posRef.current + '%')
        rafRef.current = null
      })
    }
  }

  const onMove = (clientX: number) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const p = Math.max(0, Math.min(1, (clientX - r.left) / r.width))
    setPosCSS(Math.round(p * 100))
  }
  return (
    <div className="compare" ref={ref}
      onPointerMove={(e) => dragging && onMove(e.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      <Image className="compare__img" src={state.resultAfterSrc} alt="After" width={1024} height={768} draggable={false} />
      <Image className="compare__img compare__img--after" src={beforeSrc} alt="Before" width={1024} height={768} draggable={false} />
      <div
        className="compare__divider"
        role="separator"
        aria-label="Drag to compare"
        aria-orientation="vertical"
        onPointerDown={(e) => { setDragging(true); (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId); onMove(e.clientX) }}
      />
      <div className="compare__label compare__label--left">Before</div>
      <div className="compare__label compare__label--right">After</div>
    </div>
  )
}
