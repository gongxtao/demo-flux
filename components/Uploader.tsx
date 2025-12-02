"use client"
import { useKontext } from '../lib/useKontextState'

export default function Uploader() {
  const { state, setFiles } = useKontext()
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : []
    setFiles(files)
  }
  return (
    <div>
      <label className="block text-sm mb-2">Upload Image</label>
      <input type="file" multiple onChange={onChange} className="block w-full" />
      {state.files.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {state.files.map((f, i) => (
            <span key={i} className="px-2 py-1 bg-gray-100 rounded">
              {f.name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
