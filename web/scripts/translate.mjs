// Machine-translates src/i18n/en.ts into every language in the picker except the
// hand-written ones. Output: public/locales/<code>.json. The UI labels these files as
// machine translated. Product names are kept as they are (see scripts/mt.mjs).
//   node scripts/translate.mjs            only keys missing from each file (after copy changes)
//   node scripts/translate.mjs --all      re-translate every key for every language
//   node scripts/translate.mjs --names    re-translate only keys that contain a product name
//   node scripts/translate.mjs fr de      re-translate every key for the listed languages
import fs from 'node:fs'
import en from '../src/i18n/en.ts'
import { CODES, HUMAN } from '../src/i18n/languages.ts'
import { translate, hasName, sleep } from './mt.mjs'

const args = process.argv.slice(2)
const all = args.includes('--all')
const names = args.includes('--names')
const only = args.filter((a) => !a.startsWith('--'))
const keys = Object.keys(en)
fs.mkdirSync('public/locales', { recursive: true })

const targets = (only.length ? only : CODES).filter((c) => !HUMAN.includes(c))
let done = 0, added = 0, kept = 0
const failed = []
for (const code of targets) {
  const file = `public/locales/${code}.json`
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}
  const fresh = all || only.length > 0
  const todo = keys.filter((k) => fresh || !(k in old) || (names && hasName(en[k])))
  try {
    const out = { ...old }
    for (let i = 0; i < todo.length; i += 30) {
      const slice = todo.slice(i, i + 30)
      const res = await translate(slice.map((k) => en[k]), code)
      slice.forEach((k, j) => {
        if (res[j] !== null) out[k] = res[j]
        else if (!(k in out)) out[k] = en[k]
        else kept++
      })
      added += slice.length
      await sleep(120)
    }
    // write keys in source order; keys removed from en.ts drop out here
    const ordered = Object.fromEntries(keys.filter((k) => k in out).map((k) => [k, out[k]]))
    fs.writeFileSync(file, JSON.stringify(ordered))
    done++
  } catch {
    failed.push(code)
  }
  if (done % 25 === 0) console.log(`${done}/${targets.length}`)
}
console.log(`done ${done}/${targets.length}; strings sent ${added}; kept old (name damaged) ${kept}; failed: ${failed.join(',') || 'none'}`)
