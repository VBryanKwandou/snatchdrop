import type { ApkInfo, SeekerResult, Stats, VillainsResponse } from './types'

async function getJson<T>(url: string): Promise<T> {
  const r = await fetch(url)
  // A missing static file can come back as the HTML app shell; treat anything but JSON as a miss.
  if (!(r.headers.get('content-type') || '').includes('json')) throw new Error(`HTTP ${r.status} from ${url}`)
  const body = await r.json()
  if (!r.ok) throw new Error((body as { error?: string }).error || `HTTP ${r.status}`)
  return body as T
}

// Live data first. If CoinGecko or the function is down, fall back to the last saved snapshot.
export async function loadVillains(): Promise<VillainsResponse> {
  try {
    return await getJson<VillainsResponse>('/api/villains')
  } catch {
    const saved = await getJson<VillainsResponse>('/data/villains.json')
    return { ...saved, snapshot: true }
  }
}

export const loadStats = () => getJson<Stats>('/api/stats')
export const checkSeeker = (wallet: string) => getJson<SeekerResult>(`/api/seeker?wallet=${encodeURIComponent(wallet)}`)
export async function loadApk(): Promise<ApkInfo> {
  const info = await getJson<ApkInfo>('/apk.json')
  if (typeof info.sha256 !== 'string' || typeof info.file !== 'string') throw new Error('apk.json is incomplete')
  return info
}

export const explorer = (kind: 'tx' | 'address', id: string) => `https://explorer.solana.com/${kind}/${id}?cluster=devnet`
