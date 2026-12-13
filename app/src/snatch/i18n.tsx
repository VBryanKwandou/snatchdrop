import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

import en, { type Key } from './strings/en'
import id from './strings/id'
import languages from './strings/languages.json'
import machine from './strings/machine.json'
import { readString, writeString } from './storage'

export type Language = { code: string; name: string; en: string; human: boolean; rtl: boolean }
export const LANGUAGES = languages as Language[]
const MACHINE = machine as Record<string, Partial<Record<Key, string>>>
const HUMAN: Record<string, Partial<Record<Key, string>>> = { en, id }

// A language shows up in the picker only when its strings exist.
export const AVAILABLE = LANGUAGES.filter((l) => l.human || MACHINE[l.code])

type Vars = Record<string, string | number>
type I18nState = { lang: string; info: Language; t: (k: Key, vars?: Vars) => string; setLang: (code: string) => void }
const I18nContext = createContext<I18nState | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  // English is the default until the player picks another language.
  const [lang, setLangState] = useState(() => {
    const saved = readString('lang')
    if (saved && AVAILABLE.some((l) => l.code === saved)) return saved
    // No saved choice: follow the device language, English otherwise.
    let loc = 'en'
    try { loc = Intl.DateTimeFormat().resolvedOptions().locale || 'en' } catch {}
    const low = loc.toLowerCase()
    const base = low.split('-')[0]
    const hit = AVAILABLE.find((l) => l.code.toLowerCase() === low)
      || AVAILABLE.find((l) => l.code.toLowerCase() === base)
      || AVAILABLE.find((l) => l.code.toLowerCase().startsWith(base + '-'))
    return hit ? hit.code : 'en'
  })
  const dict = HUMAN[lang] || MACHINE[lang] || en
  const t = useCallback(
    (k: Key, vars?: Vars) => {
      let s = dict[k] ?? en[k] ?? k
      if (vars) for (const [name, value] of Object.entries(vars)) s = s.split(`{${name}}`).join(String(value))
      return s
    },
    [dict],
  )
  const value = useMemo<I18nState>(
    () => ({
      lang,
      info: LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0],
      t,
      setLang: (code) => {
        writeString('lang', code)
        setLangState(code)
      },
    }),
    [lang, t],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const v = useContext(I18nContext)
  if (!v) throw new Error('useI18n outside I18nProvider')
  return v
}

// Numbers in the player's language, with a safe fallback where Hermes lacks the locale.
export function formatUsd(n: number, lang: string) {
  const digits = n < 1 ? 2 : n < 100 ? 2 : 0
  try {
    return new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD', maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n)
  } catch {
    return `$${n.toFixed(digits)}`
  }
}

export function formatNumber(n: number, lang: string, digits = 0) {
  try {
    return new Intl.NumberFormat(lang, { maximumFractionDigits: digits }).format(n)
  } catch {
    return n.toFixed(digits)
  }
}

export function timeAgo(t: (k: Key, vars?: Vars) => string, unixSeconds: number | null) {
  if (!unixSeconds) return ''
  const min = Math.max(0, Math.round((Date.now() / 1000 - unixSeconds) / 60))
  if (min < 1) return t('time.now')
  if (min < 60) return t('time.min', { n: min })
  if (min < 60 * 24) return t('time.hour', { n: Math.round(min / 60) })
  return t('time.day', { n: Math.round(min / 1440) })
}
