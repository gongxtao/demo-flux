"use client"
import { useKontext } from '../lib/useKontextState'
import { useState } from 'react'

const primary = [
  { label: 'Match Input', value: 'match', primary: true },
  { label: '2:3', value: '2:3' },
  { label: '16:9', value: '16:9' },
  { label: '1:1', value: '1:1' },
  { label: '9:16', value: '9:16' }
]
const extra = [
  { label: '3:2', value: '3:2' },
  { label: '9:21', value: '9:21' },
  { label: '4:5', value: '4:5' },
  { label: '21:9', value: '21:9' },
  { label: '3:4', value: '3:4' },
  { label: '4:3', value: '4:3' },
  { label: '1:2', value: '1:2' },
  { label: '2:1', value: '2:1' },
  { label: '5:4', value: '5:4' }
]

export default function TileGroup() {
  const { state, setRatio } = useKontext()
  const [open, setOpen] = useState(false)
  const onClick = (value: string, label: string, primary?: boolean) => {
    setRatio({ value, label })
  }
  return (
    <div>
      <div className="tiles" id="tilesRatio">
        {primary.map((o) => (
          <button key={o.value} className={"tile " + (state.ratio.value === o.value ? 'tile--active' : '')} data-value={o.value} onClick={() => onClick(o.value, o.label, o.primary)}>
            {o.primary ? <div className="tile__inner"></div> : null}
            {o.label}
          </button>
        ))}
      </div>
      {open && (
        <div className="tiles tiles--extra" id="tilesExtra">
          {extra.map((o) => (
            <button key={o.value} className={"tile " + (state.ratio.value === o.value ? 'tile--active' : '')} data-value={o.value} onClick={() => onClick(o.value, o.label)}>
              {o.label}
            </button>
          ))}
        </div>
      )}
      <div className={"more-toggle " + (open ? 'active' : '')} id="dimensionsToggle" onClick={() => setOpen((v) => !v)}>
        <span className="chevron"></span><span id="dimensionsToggleText">More Options</span>
      </div>
    </div>
  )
}
