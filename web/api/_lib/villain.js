// Turns real token data into villain stats. Every number comes from one CoinGecko field.
// See KONSEP / README "Villain stats" for the reasoning behind each formula.
import { cg } from './cg.js'

const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
export const MAX_CATCHES_PER_DAY = 100
export const PLAYER_HIT = 10
export const MINION_HP = 40

// mint_authority and freeze_authority answer "yes" or "no"; is_honeypot answers true, false or "unknown".
export const isHoneypot = (flag) => flag === true || /^(true|yes)$/i.test(String(flag))

export function hourlyVolatility(ohlcv) {
  // ohlcv_list is newest first: [ts, o, h, l, c, v]
  const closes = ohlcv.map((x) => Number(x[4])).filter((x) => x > 0).reverse()
  const r = []
  for (let i = 1; i < closes.length; i++) r.push(Math.log(closes[i] / closes[i - 1]))
  if (r.length < 3) return null
  const m = r.reduce((s, x) => s + x, 0) / r.length
  return Math.sqrt(r.reduce((s, x) => s + (x - m) ** 2, 0) / (r.length - 1))
}

export function computeStats({ liquidityUsd, sigma, top10, sells, buys, freeze, mint, honeypot, gtScore, createdAt, infoMissing = false, now = Date.now() }) {
  const ageHours = (now - Date.parse(createdAt)) / 36e5
  const newPool = ageHours < 24
  const reasons = []
  let hidden = false
  if (infoMissing) { hidden = true; reasons.push('token safety data could not be read') }
  if (gtScore != null && gtScore < 50) { hidden = true; reasons.push(`GeckoTerminal score ${Math.round(gtScore)} is below 50`) }
  if (isHoneypot(honeypot)) { hidden = true; reasons.push('flagged as a honeypot') }
  if (!(liquidityUsd > 1000)) { hidden = true; reasons.push('pool liquidity under $1,000') }

  const attackMs = Math.round(clamp(2 - 3 * (sigma ?? 0.1), 0.6, 2) * 1000)
  const hp = Math.max(30, Math.round(100 * Math.log10(Math.max(liquidityUsd, 1000) / 1000)))
  const minions = Math.min(4, Math.floor((top10 ?? 0) / 10))
  const sellRatio = buys > 0 ? sells / buys : 1
  const dump = sellRatio >= 1
  const dailyUsd = 0.005 * liquidityUsd * (newPool ? 0.5 : 1)
  const perCatchUsd = dailyUsd / MAX_CATCHES_PER_DAY

  let archetype = 'warden'
  if (freeze === 'yes') archetype = 'frostbite'
  else if (mint === 'yes') archetype = 'printer'
  else if (dump) archetype = 'dumper'
  else if (minions >= 3) archetype = 'hoarder'
  else if ((sigma ?? 0) >= 0.25) archetype = 'jitter'
  else if (newPool) archetype = 'fresh'

  return {
    hidden, reasons,
    stats: {
      attackMs, hp, minions, dump, sellRatio: +sellRatio.toFixed(2),
      freeze: freeze === 'yes', mint: mint === 'yes', newPool, ageHours: Math.round(ageHours),
      sigmaPct: sigma == null ? null : +(sigma * 100).toFixed(1), top10: top10 ?? null,
      gtScore: gtScore == null ? null : Math.round(gtScore),
    },
    prize: { dailyUsd: +dailyUsd.toFixed(2), perCatchUsd: +perCatchUsd.toFixed(2), guestPerCatchUsd: +(perCatchUsd * 0.25).toFixed(2) },
    archetype,
  }
}

export function minDuelMs(stats) {
  // Fastest humanly plausible clear: 8 taps per second on every hit point.
  const taps = Math.ceil((stats.hp + stats.minions * MINION_HP) / PLAYER_HIT)
  return Math.round((taps / 8) * 1000)
}

export async function loadVillains(limit = 10) {
  const tp = await cg('/onchain/networks/solana/trending_pools?duration=24h&include=base_token', 300_000)
  const included = new Map((tp.included || []).map((t) => [t.id, t.attributes]))
  const pools = (tp.data || []).slice(0, limit)
  const out = await Promise.all(pools.map(async (p) => {
    const a = p.attributes
    const baseId = p.relationships?.base_token?.data?.id || ''
    const tokenAddress = baseId.replace(/^solana_/, '')
    const [ohlcv, info] = await Promise.all([
      cg(`/onchain/networks/solana/pools/${a.address}/ohlcv/hour?aggregate=1&limit=24`, 300_000).catch(() => null),
      cg(`/onchain/networks/solana/tokens/${tokenAddress}/info`, 900_000).catch(() => null),
    ])
    const ia = info?.data?.attributes || {}
    const base = included.get(baseId) || {}
    const tx = a.transactions?.h24 || {}
    const sigma = hourlyVolatility(ohlcv?.data?.attributes?.ohlcv_list || [])
    const computed = computeStats({
      liquidityUsd: Number(a.reserve_in_usd), sigma,
      top10: ia.holders?.distribution_percentage?.top_10 != null ? Number(ia.holders.distribution_percentage.top_10) : null,
      sells: tx.sells || 0, buys: tx.buys || 0,
      freeze: ia.freeze_authority, mint: ia.mint_authority, honeypot: ia.is_honeypot,
      gtScore: ia.gt_score ?? null, createdAt: a.pool_created_at, infoMissing: !info?.data,
    })
    return {
      id: a.address,
      token: {
        address: tokenAddress, symbol: ia.symbol || base.symbol || a.name.split(' / ')[0], name: ia.name || base.name || a.name,
        image: ia.image_url && ia.image_url !== 'missing.png' ? ia.image_url : base.image_url || null,
      },
      pool: { name: a.name, liquidityUsd: Math.round(Number(a.reserve_in_usd)), volume24hUsd: Math.round(Number(a.volume_usd?.h24 || 0)) },
      priceUsd: Number(a.base_token_price_usd),
      change24h: Number(a.price_change_percentage?.h24 || 0),
      ...computed,
    }
  }))
  return { updatedAt: new Date().toISOString(), source: 'CoinGecko API (onchain: trending pools, OHLCV, token info)', villains: out }
}
