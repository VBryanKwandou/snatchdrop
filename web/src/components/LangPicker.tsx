import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useI18n } from '../i18n'
import { CODES, HUMAN, englishName, nativeName } from '../i18n/languages'
import { Globe } from './icons'

type Row = { code: string; native: string; english: string }

export function LangPicker() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [cursor, setCursor] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  const rows = useMemo<Row[]>(() => CODES.map((code) => ({ code, native: nativeName(code), english: englishName(code) })), [])
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return rows
    return rows.filter((r) => r.native.toLowerCase().includes(s) || r.english.toLowerCase().includes(s) || r.code.toLowerCase().startsWith(s))
  }, [q, rows])
  const human = filtered.filter((r) => (HUMAN as readonly string[]).includes(r.code))
  const machine = filtered.filter((r) => !(HUMAN as readonly string[]).includes(r.code))
  const ordered = [...human, ...machine]

  useEffect(() => {
    if (!open) return
    input.current?.focus()
    const close = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  useEffect(() => { setCursor(0) }, [q])

  function pick(code: string) {
    setLang(code)
    setOpen(false)
    setQ('')
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') setOpen(false)
    else if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((c) => Math.min(c + 1, ordered.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)) }
    else if (e.key === 'Enter' && ordered[cursor]) pick(ordered[cursor].code)
  }

  useEffect(() => {
    box.current?.querySelector(`[data-i="${cursor}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [cursor])

  const item = (r: Row, i: number) => (
    <li key={r.code}>
      <button role="option" data-i={i} data-cursor={i === cursor} aria-selected={r.code === lang} onClick={() => pick(r.code)} lang={r.code}>
        <span>{r.native}</span>
        {r.native !== r.english && <small>{r.english}</small>}
      </button>
    </li>
  )

  return (
    <div className="lang" ref={box} onKeyDown={onKey}>
      <button className="lang-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Globe />
        <span>{lang.split('-')[0].toUpperCase()}</span>
      </button>
      {open && (
        <div className="lang-pop" role="dialog" aria-label={t('lang.search')}>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('lang.search')} aria-label={t('lang.search')} />
          <ul role="listbox">
            {human.length > 0 && <li className="tag" aria-hidden="true">{t('lang.human')}</li>}
            {human.map((r, i) => item(r, i))}
            {machine.length > 0 && <li className="tag" aria-hidden="true">{t('lang.machine')} · {machine.length}</li>}
            {machine.map((r, i) => item(r, i + human.length))}
          </ul>
        </div>
      )}
    </div>
  )
}
