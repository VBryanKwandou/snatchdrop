// Duel rules. Same numbers as the web demo (web/src/lib/duel.ts) and the server's claim check.
import type { Villain } from './types'

export const PLAYER_HP = 100
export const PLAYER_HIT = 10
export const MINION_HP = 40
export const GUARD_HIT = 12
export const DUMP_HIT = 15
export const WINDUP_MS = 450
export const FREEZE_MS = 1500

export type Fight = {
  v: Villain
  guard: number
  minions: number[]
  me: number
  phase: 'fight' | 'won' | 'lost'
  frozenUntil: number
  froze: boolean
  printed: boolean
  winding: boolean
  dodged: boolean
  note: 'duel.frozen' | 'duel.healed' | 'duel.dodged' | null
  hits: number
  startedAt: number
  endedAt: number
}

export function startFight(v: Villain, now = Date.now()): Fight {
  return {
    v,
    guard: v.stats.hp,
    minions: Array.from({ length: v.stats.minions }, () => MINION_HP),
    me: PLAYER_HP,
    phase: 'fight',
    frozenUntil: 0,
    froze: false,
    printed: false,
    winding: false,
    dodged: false,
    note: null,
    hits: 0,
    startedAt: now,
    endedAt: 0,
  }
}

// One tap from the player. Helpers soak hits before the guard does.
export function tap(f: Fight, now: number): Fight {
  if (f.phase !== 'fight' || now < f.frozenUntil) return f
  const minions = [...f.minions]
  const i = minions.findIndex((hp) => hp > 0)
  let guard = f.guard
  if (i >= 0) minions[i] = Math.max(0, minions[i] - PLAYER_HIT)
  else guard = Math.max(0, guard - PLAYER_HIT)
  const won = guard <= 0 && minions.every((hp) => hp <= 0)
  return { ...f, minions, guard, hits: f.hits + 1, phase: won ? 'won' : 'fight', endedAt: won ? now : 0 }
}

// A swipe during the wind-up makes the next strike miss.
export function dodge(f: Fight): Fight {
  if (f.phase !== 'fight' || !f.winding || f.dodged) return f
  return { ...f, dodged: true, note: 'duel.dodged' }
}

// The guard's strike at the end of a wind-up, with its one-off skills.
export function strike(f: Fight, now: number): Fight {
  if (f.phase !== 'fight') return f
  const { stats } = f.v
  let { guard, froze, printed, frozenUntil } = f
  let note: Fight['note'] = null
  if (stats.freeze && !froze && guard < stats.hp * 0.6) {
    froze = true
    frozenUntil = now + FREEZE_MS
    note = 'duel.frozen'
  }
  if (stats.mint && !printed && guard < stats.hp * 0.5) {
    printed = true
    guard = Math.min(stats.hp, guard + Math.round(stats.hp * 0.2))
    note = 'duel.healed'
  }
  const me = f.dodged ? f.me : Math.max(0, f.me - (stats.dump ? DUMP_HIT : GUARD_HIT))
  if (f.dodged && !note) note = 'duel.dodged'
  return { ...f, guard, froze, printed, frozenUntil, note, me, winding: false, dodged: false, phase: me <= 0 ? 'lost' : 'fight', endedAt: me <= 0 ? now : 0 }
}

export const totalHp = (v: Villain) => v.stats.hp + v.stats.minions * MINION_HP
