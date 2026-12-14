import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { useI18n } from '../i18n'
import { MINION_ART, villainArt } from '../lib/art'
import { WINDUP_MS, startFight, strike, tap, type Fight } from '../lib/duel'
import { num, usd } from '../lib/format'
import type { Villain } from '../lib/types'
import { Download, Play } from './icons'
import { GeckoAttribution } from './GeckoAttribution'
import { Room, Viewfinder } from './Room'

const SLOTS = [
  { x: 12, y: 24, s: 66, d: 0 },
  { x: 60, y: 17, s: 58, d: -1.2 },
  { x: 36, y: 42, s: 76, d: -2.1 },
  { x: 64, y: 55, s: 62, d: -0.6 },
  { x: 14, y: 61, s: 56, d: -1.7 },
]
const CONFETTI = ['#ff5b24', '#ffc233', '#19c59a', '#2c45ff', '#f2ecdf', '#8fd8ff']

type Float = { id: number; x: number; y: number; text: string }

// Underlines the last two words. Languages written without spaces keep a plain title.
function Title() {
  const { t } = useI18n()
  const words = t('hero.title').split(' ')
  if (words.length < 3) return <h1 className="rise d1">{words.join(' ')}</h1>
  return <h1 className="rise d1">{words.slice(0, -2).join(' ')} <span className="accent">{words.slice(-2).join(' ')}</span></h1>
}

