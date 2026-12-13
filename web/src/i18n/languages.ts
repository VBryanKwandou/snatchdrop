// Language codes offered in the picker. Names are rendered natively with Intl.DisplayNames.
// 'en' and 'id' are written by hand; every other file in /locales is machine translated.
export const HUMAN = ['en', 'id'] as const
export const CODES = [
  'en','id','es','pt','fr','de','it','nl','pl','tr','ru','uk','ar','fa','he','hi','bn','ur','pa','gu','mr','ta','te','kn','ml','si','ne',
  'zh-CN','zh-TW','ja','ko','vi','th','ms','tl','my','km','lo','jv','su','ceb','ilo','haw','mi','sm','to','fj',
  'af','sq','am','hy','az','eu','be','bs','bg','ca','co','hr','cs','da','eo','et','fi','fy','gl','ka','el','ht','ha','hu','is','ig','ga',
  'kk','rw','ku','ky','la','lv','lt','lb','mk','mg','mt','mn','no','ny','or','ps','ro','gd','sr','st','sn','sd','sk','sl','so','sw','sv',
  'tg','tt','tk','ug','uz','cy','xh','yi','yo','zu','as','ay','bm','bho','ckb','dv','doi','ee','gn','gom','kri','lg','ln','lus','mai',
  'mni-Mtei','om','qu','sa','ti','ts','ak','ab','ace','ach','alz','av','awa','ba','bal','ban','bbc','bci','bem','bew','bik','br','bts',
  'btx','bua','ch','ce','chk','cv','crh','fo','fon','fur','ff','gaa','gv','hil','hrx','iba','jam','kac','kl','kek','kha','ktu','kv','kg',
  'kr','li','lij','lmo','ltg','luo','mad','mak','mam','mfe','min','ms-Arab','nhe','nr','nso','nus','oc','os','pag','pam','pap','rom','rn',
  'sah','sat','se','sg','shn','szl','tcy','tet','tiv','tpi','tum','tyv','udm','ve','vec','war','wo','yua','zap',
] as const
export type Code = (typeof CODES)[number]
export const RTL = new Set(['ar', 'fa', 'he', 'ur', 'ps', 'sd', 'ug', 'yi', 'ckb', 'dv', 'bal', 'ms-Arab'])

export function nativeName(code: string): string {
  try {
    const n = new Intl.DisplayNames([code], { type: 'language' }).of(code)
    if (n && n.toLowerCase() !== code.toLowerCase()) return n.charAt(0).toLocaleUpperCase(code) + n.slice(1)
  } catch { /* fall through */ }
  try { return new Intl.DisplayNames(['en'], { type: 'language' }).of(code) || code } catch { return code }
}
export function englishName(code: string): string {
  try { return new Intl.DisplayNames(['en'], { type: 'language' }).of(code) || code } catch { return code }
}
