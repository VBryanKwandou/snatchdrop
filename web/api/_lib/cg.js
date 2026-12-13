// Thin CoinGecko Pro client. The key lives only in server env vars.
const BASE = 'https://pro-api.coingecko.com/api/v3'
const cache = new Map()

export async function cg(path, ttlMs = 60_000) {
  const hit = cache.get(path)
  if (hit && Date.now() - hit.t < ttlMs) return hit.v
  const key = process.env.COINGECKO_API_KEY
  if (!key) throw new Error('COINGECKO_API_KEY is not set')
  const res = await fetch(BASE + path, { headers: { 'x-cg-pro-api-key': key, accept: 'application/json' } })
  if (!res.ok) throw new Error(`CoinGecko ${res.status} on ${path.split('?')[0]}`)
  const v = await res.json()
  cache.set(path, { t: Date.now(), v })
  return v
}
