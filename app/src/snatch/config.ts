import type { SolanaClusterId } from '@wallet-ui/react-native-kit'

// The app talks to the same serverless API as the landing page.
export const SITE = 'https://snatchdrop.vercel.app'
export const API = SITE
export const APP_VERSION = '1.0.0'

// Prizes are paid on devnet only.
export const DEVNET = { id: 'solana:devnet' as SolanaClusterId, url: 'https://api.devnet.solana.com' }

export const explorerTx = (sig: string) => `https://explorer.solana.com/tx/${sig}?cluster=devnet`
export const explorerAddress = (a: string) => `https://explorer.solana.com/address/${a}?cluster=devnet`
