import { useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useI18n } from '../i18n'
import { Moon, Sun } from './icons'

type Doc = Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }

// Switches theme with a circular wipe from the button when the browser supports view transitions.
export function ThemeToggle() {
  const { t } = useI18n()
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const next = theme === 'dark' ? 'light' : 'dark'

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const apply = () => {
      document.documentElement.dataset.theme = next
      localStorage.setItem('sd.theme', next)
      setTheme(next)
    }
    const doc = document as Doc
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    const x = e.clientX || innerWidth - 40
    const y = e.clientY || 36
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const vt = doc.startViewTransition(() => flushSync(apply))
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 560, easing: 'cubic-bezier(.7, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  return (
    <button className="icon-btn theme-toggle" onClick={toggle} aria-label={t(next === 'dark' ? 'theme.dark' : 'theme.light')} title={t(next === 'dark' ? 'theme.dark' : 'theme.light')}>
      <Sun className="sun" />
      <Moon className="moon" />
    </button>
  )
}
