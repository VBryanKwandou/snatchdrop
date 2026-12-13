// Number and time formatting that never throws on the rarer language tags in the picker.
function locale(lang: string): string {
  try {
    return Intl.NumberFormat.supportedLocalesOf([lang]).length ? lang : 'en'
  } catch {
    return 'en'
  }
}

export function usd(n: number, lang: string): string {
  const digits = n !== 0 && Math.abs(n) < 1 ? 3 : 2
  return new Intl.NumberFormat(locale(lang), { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: digits }).format(n)
}

export function compactUsd(n: number, lang: string): string {
  return new Intl.NumberFormat(locale(lang), { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }).format(n)
}

export function price(n: number, lang: string): string {
  if (!Number.isFinite(n) || n === 0) return '$0'
  if (n >= 1) return usd(n, lang)
  return new Intl.NumberFormat(locale(lang), { style: 'currency', currency: 'USD', maximumSignificantDigits: 3 }).format(n)
}

export function pct(n: number, lang: string, signed = true): string {
  return new Intl.NumberFormat(locale(lang), { style: 'percent', maximumFractionDigits: 1, signDisplay: signed ? 'exceptZero' : 'auto' }).format(n / 100)
}

export function num(n: number, lang: string, digits = 0): string {
  return new Intl.NumberFormat(locale(lang), { maximumFractionDigits: digits }).format(n)
}

export function ago(unixSeconds: number, lang: string): string {
  const rtf = new Intl.RelativeTimeFormat(locale(lang), { numeric: 'auto' })
  const diff = unixSeconds - Date.now() / 1000
  const steps: [number, Intl.RelativeTimeFormatUnit][] = [[60, 'second'], [3600, 'minute'], [86400, 'hour'], [Infinity, 'day']]
  let unit: Intl.RelativeTimeFormatUnit = 'second'
  let size = 1
  for (const [limit, u] of steps) {
    unit = u
    if (Math.abs(diff) < limit) break
    size = limit
  }
  return rtf.format(Math.round(diff / size), unit)
}

export const short = (a: string, n = 4) => (a.length > n * 2 + 1 ? `${a.slice(0, n)}…${a.slice(-n)}` : a)
