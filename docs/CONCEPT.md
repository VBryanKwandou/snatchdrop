# Snatchdrop — final concept

Locked on 12 December 2026. Submission deadline: 15 December 2026, 23:59 UTC.

**Name:** Snatchdrop
**Line:** Airdrops you have to fight for.
**Platform:** Android app for Solana Seeker (works on any Android phone), plus a web landing page.

## Name check (12 December 2026)

| Where | Result |
|---|---|
| Web search for "Snatchdrop" as an app, game or crypto project | nothing found |
| GitHub repository search "snatchdrop" | 0 repositories |
| `snatchdrop.vercel.app` | not deployed (`DEPLOYMENT_NOT_FOUND`) |
| npm package `snatchdrop` | not registered |

## Problem

Projects keep airdropping tokens to Seeker owners, and most of those tokens are sold right away.

- Solana Mobile sent 1,819,755,000 SKR to 100,908 Seeker users in January 2026. On CoinGecko's daily prices, SKR went from about $0.045 on 22 January to about $0.016 on 31 January.
- Messias, Yaish and Livshits studied nine large airdrops on Ethereum and layer 2s (arXiv 2312.02752). Up to 66% of the tokens were sold quickly in some drops, often in the recipient's first transaction after the claim. They blame airdrop farmers and Sybil-prone eligibility rules.

## Who it is for

- **Players:** Seeker owners and other Android users who like quick games and free tokens.
- **Sponsors (after the MVP):** token teams that want their airdrop to reach real people instead of farm wallets.

## The loop

1. Connect a wallet through Mobile Wallet Adapter.
2. The backend reads mainnet for a Seeker Genesis Token (SGT). One SGT is one player and plays for full prizes. A wallet without one plays as a guest for 25% of the prize.
3. The camera opens. Coins float in the room around the player. Each coin is one of the Solana tokens trending on CoinGecko right now. Turning the phone moves the view (gyroscope). Without a camera, coins float over a drawn room and the player drags to look around.
4. Tapping a coin calls its guard. The guard's speed, health, helpers and skills come from that token's live data.
5. Tap to hit. Swipe when the guard winds up to dodge.
6. After the win, the backend checks the duel and returns a claim transaction that already carries the treasury's fee signature. The player signs it in their wallet. The prize lands in the wallet with its dollar value from CoinGecko.

## How a guard is built

Every stat comes from one CoinGecko field. Nothing is tuned by hand per token.

| Stat | CoinGecko data | Rule | Why it makes sense |
|---|---|---|---|
| Attack pause | OHLCV, 24 hourly candles | 2.0 s − 3 × σ, kept between 0.6 and 2.0 s (σ = standard deviation of hourly log returns) | A price that swings hard is hard to read, so the guard strikes more often |
| Health | Pool liquidity (`reserve_in_usd`) | 100 × log10(liquidity ÷ $1,000), at least 30 | A deep pool takes more money to move. The log keeps giant pools beatable |
| Prize | Pool liquidity | 0.5% of liquidity per day, split over 100 catches | In a constant-product pool, selling 0.5% of reserves moves the price by roughly 2%, so the drop cannot crash the chart even if every winner sells |
| Helpers | Top 10 holder share | one helper per 10%, up to four; they must fall first | Supply held by a few wallets is supply that can be dumped |
| Dump mode | 24h sells ÷ buys | ratio ≥ 1: hits land 25% harder | More sellers than buyers is real sell pressure |
| Freeze | `freeze_authority` | active: freezes the player for 1.5 s, once per duel | The issuer can freeze holders' token accounts |
| Print | `mint_authority` | active: heals 20% of health, once per duel | The issuer can mint more supply at any time |
| New pool | `pool_created_at` | under 24 hours old: prize halved | Fresh pools are the ones most often pulled |
| Filter | GeckoTerminal score, `is_honeypot`, liquidity | score under 50, honeypot "yes" or liquidity under $1,000: the coin never appears | The game must not point people at a trap |

