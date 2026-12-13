import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { explorer, loadStats } from '../lib/api'
import { ago, num, short } from '../lib/format'
import type { Stats } from '../lib/types'
import { useInView } from '../lib/useReveal'
import { External } from './icons'

// Memo looks like snatchdrop|v1|2026-12-11|<token>. The token is shortened for the list.
const prettyMemo = (m: string) => m.split('|').map((p, i) => (i === 3 ? short(p.trim(), 4) : p)).join(' | ')

export function Proof() {
  const { t, lang } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref)
  const [s, setS] = useState<Stats | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!seen) return
    loadStats().then(setS).catch(() => setFailed(true))
  }, [seen])

  return (
    <section id="proof">
      <div className="wrap" ref={ref}>
        <div className="section-head reveal">
          <h2>{t('proof.title')}</h2>
          <p className="lede">{t('proof.body')}</p>
        </div>
        <div className="proof-grid">
          <div className="pcell reveal" data-delay="1">
            <small>{t('proof.mint')}</small>
            {s ? <a href={explorer('address', s.prizeMint)} target="_blank" rel="noreferrer">{short(s.prizeMint, 6)} <External /></a> : <b>…</b>}
          </div>
          <div className="pcell reveal" data-delay="2">
            <small>{t('proof.treasury')}</small>
            {s ? <a href={explorer('address', s.treasury)} target="_blank" rel="noreferrer">{short(s.treasury, 6)} <External /></a> : <b>…</b>}
          </div>
          <div className="pcell reveal" data-delay="3">
            <small>{t('proof.left')}</small>
            <b className="big">{s ? num(Number(s.treasuryPrizeBalance), lang) : '…'}</b>
          </div>
          <div className="pcell reveal" data-delay="3">
            <small>{t('proof.claims')}</small>
            <b className="big">{s ? num(s.claimsCounted, lang) : '…'}</b>
          </div>
        </div>
        <h3 className="list-title">{t('proof.latest')}</h3>
        <ul className="claims">
          {failed && <li><span>devnet</span><span className="memo">{t('villains.error')}</span><span /></li>}
          {s && s.latest.length === 0 && <li><span>—</span><span className="memo">{t('proof.none')}</span><span /></li>}
          {s?.latest.map((c) => (
            <li key={c.signature}>
              <span>{c.time ? ago(c.time, lang) : '—'}</span>
              <span className="memo">{prettyMemo(c.memo)}</span>
              <a href={explorer('tx', c.signature)} target="_blank" rel="noreferrer">{short(c.signature, 5)} <External /></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
