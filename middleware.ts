import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

const locales = ['en-US', 'zh-CN']

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const parts = pathname.split('/').filter(Boolean)
  const first = parts[0]
  if (!locales.includes(first)) {
    const url = req.nextUrl.clone()
    url.pathname = '/en-US' + (pathname === '/' ? '' : pathname)
    return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] }
