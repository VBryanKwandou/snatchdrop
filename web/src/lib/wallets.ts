// Read-only wallet connection through the Wallet Standard. The page never asks for a transaction.
import { getWallets } from '@wallet-standard/app'
import type { Wallet } from '@wallet-standard/base'
import list from '../wallets.json'

export type WalletInfo = (typeof list)[number]
export const WALLETS: WalletInfo[] = list

type ConnectFeature = { connect: () => Promise<{ accounts: readonly { address: string }[] }> }
type DisconnectFeature = { disconnect: () => Promise<void> }

export function installed(): Map<string, Wallet> {
  const found = new Map<string, Wallet>()
  for (const w of getWallets().get()) {
    if (!w.chains.some((c) => c.startsWith('solana:'))) continue
    const name = w.name.toLowerCase()
    for (const info of WALLETS) if (!found.has(info.id) && name.includes(info.id)) found.set(info.id, w)
  }
  return found
}

export function onWalletsChange(cb: () => void): () => void {
  const api = getWallets()
  const offA = api.on('register', cb)
  const offB = api.on('unregister', cb)
  return () => { offA(); offB() }
}

export async function connect(w: Wallet): Promise<string> {
  const f = w.features['standard:connect'] as ConnectFeature | undefined
  if (!f) throw new Error(`${w.name} cannot connect from this page`)
  const { accounts } = await f.connect()
  const account = accounts[0] ?? w.accounts[0]
  if (!account) throw new Error(`${w.name} did not share an account`)
  return account.address
}

export async function disconnect(w: Wallet | undefined): Promise<void> {
  const f = w?.features['standard:disconnect'] as DisconnectFeature | undefined
  await f?.disconnect().catch(() => undefined)
}

export const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

// On a phone browser with no extension, open this page inside the wallet's own browser.
export function openInWallet(id: string): string | null {
  const url = encodeURIComponent(location.href)
  const ref = encodeURIComponent(location.origin)
  if (id === 'phantom') return `https://phantom.app/ul/browse/${url}?ref=${ref}`
  if (id === 'solflare') return `https://solflare.com/ul/v1/browse/${url}?ref=${ref}`
  return null
}
