import { loadVillains } from './_lib/villain.js'
import { send, preflight } from './_lib/http.js'

export default async function handler(req, res) {
  if (preflight(req, res)) return
  try {
    const data = await loadVillains(10)
    send(res, 200, { ...data, attribution: 'On-chain data provided by GeckoTerminal', attributionUrl: 'https://www.geckoterminal.com' }, 's-maxage=300, stale-while-revalidate=600')
  } catch (e) {
    send(res, 502, { error: e.message })
  }
}