Guards come in seven types, picked in this order: Frostbite (freeze authority), Printer (mint authority), Dumper (dump mode), Hoarder (three or more helpers), Jitter (σ ≥ 25%), Wet Paint (new pool), Warden (everything else).

### Duel numbers

| | Value |
|---|---|
| Player health | 100 |
| Player hit | 10 damage |
| Helper health | 40 |
| Guard hit | 12 damage, 15 in dump mode |
| Dodge | swipe during the 450 ms wind-up |

## Fair play

- **One player per Seeker:** full prizes need an SGT; the SGT is checked on mainnet, read only.
- **Signed duel ticket:** the backend signs the guard's stats and prize with HMAC-SHA256 when the duel starts, so the app cannot raise a prize or lower a guard's health.
- **Human speed:** a claim is refused if the fight was shorter than eight taps a second could manage, or if the ticket is older than 15 minutes.
- **Daily limits:** one claim per coin per wallet per day, 100 catches per coin per day. Both are read from the claim memos on chain (`snatchdrop|v1|<day>|<token>`).
- **Server-built claim:** the backend only submits a transaction it built itself: treasury as fee payer, exactly three instructions (create token account, transfer, memo), player signature present.

## MVP scope

In: trending coins from CoinGecko, guards from live data, SGT check, camera and gyroscope view with a drawn-room fallback, duel, fee-paid claim on devnet, public proof of every claim, web landing page in 200+ languages with light and dark themes.

The prize during the MVP is SNATCH, a Token-2022 token on Solana devnet with no market value. The dollar figure shows what the same catch would be worth in a funded campaign.

After the MVP: sponsor campaigns with real tokens on mainnet, push alerts when a new drop opens, weekly leaderboards for SGT holders.

## Business model (plan after the MVP)

A sponsor deposits the prize tokens for a campaign and pays Snatchdrop a fee on top of the prize pool. The daily cap per coin stays tied to the sponsor's own pool liquidity, so a campaign cannot outgrow what its market can absorb.

## Why it only works on a phone

Camera, gyroscope, haptics, a wallet that signs on the same device, and the Seeker Genesis Token as proof of one phone.

## CoinGecko usage

| Endpoint | Used for |
|---|---|
| `/onchain/networks/solana/trending_pools` | which coins float today, pool liquidity, 24h buys and sells, price change |
| `/onchain/networks/solana/pools/{pool}/ohlcv/hour` | hourly volatility, which sets attack speed |
| `/onchain/networks/solana/tokens/{token}/info` | holder concentration, mint and freeze authority, GeckoTerminal score, honeypot flag, logo |

All calls go through the backend. The API key never ships in the app or the web page.

## Solana usage

Mobile Wallet Adapter for connecting and signing, Seeker Genesis Token check on mainnet, Token-2022 prize mint on devnet, treasury as fee payer so an empty wallet can claim, memo program for public claim records. No faucet or airdrop request anywhere in the code.

## Prior art and what is different

| Prior art | What Snatchdrop changes |
|---|---|
| Pokémon GO (2016): hunt things around you with the camera | what you hunt is a real token, and its guard is built from that token's market |
| GG: Solana Hunger Games, an AR game on Solana with a shared jackpot (covered by Decrypt) | prizes are capped by each pool's liquidity, and one SGT is one player |
| BONK for Saga (2023), SKR for Seeker (2026): free drops to phone owners | the drop has to be earned, one try per coin per day |
| Play-to-earn games such as Axie Infinity, hurt by farm accounts and rewards with no effort | no tickets to buy, one player per phone, human-speed checks |

## Research behind it

- Airdrops are sold fast and farmed: Messias, Yaish & Livshits, arXiv 2312.02752.
- Sybil resistance needs a scarce identity per person: Douceur (2002), "The Sybil Attack".
- People value what they worked for more than what they were handed (the IKEA effect): Norton, Mochon & Ariely (2012), Journal of Consumer Psychology.
