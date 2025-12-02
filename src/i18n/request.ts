import {getRequestConfig} from 'next-intl/server'

export const locales = ['zh-CN', 'en-US'] as const
export const defaultLocale = 'zh-CN'

export default getRequestConfig(async ({locale}) => {
  return {
    messages: (await import(`../../messages/${locale}.json`)).default
  }
})
