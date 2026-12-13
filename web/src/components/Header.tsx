import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { Download, Logo } from './icons'
import { LangPicker } from './LangPicker'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const { t, machine, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(scrollY > 8)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <a className="skip" href="#main">{t('skip')}</a>
      <div className="wrap">
        <a className="brand" href="#top" aria-label="Snatchdrop">
          <Logo />
          <span>Snatchdrop</span>
        </a>
        <nav className="nav" aria-label="Sections">
          <a href="#how">{t('nav.how')}</a>
          <a href="#villains">{t('nav.villains')}</a>
          <a href="#check">{t('nav.check')}</a>
          <a href="#proof">{t('nav.proof')}</a>
        </nav>
        <div className="tools">
          <LangPicker />
          <ThemeToggle />
          <a className="btn small primary apk-btn" href="#apk"><Download />{t('nav.apk')}</a>
        </div>
      </div>
      {machine && (
        <div className="machine-note">
          {t('lang.machine')} · <button className="linkish" onClick={() => setLang('en')}>{t('lang.english')}</button>
        </div>
      )}
    </header>
  )
}
