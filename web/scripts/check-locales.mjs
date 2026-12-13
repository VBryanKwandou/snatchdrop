// Checks every machine-translated string on the website and in the app.
// A string fails when a {placeholder} from the English source is missing or renamed, or
// when a product name (scripts/mt.mjs NAMES) did not survive. A failing string is
// replaced by its English source, which is always correct, if not local.
//   node scripts/check-locales.mjs          fix and report
//   node scripts/check-locales.mjs --dry    report only; exit code 1 if anything fails
import fs from 'node:fs'
import webEn from '../src/i18n/en.ts'
import appEn from '../../app/src/snatch/strings/en.ts'
import { NAMES } from './mt.mjs'

const dry = process.argv.includes('--dry')
const holders = (s) => (s.match(/\{\w+\}/g) || []).sort().join(' ')
const anyBrace = (s) => (s.match(/\{[^}]*\}/g) || []).sort().join(' ')

function valid(source, text) {
  if (typeof text !== 'string' || !text.trim()) return false
  if (holders(source) !== anyBrace(text)) return false
  for (const n of NAMES) {
    const want = source.split(n).length - 1
    if (want && text.split(n).length - 1 < want) return false
  }
  return true
}

function sweep(label, en, dicts, save) {
  let bad = 0
  const byLang = {}
  for (const [lang, dict] of Object.entries(dicts)) {
    for (const [k, src] of Object.entries(en)) {
      if (!(k in dict)) continue
      if (valid(src, dict[k])) continue
      bad++
      byLang[lang] = (byLang[lang] || 0) + 1
      if (!dry) dict[k] = src
    }
  }
  if (!dry && bad) save()
  const top = Object.entries(byLang).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([l, n]) => `${l}:${n}`).join(' ')
  console.log(`${label}: ${bad} strings ${dry ? 'would fall back' : 'now use English'}${top ? ` (${top})` : ''}`)
  return bad
}

const dir = 'public/locales'
const webDicts = Object.fromEntries(
  fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'))]),
)
const webBad = sweep('website', webEn, webDicts, () => {
  for (const [lang, dict] of Object.entries(webDicts)) fs.writeFileSync(`${dir}/${lang}.json`, JSON.stringify(dict))
})

const appFile = '../app/src/snatch/strings/machine.json'
const appDicts = JSON.parse(fs.readFileSync(appFile, 'utf8'))
const appBad = sweep('app', appEn, appDicts, () => fs.writeFileSync(appFile, JSON.stringify(appDicts)))

if (dry && webBad + appBad > 0) process.exitCode = 1
