export type RatioOption = { label: string; value: string }
export type KontextState = {
  files: File[]
  imageUrl: string
  prompt: string
  ratio: RatioOption
  count: number
  seed: number | null
  watermark: boolean
  generating: boolean
  resultAfterSrc: string
}
