"use client"
import { createContext, useContext, useMemo, useState } from 'react'
import type { KontextState, RatioOption } from './types'

const defaultRatio = { label: '1:1', value: '1:1' }

type KontextContextType = {
  state: KontextState
  setFiles: (f: File[]) => void
  setImageUrl: (u: string) => void
  setPrompt: (p: string) => void
  setRatio: (r: RatioOption) => void
  setCount: (c: number) => void
  setWatermark: (v: boolean) => void
  generate: () => void
  setResultAfterSrc: (s: string) => void
}

const KontextContext = createContext<KontextContextType | null>(null)

export function KontextProvider({ children }: { children: React.ReactNode }) {
  const [files, setFilesState] = useState<File[]>([])
  const [imageUrl, setImageUrlState] = useState('')
  const [prompt, setPromptState] = useState('')
  const [ratio, setRatioState] = useState<RatioOption>(defaultRatio)
  const [count, setCountState] = useState(1)
  const [seed] = useState<number | null>(null)
  const [watermark, setWatermarkState] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [resultAfterSrc, setResultAfterSrc] = useState('https://s.magicaitool.com/flux-ai/flux-kontext/showcase/after-1.webp')

  const value = useMemo(() => ({
    state: { files, imageUrl, prompt, ratio, count, seed, watermark, generating, resultAfterSrc },
    setFiles: setFilesState,
    setImageUrl: setImageUrlState,
    setPrompt: setPromptState,
    setRatio: setRatioState,
    setCount: setCountState,
    setWatermark: setWatermarkState,
    generate: () => {
      setGenerating(true)
      setTimeout(() => {
        setResultAfterSrc('https://s.magicaitool.com/flux-ai/flux-kontext/showcase/after-1.webp')
        setGenerating(false)
      }, 1500)
    },
    setResultAfterSrc
  }), [files, imageUrl, prompt, ratio, count, watermark, generating, resultAfterSrc])

  return <KontextContext.Provider value={value}>{children}</KontextContext.Provider>
}

export function useKontext() {
  const ctx = useContext(KontextContext)
  if (!ctx) throw new Error('KontextContext')
  return ctx
}
