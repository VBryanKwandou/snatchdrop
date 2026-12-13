// Shared machine-translation helper for web/scripts/translate.mjs and
// app/scripts/translate-app.mjs.
//
// Product and network names are proper nouns. They must reach every language unchanged,
// so the engine never sees them: each one is swapped for a {T<n>} token before the
// request and swapped back after. A string whose tokens come back damaged is retried
// alone; if it is still damaged the caller keeps its previous translation.

export const NAMES = [
  'Seeker Genesis Token',
  'Mobile Wallet Adapter',
  'Seed Vault',
  'GeckoTerminal',
  'CoinGecko',
  'Snatchdrop',
  'Solana',
  'Seeker',
  'SNATCH',
  'SKR',
]

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const NAME_RE = NAMES.map((n) => [n, new RegExp(`(?<![\\w-])${escape(n)}(?![\\w-])`, 'g')])

export const hasName = (text) => NAME_RE.some(([, re]) => text.search(re) !== -1)

// Value of any Unicode decimal digit. Some engines answer in local digits (٠, ০, ๐).
function digit(ch) {
  const cp = ch.codePointAt(0)
  let start = cp
  while (start > 0 && /\p{Nd}/u.test(String.fromCodePoint(start - 1))) start--
  return (cp - start) % 10
}

function shield(text) {
  const names = []
  let s = text
  for (const [name, re] of NAME_RE) {
    s = s.replace(re, () => {
      names.push(name)
      return `{T${names.length - 1}}`
    })
  }
  return { s, names }
}

function unshield(text, names) {
  let out = String(text)
    .replace(/[{｛]\s*[TtТт]\s*(\p{Nd}+)\s*[}｝]/gu, (m, d) => {
      const i = Number([...d].map(digit).join(''))
      return names[i] ?? m
    })
  // every protected name must be back, and no token may be left over
  const count = (str, sub) => str.split(sub).length - 1
  const want = {}
  for (const n of names) want[n] = (want[n] || 0) + 1
  for (const [n, k] of Object.entries(want)) if (count(out, n) < k) return null
  if (/[{｛]\s*[TtТт]\s*\p{Nd}+\s*[}｝]/u.test(out)) return null
  return out
}

// Keep {placeholders} from the source intact even if the engine touched their spacing.
export function fixPlaceholders(source, v) {
  let out = v
  for (const ph of source.match(/\{\w+\}/g) || []) {
    if (!out.includes(ph)) out = out.replace(/\{\s*\w+\s*\}/, ph)
  }
  return out
}

async function request(texts, tl) {
  const body = new URLSearchParams()
  for (const t of texts) body.append('q', t)
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = await fetch(
      `https://translate.googleapis.com/translate_a/t?client=gtx&sl=en&tl=${encodeURIComponent(tl)}`,
      { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body },
    ).catch(() => null)
    if (r?.ok) {
      const j = await r.json()
      const arr = Array.isArray(j) ? j.map((x) => (Array.isArray(x) ? x[0] : x)) : [j]
      if (arr.length === texts.length) return arr
    }
    await sleep(1500 * (attempt + 1))
  }
  throw new Error(`failed ${tl}`)
}

// Translate English strings into language `tl`. Returns one entry per input: the
// translation, or null when a protected name could not be kept.
export async function translate(texts, tl) {
  const shielded = texts.map(shield)
  const raw = await request(shielded.map((x) => x.s), tl)
  const out = raw.map((v, i) => unshield(v ?? '', shielded[i].names))
  for (let i = 0; i < out.length; i++) {
    if (out[i] !== null) continue
    await sleep(150)
    const [again] = await request([shielded[i].s], tl).catch(() => [null])
    out[i] = again == null ? null : unshield(again, shielded[i].names)
  }
  return out.map((v, i) => (v === null ? null : fixPlaceholders(texts[i], v)))
}

export { sleep }
