import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { num, pct } from '../lib/format'
import { useInView } from '../lib/useReveal'

function CountUp({ to, format }: { to: number; format: (n: number) => string }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref)
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    let raf = 0
    const t0 = performance.now()
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1300)
      setV(to * (1 - Math.pow(1 - k, 3)))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <b ref={ref}>{format(Math.round(v))}</b>
}

export function Problem() {
  const { t, lang } = useI18n()
  return (
    <section className="problem" id="problem">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>{t('problem.title')}</h2>
          <p className="lede">{t('problem.body')}</p>
        </div>
        <div className="stats">
          <article className="stat reveal" data-delay="1">
            <CountUp to={66} format={(n) => pct(n, lang, false)} />
            <p>{t('problem.stat1')}</p>
            <small>{t('problem.stat1src')}</small>
          </article>
          <article className="stat reveal" data-delay="2">
            <CountUp to={-64} format={(n) => pct(n, lang)} />
            <p>{t('problem.stat2')}</p>
            <small>{t('problem.stat2src')}</small>
          </article>
          <article className="stat reveal" data-delay="3">
            <CountUp to={1} format={(n) => num(n, lang)} />
            <p>{t('problem.stat3')}</p>
            <small>{t('problem.stat3src')}</small>
          </article>
        </div>
        <p className="fix reveal">{t('problem.fix')}</p>
      </div>
    </section>
  )
}
