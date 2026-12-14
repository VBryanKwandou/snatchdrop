import type { ReactNode } from 'react'

type GeckoAttributionProps = {
  compact?: boolean
  suffix?: ReactNode
}

export function GeckoAttribution({ compact = false, suffix }: GeckoAttributionProps) {
  return (
    <div className={compact ? 'cg-attrib compact' : 'cg-attrib'}>
      <a
        className="cg-link"
        href="https://www.geckoterminal.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="/brand/geckoterminal-symbol.svg"
          alt=""
          aria-hidden="true"
          width={18}
          height={18}
          className="cg-mark"
        />
        <span>On-chain data provided by GeckoTerminal</span>
      </a>
      <a
        className="cg-link cg-api-link"
        href="https://www.coingecko.com/en/api/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Powered by Coingecko API"
      >
        <span>Powered by</span>
        <img
          src="/brand/coingecko-light.png"
          alt="CoinGecko API"
          width={512}
          height={89}
          className="cg-logo cg-logo-light"
        />
        <img
          src="/brand/coingecko-dark.png"
          alt="CoinGecko API"
          width={512}
          height={89}
          className="cg-logo cg-logo-dark"
        />
      </a>
      {suffix}
    </div>
  )
}
