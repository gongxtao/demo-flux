"use client"
import { useKontext } from '../lib/useKontextState'

export default function SegmentedControl() {
  const { state, setCount } = useKontext()
  const values = [1, 2, 3, 4, 5]
  return (
    <div className="segmented" id="countSeg">
      {values.map((v) => (
        <div key={v} className={"seg " + (state.count === v ? 'active' : '')} data-value={v} onClick={() => setCount(v)}>{v}</div>
      ))}
    </div>
  )
}
