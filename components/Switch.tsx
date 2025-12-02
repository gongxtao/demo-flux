"use client"
import { useKontext } from '../lib/useKontextState'

export default function Switch() {
  const { state, setWatermark } = useKontext()
  return (
    <label className="flex items-center gap-2">
      <span>Watermark</span>
      <button onClick={() => setWatermark(!state.watermark)} className={"w-12 h-6 rounded-full relative " + (state.watermark ? 'bg-primary' : 'bg-gray-300')}>
        <span className={"block w-5 h-5 bg-white rounded-full absolute top-0.5 transition " + (state.watermark ? 'left-6' : 'left-0.5')} />
      </button>
    </label>
  )
}
