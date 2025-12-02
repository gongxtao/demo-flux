"use client"
import { usePathname, useRouter } from 'next/navigation'

export default function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const current = pathname.split('/').filter(Boolean)[0] || 'zh-CN'
  const switchTo = current === 'zh-CN' ? 'en-US' : 'zh-CN'
  const onClick = () => {
    const parts = pathname.split('/').filter(Boolean)
    if (parts.length > 0) parts[0] = switchTo
    router.push('/' + parts.join('/'))
  }
  return (
    <button onClick={onClick} className="px-3 py-1 rounded border border-gray-300 text-sm">
      {current === 'zh-CN' ? 'EN' : '中文'}
    </button>
  )
}
