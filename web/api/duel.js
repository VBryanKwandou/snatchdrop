// Starts a duel: returns a signed ticket that freezes the villain's stats and prize.
import { loadVillains, minDuelMs } from './_lib/villain.js'
import { signTicket } from './_lib/ticket.js'
import { claimsToday, catchesTodayForToken, parsePlayer } from './_lib/solana.js'
import { send, preflight, readJson } from './_lib/http.js'
import { seekerStatus } from './seeker.js'

export default async function handler(req, res) {
  if (preflight(req, res)) return
  if (req.method !== 'POST') return send(res, 405, { error: 'POST only' })
  try {
    const { wallet, villainId } = await readJson(req)
    const player = parsePlayer(wallet)
    const { villains } = await loadVillains(10)
    const v = villains.find((x) => x.id === villainId)
    if (!v) return send(res, 404, { error: 'This coin is no longer guarded. Pull to refresh.' })
    if (v.hidden) return send(res, 403, { error: `Coin hidden: ${v.reasons.join(', ')}` })
    const [already, caught, seeker] = await Promise.all([
      claimsToday(player), catchesTodayForToken(v.token.address), seekerStatus(player.toBase58()).catch(() => ({ seeker: false })),
    ])
    if (already.includes(v.token.address)) return send(res, 409, { error: `You already took today's ${v.token.symbol} drop. A new one opens at 00:00 UTC.` })
    if (caught >= 100) return send(res, 409, { error: `Today's ${v.token.symbol} drop is fully claimed.` })
    const prizeUsd = seeker.seeker ? v.prize.perCatchUsd : v.prize.guestPerCatchUsd
    const ticket = signTicket({
      w: player.toBase58(), v: v.id, t: v.token.address, sym: v.token.symbol,
      hp: v.stats.hp, mn: v.stats.minions, prize: prizeUsd, seeker: !!seeker.seeker,
      min: minDuelMs(v.stats), iat: Date.now(),
    })
    send(res, 200, { ticket, villain: v, prizeUsd, seeker: !!seeker.seeker, memberNumber: seeker.memberNumber || null, catchesToday: caught })
  } catch (e) {
    send(res, 400, { error: e.message })
  }
}
