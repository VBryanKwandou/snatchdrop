import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import en, { type Dict, type Key } from './en'
import id from './id'
import { CODES, HUMAN, RTL } from './languages'
import { languageFor } from './geo'

type Ctx = { lang: string; setLang: (c: string) => void; t: (k: Key, vars?: Record<string, string | number>) => string; machine: boolean }
const I18n = createContext<Ctx>(null as unknown as Ctx)
const bundled: Record<string, Dict> = { en, id }

const codes = CODES as readonly string[]
const browserLangs = (): readonly string[] =>
  typeof navigator === 'undefined' ? ['en'] : navigator.languages?.length ? navigator.languages : [navigator.language || 'en']

// A language the visitor chose: the menu (saved) or a ?lang= link (this visit only).
function chosen(): string | null {
  const q = new URLSearchParams(location.search).get('lang')
  if (q && codes.includes(q)) return q
  const saved = localStorage.getItem('sd.lang')
  return saved && codes.includes(saved) ? saved : null
}

// First guess from the browser's language list, English otherwise.
function fromBrowser(): string {
  for (const p of browserLangs()) {
    const exact = codes.find((c) => c.toLowerCase() === p.toLowerCase())
    if (exact) return exact
    const base = p.split('-')[0].toLowerCase()
    const byBase = codes.find((c) => c.toLowerCase() === base) || codes.find((c) => c.toLowerCase().startsWith(base + '-'))
    if (byBase) return byBase
  }
  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState(() => chosen() || fromBrowser())
  const [dict, setDict] = useState<Partial<Dict>>(bundled[lang] || en)

  // No choice made: the visitor's country (from the IP, via /api/geo) decides.
  useEffect(() => {
    if (chosen()) return
    let live = true
    fetch('/api/geo').then((r) => (r.ok ? r.json() : null)).then((g) => {
      const pick = languageFor(g?.country ?? null, browserLangs(), codes)
      if (live && pick && !chosen()) setLangState(pick)
    }).catch(() => {})
    return () => { live = false }
  }, [])

  useEffect(() => {
    let live = true
    document.documentElement.lang = lang
    document.documentElement.dir = RTL.has(lang) ? 'rtl' : 'ltr'
    if (bundled[lang]) { setDict(bundled[lang]); return }
    fetch(`/locales/${lang}.json`).then((r) => (r.ok ? r.json() : en)).then((d) => { if (live) setDict(d) }).catch(() => live && setDict(en))
    return () => { live = false }
  }, [lang])

  const setLang = useCallback((c: string) => { localStorage.setItem('sd.lang', c); setLangState(c) }, [])
  const t = useCallback((k: Key, vars?: Record<string, string | number>) => {
    let s = (dict[k] as string) || en[k] || k
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, String(b))
    return s
  }, [dict])
  const value = useMemo(() => ({ lang, setLang, t, machine: !(HUMAN as readonly string[]).includes(lang) }), [lang, setLang, t])
  return <I18n.Provider value={value}>{children}</I18n.Provider>
}
export const useI18n = () => useContext(I18n)
