"use client"
import { createContext, useContext } from 'react'

type Messages = Record<string, any>

const I18nContext = createContext<{ locale: string; messages: Messages } | null>(null)

export function I18nProvider({ locale, messages, children }: { locale: string; messages: Messages; children: React.ReactNode }) {
  return <I18nContext.Provider value={{ locale, messages }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('I18nContext')
  return ctx
}
