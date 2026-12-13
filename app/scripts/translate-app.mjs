// Machine-translates src/snatch/strings/en.ts into every language in languages.json except
// the hand-written ones. Output: src/snatch/strings/machine.json. The app labels these
// languages as machine translated. Product names are kept as they are (see
// ../web/scripts/mt.mjs, shared with the website).
//   node scripts/translate-app.mjs          only keys missing for each language
//   node scripts/translate-app.mjs --all    re-translate everything
//   node scripts/translate-app.mjs --names  re-translate only keys that contain a product name
import fs from 'node:fs'
import en from '../src/snatch/strings/en.ts'
import { translate, hasName, sleep } from '../../web/scripts/mt.mjs'

const OUT = 'src/snatch/strings/machine.json'
const all = process.argv.includes('--all')
const names = process.argv.includes('--names')
const langs = JSON.parse(fs.readFileSync('src/snatch/strings/languages.json', 'utf8')).filter((l) => !l.human)
const keys = Object.keys(en)
const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {}

const out = {}
let done = 0, added = 0, kept = 0
const failed = []
for (const { code } of langs) {
  const have = all ? {} : old[code] || {}
  const todo = keys.filter((k) => !(k in have) || (names && hasName(en[k])))
  const dict = { ...have }
  try {
    for (let i = 0; i < todo.length; i += 30) {
      const slice = todo.slice(i, i + 30)
      const res = await translate(slice.map((k) => en[k]), code)
      slice.forEach((k, j) => {
        if (res[j] !== null) dict[k] = res[j]
        else if (!(k in dict)) dict[k] = en[k]
        else kept++
      })
      added += slice.length
      await sleep(120)
    }
    out[code] = Object.fromEntries(keys.filter((k) => k in dict).map((k) => [k, dict[k]]))
    done++
  } catch {
    if (old[code]) out[code] = old[code]
    failed.push(code)
  }
  if (done % 25 === 0) console.log(`${done}/${langs.length}`)
}
fs.writeFileSync(OUT, JSON.stringify(out))
console.log(`done ${done}/${langs.length}; strings sent ${added}; kept old (name damaged) ${kept}; failed: ${failed.join(',') || 'none'}`)
