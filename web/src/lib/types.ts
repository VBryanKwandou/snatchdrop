export type Arch = 'warden' | 'jitter' | 'hoarder' | 'dumper' | 'frostbite' | 'printer' | 'fresh'

export type Villain = {
  id: string
  token: { address: string; symbol: string; name: string; image: string | null }
  pool: { name: string; liquidityUsd: number; volume24hUsd: number }
  priceUsd: number
  change24h: number
  hidden: boolean
  reasons: string[]
  stats: {
    attackMs: number; hp: number; minions: number; dump: boolean; sellRatio: number
    freeze: boolean; mint: boolean; newPool: boolean; ageHours: number
    sigmaPct: number | null; top10: number | null; gtScore: number | null
  }
  prize: { dailyUsd: number; perCatchUsd: number; guestPerCatchUsd: number }
  archetype: Arch
}

export type VillainsResponse = {
  updatedAt: string
  source: string
  villains: Villain[]
  snapshot?: boolean
}

export type Stats = {
  cluster: string
  treasury: string
  prizeMint: string
  treasuryPrizeBalance: string
  treasurySol: number
  claimsCounted: number
  latest: { signature: string; time: number | null; memo: string }[]
}

export type SeekerResult = { wallet: string; seeker: boolean; memberNumber?: string; mint?: string }

export type ApkInfo = { version: string; sizeMb: number; sha256: string; file: string }
