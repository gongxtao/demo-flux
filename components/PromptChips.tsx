"use client"
import { useKontext } from '../lib/useKontextState'
import { useI18n } from '../lib/i18n'

export default function PromptChips() {
  const { messages } = useI18n()
  const { state, setPrompt } = useKontext()
  const chips: string[] = messages?.prompt?.chips ?? []
  const addChip = (c: string) => {
    const v = state.prompt ? state.prompt + ' ' + c : c
    setPrompt(v)
  }
  return (
    <div>
      <label className="block text-sm mb-2">Prompt</label>
      <textarea value={state.prompt} onChange={(e) => setPrompt(e.target.value)} className="w-full border rounded px-3 py-2" rows={4} />
      <div className="mt-2 flex flex-wrap gap-2">
        {chips.map((c, i) => (
          <button key={i} onClick={() => addChip(c)} className="px-2 py-1 bg-gray-100 rounded">
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
