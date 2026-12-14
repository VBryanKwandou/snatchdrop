import { useState } from 'react'
import { useI18n } from '../i18n'
import type { Key } from '../i18n/en'
import { MINION_ART, villainArt } from '../lib/art'
import { compactUsd, num, pct, usd } from '../lib/format'
import type { Villain, VillainsResponse } from '../lib/types'
import { GeckoAttribution } from './GeckoAttribution'

function Card({ v, i }: { v: Villain; i: number }) {
  const { t, lang } = useI18n()
  const [flipped, setFlipped] = useState(false)
  const [broken, setBroken] = useState(false)
  const s = v.stats
  const arch = t(`arch.${v.archetype}` as Key)
  const speed = Math.max(0.06, (2000 - s.attackMs) / 1400)
  const health = Math.min(1, s.hp / 400)
  const lowScore = s.gtScore != null && s.gtScore < 50

  return (
    <article className={`vcard reveal${flipped ? ' flipped' : ''}${v.hidden ? ' hidden' : ''}`} data-delay={String((i % 3) + 1)}>
      <div className="vcard-inner">
        <div className="vface front" aria-hidden={flipped}>
          <div className="vtop">
            <span className="vtoken">
              {v.token.image && !broken
                ? <img src={v.token.image} alt="" referrerPolicy="no-referrer" loading="lazy" onError={() => setBroken(true)} />
                : <span className="vtoken-dot" aria-hidden="true">{v.token.symbol.slice(0, 1)}</span>}
              <span>{v.token.symbol}</span>
            </span>
            <span className={`vchange ${v.change24h >= 0 ? 'up' : 'down'}`}>{pct(v.change24h, lang)}</span>
          </div>
          <div className="vart">
            <img className="vsvg" src={villainArt(v.archetype)} alt={arch} loading="lazy" />
            {s.minions > 0 && (
              <div className="minions" aria-hidden="true">
                {Array.from({ length: s.minions }, (_, k) => <span key={k}><img src={MINION_ART} alt="" loading="lazy" /></span>)}
              </div>
            )}
          </div>
          <div className="vstats">
            <p className="vname">{arch}</p>
            {v.hidden ? (
              <p className="vhidden">{t('villains.hidden')}{lowScore ? ` · ${t('villains.score')} ${s.gtScore}/100` : ''}</p>
            ) : (
              <>
                <div className="vrow">
                  <span>{t('villains.attack')}</span><b className="mono">{num(s.attackMs / 1000, lang, 2)} s</b>
                  <span className="meter"><i style={{ width: `${speed * 100}%` }} /></span>
                </div>
                <div className="vrow">
                  <span>{t('villains.hp')}</span><b className="mono">{num(s.hp, lang)}</b>
                  <span className="meter"><i style={{ width: `${health * 100}%` }} /></span>
                </div>
                <div className="vrow"><span>{t('villains.minions')}</span><b className="mono">{num(s.minions, lang)}</b></div>
              </>
            )}
            <div className="vprize">
              {v.hidden ? <span /> : (
                <span className="prize-line">
                  <small>{t('villains.prize')}</small>
                  <b>{usd(v.prize.perCatchUsd, lang)}</b>
                  <small>{t('villains.guest')} {usd(v.prize.guestPerCatchUsd, lang)}</small>
                </span>
              )}
              <button className="flip" onClick={() => setFlipped(true)} tabIndex={flipped ? -1 : 0}>{t('villains.flip')}</button>
            </div>
          </div>
        </div>
        <div className="vface back" aria-hidden={!flipped}>
          <div className="vtop"><b>{v.token.symbol}</b><span className="vname">{arch}</span></div>
          <div className="back-body">
            <p>{t(`archd.${v.archetype}` as Key)}</p>
            <dl>
              <dt>{t('villains.liq')}</dt><dd>{compactUsd(v.pool.liquidityUsd, lang)}</dd>
              <dt>{t('villains.vol')}</dt><dd>{s.sigmaPct == null ? '–' : `${num(s.sigmaPct, lang, 1)}%`}</dd>
              <dt>{t('villains.top10')}</dt><dd>{s.top10 == null ? '–' : `${num(s.top10, lang, 1)}%`}</dd>
              <dt>{t('villains.sells')}</dt><dd>{num(s.sellRatio, lang, 2)}</dd>
              <dt>{t('villains.age')}</dt><dd>{num(s.ageHours, lang)} {t('villains.hours')}</dd>
              <dt>{t('villains.score')}</dt><dd>{s.gtScore ?? '–'}</dd>
            </dl>
          </div>
          <button className="flip" onClick={() => setFlipped(false)} tabIndex={flipped ? 0 : -1}>{t('villains.back')}</button>
        </div>
      </div>
    </article>
  )
}

export function Villains({ data, error }: { data: VillainsResponse | null; error: boolean }) {
  const { t, lang } = useI18n()
  const updated = data ? new Date(data.updatedAt) : null
  return (
    <section id="villains">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>{t('villains.title')}</h2>
          <p className="lede">{t('villains.body')}</p>
        </div>
        {!data && !error && <p className="mono note" role="status">{t('villains.loading')}</p>}
        {data?.snapshot && <p className="mono note" role="status">{t('villains.error')}</p>}
        <div className="vgrid">
          {data
            ? data.villains.map((v, i) => <Card key={v.id} v={v} i={i} />)
            : Array.from({ length: 6 }, (_, i) => <div className="skeleton" key={i} />)}
        </div>
        <div className="attrib">
          <GeckoAttribution
            suffix={
              updated ? (
                <span>· {t('villains.updated')} {updated.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })}</span>
              ) : undefined
            }
          />
        </div>
      </div>
    </section>
  )
}
