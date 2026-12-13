// One-time devnet setup for Snatchdrop.
// Creates (or reuses) the treasury wallet, funds it from an existing devnet wallet
// (no faucet, no airdrop), creates the SNATCH prize mint (Token-2022 with on-chain
// metadata) and writes server secrets to web/.env.local. Secrets are never printed.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'
import {
  Connection, Keypair, LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction, sendAndConfirmTransaction,
} from '@solana/web3.js'
import {
  ExtensionType, TOKEN_2022_PROGRAM_ID, createInitializeMetadataPointerInstruction, createInitializeMintInstruction,
  getMintLen, LENGTH_SIZE, TYPE_SIZE, getOrCreateAssociatedTokenAccount, mintTo,
} from '@solana/spl-token'
import { createInitializeInstruction, pack } from '@solana/spl-token-metadata'

const RPC = process.env.DEVNET_RPC || 'https://api.devnet.solana.com'
const SOL_DIR = path.join(os.homedir(), '.config', 'solana')
const FUNDER = path.join(SOL_DIR, 'bersih-devnet.json')
const TREASURY = path.join(SOL_DIR, 'snatchdrop-treasury-devnet.json')
const ENV_LOCAL = path.resolve('.env.local')
const SITE = 'https://snatchdrop.vercel.app'

const load = (f) => Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync(f, 'utf8'))))
const conn = new Connection(RPC, 'confirmed')

function readEnv() {
  const out = {}
  if (fs.existsSync(ENV_LOCAL)) for (const l of fs.readFileSync(ENV_LOCAL, 'utf8').split(/\r?\n/)) {
    const m = l.match(/^([A-Z0-9_]+)=(.*)$/); if (m) out[m[1]] = m[2]
  }
  return out
}
function writeEnv(env) {
  fs.writeFileSync(ENV_LOCAL, Object.entries(env).map(([k, v]) => `${k}=${v}`).join('\n') + '\n')
}

const env = readEnv()

let treasury
if (fs.existsSync(TREASURY)) treasury = load(TREASURY)
else { treasury = Keypair.generate(); fs.writeFileSync(TREASURY, JSON.stringify(Array.from(treasury.secretKey))) }
console.log('treasury', treasury.publicKey.toBase58())

const bal = await conn.getBalance(treasury.publicKey)
if (bal < 1.5 * LAMPORTS_PER_SOL) {
  const funder = load(FUNDER)
  const fbal = await conn.getBalance(funder.publicKey)
  console.log('funder', funder.publicKey.toBase58(), (fbal / LAMPORTS_PER_SOL).toFixed(3), 'SOL')
  const tx = new Transaction().add(SystemProgram.transfer({ fromPubkey: funder.publicKey, toPubkey: treasury.publicKey, lamports: 3 * LAMPORTS_PER_SOL }))
  const sig = await sendAndConfirmTransaction(conn, tx, [funder])
  console.log('funded treasury with 3 SOL:', sig)
}

if (!env.PRIZE_MINT) {
  const mint = Keypair.generate()
  const metadata = {
    mint: mint.publicKey, updateAuthority: treasury.publicKey,
    name: 'Snatchdrop Prize', symbol: 'SNATCH', uri: `${SITE}/token.json`, additionalMetadata: [['network', 'devnet']],
  }
  const mintLen = getMintLen([ExtensionType.MetadataPointer])
  const metaLen = TYPE_SIZE + LENGTH_SIZE + pack(metadata).length
  const lamports = await conn.getMinimumBalanceForRentExemption(mintLen + metaLen)
  console.log('mint rent', (lamports / LAMPORTS_PER_SOL).toFixed(5), 'SOL')
  const tx = new Transaction().add(
    SystemProgram.createAccount({ fromPubkey: treasury.publicKey, newAccountPubkey: mint.publicKey, space: mintLen, lamports, programId: TOKEN_2022_PROGRAM_ID }),
    createInitializeMetadataPointerInstruction(mint.publicKey, treasury.publicKey, mint.publicKey, TOKEN_2022_PROGRAM_ID),
    createInitializeMintInstruction(mint.publicKey, 6, treasury.publicKey, null, TOKEN_2022_PROGRAM_ID),
    createInitializeInstruction({
      programId: TOKEN_2022_PROGRAM_ID, metadata: mint.publicKey, updateAuthority: treasury.publicKey,
      mint: mint.publicKey, mintAuthority: treasury.publicKey, name: metadata.name, symbol: metadata.symbol, uri: metadata.uri,
    }),
  )
  const sig = await sendAndConfirmTransaction(conn, tx, [treasury, mint])
  console.log('created mint', mint.publicKey.toBase58(), sig)
  const ata = await getOrCreateAssociatedTokenAccount(conn, treasury, mint.publicKey, treasury.publicKey, false, 'confirmed', undefined, TOKEN_2022_PROGRAM_ID)
  const sig2 = await mintTo(conn, treasury, mint.publicKey, ata.address, treasury, 10_000_000n * 1_000_000n, [], undefined, TOKEN_2022_PROGRAM_ID)
  console.log('minted 10,000,000 SNATCH to treasury', sig2)
  env.PRIZE_MINT = mint.publicKey.toBase58()
}

env.TREASURY_SECRET = JSON.stringify(Array.from(treasury.secretKey))
env.TICKET_SECRET = env.TICKET_SECRET || crypto.randomBytes(32).toString('hex')
if (!env.COINGECKO_API_KEY) {
  const g = fs.readFileSync('E:/Download/tugas-kantor-gecko/.env', 'utf8').match(/COINGECKO_API_KEY\s*=\s*"?([^"\r\n]+)/)
  if (g) env.COINGECKO_API_KEY = g[1]
}
env.DEVNET_RPC = env.DEVNET_RPC || RPC
env.MAINNET_RPC = env.MAINNET_RPC || 'https://api.mainnet-beta.solana.com'
writeEnv(env)
console.log('PRIZE_MINT', env.PRIZE_MINT)
console.log('wrote', Object.keys(env).join(', '), 'to .env.local (values hidden)')
