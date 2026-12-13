// Devnet prize payouts. The treasury pays the network fee, so an empty wallet can still claim.
import { Connection, Keypair, PublicKey, Transaction, TransactionInstruction } from '@solana/web3.js'

// Token-2022 helpers written against web3.js only (spl-token fails to load in Vercel functions).
export const TOKEN_2022_PROGRAM_ID = new PublicKey('TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb')
const ATA_PROGRAM_ID = new PublicKey('ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL')
const SYSTEM_PROGRAM_ID = new PublicKey('11111111111111111111111111111111')
export function getAssociatedTokenAddressSync(mint, owner, _off, programId = TOKEN_2022_PROGRAM_ID) {
  return PublicKey.findProgramAddressSync([owner.toBuffer(), programId.toBuffer(), mint.toBuffer()], ATA_PROGRAM_ID)[0]
}
function createAssociatedTokenAccountIdempotentInstruction(payer, ata, owner, mint, programId) {
  return new TransactionInstruction({
    programId: ATA_PROGRAM_ID, data: Buffer.from([1]),
    keys: [
      { pubkey: payer, isSigner: true, isWritable: true }, { pubkey: ata, isSigner: false, isWritable: true },
      { pubkey: owner, isSigner: false, isWritable: false }, { pubkey: mint, isSigner: false, isWritable: false },
      { pubkey: SYSTEM_PROGRAM_ID, isSigner: false, isWritable: false }, { pubkey: programId, isSigner: false, isWritable: false },
    ],
  })
}
function createTransferCheckedInstruction(from, mint, to, owner, amount, decimals, _m, programId) {
  const data = Buffer.alloc(10); data[0] = 12; data.writeBigUInt64LE(BigInt(amount), 1); data[9] = decimals
  return new TransactionInstruction({
    programId, data,
    keys: [
      { pubkey: from, isSigner: false, isWritable: true }, { pubkey: mint, isSigner: false, isWritable: false },
      { pubkey: to, isSigner: false, isWritable: true }, { pubkey: owner, isSigner: true, isWritable: false },
    ],
  })
}

export const MEMO_PROGRAM_ID = new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr')
export const DECIMALS = 6

let _conn, _treasury
export const devnet = () => (_conn ||= new Connection(process.env.DEVNET_RPC || 'https://api.devnet.solana.com', 'confirmed'))
export const treasury = () => {
  if (_treasury) return _treasury
  const raw = process.env.TREASURY_SECRET
  if (!raw) throw new Error('TREASURY_SECRET is not set')
  _treasury = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(raw)))
  return _treasury
}
export const prizeMint = () => {
  const m = process.env.PRIZE_MINT
  if (!m) throw new Error('PRIZE_MINT is not set')
  return new PublicKey(m)
}

export const today = () => new Date().toISOString().slice(0, 10)
export const claimMemo = (day, tokenAddress) => `snatchdrop|v1|${day}|${tokenAddress}`

export function parsePlayer(address) {
  try { return new PublicKey(address) } catch { throw new Error('Wallet address is not valid') }
}

// Reads memos already written for this player's prize account today.
export async function claimsToday(player) {
  const ata = getAssociatedTokenAddressSync(prizeMint(), player, false, TOKEN_2022_PROGRAM_ID)
  const sigs = await devnet().getSignaturesForAddress(ata, { limit: 100 }).catch(() => [])
  const day = today()
  return sigs.filter((s) => !s.err && s.memo && s.memo.includes(`snatchdrop|v1|${day}|`)).map((s) => s.memo.split('|')[3]?.trim())
}

export async function catchesTodayForToken(tokenAddress) {
  const t = treasury()
  const ata = getAssociatedTokenAddressSync(prizeMint(), t.publicKey, false, TOKEN_2022_PROGRAM_ID)
  const sigs = await devnet().getSignaturesForAddress(ata, { limit: 1000 }).catch(() => [])
  const memo = claimMemo(today(), tokenAddress)
  return sigs.filter((s) => !s.err && s.memo && s.memo.includes(memo)).length
}

export async function buildClaimTx({ player, amountUi, tokenAddress }) {
  const t = treasury()
  const mint = prizeMint()
  const from = getAssociatedTokenAddressSync(mint, t.publicKey, false, TOKEN_2022_PROGRAM_ID)
  const to = getAssociatedTokenAddressSync(mint, player, false, TOKEN_2022_PROGRAM_ID)
  const amount = BigInt(Math.max(1, Math.round(amountUi * 10 ** DECIMALS)))
  const { blockhash, lastValidBlockHeight } = await devnet().getLatestBlockhash('confirmed')
  const tx = new Transaction({ feePayer: t.publicKey, blockhash, lastValidBlockHeight }).add(
    createAssociatedTokenAccountIdempotentInstruction(t.publicKey, to, player, mint, TOKEN_2022_PROGRAM_ID),
    createTransferCheckedInstruction(from, mint, to, t.publicKey, amount, DECIMALS, [], TOKEN_2022_PROGRAM_ID),
    new TransactionInstruction({
      programId: MEMO_PROGRAM_ID,
      keys: [{ pubkey: player, isSigner: true, isWritable: false }],
      data: Buffer.from(claimMemo(today(), tokenAddress), 'utf8'),
    }),
  )
  tx.partialSign(t)
  return { tx: tx.serialize({ requireAllSignatures: false }).toString('base64'), amount: amount.toString(), lastValidBlockHeight }
}

// Accepts only a transaction that the treasury itself prepared and the player has signed.
export async function submitClaim(base64) {
  const tx = Transaction.from(Buffer.from(base64, 'base64'))
  const t = treasury()
  if (!tx.feePayer?.equals(t.publicKey)) throw new Error('Fee payer is not the Snatchdrop treasury')
  const memoIx = tx.instructions.find((i) => i.programId.equals(MEMO_PROGRAM_ID))
  if (!memoIx || !memoIx.data.toString('utf8').startsWith('snatchdrop|v1|')) throw new Error('Not a Snatchdrop claim')
  if (tx.instructions.length !== 3) throw new Error('Unexpected instructions in claim')
  if (!tx.verifySignatures(true)) throw new Error('Signatures are missing or invalid')
  const sig = await devnet().sendRawTransaction(tx.serialize(), { skipPreflight: false })
  const conf = await devnet().confirmTransaction({ signature: sig, blockhash: tx.recentBlockhash, lastValidBlockHeight: (await devnet().getBlockHeight()) + 150 }, 'confirmed')
  if (conf.value.err) throw new Error('Claim failed on chain')
  return sig
}
