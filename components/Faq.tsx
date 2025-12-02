"use client"
import { useI18n } from '../lib/i18n'

export default function Faq() {
  const { messages } = useI18n()
  const intro: string = messages?.faq?.intro ?? ''
  const introLinkText: string = messages?.faq?.introLinkText ?? ''
  const items: { title: string; points: string[] }[] = messages?.faq?.items ?? []
  return (
    <div>
      <h2 className="section__title">Flux Kontext FAQ</h2>
      {intro && (
        <p className="text-muted">
          {intro} {introLinkText && (
            <a href="#" style={{ color: '#4f46e5', textDecoration: 'underline' }}>{introLinkText}</a>
          )}
        </p>
      )}
      <div className="grid md:grid-cols-3 gap-6 mt-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-xl shadow-card p-4">
            <h3 className="font-semibold mb-2">{it.title}</h3>
            <ul className="text-muted list-disc pl-5">
              {it.points.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
