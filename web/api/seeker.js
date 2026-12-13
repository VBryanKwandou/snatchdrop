// Checks a wallet for a Seeker Genesis Token on mainnet (read only).
import { getSeekerGenesisTokens } from '@solana-mobile/skr-genesis-token'
import { address, createSolanaRpc } from '@solana/kit'
import { send, preflight } from './_lib/http.js'

export async function seekerStatus(wallet) {
  const rpc = createSolanaRpc(process.env.MAINNET_RPC || 'https://api.mainnet-beta.solana.com')
  const tokens = await getSeekerGenesisTokens(rpc, address(wallet))
  return tokens.length ? { seeker: true, memberNumber: tokens[0].memberNumber.toString(), mint: tokens[0].mint } : { seeker: false }
}

export default async function handler(req, res) {
  if (preflight(req, res)) return
  const wallet = String(req.query?.wallet || req.query?.address || '')
  try {
    address(wallet)
  } catch {
    return send(res, 400, { error: 'Wallet address is not valid' })
  }
  try {
    send(res, 200, { wallet, ...(await seekerStatus(wallet)) }, 's-maxage=60')
  } catch (e) {
    send(res, 502, { error: e.message })
  }
}
