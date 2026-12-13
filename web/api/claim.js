// After a won duel: checks the ticket and the fight log, then returns a fee-paid claim
// transaction that the player signs with their wallet.
import { verifyTicket } from './_lib/ticket.js'
import { buildClaimTx, claimsToday, parsePlayer } from './_lib/solana.js'
import { PLAYER_HIT, MINION_HP } from './_lib/villain.js'
import { send, preflight, readJson } from './_lib/http.js'

export default async function handler(req, res) {
  if (preflight(req, res)) return
  if (req.method !== 'POST') return send(res, 405, { error: 'POST only' })
  try {
    const { ticket, wallet, log } = await readJson(req)
    const t = verifyTicket(ticket)
    const player = parsePlayer(wallet)
    if (t.w !== player.toBase58()) return send(res, 403, { error: 'Ticket belongs to another wallet' })
    const age = Date.now() - t.iat
    if (age > 15 * 60_000) return send(res, 410, { error: 'Duel ticket expired. Start a new duel.' })
    const duration = Number(log?.durationMs || 0)
    const hits = Number(log?.hits || 0)
    const needed = Math.ceil((t.hp + t.mn * MINION_HP) / PLAYER_HIT)
    if (!log?.won) return send(res, 400, { error: 'Duel was not won' })
    if (hits < needed) return send(res, 400, { error: 'Fight log does not add up' })
    if (duration < t.min || duration > age + 5_000) return send(res, 400, { error: 'Fight was faster than humanly possible' })
    const already = await claimsToday(player)
    if (already.includes(t.t)) return send(res, 409, { error: `You already took today's ${t.sym} drop.` })
    const built = await buildClaimTx({ player, amountUi: t.prize, tokenAddress: t.t })
    send(res, 200, { ...built, amountUi: t.prize, symbol: 'SNATCH', coin: t.sym })
  } catch (e) {
    send(res, 400, { error: e.message })
  }
}
