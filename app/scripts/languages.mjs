// Writes src/snatch/strings/languages.json: every language in the web picker with its
// native and English name, computed here because Hermes ships without Intl.DisplayNames.
import fs from 'node:fs'
import { CODES, HUMAN, RTL } from '../../web/src/i18n/languages.ts'

const cap = (s, code) => s.charAt(0).toLocaleUpperCase(code) + s.slice(1)
function name(code, inLang) {
  try {
    const n = new Intl.DisplayNames([inLang], { type: 'language' }).of(code)
    if (n && n.toLowerCase() !== code.toLowerCase()) return cap(n, inLang)
  } catch {}
  return null
}
const list = CODES.map((code) => {
  const en = name(code, 'en') || code
  return { code, name: name(code, code) || en, en, human: HUMAN.includes(code), rtl: RTL.has(code) }
})
fs.writeFileSync('src/snatch/strings/languages.json', JSON.stringify(list))
console.log('languages', list.length)
