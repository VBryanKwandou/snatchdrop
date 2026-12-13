import { useEffect, useMemo, useState } from 'react'
import { renderSVG } from 'uqr'
import { useI18n } from '../i18n'
import { loadApk } from '../lib/api'
import { short } from '../lib/format'
import type { ApkInfo } from '../lib/types'
import { Chain, Download, Fingerprint, Gauge, Logo } from './icons'

export function VideoSection() {
  const { t } = useI18n()
  return (
    <section id="video" className="video">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>{t('video.title')}</h2>
          <p className="lede">{t('video.body')}</p>
        </div>
        <div className="video-wrap reveal">
          <video controls preload="metadata" poster="/media/poster.jpg" playsInline>
            <source src="/media/walkthrough.mp4" type="video/mp4" />
            <track kind="captions" src="/media/walkthrough.en.vtt" srcLang="en" label="English" default />
          </video>
        </div>
      </div>
    </section>
  )
}

export function Apk() {
  const { t } = useI18n()
  const [info, setInfo] = useState<ApkInfo | null>(null)
  useEffect(() => { loadApk().then(setInfo).catch(() => setInfo(null)) }, [])
  const href = `/${info?.file || 'snatchdrop.apk'}`
  const qr = useMemo(() => renderSVG(new URL(href, location.origin).href, { border: 1, blackColor: '#16120e', whiteColor: '#fbf8f1' }), [href])
  return (
    <section id="apk" className="apk">
      <div className="wrap">
        <div className="reveal apk-copy">
          <h2>{t('apk.title')}</h2>
          <p className="lede">{t('apk.body')}</p>
          <div className="ctas">
            <a className="btn primary" href={href} download><Download />{t('apk.download')}</a>
          </div>
          {info && <p className="note mono">{t('apk.meta', { v: info.version, size: info.sizeMb })}</p>}
          {info && <p className="note mono">SHA-256 {short(info.sha256, 12)}</p>}
          <p className="note">{t('apk.store')}</p>
        </div>
        <figure className="qr reveal" data-delay="1">
          <div className="qr-code" dangerouslySetInnerHTML={{ __html: qr }} />
          <figcaption>{t('apk.scan')}</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function Sponsor() {
  const { t } = useI18n()
  const pillars = [
    { Icon: Gauge, key: 'sponsor.p1' },
    { Icon: Fingerprint, key: 'sponsor.p2' },
    { Icon: Chain, key: 'sponsor.p3' },
  ] as const
  return (
    <section className="sponsor" id="sponsor">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>{t('sponsor.title')}</h2>
          <p className="lede">{t('sponsor.body')}</p>
        </div>
        <div className="pillars">
          {pillars.map(({ Icon, key }, i) => (
            <div className="pillar reveal" data-delay={String(i + 1)} key={key}><Icon />{t(key)}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const { t } = useI18n()
  const qs = [1, 2, 3, 4, 5] as const
  return (
    <section id="faq">
      <div className="wrap">
        <div className="section-head reveal"><h2>{t('faq.title')}</h2></div>
        <div className="faq">
          {qs.map((n) => (
            <details className="reveal" key={n}>
              <summary>{t(`faq.q${n}`)}</summary>
              <p>{t(`faq.a${n}`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-brand">
          <a className="brand" href="#top"><Logo /><span>Snatchdrop</span></a>
          <p>{t('hero.title')}</p>
          <p className="cg">
            <a href="https://www.geckoterminal.com" target="_blank" rel="noreferrer">On-chain data provided by GeckoTerminal</a>
          </p>
        </div>
        <nav aria-label="Sections">
          <a href="#how">{t('nav.how')}</a>
          <a href="#villains">{t('nav.villains')}</a>
          <a href="#check">{t('nav.check')}</a>
          <a href="#proof">{t('nav.proof')}</a>
          <a href="#apk">{t('nav.apk')}</a>
        </nav>
        <nav aria-label="Legal">
          <a href="/privacy">{t('footer.privacy')}</a>
          <a href="/terms">{t('footer.terms')}</a>
        </nav>
        <p className="fine">
          <span>{t('footer.made')}</span>
          <span>© 2026 Snatchdrop</span>
        </p>
      </div>
    </footer>
  )
}
