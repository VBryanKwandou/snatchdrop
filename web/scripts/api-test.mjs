// End-to-end test of the API handlers against live CoinGecko and Solana devnet.
import fs from 'node:fs'
import { Keypair, Transaction } from '@solana/web3.js'
for (const l of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) { const m = l.match(/^([A-Z0-9_]+)=(.*)$/); if (m) process.env[m[1]] = m[2] }

const call = async (mod, { method = 'GET', query = {}, body } = {}) => {
  const h = (await import(`../api/${mod}.js`)).default
  return new Promise((resolve) => {
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v }, status(c) { this.code = c; return this }, send(b) { resolve({ code: this.code, body: JSON.parse(b) }) } }
    h({ method, query, body }, res)
  })
}
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1 }

const v = await call('villains')
ok(v.code === 200 && v.body.villains.length > 0, `villains: ${v.body.villains?.length} loaded, ${v.body.villains?.filter((x) => x.hidden).length} hidden`)
for (const x of v.body.villains) console.log('   ', x.token.symbol.padEnd(10), x.archetype.padEnd(9), 'atk', x.stats.attackMs, 'hp', x.stats.hp, 'min', x.stats.minions, '$', x.prize.perCatchUsd, x.hidden ? 'HIDDEN: ' + x.reasons.join('; ') : '')

const sk = await call('seeker', { query: { wallet: 'D2ehKLUQApN8ZxcANjwuTJC7bk7BMJn2voofXy17tCrs' } })
ok(sk.code === 200, `seeker check (SDK doc wallet): ${JSON.stringify(sk.body)}`)

const player = Keypair.generate()
const target = v.body.villains.find((x) => !x.hidden)
const d = await call('duel', { method: 'POST', body: { wallet: player.publicKey.toBase58(), villainId: target.id } })
ok(d.code === 200 && d.body.ticket, `duel started vs ${target.token.symbol}: prize $${d.body.prizeUsd} (seeker=${d.body.seeker})`)

const bad = await call('claim', { method: 'POST', body: { ticket: d.body.ticket, wallet: player.publicKey.toBase58(), log: { won: true, hits: 999, durationMs: 50 } } })
ok(bad.code === 400, `too-fast fight rejected: ${bad.body.error}`)

const hp = target.stats.hp + target.stats.minions * 40
const minMs = Math.round(Math.ceil(hp / 10) / 8 * 1000)
await new Promise((r) => setTimeout(r, minMs + 300))
const c = await call('claim', { method: 'POST', body: { ticket: d.body.ticket, wallet: player.publicKey.toBase58(), log: { won: true, hits: Math.ceil(hp / 10) + 3, durationMs: minMs + 200 } } })
ok(c.code === 200 && c.body.tx, `claim tx built: ${c.body.amountUi} SNATCH`)

const tx = Transaction.from(Buffer.from(c.body.tx, 'base64'))
tx.partialSign(player)
const s = await call('submit', { method: 'POST', body: { tx: tx.serialize().toString('base64') } })
ok(s.code === 200 && s.body.signature, `claim landed on devnet: ${s.body.explorer || s.body.error}`)

const again = await call('duel', { method: 'POST', body: { wallet: player.publicKey.toBase58(), villainId: target.id } })
ok(again.code === 409, `second claim same day blocked: ${again.body.error}`)

const st = await call('stats')
ok(st.code === 200, `stats: ${st.body.claimsCounted} claims, ${st.body.treasuryPrizeBalance} SNATCH left`)
fs.writeFileSync('scripts/last-e2e.json', JSON.stringify({ at: new Date().toISOString(), player: player.publicKey.toBase58(), villain: target.token.symbol, signature: s.body.signature, explorer: s.body.explorer }, null, 2))
