// Public proof: treasury, prize mint and the latest claims straight from devnet.
import { devnet, prizeMint, treasury, getAssociatedTokenAddressSync, TOKEN_2022_PROGRAM_ID } from './_lib/solana.js'
import { send, preflight } from './_lib/http.js'

export default async function handler(req, res) {
  if (preflight(req, res)) return
  try {
    const t = treasury().publicKey
    const mint = prizeMint()
    const ata = getAssociatedTokenAddressSync(mint, t, false, TOKEN_2022_PROGRAM_ID)
    const [sigs, bal, sol] = await Promise.all([
      devnet().getSignaturesForAddress(ata, { limit: 200 }),
      devnet().getTokenAccountBalance(ata),
      devnet().getBalance(t),
    ])
    const claims = sigs.filter((s) => !s.err && s.memo && s.memo.includes('snatchdrop|v1|'))
    send(res, 200, {
      cluster: 'devnet', treasury: t.toBase58(), prizeMint: mint.toBase58(),
      treasuryPrizeBalance: bal.value.uiAmountString, treasurySol: sol / 1e9,
      claimsCounted: claims.length,
      latest: claims.slice(0, 8).map((s) => ({ signature: s.signature, time: s.blockTime, memo: s.memo.replace(/^\[\d+\]\s*/, '') })),
    }, 's-maxage=30')
  } catch (e) {
    send(res, 502, { error: e.message })
  }
}
