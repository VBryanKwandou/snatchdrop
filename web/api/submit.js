import { submitClaim } from './_lib/solana.js'
import { send, preflight, readJson } from './_lib/http.js'

export default async function handler(req, res) {
  if (preflight(req, res)) return
  if (req.method !== 'POST') return send(res, 405, { error: 'POST only' })
  try {
    const { tx } = await readJson(req)
    const signature = await submitClaim(tx)
    send(res, 200, { signature, explorer: `https://explorer.solana.com/tx/${signature}?cluster=devnet` })
  } catch (e) {
    send(res, 400, { error: e.message })
  }
}
