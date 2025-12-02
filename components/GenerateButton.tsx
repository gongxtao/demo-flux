"use client"
import { useKontext } from '../lib/useKontextState'

export default function GenerateButton() {
  const { state, generate } = useKontext()
  return (
    <button onClick={generate} disabled={state.generating} className="mt-4 w-full px-4 py-2 rounded bg-gradient-to-r from-indigo-600 to-blue-500 text-white">
      {state.generating ? 'Generating…' : 'Generate'}
    </button>
  )
}
