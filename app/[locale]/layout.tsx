import { notFound } from 'next/navigation'
import { I18nProvider } from '../../lib/i18n'
import Header from '../../components/Header'
const locales = ['zh-CN', 'en-US']

export const dynamic = 'force-static'

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  const { locale } = params
  if (!Array.from(locales).includes(locale)) notFound()
  const messages = (await import(`../../messages/${locale}.json`)).default
  return (
    <I18nProvider locale={locale} messages={messages}>
      <Header />
      <main className="container mx-auto px-4 py-8">{children}</main>
    </I18nProvider>
  )
}
