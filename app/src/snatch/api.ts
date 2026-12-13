import { API } from './config'
import type { ClaimBuilt, DuelStart, FightLog, SeekerResult, Stats, VillainsResponse } from './types'

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(API + path, {
    ...init,
    headers: { 'content-type': 'application/json', accept: 'application/json', ...(init?.headers || {}) },
  })
  const text = await r.text()
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    throw new Error(`Server answered ${r.status}`)
  }
  if (!r.ok) {
    const msg = body && typeof body === 'object' && 'error' in body ? String((body as { error: unknown }).error) : `Server answered ${r.status}`
    throw new Error(msg)
  }
  return body as T
}

const post = (body: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(body) })

export const getVillains = () => call<VillainsResponse>('/api/villains')
export const getStats = () => call<Stats>('/api/stats')
export const getSeeker = (address: string) => call<SeekerResult>(`/api/seeker?wallet=${encodeURIComponent(address)}`)
export const startDuel = (wallet: string, villainId: string) => call<DuelStart>('/api/duel', post({ wallet, villainId }))
export const buildClaim = (ticket: string, wallet: string, log: FightLog) => call<ClaimBuilt>('/api/claim', post({ ticket, wallet, log }))
export const submitClaim = (tx: string) => call<{ signature: string; explorer: string }>('/api/submit', post({ tx }))
