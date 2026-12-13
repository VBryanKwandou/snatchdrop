// Copies the official wallet icons that ship inside each wallet's adapter package.
import fs from 'node:fs'
const pick = async (pkg, cls) => { const m = await import(pkg); const a = new m[cls](); return { name: a.name, icon: a.icon, url: a.url } }
const list = [
  ['phantom', '@solana/wallet-adapter-phantom', 'PhantomWalletAdapter'],
  ['solflare', '@solana/wallet-adapter-solflare', 'SolflareWalletAdapter'],
  ['coinbase', '@solana/wallet-adapter-coinbase', 'CoinbaseWalletAdapter'],
  ['trust', '@solana/wallet-adapter-trust', 'TrustWalletAdapter'],
  ['ledger', '@solana/wallet-adapter-ledger', 'LedgerWalletAdapter'],
]
const out = []
for (const [id, pkg, cls] of list) {
  try {
    const w = await pick(pkg, cls)
    const m = w.icon.match(/^data:image\/(svg\+xml|png);base64,(.*)$/)
    const ext = m[1] === 'png' ? 'png' : 'svg'
    fs.writeFileSync(`public/wallets/${id}.${ext}`, Buffer.from(m[2], 'base64'))
    out.push({ id, name: w.name, icon: `/wallets/${id}.${ext}`, url: w.url })
  } catch (e) { console.log('skip', id, e.message) }
}
fs.writeFileSync('src/wallets.json', JSON.stringify(out, null, 2))
console.log(out.map((w) => w.id + ' ' + w.icon).join('\n'))
