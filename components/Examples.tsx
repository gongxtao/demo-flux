"use client"
import { useI18n } from '../lib/i18n'
import CompareInline from './CompareInline'

export default function Examples() {
  const { messages } = useI18n()
  const items: { before: string; after: string; caption: string }[] = messages?.examples?.items ?? []
  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-8">Flux Kontext Examples</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-xl shadow-card p-3">
            <CompareInline beforeSrc={it.before} afterSrc={it.after} />
            <div className="mt-2 text-sm text-muted">{it.caption}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
