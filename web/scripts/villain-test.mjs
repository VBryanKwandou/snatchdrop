// Safety filter checks for computeStats. Run: node scripts/villain-test.mjs
import assert from 'node:assert/strict'
import { computeStats } from '../api/_lib/villain.js'

const base = { liquidityUsd: 250_000, sigma: 0.05, top10: 20, sells: 10, buys: 20, freeze: 'no', mint: 'no', gtScore: 80, createdAt: '2026-01-01T00:00:00Z', now: Date.parse('2026-12-19T00:00:00Z') }
const hidden = (over) => computeStats({ ...base, ...over }).hidden

assert.equal(hidden({ honeypot: true }), true, 'is_honeypot: true hides the coin')
assert.equal(hidden({ honeypot: 'yes' }), true, 'a "yes" string hides it too')
assert.equal(hidden({ honeypot: false }), false)
assert.equal(hidden({ honeypot: 'unknown' }), false, '"unknown" is not a verdict')
assert.equal(hidden({ honeypot: null }), false)
assert.equal(hidden({ gtScore: 49 }), true)
assert.equal(hidden({ liquidityUsd: 1000 }), true)
assert.equal(hidden({ infoMissing: true }), true)
console.log('villain-test: 8 checks passed')
