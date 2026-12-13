// Saves today's villains to public/data/villains.json. The page falls back to this file
// when the live endpoint cannot reach CoinGecko. The file holds market data only, no keys.
import fs from 'node:fs'

for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
  if (m && !(m[1] in process.env)) process.env[m[1]] = m[2]
}
const { loadVillains } = await import('../api/_lib/villain.js')
const data = await loadVillains(10)
fs.mkdirSync('public/data', { recursive: true })
fs.writeFileSync('public/data/villains.json', JSON.stringify(data, null, 1))
const shown = data.villains.filter((v) => !v.hidden).length
console.log(`saved ${data.villains.length} villains (${shown} shown, ${data.villains.length - shown} hidden) at ${data.updatedAt}`)