export function Hero({ villains }: { villains: Villain[] | null }) {
  const { t, lang } = useI18n()
  const stage = useRef<HTMLDivElement>(null)

  // Pointer or phone tilt moves the room, the same way the app follows the gyroscope.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const set = (x: number, y: number) => { el.style.setProperty('--px', x.toFixed(3)); el.style.setProperty('--py', y.toFixed(3)) }
    const clamp = (v: number) => Math.max(-1, Math.min(1, v))
    const onMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      set(clamp(((e.clientX - r.left) / r.width) * 2 - 1), clamp(((e.clientY - r.top) / r.height) * 2 - 1))
    }
    const onLeave = () => set(0, 0)
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      set(clamp(e.gamma / 30), clamp((e.beta - 50) / 30))
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    addEventListener('deviceorientation', onTilt)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      removeEventListener('deviceorientation', onTilt)
    }
  }, [])

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <p className="kicker rise">{t('hero.kicker')}</p>
          <Title />
          <p className="lede rise d2">{t('hero.body')}</p>
          <div className="ctas rise d3">
            <a className="btn primary" href="#apk"><Download />{t('hero.ctaApk')}</a>
            <a className="btn" href="#video"><Play />{t('hero.ctaVideo')}</a>
          </div>
          <p className="note rise d4">{t('hero.note')}</p>
        </div>
        <div className="stage" ref={stage}>
          <div className="tilt">
            <div className="phone">
              <PhoneGame villains={villains} lang={lang} />
            </div>
          </div>
          <div className="stage-cap">
            <GeckoAttribution compact suffix={<span>· Solana devnet</span>} />
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneGame({ villains, lang }: { villains: Villain[] | null; lang: string }) {
  const { t } = useI18n()
  const [fight, setFight] = useState<Fight | null>(null)
  const [flash, setFlash] = useState(0)
  const [floats, setFloats] = useState<Float[]>([])
  const [caught, setCaught] = useState(0)
  const [broken, setBroken] = useState<Record<string, boolean>>({})
  const art = useRef<HTMLImageElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const seq = useRef(0)
  const coins = (villains || []).filter((v) => !v.hidden).slice(0, SLOTS.length)

  // The guard's rhythm: pause for attackMs, wind up, strike. Repeats until someone drops.
  const phase = fight?.phase
  const startedAt = fight?.startedAt
  const attackMs = fight?.v.stats.attackMs
  useEffect(() => {
    if (phase !== 'fight' || !attackMs) return
    let alive = true
    let a = 0
    let b = 0
    const cycle = () => {
      a = window.setTimeout(() => {
        if (!alive) return
        setFight((f) => (f && f.phase === 'fight' ? { ...f, winding: true } : f))
        b = window.setTimeout(() => {
          if (!alive) return
          setFight((f) => (f ? strike(f, Date.now()) : f))
          setFlash((k) => k + 1)
          navigator.vibrate?.(40)
          cycle()
        }, WINDUP_MS)
      }, attackMs)
    }
    cycle()
    return () => { alive = false; clearTimeout(a); clearTimeout(b) }
  }, [phase, startedAt, attackMs])

  useEffect(() => {
    if (!fight?.note) return
    const id = setTimeout(() => setFight((f) => (f ? { ...f, note: null } : f)), 1400)
    return () => clearTimeout(id)
  }, [fight?.note])

  useEffect(() => { if (phase === 'won') setCaught((c) => c + 1) }, [phase, startedAt])

  function hit(e: PointerEvent<HTMLButtonElement>) {
    if (!fight || fight.phase !== 'fight') return
    const now = Date.now()
    const box = area.current?.getBoundingClientRect()
    const x = box ? e.clientX - box.left : 0
    const y = box ? e.clientY - box.top : 0
    const frozen = now < fight.frozenUntil
    setFight((f) => (f ? tap(f, now) : f))
    const id = ++seq.current
    setFloats((list) => [...list.slice(-8), { id, x, y, text: frozen ? '0' : '−10' }])
    setTimeout(() => setFloats((list) => list.filter((d) => d.id !== id)), 700)
    if (!frozen) {
      art.current?.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(.9) rotate(-6deg)', filter: 'brightness(1.7)' }, { transform: 'scale(1)' }],
        { duration: 200, easing: 'ease-out' },
      )
    }
  }

  const v = fight?.v
  const guardPct = v ? (fight.guard / v.stats.hp) * 100 : 0
  const helpersLeft = fight ? fight.minions.filter((h) => h > 0).length : 0
  const target = fight ? fight.minions.findIndex((h) => h > 0) : -1

  return (
    <div className="screen">
      <div className="room"><Room /></div>
      <Viewfinder />
      <div className="hud">
        <span className="chip">{villains ? t('duel.coins', { n: coins.length }) : t('duel.loading')}</span>
        <span className="chip">SNATCH × {num(caught, lang)}</span>
      </div>

      {!fight && (
        <div className="coins">
          {coins.map((c, i) => {
            const s = SLOTS[i]
            const style = { left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s, ${s.d * 1.4}s` } as CSSProperties
            return (
              <button key={c.id} className="coin" style={style} onClick={() => setFight(startFight(c))} aria-label={`${c.token.symbol}: ${t(`arch.${c.archetype}` as 'arch.warden')}`}>
                {c.token.image && !broken[c.id]
                  ? <img src={c.token.image} alt="" referrerPolicy="no-referrer" draggable={false} onError={() => setBroken((b) => ({ ...b, [c.id]: true }))} />
                  : <span className="sym">{c.token.symbol.slice(0, 5)}</span>}
              </button>
            )
          })}
          {villains && <p className="tap-hint">{t('hero.tapHint')}</p>}
        </div>
      )}

      {fight && v && (
        <div className="duel" ref={area}>
          {fight.phase === 'fight' && (
            <>
              <div className="bars">
                <span>{t('duel.guard')} · {v.token.symbol} · {t(`arch.${v.archetype}` as 'arch.warden')}</span>
                <div className="bar"><i style={{ width: `${guardPct}%` }} /></div>
                {v.stats.minions > 0 && <span>{t('duel.helpers')}: {helpersLeft}</span>}
                <span>{t('duel.you')}</span>
                <div className="bar me"><i style={{ width: `${fight.me}%` }} /></div>
              </div>
              <button className={`villain-btn${fight.winding ? ' windup' : ''}`} onPointerDown={hit} aria-label={t('duel.guard')}>
                <img ref={art} src={villainArt(v.archetype)} alt="" draggable={false} />
                {v.stats.minions > 0 && (
                  <span className="minion-row" aria-hidden="true">
                    {fight.minions.map((hp, i) => (
                      <img key={i} src={MINION_ART} alt="" draggable={false} className={hp <= 0 ? 'down' : i === target ? 'target' : ''} />
                    ))}
                  </span>
                )}
              </button>
              <p className="duel-hint">{fight.note ? t(fight.note) : t('duel.hint', { s: (v.stats.attackMs / 1000).toFixed(1) })}</p>
              {flash > 0 && <div className="strike" key={flash} />}
              {floats.map((d) => <span key={d.id} className="dmg" style={{ left: d.x, top: d.y }}>{d.text}</span>)}
            </>
          )}
          {fight.phase === 'won' && (
            <div className="win">
              {CONFETTI.concat(CONFETTI).map((c, i) => (
                <i key={i} className="confetti" style={{ background: c, '--dx': `${Math.cos(i * 0.52) * (90 + (i % 3) * 40)}px`, '--dy': `${Math.sin(i * 0.52) * (90 + (i % 4) * 30) - 40}px`, '--r': `${i * 47}deg` } as CSSProperties} />
              ))}
              <span className="kicker">{v.token.symbol}</span>
              <strong>{t('duel.win')}</strong>
              <p>{t('duel.winBody', { amount: usd(v.prize.perCatchUsd, lang) })}</p>
              <a className="btn small primary" href="#apk">{t('duel.claim')}</a>
              <button className="btn small" onClick={() => setFight(null)}>{t('duel.another')}</button>
            </div>
          )}
          {fight.phase === 'lost' && (
            <div className="win lost">
              <img src={villainArt(v.archetype)} alt="" className="gloat" />
              <strong>{t('duel.lose')}</strong>
              <button className="btn small primary" onClick={() => setFight(startFight(v))}>{t('duel.again')}</button>
              <button className="btn small" onClick={() => setFight(null)}>{t('duel.another')}</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
