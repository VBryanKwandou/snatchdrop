import { useI18n } from '../i18n'
import { pct, price } from '../lib/format'
import type { Villain } from '../lib/types'

// Live prices of today's coins. The list is drawn twice so the loop has no seam.
export function Ticker({ villains }: { villains: Villain[] | null }) {
  const { lang } = useI18n()
  const list = villains || []
  const row = (copy: number) => list.map((v) => (
    <span key={`${copy}-${v.id}`}>
      {v.token.symbol} {price(v.priceUsd, lang)}{' '}
      <span className={v.change24h >= 0 ? 'up' : 'down'}>{pct(v.change24h, lang)}</span>
    </span>
  ))
  return (
    <div className="ticker" aria-label="Trending Solana pools. Source: GeckoTerminal">
      <div className="ticker-track">
        {list.length ? row(0) : <span>Source: GeckoTerminal · Solana · trending pools</span>}
        <span aria-hidden="true" className="ticker-copy">{row(1)}</span>
      </div>
    </div>
  )
}
