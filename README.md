# Snatchdrop

**Airdrops you have to fight for.**

Snatchdrop is a native Android game for Solana Seeker and any other Android phone. Today's trending Solana coins float in the room around you, seen through your camera. Every coin has a guard, and the guard is built from that token's live market data from the CoinGecko API: deep liquidity gives it more health, a jumpy chart makes it strike faster, and a supply held by a few wallets brings helpers. Beat the guard, sign one transaction with your own wallet through Mobile Wallet Adapter, and the drop lands in your wallet on Solana. The network fee is paid for you, so an empty wallet can still claim.

One Seeker Genesis Token counts as one player. A wallet with a Genesis Token plays for the full prize; any other wallet plays as a guest for a quarter of it.

Built for the Solana Mobile track of Long Tail, the CoinGecko API hackathon on Solana (1 to 15 December 2026).

| | |
|---|---|
| **Website** | [snatchdrop.vercel.app](https://snatchdrop.vercel.app) |
| **Android APK** | [GitHub release v1.0.0](https://github.com/bryankwandou/snatchdrop/releases/latest/download/snatchdrop.apk) |
| **Walkthrough video** | [X post (1:35)](https://x.com/nayrbryanGaming/status/2132066264768233639) · [snatchdrop.vercel.app/media/walkthrough.mp4](https://snatchdrop.vercel.app/media/walkthrough.mp4) |
| **Network for prizes** | Solana devnet |
| **Prize token** | SNATCH, Token-2022, mint [`9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj`](https://explorer.solana.com/address/9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj?cluster=devnet) |
| **Treasury** | [`kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c`](https://explorer.solana.com/address/kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c?cluster=devnet) |
| **First claim on chain** | [`5wcBtEkC…eMzZ4UUCV`](https://explorer.solana.com/tx/5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV?cluster=devnet), 11 December 2026 |
| **Android package** | `app.snatchdrop`, version 1.0.0 (versionCode 1) |
| **Market data** | [CoinGecko API](https://www.coingecko.com/en/api), on-chain endpoints for the `solana` network |

## Status on 12 December 2026

| Area | State | How it was checked |
|---|---|---|
| Website | Live on Vercel, light and dark themes, 215 languages, opens in the visitor's language | `GET /` returns 200; the live bundle calls `/api/geo` |
| API | Seven serverless functions live | `GET /api/villains` 200 with 10 coins (2 hidden by the safety filter), `GET /api/stats` 200, `GET /api/geo` 200, `GET /api/seeker?wallet=<address>` 200 and 400 on a bad address, `POST /api/duel` 400 on a bad wallet, `GET /api/claim` 405 |
| CoinGecko data | Live, server side only | Every `/api/villains` response carries `source` and `attribution` fields |
| Prize mint and treasury | Live on devnet | 10,000,000 SNATCH minted to the treasury; 9,999,994.14 left after the first claim |
| Claims | Working end to end | First claim signed by a player wallet and confirmed on devnet on 11 December 2026 |
| Android app | Native Expo / React Native app, release build signed with a key kept outside the repository | `npx tsc --noEmit` passes; `expo prebuild` passes; `apksigner verify` (see [Building the release APK](#building-the-release-apk)) |
| dApp Store | Package, signing key and listing assets prepared | Submission is made from the Solana dApp Store Publisher Portal by the account owner |

---

# ENGLISH

## Table of contents

1. [Snatchdrop in thirty seconds](#snatchdrop-in-thirty-seconds)
2. [Try it in three minutes](#try-it-in-three-minutes)
3. [Screenshots](#screenshots)
4. [Walkthrough video](#walkthrough-video)
5. [The problem](#the-problem)
6. [What Snatchdrop changes](#what-snatchdrop-changes)
7. [Who it is for](#who-it-is-for)
8. [Why it only makes sense on a phone](#why-it-only-makes-sense-on-a-phone)
9. [The player's journey, step by step](#the-players-journey-step-by-step)
10. [The Android app, screen by screen](#the-android-app-screen-by-screen)
11. [The website, section by section](#the-website-section-by-section)
12. [How CoinGecko API is used](#how-coingecko-api-is-used)
13. [How a guard is built from market data](#how-a-guard-is-built-from-market-data)
14. [Today's guards, a live sample](#todays-guards-a-live-sample)
15. [The duel](#the-duel)
16. [How Solana Mobile is used](#how-solana-mobile-is-used)
17. [Prizes and the SNATCH token](#prizes-and-the-snatch-token)
18. [On-chain proof](#on-chain-proof)
19. [Verify a claim yourself](#verify-a-claim-yourself)
20. [Fair play](#fair-play)
21. [System architecture](#system-architecture)
22. [More diagrams](#more-diagrams)
23. [Decision log](#decision-log)
24. [API reference](#api-reference)
25. [Data types](#data-types)
26. [Calling the public API from your own code](#calling-the-public-api-from-your-own-code)
27. [Tech stack](#tech-stack)
28. [Dependencies](#dependencies)
29. [Repository layout](#repository-layout)
30. [Getting started locally](#getting-started-locally)
31. [Environment variables](#environment-variables)
32. [Scripts reference](#scripts-reference)
33. [App storage keys](#app-storage-keys)
34. [Building the release APK](#building-the-release-apk)
35. [Publishing to the Solana dApp Store](#publishing-to-the-solana-dapp-store)
36. [Release checklist](#release-checklist)
37. [Deploying the website and API](#deploying-the-website-and-api)
38. [Languages](#languages)
39. [Design](#design)
40. [Accessibility](#accessibility)
41. [Performance](#performance)
42. [Security and privacy](#security-and-privacy)
43. [Testing and verification](#testing-and-verification)
44. [Test results, 13 December 2026](#test-results-13-december-2026)
45. [Troubleshooting](#troubleshooting)
46. [Known limitations](#known-limitations)
47. [Frequently asked questions](#frequently-asked-questions)
48. [Track requirements, point by point](#track-requirements-point-by-point)
49. [Prior art](#prior-art)
50. [Research behind the design](#research-behind-the-design)
51. [Roadmap](#roadmap)
52. [Changelog](#changelog)
53. [Credits](#credits)
54. [Glossary](#glossary)
55. [License](#license)

---

## Snatchdrop in thirty seconds

- **What you do:** open the app, look around the room through the camera, tap a floating coin, beat its guard in a short tap-and-dodge fight, then sign one claim in your wallet.
- **What you get:** SNATCH tokens on Solana devnet, worth the dollar value of your share of that coin's daily drop. During the MVP the token has no market value; the dollar figure shows what the same catch would pay in a funded campaign.
- **Where the data comes from:** the coins are the Solana pools trending on CoinGecko in the last 24 hours. Each guard's health, attack speed, helpers and tricks are computed from that pool's liquidity, hourly price candles, holder concentration, buy and sell counts, token authorities and safety score.
- **Why it is fair:** one Seeker Genesis Token is one player, every prize is locked by the server before the fight starts, each wallet can take each coin's drop once per UTC day, and every claim is a public transaction with a readable memo.
- **What it needs from the phone:** the camera, the motion sensor, haptics, and a wallet on the same device that signs through Mobile Wallet Adapter.

## Try it in three minutes

This is the path a reviewer can follow on a Seeker, on any Android phone, or on an emulator.

1. **Install the app.** Open [GitHub release v1.0.0](https://github.com/bryankwandou/snatchdrop/releases/latest/download/snatchdrop.apk) on the phone, or scan the QR code in the "Play it on your phone" section of the website. Android asks once to allow installs from the browser; accept, then install.
2. **Have a Mobile Wallet Adapter wallet ready.**
   - On a Seeker, Seed Vault Wallet is already there.
   - On other phones, Phantom or Solflare work. In Phantom, turn on *Settings → Developer Settings → Testnet Mode* so it shows devnet transactions.
   - On an emulator, install the **Fake Wallet** from Solana Mobile's [mobile-wallet-adapter](https://github.com/solana-mobile/mobile-wallet-adapter) repository (`android/fakewallet`). It approves connect and sign requests with a throwaway key it creates itself.
   - The wallet needs **no SOL**. The treasury pays the network fee of every claim.
3. **Open Snatchdrop.** The **Hunt** tab shows up to five of today's coins floating over a drawn room. Tap **Camera** to see them in your real room, or stay in **Room**. Tilt the phone and the coins drift with it.
4. **Connect.** Open the **Me** tab and tap **Connect wallet**. Approve the request in your wallet. The app then checks Solana mainnet for a Seeker Genesis Token and tells you whether you play for the full prize or as a guest.
5. **Pick a coin.** Back on Hunt, tap a coin. The duel screen shows its guard type, health, helpers, attack rhythm, its tricks and the prize. Tap **Start the fight**. The app first locks the drop for your wallet ("Drop locked for your wallet").
6. **Fight.** Tap anywhere to hit. When the guard glows, it is winding up: swipe to dodge. Helpers fall first, then the guard.
7. **Claim.** After the win, tap **Sign and claim**. Your wallet shows a devnet transaction that already carries the treasury's fee signature. Approve it. A few seconds later the screen says **In your wallet** with the amount, the transaction signature and a **View on Explorer** button.
8. **Check the proof.** Open the **Proof** tab. Your claim is listed under **Latest claims** with its memo, and the treasury balance has gone down by your prize.

If you lose, tap **Fight again**. Without a wallet the fight is a practice round, so anyone can try the game before connecting.

## Screenshots

| Hunt | Duel | Claim | Website |
|---|---|---|---|
| ![Hunt screen: coins floating over the room](docs/screens/app-hunt.png) | ![Duel screen: tapping the guard](docs/screens/app-duel.png) | ![Claim screen: prize in the wallet](docs/screens/app-claim.png) | ![Website hero](docs/screens/web-hero.png) |

## Walkthrough video

Watch the walkthrough on [X (1 min 35 s)](https://x.com/nayrbryanGaming/status/2132066264768233639) or download the full file at [walkthrough.mp4](https://snatchdrop.vercel.app/media/walkthrough.mp4) (1 min 36 s, English narration, English captions in `walkthrough.en.vtt`). It shows the app on Android, the wallet flow with a real signature, the claim landing on devnet and the proof screen.

| Time | Scene | Narration |
|---|---|---|
| 0:00 | Hook | In January, one point eight billion SKR landed on a hundred thousand Seeker phones. By the end of the month, the price had lost almost two thirds. |
| 0:09 | The problem | That is what free tokens do. A study of nine big airdrops found that in some of them, up to sixty-six percent of the tokens were sold quickly, often in the very first transaction after the claim. |
| 0:20 | The turn | So we built Snatchdrop. Airdrops you have to fight for. |
| 0:25 | The hunt | Open the app, and today's trending Solana tokens from CoinGecko float around your room. Tilt the phone to look around. Every coin has a guard. |
| 0:36 | The data | Every guard is built from live market data. Volatility sets how fast it swings. Liquidity sets its health and the prize. Top holders show up as helpers. More sellers than buyers, and it hits harder. Honeypots and thin pools never appear at all. |
| 0:52 | The duel | Tap to hit. When it glows, swipe to dodge. The server checks every fight, so a bot tapping faster than a human gets nothing. |
| 1:03 | The claim | Win, and the server hands you a claim with the network fee already paid. You sign it with Mobile Wallet Adapter, and the prize lands on Solana devnet. |
| 1:13 | Seeker | A Seeker Genesis Token means one player at full prize. Any other wallet plays as a guest for a quarter, and each one still has to win a real fight. |
| 1:22 | Proof | Every catch is written on chain with a memo, so anyone can count them. |
| 1:29 | Close | Snatchdrop. Airdrops you have to fight for. |

The soundtrack was composed for this video (116 BPM, A minor) and is mixed under the narration so every word stays clear.

## The problem

Token teams keep giving tokens away to phone owners, and most of those tokens are sold right away.

- **Seeker, January 2026.** Solana Mobile sent 1,819,755,000 SKR to 100,908 Seeker owners. On CoinGecko's daily prices SKR went from about $0.045 on 22 January to about $0.016 on 31 January, a fall of roughly 64% in nine days.
- **Airdrops in general.** Messias, Yaish and Livshits studied nine large airdrops on Ethereum and layer 2 networks ([arXiv 2312.02752](https://arxiv.org/abs/2312.02752)). In some of them up to 66% of the tokens were sold quickly, often in the recipient's very first transaction after the claim. They point to airdrop farmers and eligibility rules that one person can satisfy with many wallets.
- **Free means farmed.** A drop that only asks for a wallet address rewards whoever controls the most wallets. Real users arrive after the farmers have taken their share.

```mermaid
flowchart LR
    A[Team announces airdrop] --> B[Farmers prepare many wallets]
    B --> C[Drop opens: one click per wallet]
    C --> D[Most tokens go to farm wallets]
    D --> E[Tokens sold in the first transaction]
    E --> F[Price falls, real holders lose value]
```

## What Snatchdrop changes

Two things.

1. **A drop has to be earned.** Every coin is guarded. You only get its drop by winning a fight, and only once per coin per UTC day.
2. **One phone is one player.** The full prize needs a Seeker Genesis Token, a soulbound token minted once for each Seeker phone. A farm of fifty wallets on one phone is still one Seeker. Wallets without a Genesis Token can still play, as guests, for a quarter of the prize.

And one rule protects the market of the coin being dropped: each coin's daily drop is tied to the liquidity of its own pool, so even if every winner sold at the same moment, the drop is too small to crash the chart.

```mermaid
flowchart LR
    A[Coin trends on CoinGecko] --> B[Guard built from its market data]
    B --> C[Player beats the guard]
    C --> D[Server checks the fight and the daily limits]
    D --> E[Player signs the claim]
    E --> F[Prize lands, memo is public on Solana]
```

## Who it is for

| Who | What they get |
|---|---|
| **Seeker owners** | A reason to open the phone every day: new coins, new guards, a full prize because their phone carries a Genesis Token |
| **Any Android user with a Solana wallet** | The same game as a guest, with a quarter of the prize and no sign-up |
| **People new to crypto** | A first transaction that costs nothing: the treasury pays the fee, and the wallet only has to sign |
| **Token teams (after the MVP)** | A drop that reaches people who played for it, capped by what their own pool can absorb |

## Why it only makes sense on a phone

| Phone capability | What Snatchdrop does with it |
|---|---|
| Camera | Coins float in your real room, drawn over the live camera picture. The picture never leaves the phone |
| Motion sensor | Tilting the phone moves the coins, so the room feels like a space you look around in |
| Touch | Fast taps to hit, a swipe to dodge, measured on the screen in real time |
| Haptics | A light tick on every hit, a heavy thud when the guard strikes, a success pattern when the claim lands |
| Wallet on the same device | Mobile Wallet Adapter hands the claim to the wallet app and back, no QR codes or browser extensions |
| Seeker Genesis Token | Proves one player per Seeker without accounts, emails or KYC |

A browser tab has none of the last two, and the first four feel wrong on a laptop. That is why there is no full web version with live claims: the website explains the game, shows today's live guards, includes a browser practice duel preview to try the mechanics, and lets a visitor check a wallet for a Genesis Token, while the real MWA / Seeker Connect fight and devnet reward claims live in the Android app.

## The player's journey, step by step

```mermaid
sequenceDiagram
    participant P as Player
    participant A as Snatchdrop app
    participant S as Snatchdrop API (Vercel)
    participant G as CoinGecko API
    participant W as Wallet (MWA)
    participant M as Solana mainnet
    participant D as Solana devnet

    A->>S: GET /api/villains
    S->>G: trending pools, hourly OHLCV, token info
    G-->>S: market data
    S-->>A: 10 coins with guard stats, prizes, safety result
    P->>A: Connect wallet
    A->>W: authorize (cluster solana:devnet)
    W-->>A: public address
    A->>S: GET /api/seeker?wallet=...
    S->>M: look for a Seeker Genesis Token (read only)
    S-->>A: Seeker or guest
    P->>A: Tap a coin, Start the fight
    A->>S: start a duel (wallet, coin)
    S->>D: read today's drops (read only)
    S-->>A: duel session with the guard and the prize fixed
    P->>A: Tap, swipe, win
    A->>S: claim the win
    S->>D: build transfer + memo
    S-->>A: transaction with the treasury's fee signature
    A->>W: signTransactions
    W-->>A: signed by the player
    A->>S: POST /api/submit {tx}
    S->>D: send
    D-->>S: confirmed
    S-->>A: signature and explorer link
```

1. **The guards are called.** The app asks the Snatchdrop API for today's coins. The API reads CoinGecko's trending Solana pools and, for each pool, its last 24 hourly candles and its token information. It turns that into guard stats, a prize and a safety verdict.
2. **The player looks around.** The Hunt screen places up to five coins in fixed spots over the room. Coins that failed the safety check never float; they are listed under "Hidden today" with the exact reason.
3. **The player connects.** Connecting goes through Mobile Wallet Adapter. The app requests the `solana:devnet` cluster and identifies itself as Snatchdrop with its website and icon.
4. **The Seeker check.** The API looks for a Seeker Genesis Token in the wallet on mainnet, read only. A hit shows the member number and unlocks the full prize.
5. **The drop is locked.** When the player starts a fight with a wallet connected, the server opens a duel for that wallet. The public rules apply here: the coin must still be trending and must have passed the safety filter, a wallet can catch each coin once a day, and nobody can catch a coin whose daily drop is used up. The guard's stats and the prize are fixed for the whole duel.
6. **The fight.** It runs entirely on the phone, with haptics on every hit, strike and dodge.
7. **The claim is built.** The app reports the win. The server checks it and builds a transaction: create the player's SNATCH account if needed, transfer the prize, write a memo. The treasury signs as fee payer.
8. **The player signs.** The wallet signs the transaction. The app does not send it itself; it hands it back to the API.
9. **The claim lands.** The server sends only claims it built itself, sends this one to devnet and waits for confirmation. The app shows the signature and an explorer link.

## The Android app, screen by screen

The app has three tabs, **Hunt**, **Proof** and **Me**, plus a full-screen **Duel** route opened from a coin. Every screen follows the system theme or the theme chosen in Me, and every string is translated into the language picked in Me (English and Indonesian by hand, the other 213 by machine).

### Hunt

| Element | What it shows or does |
|---|---|
| Kicker and title | "Today's guards" and the line "Airdrops you have to fight for." |
| Caught counter | `SNATCH × n`: how many catches this phone has claimed, stored on the device |
| Arena | The room: either the drawn room image or the live camera picture, with up to five coins in fixed slots |
| Camera / Room switch | Asks for camera permission the first time. If the permission is refused, the room stays drawn and a line explains why. The choice is remembered |
| Floating coins | Each coin shows the token logo from CoinGecko, bobs gently and drifts with the motion sensor (read every 80 ms). Tap to open its duel |
| Nearby chip | "n coins nearby", or "Calling today's guards…" while loading |
| Coin list | Every live coin as a card: logo, symbol, guard type, attack rhythm ("Hits every 1.7 s"), health, helpers, prize per catch and the guest prize |
| Hidden today | Coins the safety filter kept out, each with its reason, for example "GeckoTerminal score 41 is below 50" |
| Data line | "CoinGecko data, 3 min ago", the attribution and the age of the data |
| Refresh | Pull down to reload. The list also refreshes by itself every five minutes |

### Duel

The duel screen has four states.

**Intro.** The guard's portrait for its type (Warden, Jitter, Hoarder, Dumper, Frostbite, Printer or Wet Paint), its one-line description, its numbers (health, helpers, attack rhythm) and a "What it does" list that spells out each trick in plain words, such as "Mint authority is live: once a fight, it prints back 20% of its HP." The prize box shows either "Seeker prize" or "Guest prize, 25%". With a wallet connected the screen first locks the drop ("Locking the drop for your wallet…", then "Drop locked for your wallet"). Without a wallet it says "Practice round. Connect a wallet to fight for the drop." and offers a **Connect wallet** button. Errors from the API are shown as written, for example "You already took today's Punch drop. A new one opens at 00:00 UTC."

**Arena.** Two bars at the top: the guard's health (and "Helpers left" while helpers stand) and yours. The guard sits in the middle.
- Tap anywhere to hit. Each tap does 10 damage, shows a floating damage number and gives a light haptic tick.
- Before every strike the guard glows. Swipe during the glow to dodge. A dodge shows "Dodged" and the strike does nothing.
- If you do not dodge, the strike lands with a heavy haptic thud. Guards whose pool has more sellers than buyers hit harder.
- A Frostbite guard can freeze your taps once per fight ("Frozen for 1.5 s"). A Printer guard heals once per fight ("It printed a heal").

**Won.** Confetti, "Caught", and the fight summary ("38 taps in 9.4 s"). With a wallet: the prize and **Sign and claim**. The button walks through "Waiting for your wallet…", "Landing on Solana devnet…", then "In your wallet" with the amount, the shortened signature and **View on Explorer**. A success haptic plays and the caught counter goes up. Without a wallet: "That was practice. Connect a wallet and the next catch pays."

**Lost.** "The guard kept the coin." with **Fight again** and **Other coins**.

### Proof

| Element | Source |
|---|---|
| SNATCH left in the treasury | Treasury token account balance on devnet |
| Claims counted | Successful transactions on the treasury's SNATCH account that carry a Snatchdrop memo (last 200 signatures) |
| Treasury | Treasury address, links to the explorer |
| Prize mint | SNATCH mint address, links to the explorer |
| SOL left for fees | Treasury SOL balance, which pays every claim's fee |
| Latest claims | The eight most recent claims: time, memo (`snatchdrop|v1|<day>|<token>`) and a link to each transaction |
| Attribution | Official "Powered by CoinGecko API" logo (linked to https://www.coingecko.com/en/api/) and "On-chain data provided by GeckoTerminal" emblem/link |

The screen refreshes every 30 seconds and right after the player's own claim.

### Me

| Element | What it does |
|---|---|
| Wallet | Shows the connected address, **Connect wallet** or **Disconnect**. Without a wallet: "No wallet connected. You can still practice." |
| Seeker Genesis Token | "Checking mainnet…", then either "Verified Seeker #1234. Full prize on every catch." or "No Genesis Token in this wallet. You play as a guest for 25% of the prize." |
| Theme | System, Light or Dark |
| Language | Opens a searchable list of all 215 languages, each in its own script, marked "Machine translated" where it applies |
| More | Website, Privacy and Terms links, the note "Prizes are devnet tokens with no cash value." and the app version |

## The website, section by section

The website at [snatchdrop.vercel.app](https://snatchdrop.vercel.app) is the front door for people who do not have the app yet. It is a single page with these sections, in order.

| Section | What is in it |
|---|---|
| Header | Logo, links to each section, the language picker (215 languages, searchable, native names), the light/dark switch, a **Connect wallet** button and **Get the APK** |
| Hero | The line "Airdrops you have to fight for.", a short explanation, **Download for Android** and **Watch the walkthrough**, and a live mini arena: today's real coins float in a drawn room, and tapping one starts a short practice duel right on the page. A win says the claim happens in the app |
| Ticker | A strip of today's coins with price and 24-hour change from CoinGecko |
| Problem | "Free airdrops leak." with three sourced numbers: the share of airdropped tokens sold fast (arXiv 2312.02752), SKR's fall after the Seeker airdrop (CoinGecko daily prices), and one Genesis Token per Seeker (Solana Mobile docs) |
| How it works | Four steps: look around, fight the guard, sign the claim, keep the drop |
| Today's villains | One card per coin from the live API. The front shows the guard and its numbers; **Why?** flips the card to the data behind them (pool liquidity, hourly volatility, top 10 holders, sells per buy, pool age, GeckoTerminal score). Hidden coins are shown apart, with their reasons. If CoinGecko cannot be reached, the page falls back to the last saved snapshot and says so |
| How a villain is built | The public table of which CoinGecko field drives which stat |
| Seeker check | Paste any wallet address, or connect one, to see if it holds a Seeker Genesis Token |
| On-chain proof | The same live numbers as the app's Proof tab: treasury balance, claims, latest claim memos with explorer links |
| Play it on your phone | The APK download button, version, size, the network, a QR code that points to the APK, and the walkthrough video |
| Footer | Privacy, Terms, CoinGecko attribution, devnet note |

The website's **Connect wallet** button opens a wallet list with the real logos of Phantom, Solflare, Backpack, Coinbase Wallet, Trust and Ledger, and detects any installed Wallet Standard wallet. On the website a wallet is only used to read its public address for the Seeker check; the site never asks a wallet to sign.

## How CoinGecko API is used

CoinGecko data is the game. Which coins appear today, how hard each guard is, what it can do, how much its drop pays, and whether the coin is allowed into the game at all: all of it comes from CoinGecko's on-chain endpoints for the `solana` network.

### Endpoints

| Endpoint | Called for | Fields used | Server cache |
|---|---|---|---|
| `GET /onchain/networks/solana/trending_pools?duration=24h&include=base_token` | Which coins float today (the first 10 trending pools) | `address`, `name`, `reserve_in_usd`, `base_token_price_usd`, `price_change_percentage.h24`, `volume_usd.h24`, `transactions.h24.buys`, `transactions.h24.sells`, `pool_created_at`, `relationships.base_token`, and from `included`: token `symbol`, `name`, `image_url` | 5 minutes |
| `GET /onchain/networks/solana/pools/{pool}/ohlcv/hour?aggregate=1&limit=24` | How jumpy the price is | `ohlcv_list` close prices of the last 24 hourly candles | 5 minutes |
| `GET /onchain/networks/solana/tokens/{token}/info` | Who holds the supply and what the issuer can still do | `holders.distribution_percentage.top_10`, `mint_authority`, `freeze_authority`, `gt_score`, `is_honeypot`, `symbol`, `name`, `image_url` | 15 minutes |

All three go to `https://pro-api.coingecko.com/api/v3` with the `x-cg-pro-api-key` header. The key lives only in the server's environment variables (`COINGECKO_API_KEY`). It is not in the APK, not in the website bundle and not in this repository.

### Where each field ends up

| CoinGecko field | Shown to the player as | Used in the game for |
|---|---|---|
| `reserve_in_usd` (pool liquidity) | "Pool liquidity" on the villain card | Guard health, size of the daily drop, safety filter |
| `ohlcv_list` (24 hourly closes) | "Hourly volatility" | How often the guard attacks; the Jitter type |
| `holders.distribution_percentage.top_10` | "Top 10 holders" | Number of helpers; the Hoarder type |
| `transactions.h24.sells` ÷ `buys` | "Sells per buy (24h)" | Dump mode (harder hits); the Dumper type |
| `freeze_authority` | Frostbite description | The freeze trick; the Frostbite type |
| `mint_authority` | Printer description | The heal trick; the Printer type |
| `pool_created_at` | "Pool age" | Halved prize for pools under a day old; the Wet Paint type |
| `gt_score` | "GeckoTerminal score" | Safety filter |
| `is_honeypot` | Hidden reason | Safety filter |
| `base_token_price_usd`, `price_change_percentage.h24` | Price and 24-hour change in the ticker and cards | Context for the player |
| `image_url`, `symbol`, `name` | Coin logo and name in the room, the cards and the duel | Identity of the coin |

### Request flow

```mermaid
flowchart TD
    A[App or website asks GET /api/villains] --> B{Edge cache fresh?}
    B -- yes --> Z[Cached JSON, up to 5 min old]
    B -- no --> C[Function: trending_pools 24h]
    C --> D[First 10 pools]
    D --> E1[OHLCV hourly x24 for each pool]
    D --> E2[Token info for each base token]
    E1 --> F[Hourly volatility]
    E2 --> G[Holders, authorities, score, honeypot]
    F --> H[Guard stats, prize, safety verdict]
    G --> H
    H --> I[JSON with source and attribution]
    I --> Z
```

- A full refresh costs at most 21 CoinGecko calls (1 trending call plus 10 OHLCV and 10 token info calls). The OHLCV and token info calls for the ten pools run in parallel.
- Responses are cached at Vercel's edge for 5 minutes (`s-maxage=300, stale-while-revalidate=600`), and each warm function also keeps the raw CoinGecko answers in memory for 5 to 15 minutes. In practice the API stays far below the Analyst plan's rate limit even with many players.
- If a pool's OHLCV call fails, the pool is still returned and its attack rhythm uses a calm default. If its token info call fails, the coin is hidden for that refresh with the reason "token safety data could not be read": a coin is never shown as safe without its safety data.
- The website keeps a saved snapshot (`public/data/villains.json`, market data only) and falls back to it if the live endpoint cannot reach CoinGecko, with a visible note.

### Attribution

| Where | Text |
|---|---|
| `/api/villains` response | `"attribution": "On-chain data provided by GeckoTerminal"`, `"attributionUrl": "https://www.geckoterminal.com"`, plus a `source` field naming the endpoints |
| App, Hunt & Duel tabs | Official "Powered by CoinGecko API" logo (`https://www.coingecko.com/en/api/`) + "On-chain data provided by GeckoTerminal" (`https://www.geckoterminal.com`) alongside "CoinGecko data, n min ago" |
| App, Proof tab | Official "Powered by CoinGecko API" logo (`https://www.coingecko.com/en/api/`) and "On-chain data provided by GeckoTerminal" (`https://www.geckoterminal.com`) |
| Website | Attribution with a link to CoinGecko API next to the villain cards, under the hero arena and in the footer |

## How a guard is built from market data

Every guard stat comes from one CoinGecko field through one fixed rule. Nothing is tuned by hand for a particular token, so the same rules apply to a meme coin launched this morning and to a coin with a ten-million-dollar pool. The same table is published on the website, so players can see why a guard fights the way it does.

### The rules

| Stat | CoinGecko data | Rule | Why it makes sense |
|---|---|---|---|
| Attack rhythm | 24 hourly OHLCV candles of the pool | Pause between attacks = 2.0 s − 3 × σ, kept between 0.6 s and 2.0 s, where σ is the standard deviation of the hourly log returns | A price that swings hard is hard to read, so the guard strikes more often |
| Health | Pool liquidity (`reserve_in_usd`) | 100 × log10(liquidity ÷ $1,000), at least 30 | A deep pool takes more money to move. The logarithm keeps giant pools beatable |
| Daily drop | Pool liquidity | 0.5% of the pool's liquidity per day, split over 100 catches | Small enough that the coin's own market can absorb it (see below) |
| Helpers | Share of supply held by the top 10 holders | One helper per 10%, at most four. Helpers must fall before the guard | Supply held by a few wallets is supply that can be dumped |
| Dump mode | 24-hour sells ÷ buys | At 1.0 or more, the guard's hits land 25% harder | More sellers than buyers is real sell pressure |
| Freeze | `freeze_authority` | If set, the guard can freeze the player's taps for 1.5 s, once per fight | The issuer can freeze holders' token accounts |
| Print | `mint_authority` | If set, the guard heals 20% of its health, once per fight | The issuer can mint more supply at any time |
| New pool | `pool_created_at` | Under 24 hours old: the prize is halved | Fresh pools are the ones most often pulled |
| Safety filter | GeckoTerminal score, `is_honeypot`, liquidity, token info | Score under 50, honeypot "yes", liquidity under $1,000, or no token info: the coin never appears | The game must never point people at a trap |

### Why 0.5% of liquidity

Trending Solana pools are mostly constant-product pools (`x × y = k`). The `reserve_in_usd` figure counts both sides of the pool, so the token side holds about half of it. Suppose every winner of the day sold their whole catch at once:

- The day's drop is 0.5% of liquidity, which is about 1% of the token-side reserve.
- Adding 1% to the token reserve moves the price to `1 ÷ 1.01² ≈ 0.980` of what it was.
- So the worst case, everyone dumping at the same second, moves the price by about **2%**.

That is the cap that keeps a Snatchdrop campaign from becoming the next airdrop crash. In a funded campaign the sponsor's deposit can be larger, but the amount released each day stays tied to the pool.

### Guard types

A coin gets exactly one type, checked in this order:

| Order | Type | Condition | In the fight |
|---|---|---|---|
| 1 | **Frostbite** | Freeze authority is set | Freezes your taps for 1.5 s once |
| 2 | **Printer** | Mint authority is set | Heals 20% of its health once |
| 3 | **Dumper** | Sells ≥ buys over 24 hours | Hits for 15 instead of 12 |
| 4 | **Hoarder** | Three or more helpers | Helpers take the first hits |
| 5 | **Jitter** | Hourly volatility of 25% or more | Strikes at the fastest rhythm |
| 6 | **Wet Paint** | Pool younger than 24 hours | Prize halved |
| 7 | **Warden** | None of the above | A steady swing and nothing else |

Each type has its own portrait, drawn for Snatchdrop, in the app and on the website.

### A worked example with live data

On 12 December 2026 at 09:51 UTC the first trending pool was **Punch / SOL** (token `NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump`). The API returned:

| Input from CoinGecko | Value | Result |
|---|---|---|
| Pool liquidity | $337,581 | Health = 100 × log10(337.581) = **253** |
| Hourly volatility (24 candles) | 10.8% | Attack pause = 2.0 − 3 × 0.108 ≈ **1.68 s** |
| Top 10 holders | 17.2% | **1 helper** (40 HP) |
| Sells per buy (24h) | 0.72 | No dump mode, hits for **12** |
| Freeze / mint authority | not set / not set | No freeze, no heal |
| Pool age | 7,441 hours | Not a new pool, full prize |
| GeckoTerminal score | 89 | Passes the filter |
| Type | | **Warden** |
| Daily drop | 0.5% × $337,581 | **$1,687.91** a day |
| Per catch | ÷ 100 | **$16.88** for a Seeker, **$4.22** for a guest |

To clear that guard you need to land at least 30 hits (253 + 40 health at 10 damage a hit) while dodging a swing every 1.68 seconds. In the same response, two of the ten pools were hidden by the safety filter, and a coin called PONKE came out as a Printer because its mint authority is still set.

## Today's guards, a live sample

The table below is the live `/api/villains` response from 12 December 2026, 14:51 UTC, turned into rows. Prices and stats move every few minutes, so the numbers on the website will differ by the time you read this. What stays the same is how differently one set of rules treats ten different pools.

| Coin | Pool | Guard | Health | Attacks every | Helpers | Dump mode | Freeze | Mint | Hourly volatility | Top 10 holders | GT score | Pool liquidity | Daily drop | Seeker prize | Guest prize |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Punch | Punch / SOL | Warden | 257 | 1.70 s | 1 | no | no | no | 9.9% | 16.3% | 89 | $373,765 | $1,868.82 | $18.69 | $4.67 |
| BEAT | BEAT / SOL | Jitter | 188 | 1.24 s | 2 | no | no | no | 25.5% | 24.4% | 51 | $75,719 | $189.30 | $1.89 | $0.47 |
| CALYPSO | CALYPSO / ANT | Wet Paint | 211 | 1.42 s | 1 | no | no | no | 19.4% | 17.8% | 76 | $127,453 | $318.63 | $3.19 | $0.80 |
| PENGUIN | PENGUIN / SOL | Hoarder | 221 | 1.64 s | 4 | no | no | no | 12% | 41.6% | 67 | $162,120 | $810.60 | $8.11 | $2.03 |
| TWO | TWO / SOL | Warden | 197 | 1.56 s | 1 | no | no | no | 14.6% | 17.1% | 82 | $93,049 | $465.25 | $4.65 | $1.16 |
| TA | TA / SOL | Jitter | 158 | 1.23 s | 2 | no | no | no | 25.6% | 27.5% | 68 | $38,207 | $95.52 | $0.96 | $0.24 |
| QEPE | QEPE / WBTC | Hoarder | 171 | 1.71 s | 3 | no | no | no | 9.7% | 30.3% | 73 | $51,682 | $258.41 | $2.58 | $0.65 |
| PONKE | PONKE / SOL | Printer | 296 | 1.86 s | 4 | no | no | yes | 4.7% | 50.3% | 80 | $902,595 | $4,512.97 | $45.13 | $11.28 |
| mihao | mihao / SOL | Warden | 234 | 1.83 s | 2 | no | no | no | 5.6% | 25.3% | 85 | $220,660 | $1,103.30 | $11.03 | $2.76 |

| Coin | Pool | Why it is hidden |
|---|---|---|
| PUNCH | PUNCH / STONK | GeckoTerminal score 43 is below 50 |

How to read it:

- **PONKE** has the deepest pool ($902,595), so it has the most health (296) and the biggest daily drop ($4,512.97). Its mint authority is still set, which makes it a Printer that heals once per fight. Its top 10 holders own 50.3% of the supply, so four helpers stand in front of it.
- **BEAT** and **TA** swing the fastest. Hourly volatility above 25% brings their attacks down to about 1.2 seconds apart.
- **CALYPSO** trades in a pool younger than a day, so it is Wet Paint and its daily drop is halved: 0.5% × $127,453 × 0.5 = $318.63.
- **PENGUIN** has only $162,120 of liquidity but 41.6% of its supply sits with ten wallets, so it brings four helpers, as many as PONKE.
- **PUNCH / STONK** is not in the game today. Its GeckoTerminal score is 43, below the floor of 50. It also carries almost the same name as the day's top guard, Punch, which is the kind of copy the filter is there to keep out.

Every number in the first table can be recomputed with the formulas in [How a guard is built from market data](#how-a-guard-is-built-from-market-data). For example, PONKE's health is 100 × log10(902,595 ÷ 1,000) = 295.6, rounded to 296.

## The duel

### Numbers

| | Value |
|---|---|
| Player health | 100 |
| Player hit | 10 damage per tap |
| Helper health | 40 each |
| Guard hit | 12 damage, 15 in dump mode |
| Wind-up | a short glow before every strike |
| Dodge | a swipe during the glow |
| Freeze (Frostbite) | 1.5 s, once per fight |
| Heal (Printer) | 20% of the guard's health, once per fight |
| Prize for a guest | 25% of the Seeker prize |

### States

```mermaid
stateDiagram-v2
    [*] --> Intro
    Intro --> Locking: wallet connected
    Intro --> Arena: no wallet (practice)
    Locking --> Arena: duel opened
    Locking --> Intro: refused (already caught, drop used up, coin gone)
    Arena --> WindUp: attack timer
    WindUp --> Arena: swipe (dodged)
    WindUp --> Hit: no swipe
    Hit --> Arena: player HP > 0
    Hit --> Lost: player HP = 0
    Arena --> Won: helpers and guard at 0 HP
    Won --> Claiming: Sign and claim
    Claiming --> Claimed: confirmed on devnet
    Claiming --> Won: wallet dismissed or error
    Lost --> Intro: Fight again
    Claimed --> [*]
```

### Input and feedback

- **Tap** anywhere in the arena: 10 damage to the first helper still standing, then to the guard. A damage number floats up from the touch point and a light selection haptic plays.
- **Swipe** during the glow to dodge. A light impact haptic confirms it, and "Dodged" appears.
- **Strike**: at the end of the glow the guard swings. Unless you dodged, your health bar drops and a heavy impact haptic plays.
- **Freeze and heal** each happen at most once per fight, after the guard has taken real damage, with their own banner.
- **Win**: confetti, a success notification haptic, and the fight summary in taps and seconds.

The fight logic lives in `app/src/snatch/duel.ts`: four pure functions, `startFight`, `tap`, `dodge` and `strike`, that take the current fight and the time and return the next fight. The screen only draws the state and schedules the guard's attacks. The website's practice duel uses the same rules from `web/src/lib/duel.ts`.

## How Solana Mobile is used

| Piece | Where in the code | What it does |
|---|---|---|
| Mobile Wallet Adapter | `app/src/snatch/providers.tsx`, `app/src/snatch/screens/duel.tsx`, `app/src/snatch/screens/me.tsx` | Connects to the wallet and asks it to sign the claim. Uses `@wallet-ui/react-native-kit` (`MobileWalletProvider`, `useMobileWallet`) |
| App identity | `providers.tsx` | `name: "Snatchdrop"`, `uri: https://snatchdrop.vercel.app`, `icon: favicon.png`, shown by the wallet on the connect and sign screens |
| Cluster | `app/src/snatch/config.ts` | `solana:devnet`, because prizes are paid on devnet during the MVP |
| Seeker Genesis Token | `web/api/seeker.js` | `getSeekerGenesisTokens` from `@solana-mobile/skr-genesis-token` over an `@solana/kit` mainnet RPC. Read only; returns the member number |
| Claim transaction | `web/api/_lib/solana.js` | Token-2022 `TransferChecked` of SNATCH, an idempotent associated token account creation, and a memo signed by the player. The treasury is fee payer |
| Signing | `duel.tsx` | Decodes the base64 transaction with `@solana/kit`'s transaction decoder, calls `wallet.signTransactions`, encodes the signed transaction and sends it to `/api/submit` |
| Public record | Memo program | `snatchdrop|v1|<YYYY-MM-DD>|<token mint>` on every claim |
| Explorer links | `config.ts` | Every claim and address opens on the Solana Explorer with `?cluster=devnet` |

### Connect

```ts
// app/src/snatch/providers.tsx
const identity: AppIdentity = { name: 'Snatchdrop', uri: SITE, icon: 'favicon.png' }

<MobileWalletProvider cluster={DEVNET} identity={identity}>
  {children}
</MobileWalletProvider>
```

`useMobileWallet().connect()` opens the wallet app through the MWA intent. The wallet shows Snatchdrop's name, icon and website, the player approves, and the app receives the account. The account is kept by the provider for the session, so the Hunt, Duel and Me screens all see the same wallet.

### Sign

```ts
// app/src/snatch/screens/duel.tsx (shortened)
const built = await buildClaim(/* the won duel */)                          // server builds the claim
const tx = getTransactionDecoder().decode(getBase64Encoder().encode(built.tx))
const signed = await wallet.signTransactions(tx)                           // MWA sign
const res = await submitClaim(getBase64Decoder().decode(getTransactionEncoder().encode(signed)))
```

The wallet signs only. It never broadcasts and it never pays: the transaction already carries the treasury's signature as fee payer, so a brand-new wallet with zero SOL can claim. After signing, the app hands the transaction to `/api/submit`, which checks it and sends it to devnet.

### Seeker Genesis Token

The Seeker Genesis Token (SGT) is a soulbound Token-2022 token minted once for each Seeker phone. Snatchdrop reads it on mainnet:

```js
// web/api/seeker.js
const rpc = createSolanaRpc(process.env.MAINNET_RPC)
const tokens = await getSeekerGenesisTokens(rpc, address(wallet))
// tokens[0].memberNumber, tokens[0].mint
```

- A wallet with an SGT plays for the full prize and the app shows "Verified Seeker #<member number>".
- A wallet without one plays as a guest for 25% of the prize.
- The check is read only; nothing is written to mainnet.
- The result is fixed when the duel starts, so the prize level cannot change during the fight.

### Wallets that work

| Wallet | Where | Notes |
|---|---|---|
| Seed Vault Wallet | Seeker | Built in; also the wallet that holds the Genesis Token |
| Phantom | Any Android phone | Turn on Testnet Mode to see devnet transactions |
| Solflare | Any Android phone | Switch the network to devnet |
| Fake Wallet (Solana Mobile) | Emulator or any phone | Test wallet from the mobile-wallet-adapter repository; signs with a throwaway key it creates itself |
| Any other MWA wallet | Any Android phone | Must support `signTransactions` on devnet |

## Prizes and the SNATCH token

During the MVP every prize is paid in **SNATCH**, a Token-2022 token on Solana devnet with no market value.

| Property | Value |
|---|---|
| Mint | [`9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj`](https://explorer.solana.com/address/9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj?cluster=devnet) |
| Program | Token-2022 (`TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`) |
| Name / symbol | Snatchdrop Prize / SNATCH |
| Decimals | 6 |
| Metadata | On-chain, through the metadata pointer and token metadata extensions; points to `https://snatchdrop.vercel.app/token.json`, with `network = devnet` |
| Supply | 10,000,000 SNATCH minted once to the treasury |
| Mint authority | Treasury |
| Freeze authority | None |
| Treasury token account | `Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go` |

**How much a catch pays.** One SNATCH stands for one US dollar of drop value. A Seeker who beats the Punch guard above receives 16.88 SNATCH; a guest receives 4.22 SNATCH. The dollar value shown next to the prize is computed from CoinGecko data, so players see what the same catch would pay in a funded campaign.

**Who pays the fee.** The treasury. Each claim costs the treasury one signature fee and, the first time a wallet receives SNATCH, the rent for that wallet's SNATCH account. The treasury held 2.997 SOL on 12 December 2026.

**No faucet.** The treasury was funded once from a devnet wallet that already held SOL. Nothing in this code base asks a faucet or calls `requestAirdrop`.

## On-chain proof

| What | Address or transaction |
|---|---|
| Treasury | [`kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c`](https://explorer.solana.com/address/kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c?cluster=devnet) |
| Treasury SNATCH account | [`Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go`](https://explorer.solana.com/address/Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go?cluster=devnet) |
| Prize mint | [`9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj`](https://explorer.solana.com/address/9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj?cluster=devnet) |
| First claim | [`5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV`](https://explorer.solana.com/tx/5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV?cluster=devnet) |
| First claim memo | `snatchdrop|v1|2026-12-11|NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump` |
| First claim player | `F415q1E9mqCxjnwk6oKUPi3edAaszyutmEMd8q1cL3KC` |
| Live numbers | [snatchdrop.vercel.app/api/stats](https://snatchdrop.vercel.app/api/stats) |

Anyone can count Snatchdrop claims without trusting this project: list the signatures of the treasury's SNATCH account and keep the successful ones whose memo starts with `snatchdrop|v1|`. That is exactly what `/api/stats` and the Proof tab do.

Each claim transaction has exactly three instructions:

| # | Program | Instruction |
|---|---|---|
| 1 | Associated Token Account | `CreateIdempotent`: the player's SNATCH account, paid by the treasury, a no-op if it already exists |
| 2 | Token-2022 | `TransferChecked`: the prize, from the treasury's account to the player's, 6 decimals |
| 3 | Memo | `snatchdrop|v1|<day>|<token mint>`, signed by the player |

## Verify a claim yourself

You do not need Snatchdrop's API to check its claims. This script counts every Snatchdrop claim straight from devnet with `@solana/web3.js`:

```js
// count-claims.mjs: node count-claims.mjs
import { Connection, PublicKey } from '@solana/web3.js'

const conn = new Connection('https://api.devnet.solana.com', 'confirmed')
const treasuryPrizeAccount = new PublicKey('Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go')

const sigs = await conn.getSignaturesForAddress(treasuryPrizeAccount, { limit: 1000 })
const claims = sigs.filter((s) => !s.err && s.memo && s.memo.includes('snatchdrop|v1|'))

for (const c of claims) {
  const memo = c.memo.replace(/^\[\d+\]\s*/, '')
  const [, , day, token] = memo.split('|')
  console.log(day, token, c.signature)
}
console.log(`${claims.length} claims`)
```

To check one transaction by hand on the [Solana Explorer](https://explorer.solana.com/?cluster=devnet):

1. Open the signature with `?cluster=devnet`.
2. The fee payer is the treasury `kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c`.
3. There are three instructions: create the associated token account (idempotent), `TransferChecked` of SNATCH (mint `9JX6P83g…pkAj`, 6 decimals), and a memo.
4. The memo reads `snatchdrop|v1|<day>|<token mint>`, and the player's wallet is a signer of it.
5. The token balance change shows the treasury's account going down and the player's account going up by the same amount.

## Fair play

Snatchdrop gives tokens away, so the rules that stop abuse matter as much as the game. The rules a player meets are public; the server-side checks that enforce them are kept short here on purpose.

| Rule | What the player sees |
|---|---|
| One Seeker, one player | The full prize needs a Seeker Genesis Token. Other wallets play as guests for 25% |
| The prize is fixed before the fight | When the fight starts, the server locks the guard's stats and the prize for that wallet. The app cannot change them afterwards |
| One drop per coin per wallet per day | "You already took today's Punch drop. A new one opens at 00:00 UTC." |
| Each coin's daily drop is limited | "Today's Punch drop is fully claimed." The limit comes from the coin's own pool liquidity |
| Fights have to be real | The server checks every win before it pays. A claim that does not hold up, or that arrives long after the duel began, is refused with a plain message, and the player can start a new duel |
| Only Snatchdrop claims are sent | The server only broadcasts a transaction it built itself and that the player has signed |
| Unsafe coins never appear | Low GeckoTerminal score, honeypot flag, thin liquidity or missing safety data hides the coin, with the reason shown |

The daily limits are read from the public claim memos on devnet, not from a private database, so anyone can check that they hold.

## System architecture

```mermaid
graph TD
    subgraph Phone["Android phone (Seeker or any Android 7+ device)"]
        APP["Snatchdrop app<br/>Expo SDK 58 · React Native 0.88"]
        CAM["Camera · motion sensor · haptics"]
        WAL["Wallet app<br/>Seed Vault · Phantom · Solflare · Fake Wallet"]
        APP --- CAM
        APP <-->|Mobile Wallet Adapter| WAL
    end

    subgraph Browser["Browser"]
        WEB["Website<br/>Vite 8 · React 19"]
    end

    subgraph Vercel["Vercel (snatchdrop.vercel.app)"]
        STATIC["Static site + APK + media"]
        V["/api/villains"]
        ST["/api/stats"]
        SK["/api/seeker"]
        DU["/api/duel"]
        CL["/api/claim"]
        SU["/api/submit"]
        GE["/api/geo"]
    end

    subgraph External["Outside services"]
        CG["CoinGecko API<br/>on-chain endpoints, solana network"]
        MN["Solana mainnet RPC<br/>Seeker Genesis Token"]
        DN["Solana devnet RPC<br/>SNATCH mint, treasury, memos"]
    end

    APP -->|HTTPS JSON| V & ST & SK & DU & CL & SU
    WEB -->|HTTPS JSON| V & ST & SK & GE
    WEB --> STATIC
    V --> CG
    DU --> CG
    DU --> MN
    DU --> DN
    SK --> MN
    CL --> DN
    SU --> DN
    ST --> DN
```

### Components

| Component | Runs on | Responsibility |
|---|---|---|
| Android app (`app/`) | The player's phone | The room, the coins, the duel, the wallet flow, the proof and settings screens |
| Website (`web/src/`) | The visitor's browser | Explains the game, shows live guards, practice duel, Seeker check, proof, APK download |
| Serverless API (`web/api/`) | Vercel Functions, Node.js 24 | Talks to CoinGecko with the secret key, computes guards, checks the Seeker token, locks duels, builds and submits claims, reads proof |
| CoinGecko API | CoinGecko | Trending pools, OHLCV, token information |
| Solana mainnet | Solana | Source of truth for Seeker Genesis Tokens (read only) |
| Solana devnet | Solana | The SNATCH mint, the treasury, every claim and its memo |

### Design decisions

| Decision | Reason |
|---|---|
| One API for the app and the website | The CoinGecko key and the treasury key stay on the server; both clients see the same guards at the same time |
| Serverless functions instead of an always-on server | No server to keep alive for an MVP; every route is a single file that can be read in a minute |
| Stats computed on the server | A modified app cannot make a guard weaker or a prize bigger |
| No database | The limits that matter (who claimed what, when) are on chain in the memos, so there is nothing to back up and nothing to trust |
| Treasury as fee payer | The first transaction of a new user should not fail for lack of SOL |
| Devnet prizes for the MVP | The full loop is real (real wallet, real signature, real confirmation) without putting money at risk while the game is new |
| Native app, not a wrapped web page | The camera, motion sensor, haptics and Mobile Wallet Adapter are first-class on Android, and the track asks for a native app |

## More diagrams

### Where each piece runs

```mermaid
graph LR
    subgraph Phone
        APP[Snatchdrop app]
        WAL[Wallet app<br/>Seed Vault, Phantom, Solflare]
    end
    subgraph Vercel
        SITE[Website<br/>static files]
        API[API functions<br/>Node.js 24]
    end
    APP -- HTTPS --> API
    SITE -- HTTPS --> API
    APP <-- Mobile Wallet Adapter --> WAL
    API -- server-side key --> CG[CoinGecko API<br/>on-chain endpoints]
    API -- read only --> MAIN[Solana mainnet<br/>Seeker Genesis Token]
    API -- claims and proof --> DEV[Solana devnet<br/>SNATCH treasury]
```

### How the website picks its language

```mermaid
flowchart TD
    A[Page opens] --> B{"?lang= in the link?"}
    B -- yes --> L[Use it for this visit]
    B -- no --> C{Language saved from the picker?}
    C -- yes --> S[Use the saved language]
    C -- no --> D[Draw the first frame in the browser language, or English]
    D --> E["GET /api/geo"]
    E --> F{Country known?}
    F -- no --> K[Keep the browser language]
    F -- yes --> G{Is the browser language spoken in that country?}
    G -- yes --> H[Use the browser language]
    G -- no --> I[Use the country's main language]
```

### The claim button, state by state

```mermaid
stateDiagram-v2
    [*] --> Ready: duel won
    Ready --> Building: Sign and claim
    Building --> Wallet: claim ready, fee already paid by the treasury
    Building --> Ready: refused, message shown
    Wallet --> Landing: player signed
    Wallet --> Ready: player closed the wallet
    Landing --> Landed: confirmed on devnet
    Landing --> Ready: failed, message shown
    Landed --> [*]
```

The labels the player sees are "Sign and claim", "Waiting for your wallet…", "Landing on Solana devnet…" and "In your wallet".

### Caching, from the player to CoinGecko

```mermaid
graph LR
    P[Player or visitor] --> RQ[App: React Query cache<br/>Hunt 5 min, Proof 30 s]
    RQ --> EDGE[Vercel edge cache<br/>villains 5 min, stats 30 s, seeker 60 s]
    EDGE --> FN[Warm function<br/>in-memory CoinGecko cache]
    FN --> CG[CoinGecko API]
    SITE[Website] -. CoinGecko unreachable .-> SNAP[Saved snapshot<br/>public/data/villains.json]
```

### App navigation

```mermaid
graph TD
    ROOT["Root layout<br/>fonts, theme, providers"] --> TABS[Tabs]
    TABS --> HUNT[Hunt]
    TABS --> PROOF[Proof]
    TABS --> ME[Me]
    HUNT -- tap a coin --> DUEL["Duel<br/>/duel/[id]"]
    DUEL -- Other coins --> HUNT
    DUEL -- Sign and claim --> WAL[Wallet app]
    ME -- Connect wallet --> WAL
    PROOF -- View on Explorer --> EXP[Solana Explorer, devnet]
```

### From source to the dApp Store

```mermaid
graph LR
    SRC[app/ source] --> PRE["npx expo prebuild -p android --clean<br/>+ release signing plugin"]
    PRE --> GRADLE["./gradlew assembleRelease"]
    GRADLE --> APK[app-release.apk<br/>signed with the Snatchdrop key]
    APK --> CHECK["apksigner verify<br/>aapt dump badging"]
    CHECK --> SITEAPK["web/public/snatchdrop.apk<br/>+ apk.json"]
    CHECK --> PORTAL[Solana dApp Store<br/>Publisher Portal]
    SITEAPK --> VERCEL[vercel deploy --prod]
```


## Decision log

The choices below shaped the MVP. Each one lists what else was considered and why it lost.

| # | Decision | Also considered | Why this one |
|---|---|---|---|
| 1 | A native Android app built with Expo and React Native | A mobile website or PWA | Mobile Wallet Adapter, the camera, the motion sensor and haptics all work best in a native app, and the Solana dApp Store lists APKs |
| 2 | Prizes on devnet during the MVP | Mainnet from day one | No real money is at risk while the rules are tested in public. The dollar value next to each prize is still computed from live CoinGecko data, so the economics can be judged |
| 3 | A prize token of Snatchdrop's own (SNATCH, Token-2022) | Paying out the trending coins themselves | Snatchdrop should never buy, hold or promote meme coins. A sponsor can fund a real drop later without changing the game |
| 4 | The treasury pays every network fee | The player pays the fee | A new wallet with 0 SOL can claim on the first try, and nobody has to visit a faucet |
| 5 | The server builds the claim and the wallet only signs | The app builds and sends the transaction | The wallet never broadcasts anything, and the server only sends transactions it built itself |
| 6 | A public memo on every claim | A private database of claims | Anyone can count the claims and check the daily limits from devnet, without trusting Snatchdrop |
| 7 | Guards built from liquidity, hourly candles, holders and authorities | Guards built from price alone | Price says little about risk. Thin liquidity, sharp volatility, concentrated holders and live authorities are the things that actually hurt holders |
| 8 | Health grows with the logarithm of liquidity | Health proportional to liquidity | A pool a hundred times deeper should be harder, not impossible. The logarithm turns 100× the liquidity into +200 health |
| 9 | Unsafe coins are hidden, with the reason shown | Showing them with a warning label | A game should not put a honeypot in front of a player at all, and the reason stays visible for anyone curious |
| 10 | One Seeker Genesis Token is one full-prize player | Captchas, sign-ups or phone numbers | The SGT is already one per device and soulbound. Other wallets still play, as guests, for 25% |
| 11 | English and Indonesian written by hand, 213 more languages machine translated and marked as such | English only | The game is for any Seeker owner, anywhere. Labelling machine translation keeps it honest |
| 12 | The website opens in the visitor's language, picked from the country | A language menu only | A visitor should not have to hunt for a menu. A `?lang=` link and the picker always override it |
| 13 | The camera is optional; a drawn room is the default | Camera required | Nobody should have to grant camera access to play, and the drawn room also works in an emulator |
| 14 | The release signing key lives outside the repository and is wired in by a config plugin | Committing a keystore, or editing `android/` by hand | `expo prebuild --clean` stays reproducible, and the key never enters version control |
| 15 | Token-2022 helpers written against `@solana/web3.js` | Importing `@solana/spl-token` in the functions | The package did not load inside the Vercel function bundle; the hand-written helpers produce the same bytes |
| 16 | A saved snapshot of the guards in the website | An empty page when CoinGecko is down | The landing page always shows real coins, clearly marked as a snapshot |

## API reference

Base URL: `https://snatchdrop.vercel.app`. Every route answers JSON with `content-type: application/json; charset=utf-8`, allows any origin (`access-control-allow-origin: *`) and answers `OPTIONS` preflight requests with `204`. Errors always have the form `{ "error": "<plain English message>" }`; the app shows that message to the player as it is.

| Method | Path | Purpose | Edge cache |
|---|---|---|---|
| `GET` | `/api/villains` | Today's coins with guard stats, prizes and safety results | `s-maxage=300, stale-while-revalidate=600` |
| `GET` | `/api/stats` | Treasury, prize mint and the latest claims, read from devnet | `s-maxage=30` |
| `GET` | `/api/seeker?wallet=<address>` | Seeker Genesis Token check on mainnet | `s-maxage=60` |
| `POST` | `/api/duel` | Opens a duel for a wallet | `no-store` |
| `POST` | `/api/claim` | Checks a won fight and returns the claim transaction to sign | `no-store` |
| `POST` | `/api/submit` | Sends a signed claim to devnet | `no-store` |
| `GET` | `/api/geo` | The visitor's country, used to pick the website's starting language | `private, no-store` |

### `GET /api/villains`

No parameters.

```bash
curl https://snatchdrop.vercel.app/api/villains
```

Response `200` (one villain shown; the live response has ten):

```json
{
  "updatedAt": "2026-12-12T09:51:08.733Z",
  "source": "CoinGecko API (onchain: trending pools, OHLCV, token info)",
  "villains": [
    {
      "id": "A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq",
      "token": {
        "address": "NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump",
        "symbol": "Punch",
        "name": "パンチ",
        "image": "https://coin-images.coingecko.com/coins/images/102171922/large/resized-custom_%281%29.jpg?1770780738"
      },
      "pool": { "name": "Punch / SOL", "liquidityUsd": 337581, "volume24hUsd": 8431255 },
      "priceUsd": 0.002408546388084449,
      "change24h": -60.611,
      "hidden": false,
      "reasons": [],
      "stats": {
        "attackMs": 1677,
        "hp": 253,
        "minions": 1,
        "dump": false,
        "sellRatio": 0.72,
        "freeze": false,
        "mint": false,
        "newPool": false,
        "ageHours": 7441,
        "sigmaPct": 10.8,
        "top10": 17.2454,
        "gtScore": 89
      },
      "prize": { "dailyUsd": 1687.91, "perCatchUsd": 16.88, "guestPerCatchUsd": 4.22 },
      "archetype": "warden"
    }
  ],
  "attribution": "On-chain data provided by GeckoTerminal",
  "attributionUrl": "https://www.geckoterminal.com"
}
```

| Field | Meaning |
|---|---|
| `id` | Pool address on Solana; the duel route uses it |
| `token.address` | Mint of the base token; also the last part of the claim memo |
| `token.image` | CoinGecko logo URL, or `null` |
| `pool.liquidityUsd` | `reserve_in_usd`, rounded |
| `pool.volume24hUsd` | `volume_usd.h24`, rounded |
| `priceUsd`, `change24h` | Base token price in USD and its 24-hour change in percent |
| `hidden`, `reasons` | Safety filter result and the plain reasons when hidden |
| `stats.attackMs` | Pause between the guard's attacks, in milliseconds |
| `stats.hp` | Guard health |
| `stats.minions` | Number of helpers, 40 HP each |
| `stats.dump`, `stats.sellRatio` | Dump mode and the 24-hour sells-per-buy ratio behind it |
| `stats.freeze`, `stats.mint` | Whether the freeze and mint authorities are set |
| `stats.newPool`, `stats.ageHours` | Pool younger than 24 hours, and its age |
| `stats.sigmaPct` | Hourly volatility in percent, `null` if the candles were missing |
| `stats.top10` | Percent of supply held by the top 10 holders, or `null` |
| `stats.gtScore` | GeckoTerminal score 0 to 100, or `null` |
| `prize.dailyUsd` | Size of the coin's whole drop today, in USD |
| `prize.perCatchUsd` | Prize for a Seeker player, in USD (paid as the same number of SNATCH) |
| `prize.guestPerCatchUsd` | Prize for a guest, 25% of the above |
| `archetype` | `warden`, `jitter`, `hoarder`, `dumper`, `frostbite`, `printer` or `fresh` (shown as Wet Paint) |

Errors: `502` with `{ "error": "CoinGecko 429 on /onchain/networks/solana/trending_pools" }` style messages when CoinGecko cannot be read. The website then falls back to its saved snapshot.

### `GET /api/stats`

No parameters.

```bash
curl https://snatchdrop.vercel.app/api/stats
```

Response `200`, as served on 12 December 2026:

```json
{
  "cluster": "devnet",
  "treasury": "kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c",
  "prizeMint": "9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj",
  "treasuryPrizeBalance": "9999994.14",
  "treasurySol": 2.997073125,
  "claimsCounted": 1,
  "latest": [
    {
      "signature": "5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV",
      "time": 1796994166,
      "memo": "snatchdrop|v1|2026-12-11|NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump"
    }
  ]
}
```

| Field | Meaning |
|---|---|
| `treasuryPrizeBalance` | SNATCH left in the treasury's token account, as a decimal string |
| `treasurySol` | SOL left to pay claim fees |
| `claimsCounted` | Successful claim transactions among the last 200 signatures of the treasury's SNATCH account |
| `latest` | Up to eight most recent claims: signature, block time (Unix seconds) and memo |

Errors: `502` if devnet cannot be read.

### `GET /api/seeker`

| Query parameter | Required | Meaning |
|---|---|---|
| `wallet` | yes | A Solana address (base58). `address` is accepted as an alias |

```bash
curl "https://snatchdrop.vercel.app/api/seeker?wallet=kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c"
```

Response `200` for a wallet without a Genesis Token:

```json
{ "wallet": "kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c", "seeker": false }
```

Response `200` for a wallet with one has this shape:

```json
{ "wallet": "<address>", "seeker": true, "memberNumber": "<member number as a string>", "mint": "<Genesis Token mint>" }
```

Errors: `400 { "error": "Wallet address is not valid" }`, `502` if mainnet cannot be read.

### `POST /api/duel`, `POST /api/claim` and `POST /api/submit`

These three routes run the part of the game that pays: they open a duel for a wallet, turn a won duel into a claim transaction, and send the signed claim to devnet. Only the Snatchdrop app and the website call them, always with a connected wallet, and the server checks every request before it signs or sends anything. Their request bodies are internal to the clients and can change between versions; `app/src/snatch/api.ts` is the reference for anyone working on the project.

| Route | Called when | Returns on success |
|---|---|---|
| `POST /api/duel` | The player taps **Start the fight** with a wallet connected | A duel for that wallet, the guard as it is at that moment, the prize level (Seeker or guest) and how many catches of this coin were claimed today |
| `POST /api/claim` | The player taps **Sign and claim** after a win | A base64 transaction that already carries the treasury's fee-payer signature, the prize in SNATCH, the caught coin's symbol and the block height the transaction is valid until (about a minute) |
| `POST /api/submit` | The wallet has signed | `{ "signature": "<transaction signature>", "explorer": "https://explorer.solana.com/tx/<signature>?cluster=devnet" }` |

Errors are plain sentences, and the app shows them to the player as they are. These are the ones a player can meet:

| Status | Meaning | Example message |
|---|---|---|
| `400` | The request is not valid, or the duel was not won | `Wallet address is not valid` |
| `403` | The coin is hidden by the safety filter | `Coin hidden: <reasons>` |
| `404` | The coin is no longer trending | `This coin is no longer guarded. Pull to refresh.` |
| `405` | Wrong HTTP method | `POST only` |
| `409` | This wallet already caught this coin today | `You already took today's <symbol> drop. A new one opens at 00:00 UTC.` |
| `409` | The coin's daily drop is used up | `Today's <symbol> drop is fully claimed.` |
| `410` | The duel was started too long ago | `Duel ticket expired. Start a new duel.` |
| `502` | Devnet could not be reached or refused the transaction | `Claim failed on chain` |

### `GET /api/geo`

No parameters. Returns the two-letter country code Vercel derives from the request's IP address, or `null` when it is unknown (for example on a local machine).

```json
{ "country": "US" }
```

The IP address itself is never returned or stored. The response is marked `private, no-store` so it is never cached for another visitor.

## Data types

The app (`app/src/snatch/types.ts`), the website (`web/src/lib/types.ts`) and the API share these shapes.

```ts
type Arch = 'warden' | 'jitter' | 'hoarder' | 'dumper' | 'frostbite' | 'printer' | 'fresh'

type Villain = {
  id: string                                   // pool address
  token: { address: string; symbol: string; name: string; image: string | null }
  pool: { name: string; liquidityUsd: number; volume24hUsd: number }
  priceUsd: number
  change24h: number
  hidden: boolean
  reasons: string[]
  stats: {
    attackMs: number; hp: number; minions: number
    dump: boolean; sellRatio: number
    freeze: boolean; mint: boolean
    newPool: boolean; ageHours: number
    sigmaPct: number | null; top10: number | null; gtScore: number | null
  }
  prize: { dailyUsd: number; perCatchUsd: number; guestPerCatchUsd: number }
  archetype: Arch
}

type VillainsResponse = { updatedAt: string; source: string; villains: Villain[]; snapshot?: boolean }

type Stats = {
  cluster: string; treasury: string; prizeMint: string
  treasuryPrizeBalance: string; treasurySol: number; claimsCounted: number
  latest: { signature: string; time: number | null; memo: string }[]
}

type SeekerResult = { wallet: string; seeker: boolean; memberNumber?: string | number | null; mint?: string }

type ClaimBuilt = { tx: string; amount: string; amountUi: number; symbol: string; coin: string; lastValidBlockHeight: number }
```

The duel shapes the app exchanges with `/api/duel` and `/api/claim` live in the same file and are internal to the clients.

`snapshot: true` appears only when the website is showing its saved snapshot instead of live data.

## Calling the public API from your own code

The four read-only routes (`/api/villains`, `/api/stats`, `/api/seeker`, `/api/geo`) need no key and accept requests from any origin, so a browser page, a script or another app can call them. The guards change at most every five minutes, so polling faster than that returns the same answer from the edge cache.

If you show the guard data somewhere else, keep the attribution that comes with it: "On-chain data provided by GeckoTerminal", linking to [geckoterminal.com](https://www.geckoterminal.com).

### curl and jq

```bash
# Today's playable guards: symbol, health and the Seeker prize
curl -s https://snatchdrop.vercel.app/api/villains \
  | jq '.villains[] | select(.hidden == false) | {symbol: .token.symbol, hp: .stats.hp, prize: .prize.perCatchUsd}'

# Coins the safety filter kept out, with the reason
curl -s https://snatchdrop.vercel.app/api/villains \
  | jq '.villains[] | select(.hidden) | {symbol: .token.symbol, reasons}'

# What is left in the treasury, and how many claims landed
curl -s https://snatchdrop.vercel.app/api/stats | jq '{left: .treasuryPrizeBalance, claims: .claimsCounted}'

# Is this wallet a Seeker?
curl -s "https://snatchdrop.vercel.app/api/seeker?wallet=kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c"

# Which country does Vercel see for this request?
curl -s https://snatchdrop.vercel.app/api/geo
```

### JavaScript (browser or Node.js 18 and later)

```js
const base = 'https://snatchdrop.vercel.app'

const { villains, attribution, updatedAt } = await fetch(`${base}/api/villains`).then((r) => r.json())
console.log(`Guards from ${updatedAt}. ${attribution}.`)

for (const v of villains.filter((v) => !v.hidden)) {
  const every = (v.stats.attackMs / 1000).toFixed(1)
  console.log(`${v.token.symbol.padEnd(10)} ${String(v.stats.hp).padStart(3)} HP, hits every ${every} s, $${v.prize.perCatchUsd} a catch`)
}
```

### Python 3 (standard library only)

```python
import json
import urllib.request

BASE = "https://snatchdrop.vercel.app"

with urllib.request.urlopen(f"{BASE}/api/stats") as r:
    stats = json.load(r)

print(stats["claimsCounted"], "claims,", stats["treasuryPrizeBalance"], "SNATCH left in the treasury")
for claim in stats["latest"]:
    print(claim["memo"], f"https://explorer.solana.com/tx/{claim['signature']}?cluster=devnet")
```

### What to expect back

| Situation | What you get |
|---|---|
| Everything works | `200` and the JSON shown in [API reference](#api-reference) |
| CoinGecko is slow or rate limited | `/api/villains` answers `502` with a plain message; the website falls back to its saved snapshot |
| Devnet is slow | `/api/stats` answers `502`; try again a few seconds later |
| A wallet address that is not base58 | `/api/seeker` answers `400 { "error": "Wallet address is not valid" }` |
| A local run with `scripts/dev-api.mjs` | `/api/geo` answers `{ "country": null }`, because there is no geo header on a local machine |

## Tech stack

### Android app

| Layer | Library | Version |
|---|---|---|
| Framework | Expo SDK | 58 |
| Runtime | React Native | 0.88.0 |
| UI | React | 19.3.0 |
| Navigation | expo-router (tabs + a stack route for the duel) | 58 |
| Wallet | `@wallet-ui/react-native-kit` (Mobile Wallet Adapter) | 4.4.1 |
| Solana | `@solana/kit` | 8.5 |
| Seeker | `@solana-mobile/skr-genesis-token` | 1.0.1 |
| Camera | expo-camera | 58 |
| Motion | expo-sensors (accelerometer) | 58 |
| Haptics | expo-haptics | 58 |
| Data fetching | `@tanstack/react-query` | 5 |
| Storage | `react-native-mmkv` | 4.3 |
| Icons | Ionicons through `@expo/vector-icons` | 15 |
| Fonts | Archivo 700 (static cut `Archivo-Display-Bold.ttf`), IBM Plex Mono (bundled TTF) | |
| Language | TypeScript | 6.0 |

### Website

| Layer | Library | Version |
|---|---|---|
| Build | Vite | 8 |
| UI | React | 19.3 |
| Language | TypeScript | 7.0 |
| Lint | oxlint | 1.94 |
| Styling | Hand-written CSS with custom properties for the light and dark themes | |
| Wallets | Wallet Standard (`@wallet-standard/app`) and adapters for Phantom, Solflare, Coinbase Wallet, Trust and Ledger | |
| QR code | `uqr` | 0.1 |
| Fonts | Archivo (variable), IBM Plex Mono via Fontsource | |

### API

| Layer | Library | Version |
|---|---|---|
| Runtime | Vercel Functions on Node.js | 24.x |
| Solana (devnet claims) | `@solana/web3.js` | 1.99 |
| Solana (mainnet reads) | `@solana/kit` | 8.6 |
| Seeker | `@solana-mobile/skr-genesis-token` | 1.0.1 |
| Market data | CoinGecko API, Analyst plan, `pro-api.coingecko.com` | v3 |

## Dependencies

Versions are the ranges in each `package.json`; the exact versions are locked in `package-lock.json`.

### Website and API (`web/package.json`)

| Package | Version | What Snatchdrop uses it for | Where |
|---|---|---|---|
| `react`, `react-dom` | ^19.3.1 | The website UI | `web/src/` |
| `@fontsource-variable/archivo` | ^5.3.1 | Archivo variable font, served from the site itself (no font CDN) | `web/src/styles.css` |
| `@fontsource/ibm-plex-mono` | ^5.3.2 | IBM Plex Mono for addresses, memos and numbers | `web/src/styles.css` |
| `@wallet-standard/app` | ^1.1.1 | Finds Wallet Standard wallets in the browser for the Seeker check | `web/src/lib/wallets.ts` |
| `uqr` | ^0.1.3 | The QR code next to the APK download | `web/src/components/Closing.tsx` |
| `@solana/web3.js` | ^1.99.0 | Devnet reads, claim transactions and the Token-2022 helpers | `web/api/_lib/solana.js` |
| `@solana/kit` | ^8.6.0 | Mainnet RPC client for the Seeker check | `web/api/seeker.js` |
| `@solana-mobile/skr-genesis-token` | ^1.0.1 | Finds a wallet's Seeker Genesis Token and member number | `web/api/seeker.js` |
| `@solana/spl-token`, `@solana/spl-token-metadata` | ^0.4.15, ^0.1.6 | Creating the SNATCH mint and its on-chain name and symbol, once | `web/scripts/devnet-setup.mjs` |
| `@solana/wallet-adapter-phantom`, `-solflare`, `-coinbase`, `-ledger`, `-trust` | ^0.9.30, ^0.6.34, ^0.1.24, ^0.9.30, ^0.1.18 | Source of the official wallet logos shown on the website | `web/scripts/wallet-icons.mjs` |
| `tweetnacl`, `bs58` | ^1.0.3, ^6.0.0 | Not imported by the current code; listed for removal | |

| Dev package | Version | Use |
|---|---|---|
| `vite` | ^8.4.0 | Development server and production build |
| `@vitejs/plugin-react` | ^6.3.0 | React support in Vite |
| `typescript` | ~7.0.2 | Type checking (`tsc -b` runs before every build) |
| `oxlint` | ^1.94.0 | Linting (`npm run lint`) |
| `@vercel/node` | ^39.0.1 | Types for the serverless functions |
| `@types/node`, `@types/react`, `@types/react-dom` | ^26.6.6, ^19.3.0, ^19.3.0 | Type definitions |

`engines.node` is `24.x`. The `overrides` entry pins `rpc-websockets > uuid` to `8.3.2` (see [Deploying the website and API](#deploying-the-website-and-api)).

### Android app (`app/package.json`)

| Package | Version | What Snatchdrop uses it for | Where |
|---|---|---|---|
| `expo` | ~58.0.20 | Expo SDK 58 runtime, config plugins and build tooling | whole app |
| `react-native` | 0.88.0 | Native UI on the New Architecture | whole app |
| `react`, `react-dom` | 19.3.0 | React | whole app |
| `expo-router` | ~58.0.27 | File-based navigation: three tabs and the duel route | `app/src/app/` |
| `@wallet-ui/react-native-kit` | ^4.4.1 | Mobile Wallet Adapter: `MobileWalletProvider`, `useMobileWallet` (connect and sign) | `app/src/snatch/providers.tsx`, `screens/duel.tsx`, `screens/me.tsx` |
| `@solana/kit` | ^8.5.0 | Decoding the claim before the wallet signs it and encoding it afterwards | `app/src/snatch/screens/duel.tsx` |
| `@tanstack/react-query` | ^5.100.14 | Fetching and caching guards, proof and Seeker results | `providers.tsx`, `screens/hunt.tsx`, `screens/duel.tsx`, `screens/me.tsx` |
| `react-native-mmkv`, `react-native-nitro-modules` | ^4.3.1, ^0.36.5 | Synchronous on-device storage for settings and the catch counter | `app/src/snatch/storage.ts` |
| `expo-camera` | ~58.0.14 | The live camera room behind the coins | `screens/hunt.tsx` |
| `expo-sensors` | ~58.0.5 | Accelerometer, read every 80 ms, to look around the room | `screens/hunt.tsx` |
| `expo-haptics` | ~58.0.8 | Haptics on hits, strikes, dodges and wins | `screens/duel.tsx` |
| `expo-font` | ~58.0.10 | Loading Archivo and IBM Plex Mono | `app/src/app/_layout.tsx` |
| `expo-splash-screen` | ~58.0.11 | Splash screen in both themes | `_layout.tsx`, `app.json` |
| `expo-status-bar` | ~58.0.4 | Status bar colours per theme | `providers.tsx` |
| `react-native-gesture-handler` | ~3.3.0 | Touch handling root | `providers.tsx` |
| `react-native-safe-area-context` | ~5.10.1 | Layout around the status bar, notch and navigation bar | `providers.tsx`, `screens/hunt.tsx`, `screens/duel.tsx` |
| `@expo/vector-icons` | ^15.0.2 | Ionicons in the tab bar, Hunt and Duel | `(tabs)/_layout.tsx`, `screens/hunt.tsx`, `screens/duel.tsx` |
| `react-native-quick-crypto` | ^1.1.6 | Native crypto polyfill that the Solana libraries expect | `app/polyfill.js` |
| `react-native-screens`, `expo-constants`, `expo-linking`, `@expo/metro-runtime`, `expo-system-ui` | | Required by Expo Router and the Expo runtime | indirect |
| `react-native-reanimated`, `react-native-worklets`, `react-native-svg` | 4.7.1, 0.13.0, 15.16.0 | Native peers of the template's UI libraries | indirect |
| `uniwind`, `tailwindcss` | ^1.7.0, ~4.1.16 | Styling pipeline inherited from the Solana Mobile Expo template (`metro.config.js`) | `metro.config.js` |
| `expo-dev-client` | ~58.0.16 | Development builds only | development |

| Dev package | Version | Use |
|---|---|---|
| `typescript` | ~6.0.3 | `npx tsc --noEmit` |
| `eslint`, `eslint-config-expo` | ^9.25.0, ~58.0.4 | Linting |
| `prettier` | ^3.9.6 | Formatting |
| `@types/react` | ~19.3.0 | Type definitions |

Also installed but not imported by Snatchdrop's own code, because they came with the Solana Mobile Expo template: `heroui-native`, `tailwind-merge`, `tailwind-variants`, `nanostores`, `@nanostores/react`, `@solana-mobile/skr-domain`, `@solana-program/memo`, `@solana/kit-plugin-rpc` and `react-native-quick-base64`. They are listed for removal in the next release, after a check that none of them is a required native peer.

## Repository layout

```
snatchdrop/
├── .env.example                     Environment variables the API needs (no values)
├── README.md                        This file
├── app/                             Android app (Expo, React Native)
│   ├── app.json                     Name, package app.snatchdrop, permissions, plugins, icons, splash
│   ├── plugins/
│   │   └── with-release-signing.js  Signs release builds with a keystore kept outside the repo
│   ├── assets/
│   │   ├── art/                     Guard portraits and the logo, rendered to PNG
│   │   ├── fonts/                   Archivo 700, IBM Plex Mono Regular and SemiBold
│   │   └── images/                  App icon, adaptive icon, splash, the drawn room
│   ├── scripts/
│   │   ├── languages.mjs            Copies the language list from the website
│   │   └── translate-app.mjs        Machine-translates the app strings into 213 languages
│   └── src/
│       ├── app/                     expo-router routes
│       │   ├── _layout.tsx          Fonts, providers, the root stack
│       │   ├── (tabs)/_layout.tsx   The Hunt, Proof and Me tabs
│       │   ├── (tabs)/index.tsx     Hunt
│       │   ├── (tabs)/proof.tsx     Proof
│       │   ├── (tabs)/me.tsx        Me
│       │   └── duel/[id].tsx        The duel for one coin
│       └── snatch/
│           ├── api.ts               Typed calls to the Snatchdrop API
│           ├── config.ts            Site URL, cluster, explorer links, version
│           ├── duel.ts              Fight rules as pure functions
│           ├── i18n.tsx             Language provider, device-language detection, formatters
│           ├── providers.tsx        Gestures, safe area, React Query, theme, language, Mobile Wallet Adapter
│           ├── storage.ts           MMKV wrapper (language, theme, room or camera, catches)
│           ├── theme.tsx            Light and dark palettes
│           ├── types.ts             Shared data shapes
│           ├── ui.tsx               Text styles, buttons, cards, bars, chips, helpers
│           ├── screens/             hunt.tsx, duel.tsx, proof.tsx, me.tsx
│           └── strings/             en.ts, id.ts (by hand), machine.json (213 languages), languages.json
├── web/                             Website and API (one Vercel project)
│   ├── api/                         Serverless functions
│   │   ├── villains.js              GET today's guards
│   │   ├── stats.js                 GET on-chain proof
│   │   ├── seeker.js                GET Seeker Genesis Token check
│   │   ├── duel.js                  POST start a duel
│   │   ├── claim.js                 POST build a claim
│   │   ├── submit.js                POST send a claim
│   │   ├── geo.js                   GET visitor country for the language
│   │   └── _lib/
│   │       ├── cg.js                CoinGecko client with an in-memory cache
│   │       ├── villain.js           Market data to guard stats
│   │       ├── solana.js            Devnet treasury, claim transactions, memo reads
│   │       ├── ticket.js            Server-signed duel sessions
│   │       └── http.js              JSON responses, CORS, body parsing
│   ├── public/
│   │   ├── art/                     Guard portraits (SVG)
│   │   ├── wallets/                 Wallet logos
│   │   ├── locales/                 213 machine-translated language files
│   │   ├── data/villains.json       Saved snapshot used when CoinGecko cannot be reached
│   │   ├── media/                   Walkthrough video, poster, captions, social image
│   │   ├── privacy.html, terms.html Legal pages
│   │   └── snatchdrop.apk, apk.json The Android build and its metadata
│   ├── scripts/
│   │   ├── dev-api.mjs              Runs the API handlers locally on port 8787
│   │   ├── api-test.mjs             End-to-end test of the handlers against CoinGecko and devnet
│   │   ├── devnet-setup.mjs         One-time creation of the treasury and the SNATCH mint
│   │   ├── snapshot.mjs             Saves today's guards to public/data/villains.json
│   │   ├── translate.mjs            Machine-translates the website copy
│   │   └── wallet-icons.mjs         Fetches the official wallet logos
│   ├── src/
│   │   ├── App.tsx                  Page order
│   │   ├── components/              Header, Hero, Ticker, Problem, How, Villains, Rules, SeekerCheck, Proof, Closing, LangPicker, ThemeToggle, WalletModal, Room, Safe, icons
│   │   ├── i18n/                    en.ts, id.ts, languages.ts, geo.ts, index.tsx
│   │   ├── lib/                     api.ts, duel.ts, format.ts, types.ts, wallets.ts, useReveal.ts, art.ts
│   │   └── styles.css               The whole design system
│   └── vercel.json                  Headers for security, the APK download and locale caching
├── design/art/                      Source SVGs of the guards and the logo
└── docs/screens/                    Screenshots used in this README
```

## Getting started locally

### Prerequisites

| Tool | Version used | Needed for |
|---|---|---|
| Node.js | 24 | Website, API, app tooling |
| npm | 11 | Installing packages |
| Java (JDK) | 21 (Android Studio's bundled JBR works) | Android build |
| Android SDK | Platform 37 (compile), build-tools 37.0.0, NDK 27.1.12297006 | Android build |
| Android emulator or phone | Android 7.0 (API level 24) or newer; the app targets API level 36 | Running the app |
| A CoinGecko API key | Analyst plan or higher | `/api/villains` and `/api/duel` |
| A devnet wallet with some SOL | About 0.1 SOL is plenty | Creating the treasury and the SNATCH mint once |

### 1. Get the code

Download or clone this repository, then open a terminal in its root folder (`snatchdrop/`).

### 2. Configure the API

```bash
cd web
npm ci
cp ../.env.example .env.local
```

Fill in `COINGECKO_API_KEY` and `TICKET_SECRET` (any long random string, for example from `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).

### 3. Create the devnet treasury and the SNATCH mint (once)

```bash
node scripts/devnet-setup.mjs
```

The script creates a treasury keypair, funds it from an existing devnet wallet (it never asks a faucet), creates the SNATCH Token-2022 mint with on-chain metadata, mints 10,000,000 SNATCH to the treasury, and writes `TREASURY_SECRET` and `PRIZE_MINT` into `web/.env.local`. It prints addresses and transaction signatures, never secrets.

### 4. Run the API and the website

```bash
# terminal 1, in web/
node scripts/dev-api.mjs       # API on http://localhost:8787

# terminal 2, in web/
npm run dev                    # website on http://localhost:5173, /api proxied to :8787
```

Check the API:

```bash
curl http://localhost:8787/api/villains
curl http://localhost:8787/api/stats
```

### 5. Run the Android app

```bash
cd app
npm ci
npx expo prebuild -p android
npx expo run:android           # builds a debug app and installs it on the running emulator or phone
```

The app talks to the production API at `https://snatchdrop.vercel.app` by default (`app/src/snatch/config.ts`). To use your local API from an emulator, set `SITE` to `http://10.0.2.2:5173` while developing.

### 6. Try the wallet flow on an emulator

1. Build and install Solana Mobile's Fake Wallet from the [mobile-wallet-adapter](https://github.com/solana-mobile/mobile-wallet-adapter) repository (`android/fakewallet`), or install Phantom or Solflare from the Play Store inside the emulator.
2. Open Snatchdrop, go to **Me**, tap **Connect wallet**, approve.
3. Win a duel and tap **Sign and claim**; approve in the wallet; the claim shows up in **Proof**.

## Environment variables

All of them are server-side only. None of them is used by the app or bundled into the website.

| Variable | Required | Used by | Meaning |
|---|---|---|---|
| `COINGECKO_API_KEY` | yes | `/api/villains`, `/api/duel` | CoinGecko API key, sent as `x-cg-pro-api-key` |
| `TREASURY_SECRET` | yes | `/api/stats`, `/api/duel`, `/api/claim`, `/api/submit` | Devnet treasury keypair as a JSON byte array. Pays fees and sends prizes |
| `PRIZE_MINT` | yes | same as above | Address of the SNATCH mint on devnet |
| `TICKET_SECRET` | yes | `/api/duel`, `/api/claim` | Random string used to sign duel tickets |
| `DEVNET_RPC` | no | devnet routes | Devnet RPC URL. Default `https://api.devnet.solana.com` |
| `MAINNET_RPC` | no | `/api/seeker`, `/api/duel` | Mainnet RPC URL for the Genesis Token check. Default `https://api.mainnet-beta.solana.com` |

`.env.example` in the repository root lists them with empty values. Real values live in `web/.env.local` on a developer machine (ignored by git) and in the Vercel project settings in production.

## Scripts reference

| Script | Run from | What it does | Needs |
|---|---|---|---|
| `scripts/dev-api.mjs` | `web/` | Serves every `api/<name>.js` handler on `http://localhost:8787` the way Vercel does, with env from `.env.local` | `.env.local` |
| `scripts/api-test.mjs` | `web/` | End-to-end test of the handlers: reads guards, starts a duel for a fresh test wallet, builds the claim, signs it as the player, submits it, prints the signature | `.env.local` with a funded treasury |
| `scripts/devnet-setup.mjs` | `web/` | One-time setup: treasury keypair, funding from an existing devnet wallet (no faucet), SNATCH Token-2022 mint with metadata, 10,000,000 SNATCH minted to the treasury; writes `TREASURY_SECRET` and `PRIZE_MINT` to `.env.local` | A devnet wallet that already holds SOL |
| `scripts/snapshot.mjs` | `web/` | Saves the current guards to `public/data/villains.json` for the website's offline fallback (market data only) | `COINGECKO_API_KEY` |
| `scripts/translate.mjs` | `web/` | Machine-translates the website copy. `--all` redoes everything, `<code> <code>` redoes chosen languages, no argument fills missing keys | Internet |
| `scripts/wallet-icons.mjs` | `web/` | Downloads the official wallet logos into `public/wallets/` | Internet |
| `scripts/languages.mjs` | `app/` | Copies the language list from the website into `src/snatch/strings/languages.json` | |
| `scripts/translate-app.mjs` | `app/` | Machine-translates the app strings into `src/snatch/strings/machine.json` | Internet |
| `npm run build` | `web/` | Type check and production build of the website | |
| `npm run lint` | `web/` | oxlint | |
| `npx tsc --noEmit` | `app/` | Type check of the app | |
| `npx expo run:android` | `app/` | Debug build installed on a device or emulator | Android SDK |
| `./gradlew assembleRelease` | `app/android/` | Release APK | Android SDK, signing file |

## App storage keys

The app keeps a handful of values on the device in MMKV (instance `snatchdrop`). Nothing here is sent anywhere.

| Key | Values | Set by |
|---|---|---|
| `lang` | A language code such as `en`, `id`, `ar` | The language picker in Me |
| `theme` | `system`, `light` or `dark` | The theme switch in Me |
| `arena` | `room` or `camera` | The Camera / Room switch on Hunt |
| `caught` | Number of claims landed from this phone | A confirmed claim |

## Building the release APK

The release APK is signed with a key that never enters the repository. The Expo config plugin `app/plugins/with-release-signing.js` adds the signing configuration to `android/app/build.gradle` every time `expo prebuild` runs. It reads a `keystore.properties` file from `$SNATCHDROP_SIGNING`, or from `~/.snatchdrop-release/keystore.properties`. If neither exists, release builds fall back to the debug key so that anyone can still build the project.

### 1. Create the signing key (once)

```bash
mkdir -p ~/.snatchdrop-release
keytool -genkeypair -v \
  -keystore ~/.snatchdrop-release/snatchdrop-release.jks \
  -alias snatchdrop -keyalg RSA -keysize 4096 -validity 10000
```

Then write `~/.snatchdrop-release/keystore.properties`:

```properties
storeFile=/absolute/path/to/.snatchdrop-release/snatchdrop-release.jks
keyAlias=snatchdrop
storePassword=...
keyPassword=...
```

Keep the keystore and this file backed up and private. The Solana dApp Store identifies an app by its package name and signing key; every future update must be signed with the same key.

### 2. Build

```bash
cd app
npx expo prebuild -p android --clean
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a,x86_64
```

On Windows, build from a short real folder, for example `E:\sd\app`: copy `app/` there without `node_modules` and `android`, then run `npm ci`, `npx expo prebuild -p android --clean` and Gradle in the copy. The native libraries' build paths can pass Windows' 260-character limit in a deep folder. A `subst` drive or a junction does not help: Node resolves it back to the long path, and Gradle's codegen task then fails with "this and base files have different roots".

`arm64-v8a` covers Seeker and modern phones; `x86_64` lets the same APK run on a standard Android emulator. The APK is written to `app/android/app/build/outputs/apk/release/app-release.apk`.

### 3. Verify

```bash
$ANDROID_HOME/build-tools/<version>/apksigner verify --print-certs app/android/app/build/outputs/apk/release/app-release.apk
$ANDROID_HOME/build-tools/<version>/aapt dump badging app/android/app/build/outputs/apk/release/app-release.apk | head -3
```

The first command must say the APK verifies with the v2 scheme and print the Snatchdrop certificate (not `Android Debug`). The second shows `package: name='app.snatchdrop' versionCode='1' versionName='1.0.0'`.

### 4. Install

```bash
adb install -r app/android/app/build/outputs/apk/release/app-release.apk
```

## Publishing to the Solana dApp Store

Snatchdrop is prepared for the Solana dApp Store as a native Android app. The store accepts APKs (not app bundles), identifies an app by its package name, and requires every update to be signed with the same key as the first release.

### What is ready

| Item | Value |
|---|---|
| Package name | `app.snatchdrop` |
| Version | `1.0.0`, versionCode `1` |
| File | Signed release APK, v2 signature scheme, ABIs `arm64-v8a` and `x86_64` |
| Signing key | RSA 4096, alias `snatchdrop`, valid for 10,000 days, stored outside the repository; used only for dApp Store releases |
| Minimum / target Android | API level 24 (Android 7.0) / API level 36 |
| Permissions | `CAMERA` (the room view), `INTERNET` (the API), `VIBRATE` (haptics). `RECORD_AUDIO`, `SYSTEM_ALERT_WINDOW`, `READ_EXTERNAL_STORAGE` and `WRITE_EXTERNAL_STORAGE` are explicitly removed |
| App icon | 1024 × 1024 source, orange `#ff5b24` background with the Snatchdrop mark; adaptive icon foreground included |
| Splash | The mark on night `#16120e` |
| Category | Games |
| Short description | Airdrops you have to fight for. |
| Website, privacy, terms | `https://snatchdrop.vercel.app`, `/privacy`, `/terms` |

### Listing text

**Title:** Snatchdrop

**Short description:** Airdrops you have to fight for.

**Long description:**

> Today's trending Solana coins float in the room around you. Every coin has a guard, built from that token's live market data on CoinGecko: deep liquidity means more health, a jumpy chart means faster attacks, and a supply held by a few wallets brings helpers. Tap to hit, swipe to dodge, then sign one transaction in your wallet and the drop is yours. The network fee is paid for you.
>
> One Seeker Genesis Token is one player: Seeker owners play for the full prize, other wallets play as guests for a quarter of it. Each wallet can take each coin's drop once a day, and every claim is a public transaction with a readable memo. Coins that fail a safety check (low GeckoTerminal score, honeypot flag, thin liquidity) never appear.
>
> During the MVP, prizes are SNATCH tokens on Solana devnet with no cash value.

### Steps in the Publisher Portal

1. Sign in to the [Solana dApp Store Publisher Portal](https://publish.solanamobile.com) with the publisher wallet and complete the publisher profile.
2. Create a new app with the package name `app.snatchdrop` and fill in the listing text above, the icon, the screenshots from `docs/screens/` and the walkthrough video.
3. Upload the signed release APK.
4. Fill in the privacy policy (`https://snatchdrop.vercel.app/privacy`), the content rating questionnaire and the contact details.
5. Submit for review. The portal mints the app's on-chain release record with the publisher wallet.

For every update: raise `versionCode` in `app/app.json`, rebuild with the same keystore, and upload the new APK to the same app entry.

## Release checklist

Before every release of the app:

1. Raise `version` and `android.versionCode` in `app/app.json`.
2. `npx tsc --noEmit` in `app/` passes.
3. `npx expo prebuild -p android --clean`, then `./gradlew assembleRelease`.
4. `apksigner verify --print-certs` shows the Snatchdrop certificate, not the debug one.
5. `aapt dump badging` shows `app.snatchdrop` and the new version.
6. Install on an emulator with the Fake Wallet and on a real phone; connect, win a duel, claim, see it in Proof.
7. Copy the APK to `web/public/snatchdrop.apk`, update `web/public/apk.json` (version, size, SHA-256) and redeploy the website.
8. Upload the same APK in the dApp Store Publisher Portal.

Before every deploy of the API:

1. `npm run build` in `web/` passes.
2. `node scripts/api-test.mjs` lands a claim on devnet.
3. After the deploy, `curl` `/api/villains`, `/api/stats` and `/api/geo` and check for `200`.

## Deploying the website and API

The website and the API are one Vercel project. Vercel builds the site with `npm run build` (TypeScript check, then Vite) and turns every file in `web/api/` into a serverless function.

```bash
cd web
npm ci
npm run build              # tsc -b && vite build, output in dist/
npx vercel deploy --prod   # from a folder linked to the existing project
```

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js version | 24.x (`engines.node` in `web/package.json`) |
| Environment variables | `COINGECKO_API_KEY`, `TREASURY_SECRET`, `PRIZE_MINT`, `TICKET_SECRET`, `DEVNET_RPC`, `MAINNET_RPC` |
| Headers (`web/vercel.json`) | `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` on every path; `application/vnd.android.package-archive` and a download filename for `/snatchdrop.apk`; one hour of caching for `/locales/*` |

Two details matter for the functions:

- `web/package.json` pins the nested `uuid` used by `rpc-websockets` to 8.3.2 with an `overrides` entry. Newer `uuid` versions are ESM-only and crash `@solana/web3.js` inside a CommonJS `require` on Vercel.
- The Token-2022 helpers in `web/api/_lib/solana.js` (associated token address, idempotent account creation, `TransferChecked`) are written against `@solana/web3.js` directly instead of importing `@solana/spl-token`, which did not load inside the functions. Their output was checked byte for byte against `@solana/spl-token`.

## Languages

### How the starting language is picked

Nobody should have to hunt for a language menu. The website opens in the visitor's language on the first visit:

| Order | Source | Example |
|---|---|---|
| 1 | A `?lang=` link, for that visit only | `https://snatchdrop.vercel.app/?lang=en` always opens in English |
| 2 | A language chosen earlier in the picker, saved in the browser | A visitor who picked Deutsch once keeps Deutsch |
| 3 | The visitor's country, from Vercel's geo header via `/api/geo` | A visitor in the United States gets English, in Germany German, in Saudi Arabia Arabic, in China Simplified Chinese, in Japan Japanese |
| 4 | Inside a multilingual country, the browser language if it is spoken there | Switzerland with a French browser: French; India with an English browser: English; Canada with a French browser: French |
| 5 | The browser's language list | Used when the country is unknown |
| 6 | English | Everything else |

The first frame is drawn from the browser language straight away, and the country answer refines it a moment later, so the page never waits for the network to show text. The country table lives in `web/src/i18n/geo.ts` and covers 180 countries and territories.

The Android app follows the phone's language (`Intl.DateTimeFormat().resolvedOptions().locale`), with English as the fallback, until the player picks another language in **Me**.

### What is translated

| Part | Hand-written | Machine-translated | Strings |
|---|---|---|---|
| Website | English, Indonesian | 213 more languages | 163 keys per language, 34,719 machine-translated strings |
| Android app | English, Indonesian | 213 more languages | 113 keys per language, 24,069 machine-translated strings |

Machine-translated languages are marked "Machine translated" in both pickers, with a link back to the English original on the website. Right-to-left scripts (Arabic, Persian, Hebrew, Urdu, Pashto, Sindhi, Uyghur, Yiddish, Central Kurdish, Dhivehi, Baluchi and Malay in Jawi script) flip the whole layout with `dir="rtl"`.

The pipelines are `web/scripts/translate.mjs` (website, writes `web/public/locales/<code>.json`, loaded on demand) and `app/scripts/translate-app.mjs` (app, writes `app/src/snatch/strings/machine.json`). Both translate only missing keys by default, so a copy change in English is a one-line rerun. The website script keeps placeholders such as `{amount}` intact even when the translation engine changes their spacing.

### Adding or fixing a language

1. Website: run `node scripts/translate.mjs <code>` in `web/`, or edit `web/public/locales/<code>.json` by hand. To make it hand-written, add it to `HUMAN` in `web/src/i18n/languages.ts` and give it a `.ts` file like `id.ts`.
2. App: run `node scripts/translate-app.mjs` in `app/`, or edit `machine.json`. Hand-written languages live in `app/src/snatch/strings/`.

### All 215 languages

<details>
<summary>Show the full list</summary>

| # | Code | English name | Native name | Direction | Source |
|---|---|---|---|---|---|
| 1 | `en` | English | English | LTR | Hand-written |
| 2 | `id` | Indonesian | Indonesia | LTR | Hand-written |
| 3 | `es` | Spanish | Español | LTR | Machine |
| 4 | `pt` | Portuguese | Português | LTR | Machine |
| 5 | `fr` | French | Français | LTR | Machine |
| 6 | `de` | German | Deutsch | LTR | Machine |
| 7 | `it` | Italian | Italiano | LTR | Machine |
| 8 | `nl` | Dutch | Nederlands | LTR | Machine |
| 9 | `pl` | Polish | Polski | LTR | Machine |
| 10 | `tr` | Turkish | Türkçe | LTR | Machine |
| 11 | `ru` | Russian | Русский | LTR | Machine |
| 12 | `uk` | Ukrainian | Українська | LTR | Machine |
| 13 | `ar` | Arabic | العربية | RTL | Machine |
| 14 | `fa` | Persian | فارسی | RTL | Machine |
| 15 | `he` | Hebrew | עברית | RTL | Machine |
| 16 | `hi` | Hindi | हिन्दी | LTR | Machine |
| 17 | `bn` | Bangla | বাংলা | LTR | Machine |
| 18 | `ur` | Urdu | اردو | RTL | Machine |
| 19 | `pa` | Punjabi | ਪੰਜਾਬੀ | LTR | Machine |
| 20 | `gu` | Gujarati | ગુજરાતી | LTR | Machine |
| 21 | `mr` | Marathi | मराठी | LTR | Machine |
| 22 | `ta` | Tamil | தமிழ் | LTR | Machine |
| 23 | `te` | Telugu | తెలుగు | LTR | Machine |
| 24 | `kn` | Kannada | ಕನ್ನಡ | LTR | Machine |
| 25 | `ml` | Malayalam | മലയാളം | LTR | Machine |
| 26 | `si` | Sinhala | සිංහල | LTR | Machine |
| 27 | `ne` | Nepali | नेपाली | LTR | Machine |
| 28 | `zh-CN` | Chinese (China) | 中文（中国） | LTR | Machine |
| 29 | `zh-TW` | Chinese (Taiwan) | 中文（台灣） | LTR | Machine |
| 30 | `ja` | Japanese | 日本語 | LTR | Machine |
| 31 | `ko` | Korean | 한국어 | LTR | Machine |
| 32 | `vi` | Vietnamese | Tiếng Việt | LTR | Machine |
| 33 | `th` | Thai | ไทย | LTR | Machine |
| 34 | `ms` | Malay | Melayu | LTR | Machine |
| 35 | `tl` | Filipino | Filipino | LTR | Machine |
| 36 | `my` | Burmese | မြန်မာ | LTR | Machine |
| 37 | `km` | Khmer | ខ្មែរ | LTR | Machine |
| 38 | `lo` | Lao | ລາວ | LTR | Machine |
| 39 | `jv` | Javanese | Jawa | LTR | Machine |
| 40 | `su` | Sundanese | Basa Sunda | LTR | Machine |
| 41 | `ceb` | Cebuano | Cebuano | LTR | Machine |
| 42 | `ilo` | Iloko | Iloko | LTR | Machine |
| 43 | `haw` | Hawaiian | ʻŌlelo Hawaiʻi | LTR | Machine |
| 44 | `mi` | Māori | Māori | LTR | Machine |
| 45 | `sm` | Samoan | Samoan | LTR | Machine |
| 46 | `to` | Tongan | Lea fakatonga | LTR | Machine |
| 47 | `fj` | Fijian | Fijian | LTR | Machine |
| 48 | `af` | Afrikaans | Afrikaans | LTR | Machine |
| 49 | `sq` | Albanian | Shqip | LTR | Machine |
| 50 | `am` | Amharic | አማርኛ | LTR | Machine |
| 51 | `hy` | Armenian | Հայերեն | LTR | Machine |
| 52 | `az` | Azerbaijani | Azərbaycan | LTR | Machine |
| 53 | `eu` | Basque | Euskara | LTR | Machine |
| 54 | `be` | Belarusian | Беларуская | LTR | Machine |
| 55 | `bs` | Bosnian | Bosanski | LTR | Machine |
| 56 | `bg` | Bulgarian | Български | LTR | Machine |
| 57 | `ca` | Catalan | Català | LTR | Machine |
| 58 | `co` | Corsican | Corsican | LTR | Machine |
| 59 | `hr` | Croatian | Hrvatski | LTR | Machine |
| 60 | `cs` | Czech | Čeština | LTR | Machine |
| 61 | `da` | Danish | Dansk | LTR | Machine |
| 62 | `eo` | Esperanto | Esperanto | LTR | Machine |
| 63 | `et` | Estonian | Eesti | LTR | Machine |
| 64 | `fi` | Finnish | Suomi | LTR | Machine |
| 65 | `fy` | Western Frisian | Frysk | LTR | Machine |
| 66 | `gl` | Galician | Galego | LTR | Machine |
| 67 | `ka` | Georgian | Ქართული | LTR | Machine |
| 68 | `el` | Greek | Ελληνικά | LTR | Machine |
| 69 | `ht` | Haitian Creole | Haitian Creole | LTR | Machine |
| 70 | `ha` | Hausa | Hausa | LTR | Machine |
| 71 | `hu` | Hungarian | Magyar | LTR | Machine |
| 72 | `is` | Icelandic | Íslenska | LTR | Machine |
| 73 | `ig` | Igbo | Igbo | LTR | Machine |
| 74 | `ga` | Irish | Gaeilge | LTR | Machine |
| 75 | `kk` | Kazakh | Қазақ тілі | LTR | Machine |
| 76 | `rw` | Kinyarwanda | Ikinyarwanda | LTR | Machine |
| 77 | `ku` | Kurdish | Kurdî (kurmancî) | LTR | Machine |
| 78 | `ky` | Kyrgyz | Кыргызча | LTR | Machine |
| 79 | `la` | Latin | Latin | LTR | Machine |
| 80 | `lv` | Latvian | Latviešu | LTR | Machine |
| 81 | `lt` | Lithuanian | Lietuvių | LTR | Machine |
| 82 | `lb` | Luxembourgish | Lëtzebuergesch | LTR | Machine |
| 83 | `mk` | Macedonian | Македонски | LTR | Machine |
| 84 | `mg` | Malagasy | Malagasy | LTR | Machine |
| 85 | `mt` | Maltese | Malti | LTR | Machine |
| 86 | `mn` | Mongolian | Монгол | LTR | Machine |
| 87 | `no` | Norwegian | Norsk | LTR | Machine |
| 88 | `ny` | Nyanja | Nyanja | LTR | Machine |
| 89 | `or` | Odia | ଓଡ଼ିଆ | LTR | Machine |
| 90 | `ps` | Pashto | پښتو | RTL | Machine |
| 91 | `ro` | Romanian | Română | LTR | Machine |
| 92 | `gd` | Scottish Gaelic | Gàidhlig | LTR | Machine |
| 93 | `sr` | Serbian | Српски | LTR | Machine |
| 94 | `st` | Southern Sotho | Sesotho | LTR | Machine |
| 95 | `sn` | Shona | ChiShona | LTR | Machine |
| 96 | `sd` | Sindhi | سنڌي | RTL | Machine |
| 97 | `sk` | Slovak | Slovenčina | LTR | Machine |
| 98 | `sl` | Slovenian | Slovenščina | LTR | Machine |
| 99 | `so` | Somali | Soomaali | LTR | Machine |
| 100 | `sw` | Swahili | Kiswahili | LTR | Machine |
| 101 | `sv` | Swedish | Svenska | LTR | Machine |
| 102 | `tg` | Tajik | Тоҷикӣ | LTR | Machine |
| 103 | `tt` | Tatar | Татар | LTR | Machine |
| 104 | `tk` | Turkmen | Türkmen dili | LTR | Machine |
| 105 | `ug` | Uyghur | ئۇيغۇرچە | RTL | Machine |
| 106 | `uz` | Uzbek | O‘zbek | LTR | Machine |
| 107 | `cy` | Welsh | Cymraeg | LTR | Machine |
| 108 | `xh` | Xhosa | IsiXhosa | LTR | Machine |
| 109 | `yi` | Yiddish | ייִדיש | RTL | Machine |
| 110 | `yo` | Yoruba | Èdè Yorùbá | LTR | Machine |
| 111 | `zu` | Zulu | IsiZulu | LTR | Machine |
| 112 | `as` | Assamese | অসমীয়া | LTR | Machine |
| 113 | `ay` | Aymara | Aymara | LTR | Machine |
| 114 | `bm` | Bambara | Bamanakan | LTR | Machine |
| 115 | `bho` | Bhojpuri | भोजपुरी | LTR | Machine |
| 116 | `ckb` | Central Kurdish | کوردیی ناوەندی | RTL | Machine |
| 117 | `dv` | Divehi | Divehi | RTL | Machine |
| 118 | `doi` | Dogri | डोगरी | LTR | Machine |
| 119 | `ee` | Ewe | Eʋegbe | LTR | Machine |
| 120 | `gn` | Guarani | Guarani | LTR | Machine |
| 121 | `gom` | Konkani | कोंकणी | LTR | Machine |
| 122 | `kri` | Krio | Krio | LTR | Machine |
| 123 | `lg` | Ganda | Luganda | LTR | Machine |
| 124 | `ln` | Lingala | Lingála | LTR | Machine |
| 125 | `lus` | Mizo | Mizo | LTR | Machine |
| 126 | `mai` | Maithili | मैथिली | LTR | Machine |
| 127 | `mni-Mtei` | Manipuri (Meitei Mayek) | মৈতৈলোন্ (মীতৈ ময়েক) | LTR | Machine |
| 128 | `om` | Oromo | Oromoo | LTR | Machine |
| 129 | `qu` | Quechua | Runasimi | LTR | Machine |
| 130 | `sa` | Sanskrit | संस्कृत भाषा | LTR | Machine |
| 131 | `ti` | Tigrinya | ትግርኛ | LTR | Machine |
| 132 | `ts` | Tsonga | Tsonga | LTR | Machine |
| 133 | `ak` | Akan | Akan | LTR | Machine |
| 134 | `ab` | Abkhazian | Abkhazian | LTR | Machine |
| 135 | `ace` | Acehnese | Acehnese | LTR | Machine |
| 136 | `ach` | Acoli | Acoli | LTR | Machine |
| 137 | `alz` | Alur | Alur | LTR | Machine |
| 138 | `av` | Avaric | Avaric | LTR | Machine |
| 139 | `awa` | Awadhi | Awadhi | LTR | Machine |
| 140 | `ba` | Bashkir | Bashkir | LTR | Machine |
| 141 | `bal` | Baluchi | Baluchi | RTL | Machine |
| 142 | `ban` | Balinese | Balinese | LTR | Machine |
| 143 | `bbc` | Batak Toba | Batak Toba | LTR | Machine |
| 144 | `bci` | Baoulé | Baoulé | LTR | Machine |
| 145 | `bem` | Bemba | Ichibemba | LTR | Machine |
| 146 | `bew` | Betawi | Betawi | LTR | Machine |
| 147 | `bik` | Bikol | Bikol | LTR | Machine |
| 148 | `br` | Breton | Brezhoneg | LTR | Machine |
| 149 | `bts` | Batak Simalungun | Batak Simalungun | LTR | Machine |
| 150 | `btx` | Batak Karo | Batak Karo | LTR | Machine |
| 151 | `bua` | Buriat | Buriat | LTR | Machine |
| 152 | `ch` | Chamorro | Chamorro | LTR | Machine |
| 153 | `ce` | Chechen | Нохчийн | LTR | Machine |
| 154 | `chk` | Chuukese | Chuukese | LTR | Machine |
| 155 | `cv` | Chuvash | Чӑваш | LTR | Machine |
| 156 | `crh` | Crimean Tatar | Crimean Tatar | LTR | Machine |
| 157 | `fo` | Faroese | Føroyskt | LTR | Machine |
| 158 | `fon` | Fon | Fon | LTR | Machine |
| 159 | `fur` | Friulian | Furlan | LTR | Machine |
| 160 | `ff` | Fula | Pulaar | LTR | Machine |
| 161 | `gaa` | Ga | Gã | LTR | Machine |
| 162 | `gv` | Manx | Gaelg | LTR | Machine |
| 163 | `hil` | Hiligaynon | Hiligaynon | LTR | Machine |
| 164 | `hrx` | Hunsrik | Hunsrik | LTR | Machine |
| 165 | `iba` | Iban | Iban | LTR | Machine |
| 166 | `jam` | Jamaican Creole English | Jamaican Creole English | LTR | Machine |
| 167 | `kac` | Kachin | Kachin | LTR | Machine |
| 168 | `kl` | Kalaallisut | Kalaallisut | LTR | Machine |
| 169 | `kek` | Q’eqchi’ | Q’eqchi’ | LTR | Machine |
| 170 | `kha` | Khasi | Khasi | LTR | Machine |
| 171 | `ktu` | Kituba | Kituba | LTR | Machine |
| 172 | `kv` | Komi | Komi | LTR | Machine |
| 173 | `kg` | Kongo | Kongo | LTR | Machine |
| 174 | `kr` | Kanuri | Kanuri | LTR | Machine |
| 175 | `li` | Limburgish | Limburgish | LTR | Machine |
| 176 | `lij` | Ligurian | Ligure | LTR | Machine |
| 177 | `lmo` | Lombard | Lombard | LTR | Machine |
| 178 | `ltg` | Latgalian | Latgalian | LTR | Machine |
| 179 | `luo` | Luo | Dholuo | LTR | Machine |
| 180 | `mad` | Madurese | Madurese | LTR | Machine |
| 181 | `mak` | Makasar | Makasar | LTR | Machine |
| 182 | `mam` | Mam | Mam | LTR | Machine |
| 183 | `mfe` | Morisyen | Kreol morisien | LTR | Machine |
| 184 | `min` | Minangkabau | Minangkabau | LTR | Machine |
| 185 | `ms-Arab` | Malay (Arabic) | Melayu (Arab) | RTL | Machine |
| 186 | `nhe` | Eastern Huasteca Nahuatl | Eastern Huasteca Nahuatl | LTR | Machine |
| 187 | `nr` | South Ndebele | South Ndebele | LTR | Machine |
| 188 | `nso` | Northern Sotho | Sesotho sa Leboa | LTR | Machine |
| 189 | `nus` | Nuer | Thok Nath | LTR | Machine |
| 190 | `oc` | Occitan | Occitan | LTR | Machine |
| 191 | `os` | Ossetic | Ирон | LTR | Machine |
| 192 | `pag` | Pangasinan | Pangasinan | LTR | Machine |
| 193 | `pam` | Pampanga | Pampanga | LTR | Machine |
| 194 | `pap` | Papiamento | Papiamento | LTR | Machine |
| 195 | `rom` | Romany | Romany | LTR | Machine |
| 196 | `rn` | Rundi | Ikirundi | LTR | Machine |
| 197 | `sah` | Yakut | Саха тыла | LTR | Machine |
| 198 | `sat` | Santali | ᱥᱟᱱᱛᱟᱲᱤ | LTR | Machine |
| 199 | `se` | Northern Sami | Davvisámegiella | LTR | Machine |
| 200 | `sg` | Sango | Sängö | LTR | Machine |
| 201 | `shn` | Shan | Shan | LTR | Machine |
| 202 | `szl` | Silesian | Ślōnski | LTR | Machine |
| 203 | `tcy` | Tulu | Tulu | LTR | Machine |
| 204 | `tet` | Tetum | Tetum | LTR | Machine |
| 205 | `tiv` | Tiv | Tiv | LTR | Machine |
| 206 | `tpi` | Tok Pisin | Tok Pisin | LTR | Machine |
| 207 | `tum` | Tumbuka | Tumbuka | LTR | Machine |
| 208 | `tyv` | Tuvinian | Tuvinian | LTR | Machine |
| 209 | `udm` | Udmurt | Udmurt | LTR | Machine |
| 210 | `ve` | Venda | Venda | LTR | Machine |
| 211 | `vec` | Venetian | Veneto | LTR | Machine |
| 212 | `war` | Waray | Waray | LTR | Machine |
| 213 | `wo` | Wolof | Wolof | LTR | Machine |
| 214 | `yua` | Yucatec Maya | Yucatec Maya | LTR | Machine |
| 215 | `zap` | Zapotec | Zapotec | LTR | Machine |

</details>

### Starting language by country

The table `C` in `web/src/i18n/geo.ts`, as the website uses it. A country that is not listed falls back to the browser language, then English.

<details>
<summary>Show all 180 countries and territories</summary>

| Country | Code | Starting language | Also chosen when the browser prefers it |
|---|---|---|---|
| Afghanistan | `AF` | Pashto (`ps`) | Persian (`fa`) |
| Albania | `AL` | Albanian (`sq`) | none |
| Algeria | `DZ` | Arabic (`ar`) | French (`fr`) |
| Andorra | `AD` | Catalan (`ca`) | none |
| Angola | `AO` | Portuguese (`pt`) | none |
| Argentina | `AR` | Spanish (`es`) | none |
| Armenia | `AM` | Armenian (`hy`) | none |
| Australia | `AU` | English (`en`) | none |
| Austria | `AT` | German (`de`) | none |
| Azerbaijan | `AZ` | Azerbaijani (`az`) | none |
| Bahrain | `BH` | Arabic (`ar`) | none |
| Bangladesh | `BD` | Bangla (`bn`) | none |
| Belarus | `BY` | Belarusian (`be`) | Russian (`ru`) |
| Belgium | `BE` | Dutch (`nl`) | French (`fr`), German (`de`) |
| Belize | `BZ` | English (`en`) | Spanish (`es`) |
| Benin | `BJ` | French (`fr`) | none |
| Bhutan | `BT` | English (`en`) | none |
| Bolivia | `BO` | Spanish (`es`) | Quechua (`qu`), Aymara (`ay`) |
| Bosnia & Herzegovina | `BA` | Bosnian (`bs`) | none |
| Botswana | `BW` | English (`en`) | none |
| Brazil | `BR` | Portuguese (`pt`) | none |
| Brunei | `BN` | Malay (`ms`) | none |
| Bulgaria | `BG` | Bulgarian (`bg`) | none |
| Burkina Faso | `BF` | French (`fr`) | none |
| Burundi | `BI` | Rundi (`rn`) | French (`fr`) |
| Cambodia | `KH` | Khmer (`km`) | none |
| Cameroon | `CM` | French (`fr`) | English (`en`) |
| Canada | `CA` | English (`en`) | French (`fr`) |
| Cape Verde | `CV` | Portuguese (`pt`) | none |
| Central African Republic | `CF` | French (`fr`) | Sango (`sg`) |
| Chad | `TD` | French (`fr`) | Arabic (`ar`) |
| Chile | `CL` | Spanish (`es`) | none |
| China | `CN` | Chinese (China) (`zh-CN`) | none |
| Colombia | `CO` | Spanish (`es`) | none |
| Congo - Brazzaville | `CG` | French (`fr`) | Lingala (`ln`) |
| Congo - Kinshasa | `CD` | French (`fr`) | Lingala (`ln`) |
| Costa Rica | `CR` | Spanish (`es`) | none |
| Côte d’Ivoire | `CI` | French (`fr`) | none |
| Croatia | `HR` | Croatian (`hr`) | none |
| Cuba | `CU` | Spanish (`es`) | none |
| Cyprus | `CY` | Greek (`el`) | Turkish (`tr`) |
| Czechia | `CZ` | Czech (`cs`) | none |
| Denmark | `DK` | Danish (`da`) | none |
| Djibouti | `DJ` | French (`fr`) | Arabic (`ar`), Somali (`so`) |
| Dominican Republic | `DO` | Spanish (`es`) | none |
| Ecuador | `EC` | Spanish (`es`) | Quechua (`qu`) |
| Egypt | `EG` | Arabic (`ar`) | none |
| El Salvador | `SV` | Spanish (`es`) | none |
| Equatorial Guinea | `GQ` | Spanish (`es`) | none |
| Eritrea | `ER` | Tigrinya (`ti`) | Arabic (`ar`) |
| Estonia | `EE` | Estonian (`et`) | none |
| Eswatini | `SZ` | English (`en`) | none |
| Ethiopia | `ET` | Amharic (`am`) | Oromo (`om`), Tigrinya (`ti`) |
| Faroe Islands | `FO` | Faroese (`fo`) | none |
| Fiji | `FJ` | English (`en`) | Fijian (`fj`) |
| Finland | `FI` | Finnish (`fi`) | Swedish (`sv`) |
| France | `FR` | French (`fr`) | none |
| Gabon | `GA` | French (`fr`) | none |
| Gambia | `GM` | English (`en`) | none |
| Georgia | `GE` | Georgian (`ka`) | none |
| Germany | `DE` | German (`de`) | none |
| Ghana | `GH` | English (`en`) | Akan (`ak`), Ewe (`ee`) |
| Greece | `GR` | Greek (`el`) | none |
| Greenland | `GL` | Kalaallisut (`kl`) | none |
| Guatemala | `GT` | Spanish (`es`) | none |
| Guinea | `GN` | French (`fr`) | none |
| Guinea-Bissau | `GW` | Portuguese (`pt`) | none |
| Haiti | `HT` | Haitian Creole (`ht`) | French (`fr`) |
| Honduras | `HN` | Spanish (`es`) | none |
| Hong Kong SAR China | `HK` | Chinese (Taiwan) (`zh-TW`) | English (`en`) |
| Hungary | `HU` | Hungarian (`hu`) | none |
| Iceland | `IS` | Icelandic (`is`) | none |
| India | `IN` | Hindi (`hi`) | English (`en`), Bangla (`bn`), Telugu (`te`), Marathi (`mr`), Tamil (`ta`), Urdu (`ur`), Gujarati (`gu`), Kannada (`kn`), Malayalam (`ml`), Odia (`or`), Punjabi (`pa`), Assamese (`as`) |
| Indonesia | `ID` | Indonesian (`id`) | Javanese (`jv`), Sundanese (`su`) |
| Iran | `IR` | Persian (`fa`) | none |
| Iraq | `IQ` | Arabic (`ar`) | Central Kurdish (`ckb`) |
| Ireland | `IE` | English (`en`) | Irish (`ga`) |
| Israel | `IL` | Hebrew (`he`) | Arabic (`ar`) |
| Italy | `IT` | Italian (`it`) | none |
| Jamaica | `JM` | English (`en`) | none |
| Japan | `JP` | Japanese (`ja`) | none |
| Jordan | `JO` | Arabic (`ar`) | none |
| Kazakhstan | `KZ` | Kazakh (`kk`) | Russian (`ru`) |
| Kenya | `KE` | English (`en`) | Swahili (`sw`) |
| Kuwait | `KW` | Arabic (`ar`) | none |
| Kyrgyzstan | `KG` | Kyrgyz (`ky`) | Russian (`ru`) |
| Laos | `LA` | Lao (`lo`) | none |
| Latvia | `LV` | Latvian (`lv`) | none |
| Lebanon | `LB` | Arabic (`ar`) | French (`fr`) |
| Lesotho | `LS` | Southern Sotho (`st`) | English (`en`) |
| Liberia | `LR` | English (`en`) | none |
| Libya | `LY` | Arabic (`ar`) | none |
| Liechtenstein | `LI` | German (`de`) | none |
| Lithuania | `LT` | Lithuanian (`lt`) | none |
| Luxembourg | `LU` | Luxembourgish (`lb`) | French (`fr`), German (`de`) |
| Macao SAR China | `MO` | Chinese (Taiwan) (`zh-TW`) | Portuguese (`pt`) |
| Madagascar | `MG` | Malagasy (`mg`) | French (`fr`) |
| Malawi | `MW` | English (`en`) | Nyanja (`ny`) |
| Malaysia | `MY` | Malay (`ms`) | English (`en`) |
| Maldives | `MV` | Divehi (`dv`) | none |
| Mali | `ML` | French (`fr`) | Bambara (`bm`) |
| Malta | `MT` | Maltese (`mt`) | English (`en`) |
| Mauritania | `MR` | Arabic (`ar`) | none |
| Mauritius | `MU` | Morisyen (`mfe`) | English (`en`), French (`fr`) |
| Mexico | `MX` | Spanish (`es`) | none |
| Moldova | `MD` | Romanian (`ro`) | none |
| Monaco | `MC` | French (`fr`) | none |
| Mongolia | `MN` | Mongolian (`mn`) | none |
| Montenegro | `ME` | Serbian (`sr`) | none |
| Morocco | `MA` | Arabic (`ar`) | French (`fr`) |
| Mozambique | `MZ` | Portuguese (`pt`) | none |
| Myanmar (Burma) | `MM` | Burmese (`my`) | none |
| Namibia | `NA` | English (`en`) | Afrikaans (`af`) |
| Nepal | `NP` | Nepali (`ne`) | none |
| Netherlands | `NL` | Dutch (`nl`) | none |
| New Zealand | `NZ` | English (`en`) | Māori (`mi`) |
| Nicaragua | `NI` | Spanish (`es`) | none |
| Niger | `NE` | French (`fr`) | Hausa (`ha`) |
| Nigeria | `NG` | English (`en`) | Hausa (`ha`), Yoruba (`yo`), Igbo (`ig`) |
| North Korea | `KP` | Korean (`ko`) | none |
| North Macedonia | `MK` | Macedonian (`mk`) | none |
| Norway | `NO` | Norwegian (`no`) | none |
| Oman | `OM` | Arabic (`ar`) | none |
| Pakistan | `PK` | Urdu (`ur`) | English (`en`), Punjabi (`pa`) |
| Palestinian Territories | `PS` | Arabic (`ar`) | none |
| Panama | `PA` | Spanish (`es`) | none |
| Papua New Guinea | `PG` | English (`en`) | Tok Pisin (`tpi`) |
| Paraguay | `PY` | Spanish (`es`) | Guarani (`gn`) |
| Peru | `PE` | Spanish (`es`) | Quechua (`qu`) |
| Philippines | `PH` | English (`en`) | Filipino (`tl`), Cebuano (`ceb`) |
| Poland | `PL` | Polish (`pl`) | none |
| Portugal | `PT` | Portuguese (`pt`) | none |
| Puerto Rico | `PR` | Spanish (`es`) | English (`en`) |
| Qatar | `QA` | Arabic (`ar`) | none |
| Romania | `RO` | Romanian (`ro`) | none |
| Russia | `RU` | Russian (`ru`) | none |
| Rwanda | `RW` | Kinyarwanda (`rw`) | English (`en`), French (`fr`) |
| Samoa | `WS` | Samoan (`sm`) | English (`en`) |
| Saudi Arabia | `SA` | Arabic (`ar`) | none |
| Senegal | `SN` | French (`fr`) | Wolof (`wo`) |
| Serbia | `RS` | Serbian (`sr`) | none |
| Sierra Leone | `SL` | English (`en`) | Krio (`kri`) |
| Singapore | `SG` | English (`en`) | Chinese (China) (`zh-CN`), Malay (`ms`), Tamil (`ta`) |
| Slovakia | `SK` | Slovak (`sk`) | none |
| Slovenia | `SI` | Slovenian (`sl`) | none |
| Somalia | `SO` | Somali (`so`) | Arabic (`ar`) |
| South Africa | `ZA` | English (`en`) | Afrikaans (`af`), Zulu (`zu`), Xhosa (`xh`) |
| South Korea | `KR` | Korean (`ko`) | none |
| South Sudan | `SS` | English (`en`) | none |
| Spain | `ES` | Spanish (`es`) | Catalan (`ca`), Basque (`eu`), Galician (`gl`) |
| Sri Lanka | `LK` | Sinhala (`si`) | Tamil (`ta`) |
| Sudan | `SD` | Arabic (`ar`) | English (`en`) |
| Suriname | `SR` | Dutch (`nl`) | none |
| Sweden | `SE` | Swedish (`sv`) | none |
| Switzerland | `CH` | German (`de`) | French (`fr`), Italian (`it`) |
| Syria | `SY` | Arabic (`ar`) | none |
| Taiwan | `TW` | Chinese (Taiwan) (`zh-TW`) | none |
| Tajikistan | `TJ` | Tajik (`tg`) | Russian (`ru`) |
| Tanzania | `TZ` | Swahili (`sw`) | English (`en`) |
| Thailand | `TH` | Thai (`th`) | none |
| Timor-Leste | `TL` | Tetum (`tet`) | Portuguese (`pt`) |
| Togo | `TG` | French (`fr`) | Ewe (`ee`) |
| Tonga | `TO` | Tongan (`to`) | English (`en`) |
| Trinidad & Tobago | `TT` | English (`en`) | none |
| Tunisia | `TN` | Arabic (`ar`) | French (`fr`) |
| Türkiye | `TR` | Turkish (`tr`) | none |
| Turkmenistan | `TM` | Turkmen (`tk`) | none |
| Uganda | `UG` | English (`en`) | Swahili (`sw`), Ganda (`lg`) |
| Ukraine | `UA` | Ukrainian (`uk`) | none |
| United Arab Emirates | `AE` | Arabic (`ar`) | none |
| United Kingdom | `GB` | English (`en`) | Welsh (`cy`), Scottish Gaelic (`gd`) |
| United States | `US` | English (`en`) | Spanish (`es`) |
| Uruguay | `UY` | Spanish (`es`) | none |
| Uzbekistan | `UZ` | Uzbek (`uz`) | none |
| Vatican City | `VA` | Italian (`it`) | none |
| Venezuela | `VE` | Spanish (`es`) | none |
| Vietnam | `VN` | Vietnamese (`vi`) | none |
| Yemen | `YE` | Arabic (`ar`) | none |
| Zambia | `ZM` | English (`en`) | none |
| Zimbabwe | `ZW` | English (`en`) | Shona (`sn`) |

</details>

### Every string on the website

The English source of the website copy (`web/src/i18n/en.ts`). Placeholders in braces are filled at runtime.

<details>
<summary>Show all 163 keys</summary>

| Key | English (source) |
|---|---|
| `nav.how` | How it works |
| `nav.villains` | Today's villains |
| `nav.check` | Seeker check |
| `nav.proof` | On-chain proof |
| `nav.apk` | Get the APK |
| `theme.light` | Light |
| `theme.dark` | Dark |
| `lang.search` | Search 200+ languages |
| `lang.machine` | Machine translated |
| `lang.human` | Written by us |
| `lang.english` | Read the English original |
| `skip` | Skip to content |
| `hero.kicker` | For Solana Seeker and any Android phone |
| `hero.title` | Airdrops you have to fight for. |
| `hero.body` | Snatchdrop puts today's trending Solana coins in the room around you. Every coin has a guard, and the guard is built from that token's real market data. Beat it, sign with your wallet, and the drop is yours. |
| `hero.ctaApk` | Download for Android |
| `hero.ctaVideo` | Watch the walkthrough |
| `hero.note` | Devnet prizes during the MVP. One Seeker, one player. |
| `hero.tapHint` | Tap a coin |
| `duel.guard` | Guard |
| `duel.helpers` | Helpers left |
| `duel.you` | You |
| `duel.hint` | Tap fast. It hits back every {s} s. |
| `duel.frozen` | Frozen for 1.5 s |
| `duel.healed` | It printed a heal |
| `duel.win` | Caught |
| `duel.winBody` | {amount} in SNATCH. In the app your wallet signs and it lands on Solana. |
| `duel.lose` | The guard kept the coin. |
| `duel.again` | Fight again |
| `duel.another` | Other coins |
| `duel.claim` | Claim it in the app |
| `duel.loading` | Calling today’s guards… |
| `duel.coins` | {n} coins nearby |
| `video.title` | From first tap to a signed claim |
| `video.body` | The whole loop in under three minutes: find a coin, beat its guard, sign, then open the transaction on the Solana explorer. |
| `apk.title` | Play it on your phone |
| `apk.body` | Install the APK on a Seeker or any phone with Android 8 or newer. Any wallet that speaks Mobile Wallet Adapter works, including Seed Vault, Phantom and Solflare. |
| `apk.download` | Download the APK |
| `apk.meta` | Version {v} · {size} MB · Solana devnet |
| `apk.scan` | Scan to install on Android |
| `apk.store` | Built for the Solana dApp Store. |
| `problem.title` | Free airdrops leak. |
| `problem.body` | Projects keep sending tokens to Seeker owners. Most of it is sold within days, and farmers with fifty wallets take a big share before real people get there. |
| `problem.stat1` | of airdropped tokens were sold fast in some drops, often in the very first transaction after the claim |
| `problem.stat1src` | Messias, Yaish & Livshits, arXiv 2312.02752, nine large airdrops |
| `problem.stat2` | is how far SKR fell in the nine days after the Seeker airdrop, from about $0.045 to $0.016 |
| `problem.stat2src` | CoinGecko daily prices, 22 to 31 January 2026 |
| `problem.stat3` | Seeker Genesis Token is minted for each Seeker phone. That is the key we use to stop farming. |
| `problem.stat3src` | Solana Mobile, skr-genesis-token docs |
| `problem.fix` | Snatchdrop changes two things. A drop has to be earned, and each Seeker Genesis Token counts as exactly one player. |
| `how.title` | Four steps, about two minutes |
| `how.s1t` | Look around |
| `how.s1b` | Open the camera. Coins float in your room: the Solana tokens trending on CoinGecko right now. |
| `how.s2t` | Fight the guard |
| `how.s2b` | Tap a coin and its villain shows up. Tap to hit, swipe to dodge. Its speed, health and helpers come from live token data. |
| `how.s3t` | Sign the claim |
| `how.s3b` | Your wallet signs through Mobile Wallet Adapter. We pay the network fee, so an empty wallet still works. |
| `how.s4t` | Keep the drop |
| `how.s4b` | The prize lands in your wallet on Solana devnet, with its dollar value from CoinGecko next to it. |
| `villains.title` | Today's villains |
| `villains.body` | Pulled from CoinGecko every five minutes. Flip a card to see why that villain fights the way it does. |
| `villains.loading` | Asking CoinGecko for the trending pools… |
| `villains.error` | CoinGecko did not answer. Showing the last snapshot we saved. |
| `villains.attack` | Attack every |
| `villains.hp` | Health |
| `villains.minions` | Helpers |
| `villains.prize` | Prize per catch |
| `villains.guest` | guest |
| `villains.hidden` | Kept out of the game |
| `villains.flip` | Why? |
| `villains.back` | Back |
| `villains.liq` | Pool liquidity |
| `villains.vol` | Hourly volatility |
| `villains.top10` | Top 10 holders |
| `villains.sells` | Sells per buy (24h) |
| `villains.age` | Pool age |
| `villains.score` | GeckoTerminal score |
| `villains.hours` | h |
| `villains.updated` | Updated |
| `arch.warden` | Warden |
| `arch.jitter` | Jitter |
| `arch.hoarder` | Hoarder |
| `arch.dumper` | Dumper |
| `arch.frostbite` | Frostbite |
| `arch.printer` | Printer |
| `arch.fresh` | Wet Paint |
| `archd.warden` | A calm market. Slow hands, steady guard. |
| `archd.jitter` | Price swings over 25% an hour. It strikes fast and zigzags. |
| `archd.hoarder` | A few wallets hold most of the supply, so it brings helpers. |
| `archd.dumper` | More sellers than buyers today. Its hits land 25% harder. |
| `archd.frostbite` | The issuer can freeze token accounts. It can freeze you for 1.5 seconds. |
| `archd.printer` | The issuer can still mint more. It heals once in every fight. |
| `archd.fresh` | The pool is less than a day old, so the prize is halved. |
| `rules.title` | How a villain is built |
| `rules.body` | Each stat comes from one CoinGecko field. No hand tuning per token. |
| `rules.c1` | Stat |
| `rules.c2` | Data |
| `rules.c3` | Rule |
| `rules.speed` | Attack speed |
| `rules.speedD` | OHLCV, 24 hourly candles |
| `rules.speedR` | pause = 2.0 s − 3 × hourly volatility, kept between 0.6 and 2.0 s |
| `rules.hp` | Health |
| `rules.hpD` | Pool liquidity |
| `rules.hpR` | 100 × log10(liquidity ÷ $1,000) |
| `rules.prize` | Prize |
| `rules.prizeD` | Pool liquidity |
| `rules.prizeR` | 0.5% of liquidity per day, split over 100 catches. If every winner sold at once, the price would move about 2%. |
| `rules.minions` | Helpers |
| `rules.minionsD` | Top 10 holder share |
| `rules.minionsR` | one helper per 10%, up to four |
| `rules.dump` | Dump mode |
| `rules.dumpD` | 24h sells and buys |
| `rules.dumpR` | more sells than buys: hits land 25% harder |
| `rules.skills` | Freeze and Print |
| `rules.skillsD` | Freeze and mint authority |
| `rules.skillsR` | active authority gives the villain that skill |
| `rules.filter` | Filter |
| `rules.filterD` | GeckoTerminal score, honeypot flag |
| `rules.filterR` | score under 50 or a honeypot: the coin never shows up |
| `check.title` | Do you hold a Seeker Genesis Token? |
| `check.body` | Connect a wallet and we read mainnet for the token. Holders play for full drops. Everyone else plays as a guest for a quarter of the prize. |
| `check.connect` | Connect wallet |
| `check.checking` | Reading mainnet… |
| `check.yes` | Seeker Genesis Token #{n} found. You play for full drops. |
| `check.no` | No Seeker Genesis Token in this wallet. You can still play as a guest. |
| `check.disconnect` | Disconnect |
| `check.paste` | Or paste any address |
| `check.go` | Check |
| `wallet.title` | Pick a wallet |
| `wallet.detected` | Installed |
| `wallet.get` | Get it |
| `wallet.connecting` | Waiting for {w}… |
| `wallet.close` | Close |
| `wallet.note` | Read only. We never ask for a transaction on this page. |
| `proof.title` | Every claim is on Solana |
| `proof.body` | Live from devnet: the prize mint, the treasury that pays fees, and the latest claims with their memos. |
| `proof.mint` | Prize mint (SNATCH) |
| `proof.treasury` | Treasury |
| `proof.left` | Prizes left |
| `proof.claims` | Claims so far |
| `proof.latest` | Latest claims |
| `proof.none` | No claims yet today. |
| `sponsor.title` | Running an airdrop? |
| `sponsor.body` | Fund a hunt instead of a list. Your daily cap follows your own liquidity, every Seeker gets one try, and every payout is a public Solana transaction. |
| `sponsor.p1` | Cap tied to liquidity |
| `sponsor.p2` | One player per Seeker |
| `sponsor.p3` | Paid and logged on-chain |
| `faq.title` | Questions |
| `faq.q1` | Is the prize real money? |
| `faq.a1` | Not yet. During the MVP the prize is SNATCH on Solana devnet, which has no market value. The dollar figure shows what the same catch would be worth in a funded campaign. |
| `faq.q2` | Do I need a Seeker? |
| `faq.a2` | No. Any Android phone with a Solana wallet can play. A Seeker Genesis Token unlocks the full prize. |
| `faq.q3` | What if my camera is off? |
| `faq.a3` | Coins float over a drawn room instead, and you drag to look around. Everything else works the same. |
| `faq.q4` | Why would a coin not show up? |
| `faq.a4` | If its GeckoTerminal score is under 50 or it is flagged as a honeypot, we leave it out. The game should never point people at a trap. |
| `faq.q5` | Can I claim the same coin twice? |
| `faq.a5` | Once per coin per day for each wallet. The claim memo on-chain is what we check. |
| `footer.data` | On-chain data provided by GeckoTerminal |
| `footer.privacy` | Privacy |
| `footer.terms` | Terms |
| `footer.source` | Source code |
| `footer.made` | Built on Solana devnet. Not financial advice. |

</details>

### Every string in the app

The English source of the Android app copy (`app/src/snatch/strings/en.ts`).

<details>
<summary>Show all 113 keys</summary>

| Key | English (source) |
|---|---|
| `tab.hunt` | Hunt |
| `tab.proof` | Proof |
| `tab.me` | Me |
| `hunt.kicker` | Today’s guards |
| `hunt.title` | Airdrops you have to fight for. |
| `hunt.nearby` | {n} coins nearby |
| `hunt.loading` | Calling today’s guards… |
| `hunt.error` | Could not reach the guards. Pull down to try again. |
| `hunt.tap` | Tap a coin |
| `hunt.updated` | CoinGecko data, {time} |
| `hunt.camera` | Camera |
| `hunt.room` | Room |
| `hunt.cameraDenied` | Camera is off, so the guards wait in the drawn room. |
| `hunt.hiddenTitle` | Hidden today |
| `hunt.hiddenBody` | These coins failed a safety check, so nobody fights for them. |
| `hunt.caught` | SNATCH × {n} |
| `card.attack` | Hits every {s} s |
| `card.hp` | {n} HP |
| `card.helpers` | {n} helpers |
| `card.prize` | {amount} per catch |
| `card.guest` | guest {amount} |
| `arch.warden` | Warden |
| `arch.jitter` | Jitter |
| `arch.hoarder` | Hoarder |
| `arch.dumper` | Dumper |
| `arch.frostbite` | Frostbite |
| `arch.printer` | Printer |
| `arch.fresh` | Wet Paint |
| `archd.warden` | A calm market. Slow hands, steady guard. |
| `archd.jitter` | Price swings over 25% an hour. It strikes fast and zigzags. |
| `archd.hoarder` | A few wallets hold most of the supply, so it brings helpers. |
| `archd.dumper` | More sellers than buyers today. Its hits land 25% harder. |
| `archd.frostbite` | The issuer can freeze token accounts. It can freeze you for 1.5 seconds. |
| `archd.printer` | The issuer can still mint more. It heals once in every fight. |
| `archd.fresh` | The pool is less than a day old, so the prize is halved. |
| `duel.guard` | Guard |
| `duel.helpers` | Helpers left |
| `duel.you` | You |
| `duel.hint` | Tap fast. It hits back every {s} s. |
| `duel.hint2` | Tap to hit. Swipe when it glows to dodge. It swings every {s} s. |
| `duel.swipe` | Swipe now! |
| `duel.dodged` | Dodged |
| `duel.frozen` | Frozen for 1.5 s |
| `duel.healed` | It printed a heal |
| `duel.win` | Caught |
| `duel.lose` | The guard kept the coin. |
| `duel.again` | Fight again |
| `duel.another` | Other coins |
| `duel.stats` | {hits} taps in {s} s |
| `duel.start` | Start the fight |
| `duel.practice` | Practice round. Connect a wallet to fight for the drop. |
| `duel.connect` | Connect wallet |
| `duel.locking` | Locking the drop for your wallet… |
| `duel.locked` | Drop locked for your wallet |
| `duel.seekerPrize` | Seeker prize |
| `duel.guestPrize` | Guest prize, 25% |
| `duel.skills` | What it does |
| `duel.skill.dump` | Sellers outnumber buyers: it hits for 15 instead of 12. |
| `duel.skill.freeze` | Freeze authority is live: once a fight, it locks your taps for 1.5 s. |
| `duel.skill.mint` | Mint authority is live: once a fight, it prints back 20% of its HP. |
| `duel.skill.fresh` | The pool is under 24 hours old: the prize is halved. |
| `duel.skill.helpers` | Its helpers take the first hits. Each one has 40 HP. |
| `duel.skill.none` | No tricks. Just HP and a steady swing. |
| `duel.winBody` | {amount} in SNATCH is waiting. You sign, the treasury pays the fee. |
| `duel.winPractice` | That was practice. Connect a wallet and the next catch pays. |
| `duel.claim` | Sign and claim |
| `duel.signing` | Waiting for your wallet… |
| `duel.sending` | Landing on Solana devnet… |
| `duel.claimed` | In your wallet |
| `duel.claimedBody` | {amount} SNATCH sent. Transaction {sig}. |
| `duel.explorer` | View on Explorer |
| `duel.back` | Back to the hunt |
| `duel.gone` | This coin is no longer guarded. Pull the hunt list to refresh. |
| `proof.kicker` | On-chain proof |
| `proof.title` | Every catch is a devnet transaction. |
| `proof.left` | SNATCH left in the treasury |
| `proof.claims` | Claims counted |
| `proof.treasury` | Treasury |
| `proof.mint` | Prize mint |
| `proof.fees` | SOL left for fees |
| `proof.latest` | Latest claims |
| `proof.none` | No claims yet. |
| `proof.loading` | Reading devnet… |
| `proof.data` | On-chain data provided by GeckoTerminal |
| `me.kicker` | Your corner |
| `me.wallet` | Wallet |
| `me.connect` | Connect wallet |
| `me.disconnect` | Disconnect |
| `me.noWallet` | No wallet connected. You can still practice. |
| `me.seeker` | Seeker Genesis Token |
| `me.seekerYes` | Verified Seeker #{n}. Full prize on every catch. |
| `me.seekerYesPlain` | Verified Seeker. Full prize on every catch. |
| `me.seekerNo` | No Genesis Token in this wallet. You play as a guest for 25% of the prize. |
| `me.checking` | Checking mainnet… |
| `me.theme` | Theme |
| `me.system` | System |
| `me.light` | Light |
| `me.dark` | Dark |
| `me.language` | Language |
| `me.search` | Search 200+ languages |
| `me.machine` | Machine translated |
| `me.more` | More |
| `me.site` | Website |
| `me.privacy` | Privacy |
| `me.terms` | Terms |
| `me.devnet` | Prizes are devnet tokens with no cash value. |
| `me.version` | Version {v} |
| `err.cancel` | The wallet request was dismissed. |
| `err.generic` | Something went wrong: {msg} |
| `time.now` | just now |
| `time.min` | {n} min ago |
| `time.hour` | {n} h ago |
| `time.day` | {n} d ago |

</details>

## Design

Snatchdrop is meant to feel like a printed arcade flyer, not a dashboard. The look is the same in the app and on the website.

### Colour

| Token | Hex | Used for |
|---|---|---|
| Signal | `#ff5b24` | Primary actions, the logo, the app icon background, focus rings |
| Gold | `#ffc233` | Prizes, highlights, confetti |
| Cobalt | `#2c45ff` | Links, the player's side in a duel |
| Mint | `#19c59a` | Success, a landed claim, rising prices |
| Brick | `#b8321a` | Damage, errors, falling prices |
| Ice | `#8fd8ff` | The Frostbite freeze |
| Night | `#16120e` | Dark theme background, the splash screen |
| Cream | `#f2ecdf` | Light theme background |
| Room | `#2a2620` | The drawn room behind the coins |

Both themes are built from the same tokens: the light theme prints ink on cream, the dark theme prints cream on night. The website follows the system setting until the visitor flips the switch; the app offers System, Light and Dark.

### Type

| Face | Use |
|---|---|
| Archivo 700 (variable on the web, static cut in the app) | Headlines, numbers that matter (health, prizes), buttons |
| IBM Plex Mono Regular and SemiBold | Data: addresses, memos, stats, timestamps, captions |

### Shape and motion

- Thick ink borders and hard offset shadows instead of blurs and gradients.
- Coins bob on their own rhythm and drift with the motion sensor; on the website they drift with the pointer.
- The guard's glow during the wind-up is the one animation the player must read, so it is the brightest thing on screen.
- Every animation on the website stops under `prefers-reduced-motion: reduce`.

### Art

The seven guard portraits, the minion, the logo mark and the drawn room were drawn for Snatchdrop as vector art (`design/art/`) and rendered to PNG for the app. Wallet logos are the official marks from each wallet.

## Accessibility

| Area | What is done |
|---|---|
| Keyboard | A "Skip to content" link, visible `:focus-visible` rings in the signal colour, every coin and card reachable and usable with the keyboard on the website |
| Screen readers | Coins have labels such as "Punch: Warden"; the ticker is labelled "Trending Solana pools on CoinGecko"; buttons have text, not only icons |
| Motion | `prefers-reduced-motion` turns off floating, flipping and confetti on the website |
| Language | `<html lang>` and `dir` follow the chosen language, so screen readers pick the right voice and right-to-left scripts read in the right order |
| Colour | Prices use both colour and a sign (`+` / `−`); guard tricks are written out in words, not only shown as icons |
| Touch targets | Primary buttons in the app are at least 48 dp tall; the duel accepts a tap anywhere in the arena |

## Performance

| Item | Measured |
|---|---|
| Website JavaScript | 299 KB, 93 KB gzipped, one bundle |
| Website CSS | 36 KB |
| Fonts | Subset WOFF2 files per script, loaded only when a script is used |
| Translations | Only the chosen language file is fetched; English and Indonesian ship in the bundle |
| API caching | Edge cache 5 minutes for guards, 30 seconds for proof, 60 seconds for Seeker checks; in-memory CoinGecko cache inside warm functions |
| CoinGecko calls | At most 21 per refresh, in parallel; one refresh serves every visitor for 5 minutes |
| App data | React Query caches every response; the Hunt list refreshes every 5 minutes, Proof every 30 seconds |
| App storage | MMKV (synchronous, native) for language, theme, room or camera, and the catch counter |

## Security and privacy

### Keys

| Secret | Where it lives | Never in |
|---|---|---|
| CoinGecko API key | Vercel environment variable | The APK, the website bundle, the repository |
| Devnet treasury key | Vercel environment variable, developer's `.env.local` | The APK, the website bundle, the repository, logs |
| Duel signing secret | Vercel environment variable | The APK, the website bundle, the repository |
| Release signing key | A folder in the developer's home directory | The repository, the build output |

`.gitignore` excludes `.env*` (except `.env.example`), `*.jks`, `*.keystore`, `keystore.properties`, keypair files, build output and APKs.

### What the treasury can and cannot do

- It holds devnet SOL for fees and the SNATCH supply. It has no mainnet funds.
- The API only sends claims it built itself, and only after the player signed them.
- The player's wallet signs only the claim; Snatchdrop never asks for any other signature and never sees a private key.

### What data is used

| Data | Why | Kept? |
|---|---|---|
| Public wallet address | Seeker check, duel, claim | Only on chain, in the claim the player signed |
| Fight result | Checking the claim | No |
| Country (from the IP, by Vercel) | Picking the website's starting language | No, and the IP is never seen by Snatchdrop code |
| Theme, language, room or camera, catch count | Settings | On the device only |
| Camera picture | Drawing the room | Never leaves the phone, never recorded |
| Motion sensor | Moving the view | Never leaves the phone |

There are no accounts, no cookies, no analytics and no ad trackers. The full text is at [snatchdrop.vercel.app/privacy](https://snatchdrop.vercel.app/privacy).

### Android permissions

| Permission | Why | Declared in |
|---|---|---|
| `CAMERA` | The room view behind the coins, only after the player taps **Camera** | `app.json` and the expo-camera plugin, with the rationale "Snatchdrop shows the coins in the room around you." |
| `INTERNET` | The Snatchdrop API | default |
| `VIBRATE` | Haptics | `app.json` |
| `RECORD_AUDIO`, `SYSTEM_ALERT_WINDOW`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE` | Not needed | Removed with `blockedPermissions` |

## Testing and verification

| Check | Command or method | Result | Date |
|---|---|---|---|
| App type check | `npx tsc --noEmit` in `app/` | Pass, 0 errors | 12 Dec 2026 |
| Website type check and build | `npm run build` in `web/` | Pass | 12 Dec 2026 |
| Android native project | `npx expo prebuild -p android --clean` | Pass, release signing injected by the plugin | 12 Dec 2026 |
| Release APK | `./gradlew assembleRelease` | Pass (gradlew assembleRelease, 98.4 MB; SHA-256: `4a11e98fc70cfd8cb797b6f1f844f23b9d854db58447575351efac95f1454947`) | 12 Dec 2026 |
| APK signature | `apksigner verify --print-certs` | Signed by CN=Snatchdrop, O=Snatchdrop, C=ID | 12 Dec 2026 |
| API end to end | `node scripts/api-test.mjs`: villains → duel → claim → player signs → submit, against live CoinGecko and devnet | Claim confirmed on devnet, transaction `5wcBtEkC…eMzZ4UUCV` | 11 Dec 2026 |
| Production API | `curl` on every route | `villains` 200 (10 coins, 2 hidden), `stats` 200, `geo` 200, `seeker` 200 / 400, `duel` 400 on a bad wallet, `claim` 405 on GET | 12 Dec 2026 |
| Website in a real browser | Playwright (Chromium): load, coins, villain cards, practice duel, theme, three languages, Seeker check, phone width | 10 cards, 5 coins, practice duel won (31 taps), dark theme applied, Indonesian, Japanese and Arabic (right to left) rendered, Seeker check answered, no horizontal scroll at 390 px | 11 Dec 2026 |
| Guard maths | The worked example above recomputed by hand from the live response | Matches (health 253, attack 1.68 s, 1 helper, $16.88 per catch) | 12 Dec 2026 |
| Translations | Key count per language file | 213 website files × 163 keys, 213 app languages × 113 keys, no missing keys | 12 Dec 2026 |

## Test results, 13 December 2026

| Check | Command or method | Result |
|---|---|---|
| Web types | `npx tsc --noEmit` in `web/` | Pass |
| Web build | `npm run build` in `web/` | Pass |
| App types | `npx tsc --noEmit` in `app/` | Pass |
| Translations | `node scripts/check-locales.mjs --dry` in `web/` | 0 strings fall back, website and app |
| Release APK | `gradlew assembleRelease` | Pass, 98.4 MB (SHA-256: `4a11e98fc70cfd8cb797b6f1f844f23b9d854db58447575351efac95f1454947`) |
| APK signature | `apksigner verify --print-certs` | Signed by `CN=Snatchdrop, O=Snatchdrop, C=ID`, not a debug key |
| APK metadata | `aapt dump badging` | `app.snatchdrop`, versionCode 1, versionName 1.0.0, minSdk 24 |
| On the emulator | Android 15 emulator with the Mobile Wallet Adapter Fake Wallet | Live guards load from `/api/villains`; wallet connects; duel against CALYPSO won (25 taps); claim screen opens the wallet for signing |
| Live API | `curl` against production | `/api/villains`, `/api/stats`, `/api/seeker?wallet=<address>`, `/api/geo` return 200 |

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| The wallet does not open when tapping **Connect wallet** | No Mobile Wallet Adapter wallet is installed | Install Seed Vault Wallet (Seeker), Phantom, Solflare, or the Fake Wallet on an emulator |
| Phantom shows an empty or failing transaction | Phantom is on mainnet | Turn on *Settings → Developer Settings → Testnet Mode* |
| "Blockhash not found" or the claim fails after a long pause | The claim transaction is valid for about a minute | Tap **Sign and claim** again; a fresh transaction is built every time |
| "You already took today's … drop" | One claim per coin per wallet per UTC day | Pick another coin, or come back after 00:00 UTC |
| "Today's … drop is fully claimed" | The coin's daily drop is used up | Pick another coin |
| "This coin is no longer guarded" | The coin dropped out of CoinGecko's trending list | Pull the Hunt list down to refresh |
| "Duel ticket expired. Start a new duel." | The fight was started long before the claim | Go back and start a new duel |
| The camera stays black | Camera permission was refused | Allow it in Android settings, or keep playing in Room mode |
| Seeker check says guest on a Seeker | The connected wallet is not the one holding the Genesis Token | Connect the Seed Vault account that holds the token |
| The website opens in an unexpected language | Country-based choice | Pick a language in the header menu (it is remembered), or use `?lang=en` |
| `/api/villains` answers 502 | CoinGecko unreachable, wrong key or rate limit | Check `COINGECKO_API_KEY`; the website shows the saved snapshot meanwhile |
| Vercel function crashes with `ERR_REQUIRE_ESM` mentioning `uuid` | A newer ESM-only `uuid` under `rpc-websockets` | Keep the `overrides` entry in `web/package.json` and reinstall with `npm ci` |
| Vercel function crashes on import of `@solana/spl-token` | The package does not load inside the function bundle | Use the helpers in `web/api/_lib/solana.js` |
| `npm ci` fails with `EPERM` on Windows | A running dev server holds a native binary open | Stop the dev server, then run `npm ci` again |
| `expo prebuild` fails with "Cannot find module './android'" | A broken install of `@expo/config-plugins` | Delete `app/node_modules` and run `npm ci` |
| Windows: `ninja: error: mkdir(CMakeFiles/...): No such file or directory` in a `buildCMakeRelWithDebInfo` task | The native build path is longer than Windows' 260-character limit when the project sits in a deep folder | Build from a copy in a short real folder such as `E:\sd\app` (see [Building the release APK](#building-the-release-apk)) |
| `adb install` fails with `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | A debug build signed with another key is installed | `adb uninstall app.snatchdrop`, then install again |
| Release build is signed with the debug key | `keystore.properties` was not found | Set `SNATCHDROP_SIGNING` or create `~/.snatchdrop-release/keystore.properties`, then run `expo prebuild --clean` |

## Known limitations

| Limitation | Effect | Plan |
|---|---|---|
| Prizes are on devnet | SNATCH has no market value | Sponsor campaigns on mainnet |
| The trending list changes every few minutes | A coin can drop out between opening its duel and starting the fight; the app then says so | Keep a coin's duel open for the rest of the day once it has been shown |
| Proof counts the last 200 signatures of the treasury's SNATCH account | Older claims are not in the count on the Proof screen | Page through the full history, or index claims |
| The CoinGecko cache inside a function lives as long as that warm instance | Two instances can be a few minutes apart | The edge cache in front already serves one copy to everyone |
| Daily limits are enforced by the API, from public memos | The rules are checkable by anyone, but enforced off chain | Move the limits into an on-chain program that also holds sponsor deposits |
| The camera room is a 2D overlay | Coins do not stick to real surfaces | Plane detection with ARCore |
| The Seeker check needs a mainnet RPC | A slow public RPC can delay the check | A dedicated RPC in production |

## Frequently asked questions

**Is this real money?**
Not during the MVP. Prizes are SNATCH tokens on Solana devnet with no market value. The dollar amount next to each prize is what the same catch would pay in a funded campaign, computed from CoinGecko data.

**Do I need SOL to play?**
No. The treasury pays the network fee of every claim, and the first claim also pays for your SNATCH token account.

**Do I need a Seeker?**
No. Any Android phone with a Mobile Wallet Adapter wallet works. A Seeker Genesis Token gives the full prize; without one you play as a guest for 25%.

**Why can't I play in the browser?**
The game needs the camera, the motion sensor, haptics and a wallet that signs on the same device. The website shows today's guards and lets you try a practice duel, but the real fight and the claim are in the app.

**Where do the coins come from?**
CoinGecko's trending Solana pools of the last 24 hours, refreshed every five minutes. Coins that fail the safety check are left out and listed with the reason.

**Why is the guard of a big coin so tough?**
Health grows with the logarithm of pool liquidity. A pool ten times deeper adds 100 health, so big coins are harder but never impossible.

**Can I farm it with many wallets?**
You can play with many wallets as a guest, but each one gets a quarter of the prize, each one can take each coin once a day, each coin's daily drop is capped, and the full prize needs a Seeker Genesis Token, which exists once per phone.

**Does Snatchdrop tell me to buy these coins?**
No. A guard's tricks describe risks in the token's data (freeze authority, mint authority, sell pressure, concentrated holders). Coins that look like traps are not shown at all.

**What does the camera record?**
Nothing. The picture is drawn behind the coins on your phone and never leaves it.

**Why devnet?**
So the whole loop can be real (a real wallet, a real signature, a real confirmed transaction) without anyone's money at risk while the game is new.

**How do I check that a claim really happened?**
Open the transaction from the app, the Proof tab or the website on the Solana Explorer. Its memo reads `snatchdrop|v1|<day>|<token>`.

**What happens at 00:00 UTC?**
A new day starts: every wallet can take every coin's drop again, and each coin's daily drop is refilled based on its pool at that moment.

**Which languages are supported?**
215, picked automatically from your country or phone language. English and Indonesian are written by hand; the rest are machine-translated and marked as such.

**Is my wallet safe?**
Snatchdrop only asks your wallet to sign the claim transaction you see. It never sees your private key and never asks for any other signature.

**What is next?**
Funded campaigns where token teams put up real tokens on mainnet, push alerts when a new drop opens, and weekly boards for Seeker owners. See the [roadmap](#roadmap).

## Track requirements, point by point

| Requirement | How Snatchdrop meets it | Where |
|---|---|---|
| Start from an official template | Scaffolded from Solana Mobile's Expo template (`@solana/kit` + `@wallet-ui/react-native-kit`, Mobile Wallet Adapter wired in), then rebuilt into the game | `app/` |
| Native Android app | Expo SDK 58 / React Native 0.88, compiled to a native APK. No web view, no wrapped site | `app/` |
| Working wallet flow | Connect and sign through Mobile Wallet Adapter; the claim is signed by the player's wallet and confirmed on devnet | `providers.tsx`, `duel.tsx`, `me.tsx` |
| CoinGecko API at the core | Which coins appear, every guard stat, every prize and the safety filter come from three CoinGecko on-chain endpoints | `web/api/_lib/villain.js`, [How CoinGecko API is used](#how-coingecko-api-is-used) |
| CoinGecko attribution | In the API responses, on the Hunt and Proof screens and on the website | [Attribution](#attribution) |
| API key out of the APK | All CoinGecko calls go through the Snatchdrop API; the key is only in server environment variables | `web/api/_lib/cg.js` |
| Deployed | Website and API live; prizes on devnet | [snatchdrop.vercel.app](https://snatchdrop.vercel.app) |
| Installable APK linked from the README | Signed release APK | [GitHub release v1.0.0](https://github.com/bryankwandou/snatchdrop/releases/latest/download/snatchdrop.apk) |
| Demo video up to 3 minutes | Walkthrough with voice-over, showing the wallet flow | [X (1:35)](https://x.com/nayrbryanGaming/status/2132066264768233639) · [walkthrough.mp4](https://snatchdrop.vercel.app/media/walkthrough.mp4) |
| README with setup, `.env.example`, CoinGecko and Solana Mobile sections, screenshots | This file, `.env.example` in the root, screenshots in `docs/screens/` | |
| Only makes sense on a phone | Camera room, motion sensor, haptics, same-device wallet, Seeker Genesis Token | [Why it only makes sense on a phone](#why-it-only-makes-sense-on-a-phone) |
| Seeker-specific features (bonus) | Seeker Genesis Token check with member number, full prize for Seeker owners | `web/api/seeker.js` |
| Ready for the dApp Store (bonus) | Package name, signing key, listing text and assets prepared | [Publishing to the Solana dApp Store](#publishing-to-the-solana-dapp-store) |
| Built during the hackathon | New project, started and built in December 2026 | Git history |

## Prior art

| Prior art | What it showed | What Snatchdrop changes |
|---|---|---|
| Pokémon GO (2016) | Hunting things in the space around you through the camera is fun for millions of people | What you hunt is a real token, and its guard is built from that token's market |
| BONK for Saga owners (2023), SKR for Seeker owners (2026) | Phone owners respond to drops | The drop has to be earned, once per coin per day, and the full prize is tied to one Genesis Token per phone |
| Classic airdrops | Free tokens spread a project fast | Free tokens are farmed and dumped; Snatchdrop caps each drop by its pool's liquidity |
| Play-to-earn games such as Axie Infinity | Rewards for play bring players | Rewards with no effort and many accounts per person broke those economies; Snatchdrop needs effort and counts one player per Seeker |

## Research behind the design

| Source | What it says | Where it shows up |
|---|---|---|
| Messias, Yaish, Livshits, "Airdrops: Giving Money Away Is Harder Than It Seems", [arXiv 2312.02752](https://arxiv.org/abs/2312.02752) | Large airdrops are often sold quickly and captured by farmers using many addresses | Drops must be earned; daily caps per coin |
| Douceur, "The Sybil Attack", IPTPS 2002 | Without a scarce identity, one actor can pose as many | One Seeker Genesis Token per player |
| Norton, Mochon, Ariely, "The IKEA effect: When labor leads to love", Journal of Consumer Psychology, 2012 | People value what they worked for more than what they were handed | The fight before the claim |
| CoinGecko daily prices for SKR, 22 to 31 January 2026 | SKR fell from about $0.045 to about $0.016 after the Seeker airdrop | The problem statement |
| Constant-product market maker maths (`x × y = k`) | Selling 1% of a pool's token reserve moves the price about 2% | The 0.5%-of-liquidity daily cap |

## Roadmap

### Done in this build

- [x] Live guards from CoinGecko's trending Solana pools, OHLCV and token information
- [x] Safety filter (GeckoTerminal score, honeypot flag, liquidity, missing data)
- [x] Camera room with a drawn-room fallback, motion-sensor parallax, haptics
- [x] Tap-and-dodge duel with seven guard types, helpers, freeze and heal
- [x] Mobile Wallet Adapter connect and sign
- [x] Seeker Genesis Token check on mainnet with member number
- [x] Fee-paid claims of SNATCH on devnet with public memos
- [x] Proof screen and public stats endpoint
- [x] Website with live guards, practice duel, Seeker check, proof, APK download, 215 languages, light and dark themes, language picked from the visitor's country
- [x] App in 215 languages, picked from the phone's language
- [x] Signed release APK

### Next

- [ ] Sponsor campaigns: a token team deposits real tokens for a campaign on mainnet; the daily release stays tied to their pool's liquidity
- [ ] Push notifications when a new day's drops open and when a coin a player follows starts trending
- [ ] Weekly boards for Seeker owners
- [ ] Seeker Connect sign-in as a second path next to Mobile Wallet Adapter
- [ ] `.skr` domain names on the boards
- [ ] A small on-chain program that holds sponsor deposits and enforces the daily caps on chain

## Changelog

| Date | Change |
|---|---|
| 12 Dec 2026 | Website language follows the visitor's country (`/api/geo`); app language follows the phone; release signing plugin; Seeker check parameter fixed in the app; coins without token safety data are hidden |
| 11 Dec 2026 | Devnet treasury and SNATCH mint created; API deployed to Vercel; first end-to-end claim confirmed on devnet; website tested in Chromium across languages, themes and phone width; app screens built (Hunt, Duel, Proof, Me) |

## Credits

| What | Credit |
|---|---|
| Market data | [CoinGecko API](https://www.coingecko.com/en/api) |
| Wallet connection | Solana Mobile's Mobile Wallet Adapter, through `@wallet-ui/react-native-kit` |
| Seeker Genesis Token check | `@solana-mobile/skr-genesis-token` |
| App template | Solana Mobile's Expo template |
| Fonts | Archivo (Omnibus-Type), IBM Plex Mono (IBM), SIL Open Font License 1.1 |
| Icons | Ionicons, MIT License |
| Wallet logos | Phantom, Solflare, Backpack, Coinbase Wallet, Trust Wallet and Ledger; trademarks of their owners, used to identify each wallet |
| Guard art, room, logo | Drawn for Snatchdrop |
| Walkthrough music | Original soundtrack composed and synthesized for Snatchdrop |
| Walkthrough narration | Synthesized voice (Microsoft neural voice "Andrew", en-US) reading a script written for Snatchdrop |

## Glossary

| Term | Meaning |
|---|---|
| **Seeker** | Solana Mobile's second phone, with a built-in Seed Vault wallet |
| **Seeker Genesis Token (SGT)** | A soulbound Token-2022 token minted once for each Seeker; Snatchdrop's proof of one player per phone |
| **SKR** | Solana Mobile's token, airdropped to Seeker owners in January 2026 |
| **Mobile Wallet Adapter (MWA)** | The protocol an Android app uses to ask a wallet app on the same phone to connect and sign |
| **Seed Vault** | The Seeker's secure key store and wallet |
| **Fake Wallet** | Solana Mobile's test wallet app for trying MWA flows on emulators |
| **Devnet** | Solana's public test network; tokens there have no market value |
| **Token-2022** | Solana's newer token program with extensions such as on-chain metadata |
| **Associated token account** | The standard token account address for a given wallet and mint |
| **Memo** | A short text recorded in a transaction by the Memo program; Snatchdrop writes `snatchdrop|v1|<day>|<token>` |
| **Fee payer** | The account that pays a transaction's network fee; for claims, the Snatchdrop treasury |
| **Trending pool** | A pool CoinGecko ranks as trending on a network over a period (24 hours here) |
| **OHLCV** | Open, high, low, close and volume for each time bucket (one hour here) |
| **Liquidity (`reserve_in_usd`)** | The USD value of both sides of a pool |
| **Hourly volatility (σ)** | Standard deviation of hourly log returns over the last 24 candles |
| **GeckoTerminal score** | A 0 to 100 score from CoinGecko's on-chain data that sums up a pool's trust signals |
| **Honeypot** | A token that can be bought but not sold |
| **Mint authority** | A key that can create more of a token |
| **Freeze authority** | A key that can freeze holders' token accounts |
| **Guard** | The villain that protects a coin; built from that coin's data |
| **Helper** | A minion of 40 HP that must fall before its guard; one per 10% held by the top 10 holders |
| **Drop** | A coin's daily prize pool in Snatchdrop |
| **Catch** | One won fight and its claim |
| **Duel ticket** | The server-signed record that locks a guard's stats and prize for one wallet |
| **SNATCH** | Snatchdrop's devnet prize token |

## License

The Android app in `app/` started from Solana Mobile's Expo template, which is licensed under the Apache License 2.0; its license file is kept in `app/LICENSE`. All other code, art, music, copy and documentation in this repository: © 2026 Vincentius Bryan Kwandou. All rights reserved.

---

# BAHASA INDONESIA

> **Airdrop yang harus kamu rebut.**

Snatchdrop adalah game Android native untuk Solana Seeker dan semua ponsel Android lain. Koin Solana yang sedang trending hari ini melayang di ruangan sekitarmu, terlihat lewat kamera. Setiap koin punya penjaga, dan penjaga itu dibangun dari data pasar token tersebut yang diambil langsung dari CoinGecko API: likuiditas yang dalam memberinya darah lebih banyak, grafik yang liar membuatnya menyerang lebih cepat, dan suplai yang dikuasai segelintir dompet mendatangkan pembantu. Kalahkan penjaganya, tanda tangani satu transaksi dengan dompetmu sendiri lewat Mobile Wallet Adapter, lalu hadiahnya masuk ke dompetmu di Solana. Biaya jaringan dibayarkan untukmu, jadi dompet yang kosong pun tetap bisa klaim.

Satu Seeker Genesis Token dihitung sebagai satu pemain. Dompet yang memegang Genesis Token bermain untuk hadiah penuh; dompet lain bermain sebagai tamu untuk seperempatnya.

Dibuat untuk track Solana Mobile di Long Tail, hackathon CoinGecko API di Solana (1 sampai 15 Desember 2026).

| | |
|---|---|
| **Situs** | [snatchdrop.vercel.app](https://snatchdrop.vercel.app) |
| **APK Android** | [GitHub release v1.0.0](https://github.com/bryankwandou/snatchdrop/releases/latest/download/snatchdrop.apk) |
| **Video walkthrough** | [X post (1:35)](https://x.com/nayrbryanGaming/status/2132066264768233639) · [snatchdrop.vercel.app/media/walkthrough.mp4](https://snatchdrop.vercel.app/media/walkthrough.mp4) |
| **Jaringan hadiah** | Solana devnet |
| **Token hadiah** | SNATCH, Token-2022, mint [`9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj`](https://explorer.solana.com/address/9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj?cluster=devnet) |
| **Treasury** | [`kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c`](https://explorer.solana.com/address/kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c?cluster=devnet) |
| **Klaim pertama on-chain** | [`5wcBtEkC…eMzZ4UUCV`](https://explorer.solana.com/tx/5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV?cluster=devnet), 11 Desember 2026 |
| **Paket Android** | `app.snatchdrop`, versi 1.0.0 (versionCode 1) |
| **Data pasar** | [CoinGecko API](https://www.coingecko.com/en/api), endpoint on-chain untuk jaringan `solana` |

## Status per 12 Desember 2026

| Bagian | Keadaan | Cara pengecekannya |
|---|---|---|
| Situs | Live di Vercel, tema terang dan gelap, 215 bahasa, terbuka dalam bahasa pengunjung | `GET /` menjawab 200; bundle live memanggil `/api/geo` |
| API | Tujuh fungsi serverless live | `GET /api/villains` 200 dengan 10 koin (2 disembunyikan filter keamanan), `GET /api/stats` 200, `GET /api/geo` 200, `GET /api/seeker?wallet=<alamat>` 200 dan 400 untuk alamat salah, `POST /api/duel` 400 untuk dompet salah, `GET /api/claim` 405 |
| Data CoinGecko | Live, hanya di sisi server | Setiap jawaban `/api/villains` membawa kolom `source` dan `attribution` |
| Mint hadiah dan treasury | Live di devnet | 10.000.000 SNATCH dicetak ke treasury; tersisa 9.999.994,14 setelah klaim pertama |
| Klaim | Berjalan dari awal sampai akhir | Klaim pertama ditandatangani dompet pemain dan terkonfirmasi di devnet pada 11 Desember 2026 |
| Aplikasi Android | Aplikasi Expo / React Native native, build rilis ditandatangani dengan kunci yang disimpan di luar repositori | `npx tsc --noEmit` lolos; `expo prebuild` lolos; `apksigner verify` (lihat [Membangun APK rilis](#membangun-apk-rilis)) |
| dApp Store | Paket, kunci tanda tangan, dan aset listing sudah siap | Pengajuan dilakukan dari Solana dApp Store Publisher Portal oleh pemilik akun |

## Daftar isi

1. [Snatchdrop dalam tiga puluh detik](#snatchdrop-dalam-tiga-puluh-detik)
2. [Coba dalam tiga menit](#coba-dalam-tiga-menit)
3. [Tangkapan layar](#tangkapan-layar)
4. [Video walkthrough](#video-walkthrough)
5. [Masalahnya](#masalahnya)
6. [Apa yang diubah Snatchdrop](#apa-yang-diubah-snatchdrop)
7. [Untuk siapa](#untuk-siapa)
8. [Kenapa hanya masuk akal di ponsel](#kenapa-hanya-masuk-akal-di-ponsel)
9. [Perjalanan pemain, langkah demi langkah](#perjalanan-pemain-langkah-demi-langkah)
10. [Aplikasi Android, layar demi layar](#aplikasi-android-layar-demi-layar)
11. [Situs, bagian demi bagian](#situs-bagian-demi-bagian)
12. [Cara CoinGecko API dipakai](#cara-coingecko-api-dipakai)
13. [Cara penjaga dibangun dari data pasar](#cara-penjaga-dibangun-dari-data-pasar)
14. [Penjaga hari ini, contoh data live](#penjaga-hari-ini-contoh-data-live)
15. [Duel](#duel-2)
16. [Cara Solana Mobile dipakai](#cara-solana-mobile-dipakai)
17. [Hadiah dan token SNATCH](#hadiah-dan-token-snatch)
18. [Bukti on-chain](#bukti-on-chain)
19. [Verifikasi klaim sendiri](#verifikasi-klaim-sendiri)
20. [Main adil](#main-adil)
21. [Arsitektur sistem](#arsitektur-sistem)
22. [Diagram tambahan](#diagram-tambahan)
23. [Catatan keputusan](#catatan-keputusan)
24. [Referensi API](#referensi-api)
25. [Tipe data](#tipe-data)
26. [Memanggil API publik dari kode sendiri](#memanggil-api-publik-dari-kode-sendiri)
27. [Teknologi](#teknologi)
28. [Dependensi](#dependensi)
29. [Struktur repositori](#struktur-repositori)
30. [Menjalankan secara lokal](#menjalankan-secara-lokal)
31. [Environment variable](#environment-variable)
32. [Referensi skrip](#referensi-skrip)
33. [Kunci penyimpanan aplikasi](#kunci-penyimpanan-aplikasi)
34. [Membangun APK rilis](#membangun-apk-rilis)
35. [Menerbitkan ke Solana dApp Store](#menerbitkan-ke-solana-dapp-store)
36. [Daftar periksa rilis](#daftar-periksa-rilis)
37. [Men-deploy situs dan API](#men-deploy-situs-dan-api)
38. [Bahasa](#bahasa)
39. [Desain](#desain)
40. [Aksesibilitas](#aksesibilitas)
41. [Performa](#performa)
42. [Keamanan dan privasi](#keamanan-dan-privasi)
43. [Pengujian dan verifikasi](#pengujian-dan-verifikasi)
44. [Hasil uji, 13 Desember 2026](#hasil-uji-13-desember-2026)
45. [Pemecahan masalah](#pemecahan-masalah)
46. [Keterbatasan yang diketahui](#keterbatasan-yang-diketahui)
47. [Pertanyaan yang sering diajukan](#pertanyaan-yang-sering-diajukan)
48. [Persyaratan track, satu per satu](#persyaratan-track-satu-per-satu)
49. [Karya terdahulu](#karya-terdahulu)
50. [Riset di balik desain](#riset-di-balik-desain)
51. [Peta jalan](#peta-jalan)
52. [Catatan perubahan](#catatan-perubahan)
53. [Kredit](#kredit)
54. [Glosarium](#glosarium)
55. [Lisensi](#lisensi)

---

## Snatchdrop dalam tiga puluh detik

- **Yang kamu lakukan:** buka aplikasi, lihat sekeliling ruangan lewat kamera, ketuk koin yang melayang, kalahkan penjaganya dalam duel singkat ketuk-dan-hindar, lalu tanda tangani satu klaim di dompetmu.
- **Yang kamu dapat:** token SNATCH di Solana devnet, senilai dolar bagianmu dari jatah harian koin itu. Selama MVP token ini tidak punya nilai pasar; angka dolarnya menunjukkan berapa yang akan dibayar tangkapan yang sama dalam kampanye berdana.
- **Asal datanya:** koin-koinnya adalah pool Solana yang trending di CoinGecko dalam 24 jam terakhir. Darah, kecepatan serangan, pembantu, dan trik setiap penjaga dihitung dari likuiditas pool itu, candle harga per jam, konsentrasi pemegang, jumlah beli dan jual, otoritas token, dan skor keamanannya.
- **Kenapa adil:** satu Seeker Genesis Token adalah satu pemain, setiap hadiah dikunci server sebelum duel dimulai, setiap dompet hanya bisa mengambil jatah tiap koin sekali per hari UTC, dan setiap klaim adalah transaksi publik dengan memo yang bisa dibaca.
- **Yang dibutuhkan dari ponsel:** kamera, sensor gerak, getaran (haptic), dan dompet di perangkat yang sama yang menandatangani lewat Mobile Wallet Adapter.

## Coba dalam tiga menit

Ini jalur yang bisa diikuti penilai di Seeker, di ponsel Android apa pun, atau di emulator.

1. **Pasang aplikasinya.** Buka [GitHub release v1.0.0](https://github.com/bryankwandou/snatchdrop/releases/latest/download/snatchdrop.apk) di ponsel, atau pindai kode QR di bagian "Play it on your phone" pada situs. Android akan meminta izin sekali untuk memasang dari browser; setujui, lalu pasang.
2. **Siapkan dompet Mobile Wallet Adapter.**
   - Di Seeker, Seed Vault Wallet sudah tersedia.
   - Di ponsel lain, Phantom atau Solflare bisa dipakai. Di Phantom, nyalakan *Settings → Developer Settings → Testnet Mode* supaya transaksi devnet terlihat.
   - Di emulator, pasang **Fake Wallet** dari repositori [mobile-wallet-adapter](https://github.com/solana-mobile/mobile-wallet-adapter) milik Solana Mobile (`android/fakewallet`). Dompet ini menyetujui permintaan connect dan sign dengan kunci sekali pakai yang dibuatnya sendiri.
   - Dompetnya **tidak perlu SOL**. Treasury membayar biaya jaringan setiap klaim.
3. **Buka Snatchdrop.** Tab **Hunt** menampilkan sampai lima koin hari ini yang melayang di atas gambar ruangan. Ketuk **Camera** untuk melihatnya di ruanganmu yang asli, atau tetap di **Room**. Miringkan ponsel dan koin-koinnya ikut bergeser.
4. **Hubungkan dompet.** Buka tab **Me** lalu ketuk **Connect wallet**. Setujui permintaannya di dompet. Aplikasi lalu memeriksa Solana mainnet untuk mencari Seeker Genesis Token dan memberi tahu apakah kamu bermain untuk hadiah penuh atau sebagai tamu.
5. **Pilih koin.** Kembali ke Hunt, ketuk satu koin. Layar duel menampilkan jenis penjaga, darah, pembantu, ritme serangan, triknya, dan hadiahnya. Ketuk **Start the fight**. Aplikasi lebih dulu mengunci jatah untuk dompetmu ("Drop locked for your wallet").
6. **Bertarung.** Ketuk di mana saja untuk memukul. Saat penjaga menyala, ia sedang bersiap menyerang: usap layar untuk menghindar. Pembantu jatuh lebih dulu, baru penjaganya.
7. **Klaim.** Setelah menang, ketuk **Sign and claim**. Dompetmu menampilkan transaksi devnet yang sudah membawa tanda tangan treasury sebagai pembayar biaya. Setujui. Beberapa detik kemudian layar menampilkan **In your wallet** beserta jumlahnya, tanda tangan transaksi, dan tombol **View on Explorer**.
8. **Cek buktinya.** Buka tab **Proof**. Klaimmu muncul di **Latest claims** bersama memonya, dan saldo treasury berkurang sebesar hadiahmu.

Kalau kalah, ketuk **Fight again**. Tanpa dompet, duel menjadi ronde latihan, jadi siapa pun bisa mencoba game ini sebelum menghubungkan dompet.

## Tangkapan layar

| Hunt | Duel | Klaim | Situs |
|---|---|---|---|
| [Screenshot: Layar Hunt — koin melayang di ruangan](docs/screens/app-hunt.png) | [Screenshot: Layar Duel — mengetuk penjaga](docs/screens/app-duel.png) | [Screenshot: Layar klaim — hadiah masuk dompet](docs/screens/app-claim.png) | [Screenshot: Bagian hero situs](docs/screens/web-hero.png) |

## Video walkthrough

Tonton walkthrough di [X (1 min 35 s)](https://x.com/nayrbryanGaming/status/2132066264768233639) atau unduh berkasnya di [walkthrough.mp4](https://snatchdrop.vercel.app/media/walkthrough.mp4) (1 min 36 s, narasi bahasa Inggris, teks bahasa Inggris di `walkthrough.en.vtt`). Video ini menunjukkan aplikasi di Android, alur dompet dengan tanda tangan sungguhan, klaim yang masuk ke devnet, dan layar bukti.

| Waktu | Adegan | Narasi (bahasa Inggris, dengan terjemahan) |
|---|---|---|
| 0:00 | Hook | "In January, one point eight billion SKR landed on a hundred thousand Seeker phones. By the end of the month, the price had lost almost two thirds." (Pada Januari, 1,8 miliar SKR mendarat di seratus ribu ponsel Seeker. Di akhir bulan, harganya sudah kehilangan hampir dua pertiga.) |
| 0:09 | Masalahnya | "That is what free tokens do. A study of nine big airdrops found that in some of them, up to sixty-six percent of the tokens were sold quickly, often in the very first transaction after the claim." (Begitulah nasib token gratis. Sebuah studi atas sembilan airdrop besar menemukan bahwa di beberapa di antaranya, sampai 66% token dijual dengan cepat, sering di transaksi pertama setelah klaim.) |
| 0:20 | Titik balik | "So we built Snatchdrop. Airdrops you have to fight for." (Maka kami membuat Snatchdrop. Airdrop yang harus kamu rebut.) |
| 0:25 | Berburu | "Open the app, and today's trending Solana tokens from CoinGecko float around your room. Tilt the phone to look around. Every coin has a guard." (Buka aplikasinya, dan token Solana yang trending hari ini dari CoinGecko melayang di ruanganmu. Miringkan ponsel untuk melihat sekeliling. Setiap koin punya penjaga.) |
| 0:36 | Datanya | "Every guard is built from live market data. Volatility sets how fast it swings. Liquidity sets its health and the prize. Top holders show up as helpers. More sellers than buyers, and it hits harder. Honeypots and thin pools never appear at all." (Setiap penjaga dibangun dari data pasar live. Volatilitas menentukan kecepatan ayunannya. Likuiditas menentukan darah dan hadiahnya. Pemegang teratas muncul sebagai pembantu. Lebih banyak penjual daripada pembeli, pukulannya makin keras. Honeypot dan pool tipis tidak pernah muncul.) |
| 0:52 | Duel | "Tap to hit. When it glows, swipe to dodge. The server checks every fight, so a bot tapping faster than a human gets nothing." (Ketuk untuk memukul. Saat ia menyala, usap untuk menghindar. Server memeriksa setiap duel, jadi bot yang mengetuk lebih cepat dari manusia tidak mendapat apa-apa.) |
| 1:03 | Klaim | "Win, and the server hands you a claim with the network fee already paid. You sign it with Mobile Wallet Adapter, and the prize lands on Solana devnet." (Menang, dan server memberimu klaim yang biaya jaringannya sudah dibayar. Kamu menandatanganinya lewat Mobile Wallet Adapter, dan hadiahnya mendarat di Solana devnet.) |
| 1:13 | Seeker | "A Seeker Genesis Token means one player at full prize. Any other wallet plays as a guest for a quarter, and each one still has to win a real fight." (Satu Seeker Genesis Token berarti satu pemain berhadiah penuh. Dompet lain bermain sebagai tamu untuk seperempatnya, dan masing-masing tetap harus memenangkan duel sungguhan.) |
| 1:22 | Bukti | "Every catch is written on chain with a memo, so anyone can count them." (Setiap tangkapan ditulis on-chain dengan memo, jadi siapa pun bisa menghitungnya.) |
| 1:29 | Penutup | "Snatchdrop. Airdrops you have to fight for." (Snatchdrop. Airdrop yang harus kamu rebut.) |

Musiknya dibuat khusus untuk video ini (116 BPM, A minor) dan dicampur di bawah narasi sehingga setiap kata tetap jelas.

## Masalahnya

Tim token terus membagikan token gratis kepada pemilik ponsel, dan sebagian besar token itu langsung dijual.

- **Seeker, Januari 2026.** Solana Mobile mengirim 1.819.755.000 SKR kepada 100.908 pemilik Seeker. Menurut harga harian CoinGecko, SKR turun dari sekitar $0,045 pada 22 Januari menjadi sekitar $0,016 pada 31 Januari, turun kira-kira 64% dalam sembilan hari.
- **Airdrop secara umum.** Messias, Yaish, dan Livshits meneliti sembilan airdrop besar di Ethereum dan jaringan layer 2 ([arXiv 2312.02752](https://arxiv.org/abs/2312.02752)). Di beberapa airdrop, sampai 66% token dijual dengan cepat, sering kali di transaksi pertama penerima setelah klaim. Mereka menunjuk para pemburu airdrop (farmer) dan aturan kelayakan yang bisa dipenuhi satu orang dengan banyak dompet.
- **Gratis berarti diborong farmer.** Airdrop yang hanya meminta alamat dompet menguntungkan siapa pun yang menguasai dompet paling banyak. Pengguna asli datang setelah para farmer mengambil bagiannya.

```mermaid
flowchart LR
    A[Tim mengumumkan airdrop] --> B[Farmer menyiapkan banyak dompet]
    B --> C[Airdrop dibuka: satu klik per dompet]
    C --> D[Sebagian besar token jatuh ke dompet farmer]
    D --> E[Token dijual di transaksi pertama]
    E --> F[Harga turun, pemegang asli rugi]
```

## Apa yang diubah Snatchdrop

Dua hal.

1. **Airdrop harus direbut.** Setiap koin dijaga. Kamu hanya mendapat jatahnya dengan memenangkan duel, dan hanya sekali per koin per hari UTC.
2. **Satu ponsel adalah satu pemain.** Hadiah penuh membutuhkan Seeker Genesis Token, token soulbound yang dicetak sekali untuk setiap ponsel Seeker. Lima puluh dompet farmer di satu ponsel tetap dihitung satu Seeker. Dompet tanpa Genesis Token tetap bisa bermain, sebagai tamu, untuk seperempat hadiah.

Dan satu aturan melindungi pasar koin yang dibagikan: jatah harian setiap koin terikat pada likuiditas pool koin itu sendiri, jadi meskipun semua pemenang menjual pada saat yang sama, jatahnya terlalu kecil untuk menjatuhkan grafiknya.

```mermaid
flowchart LR
    A[Koin trending di CoinGecko] --> B[Penjaga dibangun dari data pasarnya]
    B --> C[Pemain mengalahkan penjaga]
    C --> D[Server memeriksa duel dan batas harian]
    D --> E[Pemain menandatangani klaim]
    E --> F[Hadiah masuk, memo tercatat publik di Solana]
```

## Untuk siapa

| Siapa | Yang mereka dapat |
|---|---|
| **Pemilik Seeker** | Alasan membuka ponsel setiap hari: koin baru, penjaga baru, hadiah penuh karena ponselnya memegang Genesis Token |
| **Pengguna Android mana pun yang punya dompet Solana** | Game yang sama sebagai tamu, dengan seperempat hadiah dan tanpa pendaftaran |
| **Orang yang baru mengenal kripto** | Transaksi pertama yang tidak memakan biaya: treasury membayar biayanya, dompet hanya perlu menandatangani |
| **Tim token (setelah MVP)** | Airdrop yang sampai ke orang yang benar-benar bermain untuknya, dibatasi sebesar yang sanggup diserap pool mereka sendiri |

## Kenapa hanya masuk akal di ponsel

| Kemampuan ponsel | Yang dilakukan Snatchdrop dengannya |
|---|---|
| Kamera | Koin melayang di ruanganmu yang asli, digambar di atas gambar kamera secara langsung. Gambar kamera tidak pernah keluar dari ponsel |
| Sensor gerak | Memiringkan ponsel menggeser koin, sehingga ruangan terasa seperti tempat yang bisa kamu lihat sekelilingnya |
| Sentuhan | Ketukan cepat untuk memukul, usapan untuk menghindar, diukur langsung di layar |
| Haptic | Getaran ringan di setiap pukulan, hentakan berat saat penjaga menyerang, pola sukses saat klaim berhasil |
| Dompet di perangkat yang sama | Mobile Wallet Adapter menyerahkan klaim ke aplikasi dompet lalu kembali lagi, tanpa kode QR atau ekstensi browser |
| Seeker Genesis Token | Membuktikan satu pemain per Seeker tanpa akun, email, atau KYC |

Tab browser tidak punya dua kemampuan terakhir, dan empat yang pertama terasa janggal di laptop. Karena itu tidak ada versi web penuh dengan klaim dompet: situs menjelaskan game, menampilkan penjaga hari ini secara live, menyediakan pratinjau duel latihan di browser untuk mencoba mekaniknya, dan memungkinkan pengunjung memeriksa Genesis Token sebuah dompet, tetapi duel MWA / Seeker Connect sungguhan dan klaim hadiah devnet berjalan native di aplikasi Android.

## Perjalanan pemain, langkah demi langkah

```mermaid
sequenceDiagram
    participant P as Pemain
    participant A as Aplikasi Snatchdrop
    participant S as API Snatchdrop (Vercel)
    participant G as CoinGecko API
    participant W as Dompet (MWA)
    participant M as Solana mainnet
    participant D as Solana devnet

    A->>S: GET /api/villains
    S->>G: trending pools, OHLCV per jam, info token
    G-->>S: data pasar
    S-->>A: 10 koin dengan statistik penjaga, hadiah, hasil cek keamanan
    P->>A: Connect wallet
    A->>W: authorize (cluster solana:devnet)
    W-->>A: alamat publik
    A->>S: GET /api/seeker?wallet=...
    S->>M: cari Seeker Genesis Token (hanya baca)
    S-->>A: Seeker atau tamu
    P->>A: Ketuk koin, Start the fight
    A->>S: mulai duel (dompet, koin)
    S->>D: baca jatah hari ini (hanya baca)
    S-->>A: duel dibuka, penjaga dan hadiah dikunci
    P->>A: Ketuk, usap, menang
    A->>S: klaim kemenangan
    S->>D: susun transfer + memo
    S-->>A: transaksi dengan tanda tangan biaya dari treasury
    A->>W: signTransactions
    W-->>A: ditandatangani pemain
    A->>S: POST /api/submit {tx}
    S->>D: kirim
    D-->>S: terkonfirmasi
    S-->>A: tanda tangan transaksi dan tautan explorer
```

1. **Penjaga dipanggil.** Aplikasi meminta koin hari ini ke API Snatchdrop. API membaca pool Solana yang trending di CoinGecko dan, untuk setiap pool, 24 candle per jam terakhir serta informasi tokennya. Data itu diubah menjadi statistik penjaga, hadiah, dan putusan keamanan.
2. **Pemain melihat sekeliling.** Layar Hunt menempatkan sampai lima koin di titik-titik tetap di atas ruangan. Koin yang gagal cek keamanan tidak pernah melayang; koin itu dicantumkan di "Hidden today" beserta alasannya yang persis.
3. **Pemain menghubungkan dompet.** Koneksi berjalan lewat Mobile Wallet Adapter. Aplikasi meminta cluster `solana:devnet` dan memperkenalkan diri sebagai Snatchdrop beserta situs dan ikonnya.
4. **Cek Seeker.** API mencari Seeker Genesis Token di dompet itu di mainnet, hanya baca. Kalau ditemukan, nomor anggota ditampilkan dan hadiah penuh terbuka.
5. **Jatah dikunci.** Saat pemain memulai duel dengan dompet terhubung, server membuka duel untuk dompet itu. Aturan publik berlaku di sini: koinnya harus masih trending dan lolos filter keamanan, satu dompet hanya bisa menangkap tiap koin sekali sehari, dan koin yang jatah hariannya sudah habis tidak bisa ditangkap. Statistik penjaga dan hadiah dikunci selama duel.
6. **Duel.** Berjalan sepenuhnya di ponsel, dengan getaran di setiap pukulan, serangan, dan hindaran.
7. **Klaim disusun.** Aplikasi melaporkan kemenangan. Server memeriksanya lalu menyusun transaksi: membuat akun SNATCH milik pemain bila perlu, mentransfer hadiah, menulis memo. Treasury menandatangani sebagai pembayar biaya.
8. **Pemain menandatangani.** Dompet menandatangani transaksi. Aplikasi tidak mengirimnya sendiri; transaksi diserahkan kembali ke API.
9. **Klaim masuk.** Server hanya mengirim klaim yang ia susun sendiri, mengirim klaim ini ke devnet, dan menunggu konfirmasi. Aplikasi menampilkan tanda tangan transaksi dan tautan explorer.

## Aplikasi Android, layar demi layar

Aplikasi punya tiga tab, **Hunt**, **Proof**, dan **Me**, ditambah rute **Duel** layar penuh yang dibuka dari sebuah koin. Setiap layar mengikuti tema sistem atau tema yang dipilih di Me, dan setiap teks diterjemahkan ke bahasa yang dipilih di Me (Inggris dan Indonesia ditulis tangan, 213 bahasa lain diterjemahkan mesin).

### Hunt

| Elemen | Yang ditampilkan atau dilakukan |
|---|---|
| Kicker dan judul | "Today's guards" dan kalimat "Airdrops you have to fight for." |
| Penghitung tangkapan | `SNATCH × n`: jumlah tangkapan yang sudah diklaim dari ponsel ini, disimpan di perangkat |
| Arena | Ruangannya: gambar ruangan atau gambar kamera langsung, dengan sampai lima koin di slot tetap |
| Tombol Camera / Room | Meminta izin kamera pada kali pertama. Kalau izin ditolak, ruangan tetap berupa gambar dan satu baris teks menjelaskan alasannya. Pilihannya diingat |
| Koin melayang | Setiap koin menampilkan logo token dari CoinGecko, naik-turun pelan, dan bergeser mengikuti sensor gerak (dibaca setiap 80 ms). Ketuk untuk membuka duelnya |
| Chip jumlah koin | "n coins nearby", atau "Calling today's guards…" saat memuat |
| Daftar koin | Setiap koin live sebagai kartu: logo, simbol, jenis penjaga, ritme serangan ("Hits every 1.7 s"), darah, pembantu, hadiah per tangkapan, dan hadiah tamu |
| Hidden today | Koin yang ditahan filter keamanan, masing-masing dengan alasannya, misalnya "GeckoTerminal score 41 is below 50" |
| Baris data | "CoinGecko data, 3 min ago", yaitu atribusi dan umur datanya |
| Muat ulang | Tarik ke bawah untuk memuat ulang. Daftar juga memperbarui diri setiap lima menit |

### Duel

Layar duel punya empat keadaan.

**Intro.** Potret penjaga sesuai jenisnya (Warden, Jitter, Hoarder, Dumper, Frostbite, Printer, atau Wet Paint), deskripsi satu baris, angka-angkanya (darah, pembantu, ritme serangan), dan daftar "What it does" yang menjelaskan setiap trik dengan kalimat biasa, misalnya "Mint authority is live: once a fight, it prints back 20% of its HP." Kotak hadiah menampilkan "Seeker prize" atau "Guest prize, 25%". Dengan dompet terhubung, layar lebih dulu mengunci jatah ("Locking the drop for your wallet…", lalu "Drop locked for your wallet"). Tanpa dompet, layar menulis "Practice round. Connect a wallet to fight for the drop." dan menawarkan tombol **Connect wallet**. Pesan error dari API ditampilkan apa adanya, misalnya "You already took today's Punch drop. A new one opens at 00:00 UTC."

**Arena.** Dua bar di atas: darah penjaga (dan "Helpers left" selama pembantu masih berdiri) serta darahmu. Penjaga berada di tengah.
- Ketuk di mana saja untuk memukul. Setiap ketukan memberi 10 kerusakan, memunculkan angka kerusakan yang melayang, dan getaran ringan.
- Sebelum setiap serangan, penjaga menyala. Usap selama nyala itu untuk menghindar. Hindaran menampilkan "Dodged" dan serangannya tidak berpengaruh.
- Kalau tidak menghindar, serangan mengenaimu disertai getaran berat. Penjaga yang kolamnya punya lebih banyak penjual daripada pembeli memukul lebih keras.
- Penjaga Frostbite bisa membekukan ketukanmu sekali per duel ("Frozen for 1.5 s"). Penjaga Printer memulihkan diri sekali per duel ("It printed a heal").

**Menang.** Konfeti, "Caught", dan ringkasan duel ("38 taps in 9.4 s"). Dengan dompet: hadiah dan **Sign and claim**. Tombolnya berjalan melalui "Waiting for your wallet…", "Landing on Solana devnet…", lalu "In your wallet" beserta jumlah, tanda tangan transaksi yang dipersingkat, dan **View on Explorer**. Getaran sukses berbunyi dan penghitung tangkapan bertambah. Tanpa dompet: "That was practice. Connect a wallet and the next catch pays."

**Kalah.** "The guard kept the coin." dengan **Fight again** dan **Other coins**.

### Proof

| Elemen | Sumber |
|---|---|
| SNATCH left in the treasury | Saldo akun token treasury di devnet |
| Claims counted | Transaksi sukses di akun SNATCH treasury yang membawa memo Snatchdrop (200 tanda tangan terakhir) |
| Treasury | Alamat treasury, tertaut ke explorer |
| Prize mint | Alamat mint SNATCH, tertaut ke explorer |
| SOL left for fees | Saldo SOL treasury, yang membayar biaya setiap klaim |
| Latest claims | Delapan klaim terbaru: waktu, memo (`snatchdrop|v1|<hari>|<token>`), dan tautan ke setiap transaksi |
| Atribusi | Logo resmi "Powered by CoinGecko API" (`https://www.coingecko.com/en/api/`) dan "On-chain data provided by GeckoTerminal" (`https://www.geckoterminal.com`) |

Layar ini memperbarui diri setiap 30 detik dan segera setelah klaim pemain sendiri.

### Me

| Elemen | Yang dilakukan |
|---|---|
| Wallet | Menampilkan alamat yang terhubung, **Connect wallet** atau **Disconnect**. Tanpa dompet: "No wallet connected. You can still practice." |
| Seeker Genesis Token | "Checking mainnet…", lalu "Verified Seeker #1234. Full prize on every catch." atau "No Genesis Token in this wallet. You play as a guest for 25% of the prize." |
| Theme | System, Light, atau Dark |
| Language | Membuka daftar 215 bahasa yang bisa dicari, masing-masing dalam aksaranya sendiri, ditandai "Machine translated" bila berlaku |
| More | Tautan Website, Privacy, dan Terms, catatan "Prizes are devnet tokens with no cash value.", dan versi aplikasi |

## Situs, bagian demi bagian

Situs di [snatchdrop.vercel.app](https://snatchdrop.vercel.app) adalah pintu masuk bagi orang yang belum punya aplikasinya. Situs ini satu halaman dengan bagian-bagian berikut, berurutan.

| Bagian | Isinya |
|---|---|
| Header | Logo, tautan ke setiap bagian, pemilih bahasa (215 bahasa, bisa dicari, nama asli), tombol terang/gelap, tombol **Connect wallet**, dan **Get the APK** |
| Hero | Kalimat "Airdrops you have to fight for.", penjelasan singkat, **Download for Android** dan **Watch the walkthrough**, serta arena mini live: koin asli hari ini melayang di gambar ruangan, dan mengetuk satu koin memulai duel latihan singkat langsung di halaman. Kemenangan memberi tahu bahwa klaimnya dilakukan di aplikasi |
| Ticker | Strip koin hari ini dengan harga dan perubahan 24 jam dari CoinGecko |
| Problem | "Free airdrops leak." dengan tiga angka bersumber: porsi token airdrop yang cepat dijual (arXiv 2312.02752), penurunan SKR setelah airdrop Seeker (harga harian CoinGecko), dan satu Genesis Token per Seeker (dokumentasi Solana Mobile) |
| How it works | Empat langkah: lihat sekeliling, lawan penjaga, tanda tangani klaim, simpan hadiahnya |
| Today's villains | Satu kartu per koin dari API live. Bagian depan menampilkan penjaga dan angkanya; **Why?** membalik kartu ke data di baliknya (likuiditas pool, volatilitas per jam, 10 pemegang teratas, jual per beli, umur pool, skor GeckoTerminal). Koin tersembunyi ditampilkan terpisah, beserta alasannya. Kalau CoinGecko tidak bisa dihubungi, halaman memakai snapshot terakhir yang tersimpan dan memberitahukannya |
| How a villain is built | Tabel publik tentang kolom CoinGecko mana yang menentukan statistik mana |
| Seeker check | Tempel alamat dompet apa pun, atau hubungkan dompet, untuk melihat apakah dompet itu memegang Seeker Genesis Token |
| On-chain proof | Angka live yang sama dengan tab Proof di aplikasi: saldo treasury, jumlah klaim, memo klaim terbaru dengan tautan explorer |
| Play it on your phone | Tombol unduh APK, versi, ukuran, jaringan, kode QR yang menuju APK, dan video walkthrough |
| Footer | Privacy, Terms, atribusi CoinGecko, catatan devnet |

Tombol **Connect wallet** di situs membuka daftar dompet dengan logo asli Phantom, Solflare, Backpack, Coinbase Wallet, Trust, dan Ledger, serta mendeteksi dompet Wallet Standard yang terpasang. Di situs, dompet hanya dipakai untuk membaca alamat publiknya demi cek Seeker; situs tidak pernah meminta dompet menandatangani apa pun.

## Cara CoinGecko API dipakai

Data CoinGecko adalah game-nya. Koin mana yang muncul hari ini, seberapa kuat setiap penjaga, apa yang bisa dilakukannya, berapa jatah hadiahnya, dan apakah koin itu boleh masuk game sama sekali: semuanya berasal dari endpoint on-chain CoinGecko untuk jaringan `solana`.

### Endpoint

| Endpoint | Dipanggil untuk | Kolom yang dipakai | Cache server |
|---|---|---|---|
| `GET /onchain/networks/solana/trending_pools?duration=24h&include=base_token` | Koin mana yang melayang hari ini (10 pool trending pertama) | `address`, `name`, `reserve_in_usd`, `base_token_price_usd`, `price_change_percentage.h24`, `volume_usd.h24`, `transactions.h24.buys`, `transactions.h24.sells`, `pool_created_at`, `relationships.base_token`, dan dari `included`: `symbol`, `name`, `image_url` token | 5 menit |
| `GET /onchain/networks/solana/pools/{pool}/ohlcv/hour?aggregate=1&limit=24` | Seberapa liar pergerakan harganya | Harga penutupan `ohlcv_list` dari 24 candle per jam terakhir | 5 menit |
| `GET /onchain/networks/solana/tokens/{token}/info` | Siapa yang memegang suplai dan apa yang masih bisa dilakukan penerbitnya | `holders.distribution_percentage.top_10`, `mint_authority`, `freeze_authority`, `gt_score`, `is_honeypot`, `symbol`, `name`, `image_url` | 15 menit |

Ketiganya dikirim ke `https://pro-api.coingecko.com/api/v3` dengan header `x-cg-pro-api-key`. Kuncinya hanya ada di environment variable server (`COINGECKO_API_KEY`). Kunci itu tidak ada di APK, tidak ada di bundle situs, dan tidak ada di repositori ini.

### Ke mana setiap kolom berakhir

| Kolom CoinGecko | Ditampilkan ke pemain sebagai | Dipakai dalam game untuk |
|---|---|---|
| `reserve_in_usd` (likuiditas pool) | "Pool liquidity" di kartu penjaga | Darah penjaga, besar jatah harian, filter keamanan |
| `ohlcv_list` (24 harga penutupan per jam) | "Hourly volatility" | Seberapa sering penjaga menyerang; jenis Jitter |
| `holders.distribution_percentage.top_10` | "Top 10 holders" | Jumlah pembantu; jenis Hoarder |
| `transactions.h24.sells` ÷ `buys` | "Sells per buy (24h)" | Mode dump (pukulan lebih keras); jenis Dumper |
| `freeze_authority` | Deskripsi Frostbite | Trik membekukan; jenis Frostbite |
| `mint_authority` | Deskripsi Printer | Trik memulihkan darah; jenis Printer |
| `pool_created_at` | "Pool age" | Hadiah dibagi dua untuk pool berumur kurang dari sehari; jenis Wet Paint |
| `gt_score` | "GeckoTerminal score" | Filter keamanan |
| `is_honeypot` | Alasan disembunyikan | Filter keamanan |
| `base_token_price_usd`, `price_change_percentage.h24` | Harga dan perubahan 24 jam di ticker dan kartu | Konteks bagi pemain |
| `image_url`, `symbol`, `name` | Logo dan nama koin di ruangan, kartu, dan duel | Identitas koin |

### Alur permintaan

```mermaid
flowchart TD
    A[Aplikasi atau situs meminta GET /api/villains] --> B{Cache edge masih segar?}
    B -- ya --> Z[JSON dari cache, paling lama 5 menit]
    B -- tidak --> C[Fungsi: trending_pools 24 jam]
    C --> D[10 pool pertama]
    D --> E1[OHLCV per jam x24 untuk setiap pool]
    D --> E2[Info token untuk setiap token dasar]
    E1 --> F[Volatilitas per jam]
    E2 --> G[Pemegang, otoritas, skor, honeypot]
    F --> H[Statistik penjaga, hadiah, putusan keamanan]
    G --> H
    H --> I[JSON dengan source dan attribution]
    I --> Z
```

- Satu pembaruan penuh memakan paling banyak 21 panggilan CoinGecko (1 panggilan trending, ditambah 10 panggilan OHLCV dan 10 panggilan info token). Panggilan OHLCV dan info token untuk sepuluh pool berjalan paralel.
- Jawaban disimpan di cache edge Vercel selama 5 menit (`s-maxage=300, stale-while-revalidate=600`), dan setiap fungsi yang masih hangat juga menyimpan jawaban mentah CoinGecko di memori selama 5 sampai 15 menit. Dalam praktiknya API tetap jauh di bawah batas laju paket Analyst meskipun pemainnya banyak.
- Kalau panggilan OHLCV sebuah pool gagal, pool itu tetap dikembalikan dan ritme serangannya memakai nilai bawaan yang tenang. Kalau panggilan info tokennya gagal, koin itu disembunyikan untuk pembaruan tersebut dengan alasan "token safety data could not be read": sebuah koin tidak pernah ditampilkan aman tanpa data keamanannya.
- Situs menyimpan snapshot (`public/data/villains.json`, hanya data pasar) dan memakainya bila endpoint live tidak bisa menjangkau CoinGecko, dengan catatan yang terlihat.

### Atribusi

| Di mana | Teks |
|---|---|
| Jawaban `/api/villains` | `"attribution": "On-chain data provided by GeckoTerminal"`, `"attributionUrl": "https://www.geckoterminal.com"`, ditambah kolom `source` yang menyebut endpoint-nya |
| Aplikasi, tab Hunt & Duel | Logo resmi "Powered by CoinGecko API" (`https://www.coingecko.com/en/api/`) + "On-chain data provided by GeckoTerminal" (`https://www.geckoterminal.com`) bersama "CoinGecko data, n min ago" |
| Aplikasi, tab Proof | Logo resmi "Powered by CoinGecko API" (`https://www.coingecko.com/en/api/`) dan "On-chain data provided by GeckoTerminal" (`https://www.geckoterminal.com`) |
| Situs | Atribusi dengan tautan ke CoinGecko API di samping kartu penjaga, di arena hero, dan di footer |

## Cara penjaga dibangun dari data pasar

Setiap statistik penjaga berasal dari satu kolom CoinGecko lewat satu aturan tetap. Tidak ada yang diatur manual untuk token tertentu, jadi aturan yang sama berlaku untuk meme coin yang baru diluncurkan pagi ini maupun koin dengan pool sepuluh juta dolar. Tabel yang sama juga dipublikasikan di situs, sehingga pemain bisa melihat kenapa seorang penjaga bertarung seperti itu.

### Aturannya

| Statistik | Data CoinGecko | Aturan | Kenapa masuk akal |
|---|---|---|---|
| Ritme serangan | 24 candle OHLCV per jam dari pool | Jeda antarserangan = 2,0 dtk − 3 × σ, dijaga di antara 0,6 dtk dan 2,0 dtk, dengan σ adalah simpangan baku log return per jam | Harga yang berayun keras sulit dibaca, jadi penjaga menyerang lebih sering |
| Darah | Likuiditas pool (`reserve_in_usd`) | 100 × log10(likuiditas ÷ $1.000), minimal 30 | Pool yang dalam butuh lebih banyak uang untuk digerakkan. Logaritma menjaga pool raksasa tetap bisa dikalahkan |
| Jatah harian | Likuiditas pool | 0,5% dari likuiditas pool per hari, dibagi untuk 100 tangkapan | Cukup kecil sehingga pasar koin itu sendiri sanggup menyerapnya (lihat di bawah) |
| Pembantu | Porsi suplai yang dipegang 10 pemegang teratas | Satu pembantu per 10%, paling banyak empat. Pembantu harus jatuh sebelum penjaga | Suplai yang dipegang segelintir dompet adalah suplai yang bisa dibuang sekaligus |
| Mode dump | Jual ÷ beli 24 jam | Pada 1,0 atau lebih, pukulan penjaga 25% lebih keras | Penjual lebih banyak dari pembeli berarti tekanan jual yang nyata |
| Bekukan | `freeze_authority` | Bila ada, penjaga bisa membekukan ketukan pemain selama 1,5 dtk, sekali per duel | Penerbit bisa membekukan akun token para pemegang |
| Cetak | `mint_authority` | Bila ada, penjaga memulihkan 20% darahnya, sekali per duel | Penerbit bisa mencetak suplai baru kapan saja |
| Pool baru | `pool_created_at` | Umur di bawah 24 jam: hadiah dibagi dua | Pool yang masih baru paling sering ditarik pembuatnya |
| Filter keamanan | Skor GeckoTerminal, `is_honeypot`, likuiditas, info token | Skor di bawah 50, honeypot "yes", likuiditas di bawah $1.000, atau info token tidak ada: koin tidak pernah muncul | Game tidak boleh mengarahkan orang ke jebakan |

### Kenapa 0,5% dari likuiditas

Pool Solana yang trending kebanyakan adalah pool constant-product (`x × y = k`). Angka `reserve_in_usd` menghitung kedua sisi pool, jadi sisi token memegang sekitar separuhnya. Misalkan semua pemenang hari itu menjual seluruh tangkapannya sekaligus:

- Jatah sehari adalah 0,5% dari likuiditas, yaitu sekitar 1% dari cadangan sisi token.
- Menambah 1% ke cadangan token menggeser harga menjadi `1 ÷ 1,01² ≈ 0,980` dari harga semula.
- Jadi skenario terburuk, semua orang menjual di detik yang sama, menggeser harga sekitar **2%**.

Batas itulah yang menjaga kampanye Snatchdrop agar tidak menjadi kejatuhan airdrop berikutnya. Dalam kampanye berdana, deposit sponsor boleh lebih besar, tetapi jumlah yang dilepas setiap hari tetap terikat pada pool.

### Jenis penjaga

Sebuah koin mendapat tepat satu jenis, diperiksa dengan urutan ini:

| Urutan | Jenis | Syarat | Dalam duel |
|---|---|---|---|
| 1 | **Frostbite** | Freeze authority ada | Membekukan ketukanmu 1,5 dtk sekali |
| 2 | **Printer** | Mint authority ada | Memulihkan 20% darahnya sekali |
| 3 | **Dumper** | Jual ≥ beli selama 24 jam | Memukul 15, bukan 12 |
| 4 | **Hoarder** | Tiga pembantu atau lebih | Pembantu menerima pukulan pertama |
| 5 | **Jitter** | Volatilitas per jam 25% atau lebih | Menyerang dengan ritme tercepat |
| 6 | **Wet Paint** | Pool berumur kurang dari 24 jam | Hadiah dibagi dua |
| 7 | **Warden** | Tidak memenuhi syarat di atas | Ayunan stabil, tanpa trik |

Setiap jenis punya potretnya sendiri, digambar khusus untuk Snatchdrop, di aplikasi dan di situs.

### Contoh perhitungan dengan data live

Pada 12 Desember 2026 pukul 09.51 UTC, pool trending pertama adalah **Punch / SOL** (token `NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump`). API mengembalikan:

| Masukan dari CoinGecko | Nilai | Hasil |
|---|---|---|
| Likuiditas pool | $337.581 | Darah = 100 × log10(337,581) = **253** |
| Volatilitas per jam (24 candle) | 10,8% | Jeda serangan = 2,0 − 3 × 0,108 ≈ **1,68 dtk** |
| 10 pemegang teratas | 17,2% | **1 pembantu** (40 HP) |
| Jual per beli (24 jam) | 0,72 | Tanpa mode dump, memukul **12** |
| Freeze / mint authority | tidak ada / tidak ada | Tidak membekukan, tidak memulihkan |
| Umur pool | 7.441 jam | Bukan pool baru, hadiah penuh |
| Skor GeckoTerminal | 89 | Lolos filter |
| Jenis | | **Warden** |
| Jatah harian | 0,5% × $337.581 | **$1.687,91** per hari |
| Per tangkapan | ÷ 100 | **$16,88** untuk Seeker, **$4,22** untuk tamu |

Untuk mengalahkan penjaga itu kamu harus mendaratkan minimal 30 pukulan (253 + 40 darah, 10 kerusakan per pukulan) sambil menghindari ayunan setiap 1,68 detik. Di jawaban yang sama, dua dari sepuluh pool disembunyikan filter keamanan, dan koin bernama PONKE menjadi Printer karena mint authority-nya masih aktif.

## Penjaga hari ini, contoh data live

Tabel di bawah adalah respons live `/api/villains` pada 12 Desember 2026, 14.51 UTC, diubah menjadi baris. Harga dan statistik bergerak setiap beberapa menit, jadi angka di situs akan berbeda saat dokumen ini dibaca. Yang tetap sama adalah betapa berbedanya satu set aturan memperlakukan sepuluh pool yang berbeda.

| Koin | Pool | Penjaga | Darah | Menyerang tiap | Pembantu | Mode dump | Bekukan | Cetak | Volatilitas per jam | 10 pemegang teratas | Skor GT | Likuiditas pool | Jatah harian | Hadiah Seeker | Hadiah tamu |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Punch | Punch / SOL | Warden | 257 | 1.70 s | 1 | tidak | tidak | tidak | 9.9% | 16.3% | 89 | $373,765 | $1,868.82 | $18.69 | $4.67 |
| BEAT | BEAT / SOL | Jitter | 188 | 1.24 s | 2 | tidak | tidak | tidak | 25.5% | 24.4% | 51 | $75,719 | $189.30 | $1.89 | $0.47 |
| CALYPSO | CALYPSO / ANT | Wet Paint | 211 | 1.42 s | 1 | tidak | tidak | tidak | 19.4% | 17.8% | 76 | $127,453 | $318.63 | $3.19 | $0.80 |
| PENGUIN | PENGUIN / SOL | Hoarder | 221 | 1.64 s | 4 | tidak | tidak | tidak | 12% | 41.6% | 67 | $162,120 | $810.60 | $8.11 | $2.03 |
| TWO | TWO / SOL | Warden | 197 | 1.56 s | 1 | tidak | tidak | tidak | 14.6% | 17.1% | 82 | $93,049 | $465.25 | $4.65 | $1.16 |
| TA | TA / SOL | Jitter | 158 | 1.23 s | 2 | tidak | tidak | tidak | 25.6% | 27.5% | 68 | $38,207 | $95.52 | $0.96 | $0.24 |
| QEPE | QEPE / WBTC | Hoarder | 171 | 1.71 s | 3 | tidak | tidak | tidak | 9.7% | 30.3% | 73 | $51,682 | $258.41 | $2.58 | $0.65 |
| PONKE | PONKE / SOL | Printer | 296 | 1.86 s | 4 | tidak | tidak | ya | 4.7% | 50.3% | 80 | $902,595 | $4,512.97 | $45.13 | $11.28 |
| mihao | mihao / SOL | Warden | 234 | 1.83 s | 2 | tidak | tidak | tidak | 5.6% | 25.3% | 85 | $220,660 | $1,103.30 | $11.03 | $2.76 |

| Koin | Pool | Alasan disembunyikan (teks asli dari API) |
|---|---|---|
| PUNCH | PUNCH / STONK | GeckoTerminal score 43 is below 50 |

Cara membacanya:

- **PONKE** punya pool paling dalam ($902,595), jadi darahnya paling banyak (296) dan jatah hariannya paling besar ($4,512.97). Mint authority-nya masih aktif, sehingga ia menjadi Printer yang memulihkan diri sekali per duel. Sepuluh pemegang teratasnya memiliki 50,3% pasokan, jadi empat pembantu berdiri di depannya.
- **BEAT** dan **TA** mengayun paling cepat. Volatilitas per jam di atas 25% membuat jarak serangannya turun menjadi sekitar 1,2 detik.
- **CALYPSO** diperdagangkan di pool yang umurnya belum sehari, jadi ia menjadi Wet Paint dan jatah hariannya dibagi dua: 0,5% × $127,453 × 0,5 = $318.63.
- **PENGUIN** hanya punya likuiditas $162,120, tetapi 41,6% pasokannya ada di sepuluh dompet, jadi ia membawa empat pembantu, sama banyak dengan PONKE.
- **PUNCH / STONK** tidak masuk permainan hari ini. Skor GeckoTerminal-nya 43, di bawah batas 50. Namanya juga hampir sama dengan penjaga teratas hari itu, Punch, dan tiruan seperti itulah yang ingin ditahan oleh filter.

Setiap angka di tabel pertama bisa dihitung ulang dengan rumus di [Cara penjaga dibangun dari data pasar](#cara-penjaga-dibangun-dari-data-pasar). Contohnya, darah PONKE adalah 100 × log10(902.595 ÷ 1.000) = 295,6, dibulatkan menjadi 296.

## Duel

### Angka

| | Nilai |
|---|---|
| Darah pemain | 100 |
| Pukulan pemain | 10 kerusakan per ketukan |
| Darah pembantu | 40 masing-masing |
| Pukulan penjaga | 12 kerusakan, 15 dalam mode dump |
| Ancang-ancang | nyala singkat sebelum setiap serangan |
| Menghindar | usapan selama nyala |
| Bekukan (Frostbite) | 1,5 dtk, sekali per duel |
| Pulihkan (Printer) | 20% darah penjaga, sekali per duel |
| Hadiah tamu | 25% dari hadiah Seeker |

### Keadaan

```mermaid
stateDiagram-v2
    [*] --> Intro
    Intro --> Mengunci: dompet terhubung
    Intro --> Arena: tanpa dompet (latihan)
    Mengunci --> Arena: duel dibuka
    Mengunci --> Intro: ditolak (sudah ditangkap, jatah habis, koin hilang)
    Arena --> Ancang: pengatur waktu serangan
    Ancang --> Arena: usap (menghindar)
    Ancang --> Kena: tidak usap
    Kena --> Arena: darah pemain > 0
    Kena --> Kalah: darah pemain = 0
    Arena --> Menang: pembantu dan penjaga 0 HP
    Menang --> Klaim: Sign and claim
    Klaim --> Masuk: terkonfirmasi di devnet
    Klaim --> Menang: dompet ditutup atau error
    Kalah --> Intro: Fight again
    Masuk --> [*]
```

### Masukan dan umpan balik

- **Ketuk** di mana saja di arena: 10 kerusakan ke pembantu pertama yang masih berdiri, lalu ke penjaga. Angka kerusakan melayang dari titik sentuhan dan getaran seleksi ringan berbunyi.
- **Usap** selama nyala untuk menghindar. Getaran ringan menegaskannya, dan muncul tulisan "Dodged".
- **Serangan**: di akhir nyala, penjaga mengayun. Kalau kamu tidak menghindar, bar darahmu turun dan getaran berat berbunyi.
- **Bekukan dan pulihkan** masing-masing terjadi paling banyak sekali per duel, setelah penjaga menerima kerusakan berarti, dengan bannernya sendiri.
- **Menang**: konfeti, getaran notifikasi sukses, dan ringkasan duel dalam jumlah ketukan dan detik.

Logika duel ada di `app/src/snatch/duel.ts`: empat fungsi murni, `startFight`, `tap`, `dodge`, dan `strike`, yang menerima keadaan duel dan waktu lalu mengembalikan keadaan berikutnya. Layar hanya menggambar keadaan dan menjadwalkan serangan penjaga. Duel latihan di situs memakai aturan yang sama dari `web/src/lib/duel.ts`.

## Cara Solana Mobile dipakai

| Bagian | Lokasi di kode | Yang dilakukan |
|---|---|---|
| Mobile Wallet Adapter | `app/src/snatch/providers.tsx`, `app/src/snatch/screens/duel.tsx`, `app/src/snatch/screens/me.tsx` | Menghubungkan dompet dan memintanya menandatangani klaim. Memakai `@wallet-ui/react-native-kit` (`MobileWalletProvider`, `useMobileWallet`) |
| Identitas aplikasi | `providers.tsx` | `name: "Snatchdrop"`, `uri: https://snatchdrop.vercel.app`, `icon: favicon.png`, ditampilkan dompet di layar connect dan sign |
| Cluster | `app/src/snatch/config.ts` | `solana:devnet`, karena hadiah dibayar di devnet selama MVP |
| Seeker Genesis Token | `web/api/seeker.js` | `getSeekerGenesisTokens` dari `@solana-mobile/skr-genesis-token` lewat RPC mainnet `@solana/kit`. Hanya baca; mengembalikan nomor anggota |
| Transaksi klaim | `web/api/_lib/solana.js` | `TransferChecked` Token-2022 untuk SNATCH, pembuatan associated token account secara idempoten, dan memo yang ditandatangani pemain. Treasury menjadi pembayar biaya |
| Penandatanganan | `duel.tsx` | Mendekode transaksi base64 dengan transaction decoder `@solana/kit`, memanggil `wallet.signTransactions`, mengenkode transaksi yang sudah ditandatangani, lalu mengirimnya ke `/api/submit` |
| Catatan publik | Program Memo | `snatchdrop|v1|<YYYY-MM-DD>|<mint token>` di setiap klaim |
| Tautan explorer | `config.ts` | Setiap klaim dan alamat terbuka di Solana Explorer dengan `?cluster=devnet` |

### Menghubungkan

```ts
// app/src/snatch/providers.tsx
const identity: AppIdentity = { name: 'Snatchdrop', uri: SITE, icon: 'favicon.png' }

<MobileWalletProvider cluster={DEVNET} identity={identity}>
  {children}
</MobileWalletProvider>
```

`useMobileWallet().connect()` membuka aplikasi dompet lewat intent MWA. Dompet menampilkan nama, ikon, dan situs Snatchdrop, pemain menyetujui, dan aplikasi menerima akunnya. Akun itu disimpan provider selama sesi, jadi layar Hunt, Duel, dan Me melihat dompet yang sama.

### Menandatangani

```ts
// app/src/snatch/screens/duel.tsx (dipersingkat)
const built = await buildClaim(/* duel yang dimenangkan */)                 // server menyusun klaim
const tx = getTransactionDecoder().decode(getBase64Encoder().encode(built.tx))
const signed = await wallet.signTransactions(tx)                           // tanda tangan MWA
const res = await submitClaim(getBase64Decoder().decode(getTransactionEncoder().encode(signed)))
```

Dompet hanya menandatangani. Dompet tidak pernah menyiarkan transaksi dan tidak pernah membayar: transaksinya sudah membawa tanda tangan treasury sebagai pembayar biaya, jadi dompet yang benar-benar baru dengan nol SOL tetap bisa klaim. Setelah ditandatangani, aplikasi menyerahkan transaksi ke `/api/submit`, yang memeriksanya lalu mengirimnya ke devnet.

### Seeker Genesis Token

Seeker Genesis Token (SGT) adalah token Token-2022 soulbound yang dicetak sekali untuk setiap ponsel Seeker. Snatchdrop membacanya di mainnet:

```js
// web/api/seeker.js
const rpc = createSolanaRpc(process.env.MAINNET_RPC)
const tokens = await getSeekerGenesisTokens(rpc, address(wallet))
// tokens[0].memberNumber, tokens[0].mint
```

- Dompet yang memegang SGT bermain untuk hadiah penuh dan aplikasi menampilkan "Verified Seeker #<nomor anggota>".
- Dompet tanpa SGT bermain sebagai tamu untuk 25% hadiah.
- Pengecekan ini hanya baca; tidak ada yang ditulis ke mainnet.
- Hasilnya dikunci saat duel dimulai, jadi tingkat hadiah tidak bisa berubah selama duel.

### Dompet yang bisa dipakai

| Dompet | Di mana | Catatan |
|---|---|---|
| Seed Vault Wallet | Seeker | Bawaan; juga dompet yang memegang Genesis Token |
| Phantom | Ponsel Android mana pun | Nyalakan Testnet Mode untuk melihat transaksi devnet |
| Solflare | Ponsel Android mana pun | Ganti jaringan ke devnet |
| Fake Wallet (Solana Mobile) | Emulator atau ponsel mana pun | Dompet uji dari repositori mobile-wallet-adapter; menandatangani dengan kunci sekali pakai yang dibuatnya sendiri |
| Dompet MWA lain | Ponsel Android mana pun | Harus mendukung `signTransactions` di devnet |

## Hadiah dan token SNATCH

Selama MVP setiap hadiah dibayar dalam **SNATCH**, token Token-2022 di Solana devnet tanpa nilai pasar.

| Properti | Nilai |
|---|---|
| Mint | [`9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj`](https://explorer.solana.com/address/9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj?cluster=devnet) |
| Program | Token-2022 (`TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`) |
| Nama / simbol | Snatchdrop Prize / SNATCH |
| Desimal | 6 |
| Metadata | On-chain, lewat ekstensi metadata pointer dan token metadata; menunjuk ke `https://snatchdrop.vercel.app/token.json`, dengan `network = devnet` |
| Suplai | 10.000.000 SNATCH dicetak sekali ke treasury |
| Mint authority | Treasury |
| Freeze authority | Tidak ada |
| Akun token treasury | `Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go` |

**Berapa bayaran satu tangkapan.** Satu SNATCH mewakili satu dolar AS nilai jatah. Seeker yang mengalahkan penjaga Punch di atas menerima 16,88 SNATCH; tamu menerima 4,22 SNATCH. Nilai dolar di samping hadiah dihitung dari data CoinGecko, sehingga pemain melihat berapa yang akan dibayar tangkapan yang sama dalam kampanye berdana.

**Siapa yang membayar biaya.** Treasury. Setiap klaim memakan satu biaya tanda tangan dari treasury dan, saat sebuah dompet pertama kali menerima SNATCH, sewa (rent) untuk akun SNATCH dompet itu. Treasury memegang 2,997 SOL pada 12 Desember 2026.

**Tanpa faucet.** Treasury diisi sekali dari dompet devnet yang sudah memegang SOL. Tidak ada bagian kode ini yang meminta faucet atau memanggil `requestAirdrop`.

## Bukti on-chain

| Apa | Alamat atau transaksi |
|---|---|
| Treasury | [`kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c`](https://explorer.solana.com/address/kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c?cluster=devnet) |
| Akun SNATCH treasury | [`Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go`](https://explorer.solana.com/address/Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go?cluster=devnet) |
| Mint hadiah | [`9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj`](https://explorer.solana.com/address/9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj?cluster=devnet) |
| Klaim pertama | [`5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV`](https://explorer.solana.com/tx/5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV?cluster=devnet) |
| Memo klaim pertama | `snatchdrop|v1|2026-12-11|NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump` |
| Pemain klaim pertama | `F415q1E9mqCxjnwk6oKUPi3edAaszyutmEMd8q1cL3KC` |
| Angka live | [snatchdrop.vercel.app/api/stats](https://snatchdrop.vercel.app/api/stats) |

Siapa pun bisa menghitung klaim Snatchdrop tanpa harus memercayai proyek ini: ambil daftar tanda tangan akun SNATCH treasury dan simpan yang sukses dengan memo berawalan `snatchdrop|v1|`. Itulah persis yang dilakukan `/api/stats` dan tab Proof.

Setiap transaksi klaim punya tepat tiga instruksi:

| # | Program | Instruksi |
|---|---|---|
| 1 | Associated Token Account | `CreateIdempotent`: akun SNATCH milik pemain, dibayar treasury, tidak berbuat apa-apa bila akunnya sudah ada |
| 2 | Token-2022 | `TransferChecked`: hadiahnya, dari akun treasury ke akun pemain, 6 desimal |
| 3 | Memo | `snatchdrop|v1|<hari>|<mint token>`, ditandatangani pemain |

## Verifikasi klaim sendiri

API Snatchdrop tidak dibutuhkan untuk memeriksa klaimnya. Skrip ini menghitung setiap klaim Snatchdrop langsung dari devnet dengan `@solana/web3.js`:

```js
// count-claims.mjs: node count-claims.mjs
import { Connection, PublicKey } from '@solana/web3.js'

const conn = new Connection('https://api.devnet.solana.com', 'confirmed')
const treasuryPrizeAccount = new PublicKey('Fw5v18h7kUGmbmJowQeDauRVNzeMSWQNeF2vS6ewi6go')

const sigs = await conn.getSignaturesForAddress(treasuryPrizeAccount, { limit: 1000 })
const claims = sigs.filter((s) => !s.err && s.memo && s.memo.includes('snatchdrop|v1|'))

for (const c of claims) {
  const memo = c.memo.replace(/^\[\d+\]\s*/, '')
  const [, , day, token] = memo.split('|')
  console.log(day, token, c.signature)
}
console.log(`${claims.length} claims`)
```

Untuk memeriksa satu transaksi secara manual di [Solana Explorer](https://explorer.solana.com/?cluster=devnet):

1. Buka tanda tangan transaksinya dengan `?cluster=devnet`.
2. Pembayar biayanya adalah treasury `kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c`.
3. Ada tiga instruksi: membuat associated token account (idempotent), `TransferChecked` SNATCH (mint `9JX6P83g…pkAj`, 6 desimal), dan sebuah memo.
4. Memonya berbunyi `snatchdrop|v1|<hari>|<mint token>`, dan dompet pemain ikut menandatanganinya.
5. Perubahan saldo token menunjukkan akun treasury berkurang dan akun pemain bertambah dengan jumlah yang sama.

## Main adil

Snatchdrop membagikan token, jadi aturan yang mencegah penyalahgunaan sama pentingnya dengan game-nya. Aturan yang ditemui pemain bersifat publik; pemeriksaan di sisi server yang menegakkannya sengaja dijelaskan singkat di sini.

| Aturan | Yang dilihat pemain |
|---|---|
| Satu Seeker, satu pemain | Hadiah penuh butuh Seeker Genesis Token. Dompet lain bermain sebagai tamu untuk 25% |
| Hadiah ditetapkan sebelum duel | Saat duel dimulai, server mengunci statistik penjaga dan hadiah untuk dompet itu. Aplikasi tidak bisa mengubahnya setelah itu |
| Satu jatah per koin per dompet per hari | "You already took today's Punch drop. A new one opens at 00:00 UTC." |
| Jatah harian setiap koin terbatas | "Today's Punch drop is fully claimed." Batasnya berasal dari likuiditas pool koin itu sendiri |
| Duel harus nyata | Server memeriksa setiap kemenangan sebelum membayar. Klaim yang tidak lolos pemeriksaan, atau yang datang terlalu lama setelah duel dimulai, ditolak dengan pesan yang jelas, dan pemain bisa memulai duel baru |
| Hanya klaim Snatchdrop yang dikirim | Server hanya menyiarkan transaksi yang ia susun sendiri dan sudah ditandatangani pemain |
| Koin berbahaya tidak pernah muncul | Skor GeckoTerminal rendah, tanda honeypot, likuiditas tipis, atau data keamanan yang tidak ada membuat koin disembunyikan, dengan alasan yang ditampilkan |

Batas harian dibaca dari memo klaim publik di devnet, bukan dari database pribadi, sehingga siapa pun bisa memeriksa bahwa batas itu benar-benar berlaku.

## Arsitektur sistem

```mermaid
graph TD
    subgraph Phone["Ponsel Android (Seeker atau perangkat Android 7+)"]
        APP["Aplikasi Snatchdrop<br/>Expo SDK 58 · React Native 0.88"]
        CAM["Kamera · sensor gerak · haptic"]
        WAL["Aplikasi dompet<br/>Seed Vault · Phantom · Solflare · Fake Wallet"]
        APP --- CAM
        APP <-->|Mobile Wallet Adapter| WAL
    end

    subgraph Browser["Browser"]
        WEB["Situs<br/>Vite 8 · React 19"]
    end

    subgraph Vercel["Vercel (snatchdrop.vercel.app)"]
        STATIC["Situs statis + APK + media"]
        V["/api/villains"]
        ST["/api/stats"]
        SK["/api/seeker"]
        DU["/api/duel"]
        CL["/api/claim"]
        SU["/api/submit"]
        GE["/api/geo"]
    end

    subgraph External["Layanan luar"]
        CG["CoinGecko API<br/>endpoint on-chain, jaringan solana"]
        MN["RPC Solana mainnet<br/>Seeker Genesis Token"]
        DN["RPC Solana devnet<br/>mint SNATCH, treasury, memo"]
    end

    APP -->|HTTPS JSON| V & ST & SK & DU & CL & SU
    WEB -->|HTTPS JSON| V & ST & SK & GE
    WEB --> STATIC
    V --> CG
    DU --> CG
    DU --> MN
    DU --> DN
    SK --> MN
    CL --> DN
    SU --> DN
    ST --> DN
```

### Komponen

| Komponen | Berjalan di | Tanggung jawab |
|---|---|---|
| Aplikasi Android (`app/`) | Ponsel pemain | Ruangan, koin, duel, alur dompet, layar bukti dan pengaturan |
| Situs (`web/src/`) | Browser pengunjung | Menjelaskan game, menampilkan penjaga live, duel latihan, cek Seeker, bukti, unduhan APK |
| API serverless (`web/api/`) | Vercel Functions, Node.js 24 | Berbicara dengan CoinGecko memakai kunci rahasia, menghitung penjaga, memeriksa token Seeker, mengunci duel, menyusun dan mengirim klaim, membaca bukti |
| CoinGecko API | CoinGecko | Pool trending, OHLCV, informasi token |
| Solana mainnet | Solana | Sumber kebenaran untuk Seeker Genesis Token (hanya baca) |
| Solana devnet | Solana | Mint SNATCH, treasury, setiap klaim beserta memonya |

### Keputusan desain

| Keputusan | Alasan |
|---|---|
| Satu API untuk aplikasi dan situs | Kunci CoinGecko dan kunci treasury tetap di server; kedua klien melihat penjaga yang sama pada waktu yang sama |
| Fungsi serverless, bukan server yang selalu menyala | Tidak ada server yang harus dijaga tetap hidup untuk sebuah MVP; setiap rute adalah satu file yang bisa dibaca dalam semenit |
| Statistik dihitung di server | Aplikasi yang dimodifikasi tidak bisa membuat penjaga lebih lemah atau hadiah lebih besar |
| Tanpa database | Batas yang penting (siapa mengklaim apa, kapan) ada di chain dalam memo, jadi tidak ada yang perlu dicadangkan dan tidak ada yang perlu dipercaya |
| Treasury sebagai pembayar biaya | Transaksi pertama pengguna baru tidak boleh gagal hanya karena tidak punya SOL |
| Hadiah devnet untuk MVP | Seluruh alur nyata (dompet nyata, tanda tangan nyata, konfirmasi nyata) tanpa mempertaruhkan uang selama game masih baru |
| Aplikasi native, bukan halaman web yang dibungkus | Kamera, sensor gerak, haptic, dan Mobile Wallet Adapter berfungsi penuh di Android, dan track ini meminta aplikasi native |

## Diagram tambahan

### Tempat setiap bagian berjalan

```mermaid
graph LR
    subgraph Ponsel
        APP[Aplikasi Snatchdrop]
        WAL[Aplikasi dompet<br/>Seed Vault, Phantom, Solflare]
    end
    subgraph Vercel
        SITE[Situs<br/>file statis]
        API[Fungsi API<br/>Node.js 24]
    end
    APP -- HTTPS --> API
    SITE -- HTTPS --> API
    APP <-- Mobile Wallet Adapter --> WAL
    API -- key di sisi server --> CG[CoinGecko API<br/>endpoint on-chain]
    API -- hanya baca --> MAIN[Solana mainnet<br/>Seeker Genesis Token]
    API -- klaim dan bukti --> DEV[Solana devnet<br/>treasury SNATCH]
```

### Cara situs memilih bahasa

```mermaid
flowchart TD
    A[Halaman dibuka] --> B{"Ada ?lang= di tautan?"}
    B -- ya --> L[Pakai untuk kunjungan ini]
    B -- tidak --> C{Ada bahasa tersimpan dari pemilih?}
    C -- ya --> S[Pakai bahasa tersimpan]
    C -- tidak --> D[Gambar frame pertama dalam bahasa browser, atau Inggris]
    D --> E["GET /api/geo"]
    E --> F{Negara diketahui?}
    F -- tidak --> K[Tetap pakai bahasa browser]
    F -- ya --> G{Apakah bahasa browser dipakai di negara itu?}
    G -- ya --> H[Pakai bahasa browser]
    G -- tidak --> I[Pakai bahasa utama negara itu]
```

### Tombol klaim, keadaan demi keadaan

```mermaid
stateDiagram-v2
    [*] --> Siap: duel dimenangkan
    Siap --> Menyusun: Sign and claim
    Menyusun --> Dompet: klaim siap, biaya sudah dibayar treasury
    Menyusun --> Siap: ditolak, pesan ditampilkan
    Dompet --> Mendarat: pemain menandatangani
    Dompet --> Siap: pemain menutup dompet
    Mendarat --> Masuk: terkonfirmasi di devnet
    Mendarat --> Siap: gagal, pesan ditampilkan
    Masuk --> [*]
```

Label yang dilihat pemain adalah "Sign and claim", "Waiting for your wallet…", "Landing on Solana devnet…", dan "In your wallet" (atau terjemahannya dalam bahasa yang dipilih).

### Cache, dari pemain sampai CoinGecko

```mermaid
graph LR
    P[Pemain atau pengunjung] --> RQ[Aplikasi: cache React Query<br/>Hunt 5 mnt, Proof 30 dtk]
    RQ --> EDGE[Cache edge Vercel<br/>villains 5 mnt, stats 30 dtk, seeker 60 dtk]
    EDGE --> FN[Fungsi yang masih hangat<br/>cache CoinGecko di memori]
    FN --> CG[CoinGecko API]
    SITE[Situs] -. CoinGecko tidak terjangkau .-> SNAP[Snapshot tersimpan<br/>public/data/villains.json]
```

### Navigasi aplikasi

```mermaid
graph TD
    ROOT["Layout akar<br/>font, tema, provider"] --> TABS[Tab]
    TABS --> HUNT[Hunt]
    TABS --> PROOF[Proof]
    TABS --> ME[Me]
    HUNT -- ketuk koin --> DUEL["Duel<br/>/duel/[id]"]
    DUEL -- Other coins --> HUNT
    DUEL -- Sign and claim --> WAL[Aplikasi dompet]
    ME -- Connect wallet --> WAL
    PROOF -- View on Explorer --> EXP[Solana Explorer, devnet]
```

### Dari kode sumber sampai dApp Store

```mermaid
graph LR
    SRC[kode app/] --> PRE["npx expo prebuild -p android --clean<br/>+ plugin tanda tangan rilis"]
    PRE --> GRADLE["./gradlew assembleRelease"]
    GRADLE --> APK[app-release.apk<br/>ditandatangani kunci Snatchdrop]
    APK --> CHECK["apksigner verify<br/>aapt dump badging"]
    CHECK --> SITEAPK["web/public/snatchdrop.apk<br/>+ apk.json"]
    CHECK --> PORTAL[Solana dApp Store<br/>Publisher Portal]
    SITEAPK --> VERCEL[vercel deploy --prod]
```


## Catatan keputusan

Pilihan di bawah ini membentuk MVP. Setiap baris menyebut pilihan lain yang dipertimbangkan dan alasan pilihan itu kalah.

| # | Keputusan | Juga dipertimbangkan | Alasan memilih ini |
|---|---|---|---|
| 1 | Aplikasi Android native dengan Expo dan React Native | Situs mobile atau PWA | Mobile Wallet Adapter, kamera, sensor gerak, dan getaran paling baik di aplikasi native, dan Solana dApp Store memuat APK |
| 2 | Hadiah di devnet selama MVP | Langsung mainnet sejak hari pertama | Tidak ada uang sungguhan yang dipertaruhkan selama aturan diuji di depan publik. Nilai dolar di samping setiap hadiah tetap dihitung dari data live CoinGecko, jadi ekonominya tetap bisa dinilai |
| 3 | Token hadiah milik Snatchdrop sendiri (SNATCH, Token-2022) | Membagikan koin trending itu sendiri | Snatchdrop tidak boleh membeli, menyimpan, atau mempromosikan koin meme. Sponsor bisa mendanai jatah sungguhan nanti tanpa mengubah permainan |
| 4 | Treasury membayar semua biaya jaringan | Pemain membayar biayanya | Dompet baru dengan 0 SOL bisa langsung klaim pada percobaan pertama, dan tidak ada yang perlu ke faucet |
| 5 | Server menyusun klaim, dompet hanya menandatangani | Aplikasi menyusun dan mengirim transaksi | Dompet tidak pernah menyiarkan apa pun, dan server hanya mengirim transaksi yang ia susun sendiri |
| 6 | Memo publik di setiap klaim | Database klaim pribadi | Siapa pun bisa menghitung klaim dan memeriksa batas harian dari devnet tanpa harus memercayai Snatchdrop |
| 7 | Penjaga dibangun dari likuiditas, candle per jam, pemegang, dan authority | Penjaga dibangun hanya dari harga | Harga tidak banyak bercerita soal risiko. Likuiditas tipis, volatilitas tajam, pemegang yang terpusat, dan authority yang masih aktif adalah hal yang benar-benar merugikan pemegang |
| 8 | Darah tumbuh mengikuti logaritma likuiditas | Darah sebanding dengan likuiditas | Pool yang seratus kali lebih dalam harus lebih sulit, bukan mustahil. Logaritma mengubah likuiditas 100× menjadi +200 darah |
| 9 | Koin berbahaya disembunyikan, dengan alasan yang ditampilkan | Ditampilkan dengan label peringatan | Game tidak boleh menyodorkan honeypot ke pemain sama sekali, dan alasannya tetap terlihat bagi yang penasaran |
| 10 | Satu Seeker Genesis Token adalah satu pemain berhadiah penuh | Captcha, pendaftaran, atau nomor telepon | SGT sudah satu per perangkat dan soulbound. Dompet lain tetap bisa bermain sebagai tamu untuk 25% |
| 11 | Bahasa Inggris dan Indonesia ditulis tangan, 213 bahasa lain diterjemahkan mesin dan diberi tanda | Hanya bahasa Inggris | Game ini untuk pemilik Seeker di mana saja. Menandai terjemahan mesin membuatnya tetap jujur |
| 12 | Situs terbuka dalam bahasa pengunjung, dipilih dari negaranya | Hanya menu bahasa | Pengunjung tidak perlu mencari menu. Tautan `?lang=` dan pemilih bahasa selalu bisa menimpanya |
| 13 | Kamera opsional; ruangan gambar menjadi bawaan | Kamera wajib | Tidak ada yang wajib memberi akses kamera untuk bermain, dan ruangan gambar juga berjalan di emulator |
| 14 | Kunci tanda tangan rilis disimpan di luar repositori dan disambungkan oleh config plugin | Meng-commit keystore, atau mengubah `android/` dengan tangan | `expo prebuild --clean` tetap bisa diulang, dan kuncinya tidak pernah masuk version control |
| 15 | Helper Token-2022 ditulis langsung di atas `@solana/web3.js` | Meng-import `@solana/spl-token` di fungsi | Paket itu tidak bisa dimuat di dalam bundle fungsi Vercel; helper tulisan tangan menghasilkan byte yang sama |
| 16 | Snapshot penjaga tersimpan di situs | Halaman kosong saat CoinGecko tidak bisa dihubungi | Halaman depan selalu menampilkan koin sungguhan, dengan tanda jelas bahwa itu snapshot |

## Referensi API

Base URL: `https://snatchdrop.vercel.app`. Setiap rute menjawab JSON dengan `content-type: application/json; charset=utf-8`, mengizinkan origin mana pun (`access-control-allow-origin: *`), dan menjawab permintaan preflight `OPTIONS` dengan `204`. Error selalu berbentuk `{ "error": "<pesan dalam bahasa Inggris>" }`; aplikasi menampilkan pesan itu kepada pemain apa adanya.

| Metode | Path | Fungsi | Cache edge |
|---|---|---|---|
| `GET` | `/api/villains` | Koin hari ini beserta statistik penjaga, hadiah, dan hasil cek keamanan | `s-maxage=300, stale-while-revalidate=600` |
| `GET` | `/api/stats` | Treasury, mint hadiah, dan klaim terbaru, dibaca dari devnet | `s-maxage=30` |
| `GET` | `/api/seeker?wallet=<alamat>` | Cek Seeker Genesis Token di mainnet | `s-maxage=60` |
| `POST` | `/api/duel` | Membuka duel untuk sebuah dompet | `no-store` |
| `POST` | `/api/claim` | Memeriksa duel yang dimenangkan dan mengembalikan transaksi klaim untuk ditandatangani | `no-store` |
| `POST` | `/api/submit` | Mengirim klaim yang sudah ditandatangani ke devnet | `no-store` |
| `GET` | `/api/geo` | Negara pengunjung, dipakai untuk memilih bahasa awal situs | `private, no-store` |

### `GET /api/villains`

Tanpa parameter.

```bash
curl https://snatchdrop.vercel.app/api/villains
```

Jawaban `200` (satu penjaga ditampilkan; jawaban live berisi sepuluh):

```json
{
  "updatedAt": "2026-12-12T09:51:08.733Z",
  "source": "CoinGecko API (onchain: trending pools, OHLCV, token info)",
  "villains": [
    {
      "id": "A6KHMiFzn9AM7VKBtVP4fZNY9bCo2jP63R9dphaW1vrq",
      "token": {
        "address": "NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump",
        "symbol": "Punch",
        "name": "パンチ",
        "image": "https://coin-images.coingecko.com/coins/images/102171922/large/resized-custom_%281%29.jpg?1770780738"
      },
      "pool": { "name": "Punch / SOL", "liquidityUsd": 337581, "volume24hUsd": 8431255 },
      "priceUsd": 0.002408546388084449,
      "change24h": -60.611,
      "hidden": false,
      "reasons": [],
      "stats": {
        "attackMs": 1677,
        "hp": 253,
        "minions": 1,
        "dump": false,
        "sellRatio": 0.72,
        "freeze": false,
        "mint": false,
        "newPool": false,
        "ageHours": 7441,
        "sigmaPct": 10.8,
        "top10": 17.2454,
        "gtScore": 89
      },
      "prize": { "dailyUsd": 1687.91, "perCatchUsd": 16.88, "guestPerCatchUsd": 4.22 },
      "archetype": "warden"
    }
  ],
  "attribution": "On-chain data provided by GeckoTerminal",
  "attributionUrl": "https://www.geckoterminal.com"
}
```

| Kolom | Arti |
|---|---|
| `id` | Alamat pool di Solana; rute duel memakainya |
| `token.address` | Mint token dasar; juga bagian terakhir memo klaim |
| `token.image` | URL logo CoinGecko, atau `null` |
| `pool.liquidityUsd` | `reserve_in_usd`, dibulatkan |
| `pool.volume24hUsd` | `volume_usd.h24`, dibulatkan |
| `priceUsd`, `change24h` | Harga token dasar dalam USD dan perubahan 24 jamnya dalam persen |
| `hidden`, `reasons` | Hasil filter keamanan dan alasannya bila disembunyikan |
| `stats.attackMs` | Jeda antarserangan penjaga, dalam milidetik |
| `stats.hp` | Darah penjaga |
| `stats.minions` | Jumlah pembantu, masing-masing 40 HP |
| `stats.dump`, `stats.sellRatio` | Mode dump dan rasio jual-per-beli 24 jam di baliknya |
| `stats.freeze`, `stats.mint` | Apakah freeze authority dan mint authority masih ada |
| `stats.newPool`, `stats.ageHours` | Pool berumur di bawah 24 jam, dan umurnya |
| `stats.sigmaPct` | Volatilitas per jam dalam persen, `null` bila candle tidak tersedia |
| `stats.top10` | Persen suplai yang dipegang 10 pemegang teratas, atau `null` |
| `stats.gtScore` | Skor GeckoTerminal 0 sampai 100, atau `null` |
| `prize.dailyUsd` | Besar seluruh jatah koin itu hari ini, dalam USD |
| `prize.perCatchUsd` | Hadiah untuk pemain Seeker, dalam USD (dibayar dalam SNATCH dengan angka yang sama) |
| `prize.guestPerCatchUsd` | Hadiah untuk tamu, 25% dari angka di atas |
| `archetype` | `warden`, `jitter`, `hoarder`, `dumper`, `frostbite`, `printer`, atau `fresh` (ditampilkan sebagai Wet Paint) |

Error: `502` dengan pesan seperti `{ "error": "CoinGecko 429 on /onchain/networks/solana/trending_pools" }` bila CoinGecko tidak bisa dibaca. Situs lalu memakai snapshot yang tersimpan.

### `GET /api/stats`

Tanpa parameter.

```bash
curl https://snatchdrop.vercel.app/api/stats
```

Jawaban `200`, sebagaimana disajikan pada 12 Desember 2026:

```json
{
  "cluster": "devnet",
  "treasury": "kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c",
  "prizeMint": "9JX6P83g4JdZPmytZoQynhjMX1xEAS4RVyAfWAQGpkAj",
  "treasuryPrizeBalance": "9999994.14",
  "treasurySol": 2.997073125,
  "claimsCounted": 1,
  "latest": [
    {
      "signature": "5wcBtEkCqBZEV1cLChmss3XcKEbQyYhjYGEFwHTDR33x4R9MwBJhJLLbXE6ZwUxyhkyT7eVYMuNs3A7eMzZ4UUCV",
      "time": 1796994166,
      "memo": "snatchdrop|v1|2026-12-11|NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump"
    }
  ]
}
```

| Kolom | Arti |
|---|---|
| `treasuryPrizeBalance` | SNATCH yang tersisa di akun token treasury, sebagai string desimal |
| `treasurySol` | SOL yang tersisa untuk membayar biaya klaim |
| `claimsCounted` | Transaksi klaim yang sukses di antara 200 tanda tangan terakhir akun SNATCH treasury |
| `latest` | Paling banyak delapan klaim terbaru: tanda tangan, waktu blok (detik Unix), dan memo |

Error: `502` bila devnet tidak bisa dibaca.

### `GET /api/seeker`

| Parameter query | Wajib | Arti |
|---|---|---|
| `wallet` | ya | Alamat Solana (base58). `address` juga diterima sebagai alias |

```bash
curl "https://snatchdrop.vercel.app/api/seeker?wallet=kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c"
```

Jawaban `200` untuk dompet tanpa Genesis Token:

```json
{ "wallet": "kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c", "seeker": false }
```

Jawaban `200` untuk dompet yang memegangnya berbentuk seperti ini:

```json
{ "wallet": "<alamat>", "seeker": true, "memberNumber": "<nomor anggota sebagai string>", "mint": "<mint Genesis Token>" }
```

Error: `400 { "error": "Wallet address is not valid" }`, `502` bila mainnet tidak bisa dibaca.

### `POST /api/duel`, `POST /api/claim`, dan `POST /api/submit`

Tiga route ini menjalankan bagian permainan yang membayar: membuka duel untuk sebuah dompet, mengubah duel yang dimenangkan menjadi transaksi klaim, dan mengirim klaim yang sudah ditandatangani ke devnet. Hanya aplikasi Snatchdrop dan situsnya yang memanggil route ini, selalu dengan dompet terhubung, dan server memeriksa setiap permintaan sebelum menandatangani atau mengirim apa pun. Isi permintaannya bersifat internal bagi klien dan bisa berubah antarversi; `app/src/snatch/api.ts` adalah rujukannya bagi yang mengerjakan proyek ini.

| Route | Dipanggil saat | Hasil bila berhasil |
|---|---|---|
| `POST /api/duel` | Pemain mengetuk **Start the fight** dengan dompet terhubung | Duel untuk dompet itu, penjaga sebagaimana adanya saat itu, tingkat hadiah (Seeker atau tamu), dan berapa tangkapan koin ini yang sudah diklaim hari ini |
| `POST /api/claim` | Pemain mengetuk **Sign and claim** setelah menang | Transaksi base64 yang sudah membawa tanda tangan treasury sebagai pembayar biaya, hadiah dalam SNATCH, simbol koin yang ditangkap, dan tinggi blok batas berlakunya transaksi (sekitar satu menit) |
| `POST /api/submit` | Dompet sudah menandatangani | `{ "signature": "<tanda tangan transaksi>", "explorer": "https://explorer.solana.com/tx/<signature>?cluster=devnet" }` |

Galat berupa kalimat biasa (dalam bahasa Inggris), dan aplikasi menampilkannya kepada pemain apa adanya. Inilah yang bisa ditemui pemain:

| Status | Arti | Contoh pesan |
|---|---|---|
| `400` | Permintaan tidak sah, atau duel tidak dimenangkan | `Wallet address is not valid` |
| `403` | Koin disembunyikan filter keamanan | `Coin hidden: <reasons>` |
| `404` | Koin sudah tidak trending | `This coin is no longer guarded. Pull to refresh.` |
| `405` | Metode HTTP salah | `POST only` |
| `409` | Dompet ini sudah menangkap koin ini hari ini | `You already took today's <symbol> drop. A new one opens at 00:00 UTC.` |
| `409` | Jatah harian koin sudah habis | `Today's <symbol> drop is fully claimed.` |
| `410` | Duel dimulai terlalu lama sebelumnya | `Duel ticket expired. Start a new duel.` |
| `502` | Devnet tidak bisa dihubungi atau menolak transaksi | `Claim failed on chain` |

### `GET /api/geo`

Tanpa parameter. Mengembalikan kode negara dua huruf yang diturunkan Vercel dari alamat IP permintaan, atau `null` bila tidak diketahui (misalnya di mesin lokal).

```json
{ "country": "US" }
```

Alamat IP-nya sendiri tidak pernah dikembalikan atau disimpan. Jawabannya ditandai `private, no-store` sehingga tidak pernah di-cache untuk pengunjung lain.

## Tipe data

Aplikasi (`app/src/snatch/types.ts`), situs (`web/src/lib/types.ts`), dan API memakai bentuk data yang sama.

```ts
type Arch = 'warden' | 'jitter' | 'hoarder' | 'dumper' | 'frostbite' | 'printer' | 'fresh'

type Villain = {
  id: string                                   // alamat pool
  token: { address: string; symbol: string; name: string; image: string | null }
  pool: { name: string; liquidityUsd: number; volume24hUsd: number }
  priceUsd: number
  change24h: number
  hidden: boolean
  reasons: string[]
  stats: {
    attackMs: number; hp: number; minions: number
    dump: boolean; sellRatio: number
    freeze: boolean; mint: boolean
    newPool: boolean; ageHours: number
    sigmaPct: number | null; top10: number | null; gtScore: number | null
  }
  prize: { dailyUsd: number; perCatchUsd: number; guestPerCatchUsd: number }
  archetype: Arch
}

type VillainsResponse = { updatedAt: string; source: string; villains: Villain[]; snapshot?: boolean }

type Stats = {
  cluster: string; treasury: string; prizeMint: string
  treasuryPrizeBalance: string; treasurySol: number; claimsCounted: number
  latest: { signature: string; time: number | null; memo: string }[]
}

type SeekerResult = { wallet: string; seeker: boolean; memberNumber?: string | number | null; mint?: string }

type ClaimBuilt = { tx: string; amount: string; amountUi: number; symbol: string; coin: string; lastValidBlockHeight: number }
```

Bentuk data duel yang dipertukarkan aplikasi dengan `/api/duel` dan `/api/claim` ada di berkas yang sama dan bersifat internal bagi klien.

`snapshot: true` hanya muncul saat situs menampilkan snapshot tersimpan, bukan data live.

## Memanggil API publik dari kode sendiri

Empat route hanya-baca (`/api/villains`, `/api/stats`, `/api/seeker`, `/api/geo`) tidak butuh key dan menerima permintaan dari origin mana pun, jadi halaman browser, skrip, atau aplikasi lain bisa memanggilnya. Penjaga berubah paling cepat setiap lima menit, jadi polling lebih cepat dari itu hanya mengembalikan jawaban yang sama dari cache edge.

Kalau data penjaga ditampilkan di tempat lain, sertakan atribusi yang ikut di dalamnya: "On-chain data provided by GeckoTerminal", dengan tautan ke [geckoterminal.com](https://www.geckoterminal.com).

### curl dan jq

```bash
# Penjaga yang bisa dimainkan hari ini: simbol, darah, dan hadiah Seeker
curl -s https://snatchdrop.vercel.app/api/villains \
  | jq '.villains[] | select(.hidden == false) | {symbol: .token.symbol, hp: .stats.hp, prize: .prize.perCatchUsd}'

# Koin yang ditahan filter keamanan, beserta alasannya
curl -s https://snatchdrop.vercel.app/api/villains \
  | jq '.villains[] | select(.hidden) | {symbol: .token.symbol, reasons}'

# Sisa isi treasury dan jumlah klaim yang masuk
curl -s https://snatchdrop.vercel.app/api/stats | jq '{left: .treasuryPrizeBalance, claims: .claimsCounted}'

# Apakah dompet ini Seeker?
curl -s "https://snatchdrop.vercel.app/api/seeker?wallet=kRn6dbZHuTpAGRqDZdF8wJL6sqfMJ4gR9tgS4DJnC8c"

# Negara apa yang dilihat Vercel untuk permintaan ini?
curl -s https://snatchdrop.vercel.app/api/geo
```

### JavaScript (browser atau Node.js 18 ke atas)

```js
const base = 'https://snatchdrop.vercel.app'

const { villains, attribution, updatedAt } = await fetch(`${base}/api/villains`).then((r) => r.json())
console.log(`Penjaga dari ${updatedAt}. ${attribution}.`)

for (const v of villains.filter((v) => !v.hidden)) {
  const every = (v.stats.attackMs / 1000).toFixed(1)
  console.log(`${v.token.symbol.padEnd(10)} ${String(v.stats.hp).padStart(3)} HP, menyerang tiap ${every} dtk, $${v.prize.perCatchUsd} per tangkapan`)
}
```

### Python 3 (hanya pustaka standar)

```python
import json
import urllib.request

BASE = "https://snatchdrop.vercel.app"

with urllib.request.urlopen(f"{BASE}/api/stats") as r:
    stats = json.load(r)

print(stats["claimsCounted"], "klaim,", stats["treasuryPrizeBalance"], "SNATCH tersisa di treasury")
for claim in stats["latest"]:
    print(claim["memo"], f"https://explorer.solana.com/tx/{claim['signature']}?cluster=devnet")
```

### Jawaban yang bisa diharapkan

| Keadaan | Yang diterima |
|---|---|
| Semua berjalan | `200` dan JSON seperti di [Referensi API](#referensi-api) |
| CoinGecko lambat atau kena batas permintaan | `/api/villains` menjawab `502` dengan pesan biasa; situs memakai snapshot tersimpan |
| Devnet lambat | `/api/stats` menjawab `502`; coba lagi beberapa detik kemudian |
| Alamat dompet yang bukan base58 | `/api/seeker` menjawab `400 { "error": "Wallet address is not valid" }` |
| Dijalankan lokal dengan `scripts/dev-api.mjs` | `/api/geo` menjawab `{ "country": null }`, karena di mesin lokal tidak ada header geo |

## Teknologi

### Aplikasi Android

| Lapisan | Pustaka | Versi |
|---|---|---|
| Framework | Expo SDK | 58 |
| Runtime | React Native | 0.88.0 |
| UI | React | 19.3.0 |
| Navigasi | expo-router (tab + rute stack untuk duel) | 58 |
| Dompet | `@wallet-ui/react-native-kit` (Mobile Wallet Adapter) | 4.4.1 |
| Solana | `@solana/kit` | 8.5 |
| Seeker | `@solana-mobile/skr-genesis-token` | 1.0.1 |
| Kamera | expo-camera | 58 |
| Gerak | expo-sensors (akselerometer) | 58 |
| Haptic | expo-haptics | 58 |
| Pengambilan data | `@tanstack/react-query` | 5 |
| Penyimpanan | `react-native-mmkv` | 4.3 |
| Ikon | Ionicons lewat `@expo/vector-icons` | 15 |
| Font | Archivo 700 (potongan statis `Archivo-Display-Bold.ttf`), IBM Plex Mono (TTF dibundel) | |
| Bahasa | TypeScript | 6.0 |

### Situs

| Lapisan | Pustaka | Versi |
|---|---|---|
| Build | Vite | 8 |
| UI | React | 19.3 |
| Bahasa | TypeScript | 7.0 |
| Lint | oxlint | 1.94 |
| Gaya | CSS tulisan tangan dengan custom property untuk tema terang dan gelap | |
| Dompet | Wallet Standard (`@wallet-standard/app`) dan adapter untuk Phantom, Solflare, Coinbase Wallet, Trust, dan Ledger | |
| Kode QR | `uqr` | 0.1 |
| Font | Archivo (variable), IBM Plex Mono lewat Fontsource | |

### API

| Lapisan | Pustaka | Versi |
|---|---|---|
| Runtime | Vercel Functions di Node.js | 24.x |
| Solana (klaim devnet) | `@solana/web3.js` | 1.99 |
| Solana (baca mainnet) | `@solana/kit` | 8.6 |
| Seeker | `@solana-mobile/skr-genesis-token` | 1.0.1 |
| Data pasar | CoinGecko API, paket Analyst, `pro-api.coingecko.com` | v3 |

## Dependensi

Versi di bawah adalah rentang di setiap `package.json`; versi persisnya dikunci di `package-lock.json`.

### Situs dan API (`web/package.json`)

| Paket | Versi | Dipakai Snatchdrop untuk | Lokasi |
|---|---|---|---|
| `react`, `react-dom` | ^19.3.1 | Antarmuka situs | `web/src/` |
| `@fontsource-variable/archivo` | ^5.3.1 | Font variabel Archivo, disajikan dari situs sendiri (tanpa CDN font) | `web/src/styles.css` |
| `@fontsource/ibm-plex-mono` | ^5.3.2 | IBM Plex Mono untuk alamat, memo, dan angka | `web/src/styles.css` |
| `@wallet-standard/app` | ^1.1.1 | Menemukan dompet Wallet Standard di browser untuk cek Seeker | `web/src/lib/wallets.ts` |
| `uqr` | ^0.1.3 | Kode QR di samping tombol unduh APK | `web/src/components/Closing.tsx` |
| `@solana/web3.js` | ^1.99.0 | Membaca devnet, transaksi klaim, dan helper Token-2022 | `web/api/_lib/solana.js` |
| `@solana/kit` | ^8.6.0 | Klien RPC mainnet untuk cek Seeker | `web/api/seeker.js` |
| `@solana-mobile/skr-genesis-token` | ^1.0.1 | Menemukan Seeker Genesis Token sebuah dompet beserta nomor anggotanya | `web/api/seeker.js` |
| `@solana/spl-token`, `@solana/spl-token-metadata` | ^0.4.15, ^0.1.6 | Membuat mint SNATCH beserta nama dan simbol on-chain-nya, sekali saja | `web/scripts/devnet-setup.mjs` |
| `@solana/wallet-adapter-phantom`, `-solflare`, `-coinbase`, `-ledger`, `-trust` | ^0.9.30, ^0.6.34, ^0.1.24, ^0.9.30, ^0.1.18 | Sumber logo resmi dompet yang tampil di situs | `web/scripts/wallet-icons.mjs` |
| `tweetnacl`, `bs58` | ^1.0.3, ^6.0.0 | Tidak di-import kode saat ini; masuk daftar untuk dihapus | |

| Paket dev | Versi | Kegunaan |
|---|---|---|
| `vite` | ^8.4.0 | Server pengembangan dan build produksi |
| `@vitejs/plugin-react` | ^6.3.0 | Dukungan React di Vite |
| `typescript` | ~7.0.2 | Pemeriksaan tipe (`tsc -b` berjalan sebelum setiap build) |
| `oxlint` | ^1.94.0 | Linting (`npm run lint`) |
| `@vercel/node` | ^39.0.1 | Tipe untuk fungsi serverless |
| `@types/node`, `@types/react`, `@types/react-dom` | ^26.6.6, ^19.3.0, ^19.3.0 | Definisi tipe |

`engines.node` bernilai `24.x`. Entri `overrides` mengunci `rpc-websockets > uuid` ke `8.3.2` (lihat [Men-deploy situs dan API](#men-deploy-situs-dan-api)).

### Aplikasi Android (`app/package.json`)

| Paket | Versi | Dipakai Snatchdrop untuk | Lokasi |
|---|---|---|---|
| `expo` | ~58.0.20 | Runtime Expo SDK 58, config plugin, dan alat build | seluruh aplikasi |
| `react-native` | 0.88.0 | UI native di New Architecture | seluruh aplikasi |
| `react`, `react-dom` | 19.3.0 | React | seluruh aplikasi |
| `expo-router` | ~58.0.27 | Navigasi berbasis file: tiga tab dan route duel | `app/src/app/` |
| `@wallet-ui/react-native-kit` | ^4.4.1 | Mobile Wallet Adapter: `MobileWalletProvider`, `useMobileWallet` (hubungkan dan tanda tangan) | `app/src/snatch/providers.tsx`, `screens/duel.tsx`, `screens/me.tsx` |
| `@solana/kit` | ^8.5.0 | Men-decode klaim sebelum ditandatangani dompet dan meng-encode-nya sesudahnya | `app/src/snatch/screens/duel.tsx` |
| `@tanstack/react-query` | ^5.100.14 | Mengambil dan menyimpan sementara data penjaga, bukti, dan hasil cek Seeker | `providers.tsx`, `screens/hunt.tsx`, `screens/duel.tsx`, `screens/me.tsx` |
| `react-native-mmkv`, `react-native-nitro-modules` | ^4.3.1, ^0.36.5 | Penyimpanan sinkron di perangkat untuk pengaturan dan penghitung tangkapan | `app/src/snatch/storage.ts` |
| `expo-camera` | ~58.0.14 | Ruangan kamera live di belakang koin | `screens/hunt.tsx` |
| `expo-sensors` | ~58.0.5 | Akselerometer, dibaca setiap 80 ms, untuk melihat sekeliling ruangan | `screens/hunt.tsx` |
| `expo-haptics` | ~58.0.8 | Getaran saat memukul, diserang, menghindar, dan menang | `screens/duel.tsx` |
| `expo-font` | ~58.0.10 | Memuat Archivo dan IBM Plex Mono | `app/src/app/_layout.tsx` |
| `expo-splash-screen` | ~58.0.11 | Layar pembuka di kedua tema | `_layout.tsx`, `app.json` |
| `expo-status-bar` | ~58.0.4 | Warna status bar per tema | `providers.tsx` |
| `react-native-gesture-handler` | ~3.3.0 | Akar penanganan sentuhan | `providers.tsx` |
| `react-native-safe-area-context` | ~5.10.1 | Tata letak di sekitar status bar, notch, dan bar navigasi | `providers.tsx`, `screens/hunt.tsx`, `screens/duel.tsx` |
| `@expo/vector-icons` | ^15.0.2 | Ionicons di bar tab, Hunt, dan Duel | `(tabs)/_layout.tsx`, `screens/hunt.tsx`, `screens/duel.tsx` |
| `react-native-quick-crypto` | ^1.1.6 | Polyfill kripto native yang dibutuhkan pustaka Solana | `app/polyfill.js` |
| `react-native-screens`, `expo-constants`, `expo-linking`, `@expo/metro-runtime`, `expo-system-ui` | | Dibutuhkan Expo Router dan runtime Expo | tidak langsung |
| `react-native-reanimated`, `react-native-worklets`, `react-native-svg` | 4.7.1, 0.13.0, 15.16.0 | Pasangan native untuk pustaka UI bawaan template | tidak langsung |
| `uniwind`, `tailwindcss` | ^1.7.0, ~4.1.16 | Alur styling bawaan template Solana Mobile Expo (`metro.config.js`) | `metro.config.js` |
| `expo-dev-client` | ~58.0.16 | Hanya untuk build pengembangan | pengembangan |

| Paket dev | Versi | Kegunaan |
|---|---|---|
| `typescript` | ~6.0.3 | `npx tsc --noEmit` |
| `eslint`, `eslint-config-expo` | ^9.25.0, ~58.0.4 | Linting |
| `prettier` | ^3.9.6 | Format kode |
| `@types/react` | ~19.3.0 | Definisi tipe |

Paket berikut juga terpasang tetapi tidak di-import oleh kode Snatchdrop sendiri, karena ikut dari template Solana Mobile Expo: `heroui-native`, `tailwind-merge`, `tailwind-variants`, `nanostores`, `@nanostores/react`, `@solana-mobile/skr-domain`, `@solana-program/memo`, `@solana/kit-plugin-rpc`, dan `react-native-quick-base64`. Semuanya masuk daftar untuk dihapus di rilis berikutnya, setelah dipastikan tidak ada yang menjadi pasangan native wajib.

## Struktur repositori

```
snatchdrop/
├── .env.example                     Environment variable yang dibutuhkan API (tanpa nilai)
├── README.md                        File ini
├── app/                             Aplikasi Android (Expo, React Native)
│   ├── app.json                     Nama, paket app.snatchdrop, izin, plugin, ikon, splash
│   ├── plugins/
│   │   └── with-release-signing.js  Menandatangani build rilis dengan keystore di luar repositori
│   ├── assets/
│   │   ├── art/                     Potret penjaga dan logo, dirender ke PNG
│   │   ├── fonts/                   Archivo 700, IBM Plex Mono Regular dan SemiBold
│   │   └── images/                  Ikon aplikasi, ikon adaptif, splash, gambar ruangan
│   ├── scripts/
│   │   ├── languages.mjs            Menyalin daftar bahasa dari situs
│   │   └── translate-app.mjs        Menerjemahkan teks aplikasi ke 213 bahasa dengan mesin
│   └── src/
│       ├── app/                     Rute expo-router
│       │   ├── _layout.tsx          Font, provider, stack utama
│       │   ├── (tabs)/_layout.tsx   Tab Hunt, Proof, dan Me
│       │   ├── (tabs)/index.tsx     Hunt
│       │   ├── (tabs)/proof.tsx     Proof
│       │   ├── (tabs)/me.tsx        Me
│       │   └── duel/[id].tsx        Duel untuk satu koin
│       └── snatch/
│           ├── api.ts               Panggilan bertipe ke API Snatchdrop
│           ├── config.ts            URL situs, cluster, tautan explorer, versi
│           ├── duel.ts              Aturan duel sebagai fungsi murni
│           ├── i18n.tsx             Provider bahasa, deteksi bahasa perangkat, formatter
│           ├── providers.tsx        Gesture, safe area, React Query, tema, bahasa, Mobile Wallet Adapter
│           ├── storage.ts           Pembungkus MMKV (bahasa, tema, ruangan atau kamera, tangkapan)
│           ├── theme.tsx            Palet terang dan gelap
│           ├── types.ts             Bentuk data bersama
│           ├── ui.tsx               Gaya teks, tombol, kartu, bar, chip, helper
│           ├── screens/             hunt.tsx, duel.tsx, proof.tsx, me.tsx
│           └── strings/             en.ts, id.ts (tulisan tangan), machine.json (213 bahasa), languages.json
├── web/                             Situs dan API (satu proyek Vercel)
│   ├── api/                         Fungsi serverless
│   │   ├── villains.js              GET penjaga hari ini
│   │   ├── stats.js                 GET bukti on-chain
│   │   ├── seeker.js                GET cek Seeker Genesis Token
│   │   ├── duel.js                  POST mulai duel
│   │   ├── claim.js                 POST susun klaim
│   │   ├── submit.js                POST kirim klaim
│   │   ├── geo.js                   GET negara pengunjung untuk bahasa
│   │   └── _lib/
│   │       ├── cg.js                Klien CoinGecko dengan cache di memori
│   │       ├── villain.js           Data pasar menjadi statistik penjaga
│   │       ├── solana.js            Treasury devnet, transaksi klaim, pembacaan memo
│   │       ├── ticket.js            Sesi duel yang ditandatangani server
│   │       └── http.js              Jawaban JSON, CORS, parsing body
│   ├── public/
│   │   ├── art/                     Potret penjaga (SVG)
│   │   ├── wallets/                 Logo dompet
│   │   ├── locales/                 213 file bahasa hasil terjemahan mesin
│   │   ├── data/villains.json       Snapshot tersimpan bila CoinGecko tidak bisa dihubungi
│   │   ├── media/                   Video walkthrough, poster, teks terjemahan, gambar sosial
│   │   ├── privacy.html, terms.html Halaman legal
│   │   └── snatchdrop.apk, apk.json Build Android dan metadatanya
│   ├── scripts/
│   │   ├── dev-api.mjs              Menjalankan handler API secara lokal di port 8787
│   │   ├── api-test.mjs             Uji end-to-end handler terhadap CoinGecko dan devnet
│   │   ├── devnet-setup.mjs         Pembuatan treasury dan mint SNATCH, sekali saja
│   │   ├── snapshot.mjs             Menyimpan penjaga hari ini ke public/data/villains.json
│   │   ├── translate.mjs            Menerjemahkan teks situs dengan mesin
│   │   └── wallet-icons.mjs         Mengunduh logo resmi dompet
│   ├── src/
│   │   ├── App.tsx                  Urutan halaman
│   │   ├── components/              Header, Hero, Ticker, Problem, How, Villains, Rules, SeekerCheck, Proof, Closing, LangPicker, ThemeToggle, WalletModal, Room, Safe, icons
│   │   ├── i18n/                    en.ts, id.ts, languages.ts, geo.ts, index.tsx
│   │   ├── lib/                     api.ts, duel.ts, format.ts, types.ts, wallets.ts, useReveal.ts, art.ts
│   │   └── styles.css               Seluruh sistem desain
│   └── vercel.json                  Header keamanan, unduhan APK, dan cache file bahasa
├── design/art/                      SVG sumber untuk penjaga dan logo
└── docs/screens/                    Tangkapan layar yang dipakai README ini
```

## Menjalankan secara lokal

### Prasyarat

| Alat | Versi yang dipakai | Dibutuhkan untuk |
|---|---|---|
| Node.js | 24 | Situs, API, perkakas aplikasi |
| npm | 11 | Memasang paket |
| Java (JDK) | 21 (JBR bawaan Android Studio bisa dipakai) | Build Android |
| Android SDK | Platform 37 (compile), build-tools 37.0.0, NDK 27.1.12297006 | Build Android |
| Emulator atau ponsel Android | Android 7.0 (API level 24) atau lebih baru; aplikasi menargetkan API level 36 | Menjalankan aplikasi |
| Kunci CoinGecko API | Paket Analyst atau lebih tinggi | `/api/villains` dan `/api/duel` |
| Dompet devnet yang berisi SOL | Sekitar 0,1 SOL sudah lebih dari cukup | Membuat treasury dan mint SNATCH, sekali saja |

### 1. Ambil kodenya

Unduh atau clone repositori ini, lalu buka terminal di folder utamanya (`snatchdrop/`).

### 2. Atur API

```bash
cd web
npm ci
cp ../.env.example .env.local
```

Isi `COINGECKO_API_KEY` dan `TICKET_SECRET` (string acak yang panjang, misalnya dari `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).

### 3. Buat treasury devnet dan mint SNATCH (sekali saja)

```bash
node scripts/devnet-setup.mjs
```

Skrip ini membuat keypair treasury, mengisinya dari dompet devnet yang sudah ada (tidak pernah meminta faucet), membuat mint Token-2022 SNATCH dengan metadata on-chain, mencetak 10.000.000 SNATCH ke treasury, dan menulis `TREASURY_SECRET` serta `PRIZE_MINT` ke `web/.env.local`. Skrip mencetak alamat dan tanda tangan transaksi, tidak pernah mencetak rahasia.

### 4. Jalankan API dan situs

```bash
# terminal 1, di web/
node scripts/dev-api.mjs       # API di http://localhost:8787

# terminal 2, di web/
npm run dev                    # situs di http://localhost:5173, /api diteruskan ke :8787
```

Cek API:

```bash
curl http://localhost:8787/api/villains
curl http://localhost:8787/api/stats
```

### 5. Jalankan aplikasi Android

```bash
cd app
npm ci
npx expo prebuild -p android
npx expo run:android           # membangun aplikasi debug dan memasangnya di emulator atau ponsel yang berjalan
```

Secara bawaan aplikasi berbicara dengan API produksi di `https://snatchdrop.vercel.app` (`app/src/snatch/config.ts`). Untuk memakai API lokal dari emulator, ubah `SITE` menjadi `http://10.0.2.2:5173` selama pengembangan.

### 6. Coba alur dompet di emulator

1. Bangun dan pasang Fake Wallet milik Solana Mobile dari repositori [mobile-wallet-adapter](https://github.com/solana-mobile/mobile-wallet-adapter) (`android/fakewallet`), atau pasang Phantom atau Solflare dari Play Store di dalam emulator.
2. Buka Snatchdrop, masuk ke **Me**, ketuk **Connect wallet**, setujui.
3. Menangkan duel lalu ketuk **Sign and claim**; setujui di dompet; klaimnya muncul di **Proof**.

## Environment variable

Semuanya hanya di sisi server. Tidak ada yang dipakai aplikasi atau dibundel ke situs.

| Variabel | Wajib | Dipakai oleh | Arti |
|---|---|---|---|
| `COINGECKO_API_KEY` | ya | `/api/villains`, `/api/duel` | Kunci CoinGecko API, dikirim sebagai `x-cg-pro-api-key` |
| `TREASURY_SECRET` | ya | `/api/stats`, `/api/duel`, `/api/claim`, `/api/submit` | Keypair treasury devnet sebagai array byte JSON. Membayar biaya dan mengirim hadiah |
| `PRIZE_MINT` | ya | sama seperti di atas | Alamat mint SNATCH di devnet |
| `TICKET_SECRET` | ya | `/api/duel`, `/api/claim` | String acak untuk menandatangani tiket duel |
| `DEVNET_RPC` | tidak | rute devnet | URL RPC devnet. Bawaan `https://api.devnet.solana.com` |
| `MAINNET_RPC` | tidak | `/api/seeker`, `/api/duel` | URL RPC mainnet untuk cek Genesis Token. Bawaan `https://api.mainnet-beta.solana.com` |

`.env.example` di folder utama repositori mencantumkan semuanya dengan nilai kosong. Nilai sebenarnya ada di `web/.env.local` pada mesin developer (diabaikan git) dan di pengaturan proyek Vercel untuk produksi.

## Referensi skrip

| Skrip | Dijalankan dari | Fungsinya | Butuh |
|---|---|---|---|
| `scripts/dev-api.mjs` | `web/` | Menyajikan setiap handler `api/<nama>.js` di `http://localhost:8787` seperti Vercel, dengan env dari `.env.local` | `.env.local` |
| `scripts/api-test.mjs` | `web/` | Uji ujung ke ujung untuk handler: membaca penjaga, memulai duel untuk dompet uji baru, menyusun klaim, menandatanganinya sebagai pemain, mengirimnya, lalu mencetak tanda tangan transaksinya | `.env.local` dengan treasury yang berisi dana |
| `scripts/devnet-setup.mjs` | `web/` | Penyiapan sekali jalan: keypair treasury, dana dari dompet devnet yang sudah ada (tanpa faucet), mint SNATCH Token-2022 dengan metadata, 10.000.000 SNATCH dicetak ke treasury; menulis `TREASURY_SECRET` dan `PRIZE_MINT` ke `.env.local` | Dompet devnet yang sudah berisi SOL |
| `scripts/snapshot.mjs` | `web/` | Menyimpan penjaga saat ini ke `public/data/villains.json` sebagai cadangan offline situs (hanya data pasar) | `COINGECKO_API_KEY` |
| `scripts/translate.mjs` | `web/` | Menerjemahkan teks situs dengan mesin. `--all` mengulang semuanya, `<kode> <kode>` mengulang bahasa terpilih, tanpa argumen mengisi kunci yang belum ada | Internet |
| `scripts/wallet-icons.mjs` | `web/` | Mengunduh logo resmi dompet ke `public/wallets/` | Internet |
| `scripts/languages.mjs` | `app/` | Menyalin daftar bahasa dari situs ke `src/snatch/strings/languages.json` | |
| `scripts/translate-app.mjs` | `app/` | Menerjemahkan teks aplikasi dengan mesin ke `src/snatch/strings/machine.json` | Internet |
| `npm run build` | `web/` | Pemeriksaan tipe dan build produksi situs | |
| `npm run lint` | `web/` | oxlint | |
| `npx tsc --noEmit` | `app/` | Pemeriksaan tipe aplikasi | |
| `npx expo run:android` | `app/` | Build debug yang dipasang ke perangkat atau emulator | Android SDK |
| `./gradlew assembleRelease` | `app/android/` | APK rilis | Android SDK, file tanda tangan |

## Kunci penyimpanan aplikasi

Aplikasi menyimpan beberapa nilai di perangkat dengan MMKV (instance `snatchdrop`). Tidak ada yang dikirim ke mana pun.

| Kunci | Nilai | Diisi oleh |
|---|---|---|
| `lang` | Kode bahasa seperti `en`, `id`, `ar` | Pemilih bahasa di Me |
| `theme` | `system`, `light`, atau `dark` | Sakelar tema di Me |
| `arena` | `room` atau `camera` | Sakelar Camera / Room di Hunt |
| `caught` | Jumlah klaim yang masuk dari ponsel ini | Klaim yang terkonfirmasi |

## Membangun APK rilis

APK rilis ditandatangani dengan kunci yang tidak pernah masuk ke repositori. Config plugin Expo `app/plugins/with-release-signing.js` menambahkan konfigurasi tanda tangan ke `android/app/build.gradle` setiap kali `expo prebuild` dijalankan. Plugin membaca file `keystore.properties` dari `$SNATCHDROP_SIGNING`, atau dari `~/.snatchdrop-release/keystore.properties`. Bila keduanya tidak ada, build rilis memakai kunci debug agar siapa pun tetap bisa membangun proyek ini.

### 1. Buat kunci tanda tangan (sekali saja)

```bash
mkdir -p ~/.snatchdrop-release
keytool -genkeypair -v \
  -keystore ~/.snatchdrop-release/snatchdrop-release.jks \
  -alias snatchdrop -keyalg RSA -keysize 4096 -validity 10000
```

Lalu tulis `~/.snatchdrop-release/keystore.properties`:

```properties
storeFile=/absolute/path/to/.snatchdrop-release/snatchdrop-release.jks
keyAlias=snatchdrop
storePassword=...
keyPassword=...
```

Cadangkan keystore dan file ini, dan jaga kerahasiaannya. Solana dApp Store mengenali aplikasi dari nama paket dan kunci tanda tangannya; setiap pembaruan di masa depan harus ditandatangani dengan kunci yang sama.

### 2. Build

```bash
cd app
npx expo prebuild -p android --clean
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a,x86_64
```

Di Windows, lakukan build dari folder nyata yang pendek, misalnya `E:\sd\app`: salin `app/` ke sana tanpa `node_modules` dan `android`, lalu jalankan `npm ci`, `npx expo prebuild -p android --clean`, dan Gradle di salinan itu. Path build pustaka native bisa melewati batas 260 karakter Windows bila proyek ada di folder yang dalam. Drive `subst` atau junction tidak membantu: Node mengembalikannya ke path panjang, lalu task codegen Gradle gagal dengan "this and base files have different roots".

`arm64-v8a` mencakup Seeker dan ponsel modern; `x86_64` membuat APK yang sama bisa berjalan di emulator Android standar. APK ditulis ke `app/android/app/build/outputs/apk/release/app-release.apk`.

### 3. Verifikasi

```bash
$ANDROID_HOME/build-tools/<version>/apksigner verify --print-certs app/android/app/build/outputs/apk/release/app-release.apk
$ANDROID_HOME/build-tools/<version>/aapt dump badging app/android/app/build/outputs/apk/release/app-release.apk | head -3
```

Perintah pertama harus menyatakan APK terverifikasi dengan skema v2 dan mencetak sertifikat Snatchdrop (bukan `Android Debug`). Perintah kedua menampilkan `package: name='app.snatchdrop' versionCode='1' versionName='1.0.0'`.

### 4. Pasang

```bash
adb install -r app/android/app/build/outputs/apk/release/app-release.apk
```

## Menerbitkan ke Solana dApp Store

Snatchdrop disiapkan untuk Solana dApp Store sebagai aplikasi Android native. Store ini menerima APK (bukan app bundle), mengenali aplikasi dari nama paketnya, dan mewajibkan setiap pembaruan ditandatangani dengan kunci yang sama seperti rilis pertama.

### Yang sudah siap

| Item | Nilai |
|---|---|
| Nama paket | `app.snatchdrop` |
| Versi | `1.0.0`, versionCode `1` |
| File | APK rilis bertanda tangan, skema tanda tangan v2, ABI `arm64-v8a` dan `x86_64` |
| Kunci tanda tangan | RSA 4096, alias `snatchdrop`, berlaku 10.000 hari, disimpan di luar repositori; hanya dipakai untuk rilis dApp Store |
| Android minimum / target | API level 24 (Android 7.0) / API level 36 |
| Izin | `CAMERA` (tampilan ruangan), `INTERNET` (API), `VIBRATE` (haptic). `RECORD_AUDIO`, `SYSTEM_ALERT_WINDOW`, `READ_EXTERNAL_STORAGE`, dan `WRITE_EXTERNAL_STORAGE` dihapus secara eksplisit |
| Ikon aplikasi | Sumber 1024 × 1024, latar oranye `#ff5b24` dengan tanda Snatchdrop; foreground ikon adaptif disertakan |
| Splash | Tanda Snatchdrop di atas warna night `#16120e` |
| Kategori | Games |
| Deskripsi singkat | Airdrops you have to fight for. |
| Situs, privasi, ketentuan | `https://snatchdrop.vercel.app`, `/privacy`, `/terms` |

### Teks listing

Teks listing ditulis dalam bahasa Inggris, bahasa utama store. Teks lengkapnya ada di bagian bahasa Inggris README ini ([Listing text](#listing-text)). Terjemahannya:

**Judul:** Snatchdrop

**Deskripsi singkat:** Airdrop yang harus kamu rebut.

**Deskripsi panjang:**

> Koin Solana yang trending hari ini melayang di ruangan sekitarmu. Setiap koin punya penjaga, dibangun dari data pasar live token itu di CoinGecko: likuiditas yang dalam berarti darah lebih banyak, grafik yang liar berarti serangan lebih cepat, dan suplai yang dipegang segelintir dompet mendatangkan pembantu. Ketuk untuk memukul, usap untuk menghindar, lalu tanda tangani satu transaksi di dompetmu dan hadiahnya jadi milikmu. Biaya jaringan dibayarkan untukmu.
>
> Satu Seeker Genesis Token adalah satu pemain: pemilik Seeker bermain untuk hadiah penuh, dompet lain bermain sebagai tamu untuk seperempatnya. Setiap dompet bisa mengambil jatah setiap koin sekali sehari, dan setiap klaim adalah transaksi publik dengan memo yang bisa dibaca. Koin yang gagal cek keamanan (skor GeckoTerminal rendah, tanda honeypot, likuiditas tipis) tidak pernah muncul.
>
> Selama MVP, hadiahnya adalah token SNATCH di Solana devnet tanpa nilai uang.

### Langkah di Publisher Portal

1. Masuk ke [Solana dApp Store Publisher Portal](https://publish.solanamobile.com) dengan dompet penerbit dan lengkapi profil penerbit.
2. Buat aplikasi baru dengan nama paket `app.snatchdrop` lalu isi teks listing, ikon, tangkapan layar dari `docs/screens/`, dan video walkthrough.
3. Unggah APK rilis yang sudah ditandatangani.
4. Isi kebijakan privasi (`https://snatchdrop.vercel.app/privacy`), kuesioner rating konten, dan detail kontak.
5. Kirim untuk ditinjau. Portal mencetak catatan rilis on-chain aplikasi dengan dompet penerbit.

Untuk setiap pembaruan: naikkan `versionCode` di `app/app.json`, build ulang dengan keystore yang sama, dan unggah APK baru ke entri aplikasi yang sama.

## Daftar periksa rilis

Sebelum setiap rilis aplikasi:

1. Naikkan `version` dan `android.versionCode` di `app/app.json`.
2. `npx tsc --noEmit` di `app/` lolos.
3. `npx expo prebuild -p android --clean`, lalu `./gradlew assembleRelease`.
4. `apksigner verify --print-certs` menampilkan sertifikat Snatchdrop, bukan sertifikat debug.
5. `aapt dump badging` menampilkan `app.snatchdrop` dan versi barunya.
6. Pasang di emulator dengan Fake Wallet dan di ponsel sungguhan; hubungkan dompet, menangkan duel, klaim, lalu lihat hasilnya di Proof.
7. Salin APK ke `web/public/snatchdrop.apk`, perbarui `web/public/apk.json` (versi, ukuran, SHA-256), lalu deploy ulang situs.
8. Unggah APK yang sama di Publisher Portal dApp Store.

Sebelum setiap deploy API:

1. `npm run build` di `web/` lolos.
2. `node scripts/api-test.mjs` berhasil memasukkan klaim ke devnet.
3. Setelah deploy, jalankan `curl` ke `/api/villains`, `/api/stats`, dan `/api/geo`, lalu pastikan jawabannya `200`.

## Men-deploy situs dan API

Situs dan API adalah satu proyek Vercel. Vercel membangun situs dengan `npm run build` (cek TypeScript, lalu Vite) dan mengubah setiap file di `web/api/` menjadi fungsi serverless.

```bash
cd web
npm ci
npm run build              # tsc -b && vite build, hasil di dist/
npx vercel deploy --prod   # dari folder yang tertaut ke proyek yang sudah ada
```

| Pengaturan | Nilai |
|---|---|
| Preset framework | Vite |
| Perintah build | `npm run build` |
| Folder output | `dist` |
| Versi Node.js | 24.x (`engines.node` di `web/package.json`) |
| Environment variable | `COINGECKO_API_KEY`, `TREASURY_SECRET`, `PRIZE_MINT`, `TICKET_SECRET`, `DEVNET_RPC`, `MAINNET_RPC` |
| Header (`web/vercel.json`) | `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` di semua path; `application/vnd.android.package-archive` dan nama file unduhan untuk `/snatchdrop.apk`; cache satu jam untuk `/locales/*` |

Dua detail penting untuk fungsi-fungsinya:

- `web/package.json` mengunci `uuid` bersarang yang dipakai `rpc-websockets` ke versi 8.3.2 lewat entri `overrides`. Versi `uuid` yang lebih baru hanya ESM dan membuat `@solana/web3.js` crash di dalam `require` CommonJS di Vercel.
- Helper Token-2022 di `web/api/_lib/solana.js` (alamat associated token, pembuatan akun idempoten, `TransferChecked`) ditulis langsung di atas `@solana/web3.js` alih-alih mengimpor `@solana/spl-token`, yang gagal dimuat di dalam fungsi. Hasilnya sudah dicocokkan byte demi byte dengan `@solana/spl-token`.

## Bahasa

### Cara bahasa awal dipilih

Tidak ada yang seharusnya perlu mencari-cari menu bahasa. Situs terbuka dalam bahasa pengunjung pada kunjungan pertama:

| Urutan | Sumber | Contoh |
|---|---|---|
| 1 | Tautan `?lang=`, hanya untuk kunjungan itu | `https://snatchdrop.vercel.app/?lang=en` selalu terbuka dalam bahasa Inggris |
| 2 | Bahasa yang pernah dipilih di menu, tersimpan di browser | Pengunjung yang sekali memilih Deutsch tetap mendapat Deutsch |
| 3 | Negara pengunjung, dari header geo Vercel lewat `/api/geo` | Pengunjung di Amerika Serikat mendapat bahasa Inggris, di Jerman bahasa Jerman, di Arab Saudi bahasa Arab, di Tiongkok bahasa Mandarin Sederhana, di Jepang bahasa Jepang |
| 4 | Di negara multibahasa, bahasa browser bila bahasa itu dipakai di sana | Swiss dengan browser berbahasa Prancis: Prancis; India dengan browser berbahasa Inggris: Inggris; Kanada dengan browser berbahasa Prancis: Prancis |
| 5 | Daftar bahasa browser | Dipakai bila negaranya tidak diketahui |
| 6 | Bahasa Inggris | Selain semua di atas |

Bingkai pertama langsung digambar dari bahasa browser, lalu jawaban negara menyempurnakannya sesaat kemudian, sehingga halaman tidak pernah menunggu jaringan untuk menampilkan teks. Tabel negara ada di `web/src/i18n/geo.ts` dan mencakup 180 negara dan wilayah.

Aplikasi Android mengikuti bahasa ponsel (`Intl.DateTimeFormat().resolvedOptions().locale`), dengan bahasa Inggris sebagai cadangan, sampai pemain memilih bahasa lain di **Me**.

### Yang diterjemahkan

| Bagian | Tulisan tangan | Terjemahan mesin | Jumlah teks |
|---|---|---|---|
| Situs | Inggris, Indonesia | 213 bahasa lain | 163 kunci per bahasa, 34.719 teks terjemahan mesin |
| Aplikasi Android | Inggris, Indonesia | 213 bahasa lain | 113 kunci per bahasa, 24.069 teks terjemahan mesin |

Bahasa hasil terjemahan mesin ditandai "Machine translated" di kedua pemilih bahasa, dengan tautan kembali ke versi asli bahasa Inggris di situs. Aksara kanan-ke-kiri (Arab, Persia, Ibrani, Urdu, Pashto, Sindhi, Uyghur, Yiddi, Kurdi Tengah, Dhivehi, Baluchi, dan Melayu beraksara Jawi) membalik seluruh tata letak dengan `dir="rtl"`.

Alurnya adalah `web/scripts/translate.mjs` (situs, menulis `web/public/locales/<kode>.json`, dimuat saat dibutuhkan) dan `app/scripts/translate-app.mjs` (aplikasi, menulis `app/src/snatch/strings/machine.json`). Keduanya secara bawaan hanya menerjemahkan kunci yang belum ada, jadi perubahan teks bahasa Inggris cukup dijalankan ulang satu baris. Skrip situs menjaga placeholder seperti `{amount}` tetap utuh meskipun mesin penerjemah mengubah spasinya.

### Menambah atau memperbaiki bahasa

1. Situs: jalankan `node scripts/translate.mjs <kode>` di `web/`, atau sunting `web/public/locales/<kode>.json` secara manual. Untuk menjadikannya tulisan tangan, tambahkan ke `HUMAN` di `web/src/i18n/languages.ts` dan beri file `.ts` seperti `id.ts`.
2. Aplikasi: jalankan `node scripts/translate-app.mjs` di `app/`, atau sunting `machine.json`. Bahasa tulisan tangan ada di `app/src/snatch/strings/`.

### Semua 215 bahasa

<details>
<summary>Tampilkan daftar lengkap</summary>

| # | Kode | Nama (Indonesia) | Nama asli | Arah | Sumber |
|---|---|---|---|---|---|
| 1 | `en` | Inggris | English | LTR | Ditulis tangan |
| 2 | `id` | Indonesia | Indonesia | LTR | Ditulis tangan |
| 3 | `es` | Spanyol | Español | LTR | Mesin |
| 4 | `pt` | Portugis | Português | LTR | Mesin |
| 5 | `fr` | Prancis | Français | LTR | Mesin |
| 6 | `de` | Jerman | Deutsch | LTR | Mesin |
| 7 | `it` | Italia | Italiano | LTR | Mesin |
| 8 | `nl` | Belanda | Nederlands | LTR | Mesin |
| 9 | `pl` | Polski | Polski | LTR | Mesin |
| 10 | `tr` | Turki | Türkçe | LTR | Mesin |
| 11 | `ru` | Rusia | Русский | LTR | Mesin |
| 12 | `uk` | Ukraina | Українська | LTR | Mesin |
| 13 | `ar` | Arab | العربية | RTL | Mesin |
| 14 | `fa` | Persia | فارسی | RTL | Mesin |
| 15 | `he` | Ibrani | עברית | RTL | Mesin |
| 16 | `hi` | Hindi | हिन्दी | LTR | Mesin |
| 17 | `bn` | Bengali | বাংলা | LTR | Mesin |
| 18 | `ur` | Urdu | اردو | RTL | Mesin |
| 19 | `pa` | Punjabi | ਪੰਜਾਬੀ | LTR | Mesin |
| 20 | `gu` | Gujarat | ગુજરાતી | LTR | Mesin |
| 21 | `mr` | Marathi | मराठी | LTR | Mesin |
| 22 | `ta` | Tamil | தமிழ் | LTR | Mesin |
| 23 | `te` | Telugu | తెలుగు | LTR | Mesin |
| 24 | `kn` | Kannada | ಕನ್ನಡ | LTR | Mesin |
| 25 | `ml` | Malayalam | മലയാളം | LTR | Mesin |
| 26 | `si` | Sinhala | සිංහල | LTR | Mesin |
| 27 | `ne` | Nepali | नेपाली | LTR | Mesin |
| 28 | `zh-CN` | Tionghoa (Tiongkok) | 中文（中国） | LTR | Mesin |
| 29 | `zh-TW` | Tionghoa (Taiwan) | 中文（台灣） | LTR | Mesin |
| 30 | `ja` | Jepang | 日本語 | LTR | Mesin |
| 31 | `ko` | Korea | 한국어 | LTR | Mesin |
| 32 | `vi` | Vietnam | Tiếng Việt | LTR | Mesin |
| 33 | `th` | Thai | ไทย | LTR | Mesin |
| 34 | `ms` | Melayu | Melayu | LTR | Mesin |
| 35 | `tl` | Filipino | Filipino | LTR | Mesin |
| 36 | `my` | Burma | မြန်မာ | LTR | Mesin |
| 37 | `km` | Khmer | ខ្មែរ | LTR | Mesin |
| 38 | `lo` | Lao | ລາວ | LTR | Mesin |
| 39 | `jv` | Jawa | Jawa | LTR | Mesin |
| 40 | `su` | Sunda | Basa Sunda | LTR | Mesin |
| 41 | `ceb` | Cebuano | Cebuano | LTR | Mesin |
| 42 | `ilo` | Iloko | Iloko | LTR | Mesin |
| 43 | `haw` | Hawaii | ʻŌlelo Hawaiʻi | LTR | Mesin |
| 44 | `mi` | Maori | Māori | LTR | Mesin |
| 45 | `sm` | Samoa | Samoan | LTR | Mesin |
| 46 | `to` | Tonga | Lea fakatonga | LTR | Mesin |
| 47 | `fj` | Fiji | Fijian | LTR | Mesin |
| 48 | `af` | Afrikaans | Afrikaans | LTR | Mesin |
| 49 | `sq` | Albania | Shqip | LTR | Mesin |
| 50 | `am` | Amharik | አማርኛ | LTR | Mesin |
| 51 | `hy` | Armenia | Հայերեն | LTR | Mesin |
| 52 | `az` | Azerbaijani | Azərbaycan | LTR | Mesin |
| 53 | `eu` | Basque | Euskara | LTR | Mesin |
| 54 | `be` | Belarusia | Беларуская | LTR | Mesin |
| 55 | `bs` | Bosnia | Bosanski | LTR | Mesin |
| 56 | `bg` | Bulgaria | Български | LTR | Mesin |
| 57 | `ca` | Katalan | Català | LTR | Mesin |
| 58 | `co` | Korsika | Corsican | LTR | Mesin |
| 59 | `hr` | Kroasia | Hrvatski | LTR | Mesin |
| 60 | `cs` | Ceko | Čeština | LTR | Mesin |
| 61 | `da` | Dansk | Dansk | LTR | Mesin |
| 62 | `eo` | Esperanto | Esperanto | LTR | Mesin |
| 63 | `et` | Estonia | Eesti | LTR | Mesin |
| 64 | `fi` | Suomi | Suomi | LTR | Mesin |
| 65 | `fy` | Frisia Barat | Frysk | LTR | Mesin |
| 66 | `gl` | Galisia | Galego | LTR | Mesin |
| 67 | `ka` | Georgia | Ქართული | LTR | Mesin |
| 68 | `el` | Yunani | Ελληνικά | LTR | Mesin |
| 69 | `ht` | Kreol Haiti | Haitian Creole | LTR | Mesin |
| 70 | `ha` | Hausa | Hausa | LTR | Mesin |
| 71 | `hu` | Hungaria | Magyar | LTR | Mesin |
| 72 | `is` | Islandia | Íslenska | LTR | Mesin |
| 73 | `ig` | Igbo | Igbo | LTR | Mesin |
| 74 | `ga` | Irlandia | Gaeilge | LTR | Mesin |
| 75 | `kk` | Kazakh | Қазақ тілі | LTR | Mesin |
| 76 | `rw` | Kinyarwanda | Ikinyarwanda | LTR | Mesin |
| 77 | `ku` | Kurdi | Kurdî (kurmancî) | LTR | Mesin |
| 78 | `ky` | Kirgiz | Кыргызча | LTR | Mesin |
| 79 | `la` | Latin | Latin | LTR | Mesin |
| 80 | `lv` | Latvia | Latviešu | LTR | Mesin |
| 81 | `lt` | Lituania | Lietuvių | LTR | Mesin |
| 82 | `lb` | Luksemburg | Lëtzebuergesch | LTR | Mesin |
| 83 | `mk` | Makedonia | Македонски | LTR | Mesin |
| 84 | `mg` | Malagasi | Malagasy | LTR | Mesin |
| 85 | `mt` | Malta | Malti | LTR | Mesin |
| 86 | `mn` | Mongolia | Монгол | LTR | Mesin |
| 87 | `no` | Norwegia | Norsk | LTR | Mesin |
| 88 | `ny` | Nyanja | Nyanja | LTR | Mesin |
| 89 | `or` | Oriya | ଓଡ଼ିଆ | LTR | Mesin |
| 90 | `ps` | Pashto | پښتو | RTL | Mesin |
| 91 | `ro` | Rumania | Română | LTR | Mesin |
| 92 | `gd` | Gaelik Skotlandia | Gàidhlig | LTR | Mesin |
| 93 | `sr` | Serbia | Српски | LTR | Mesin |
| 94 | `st` | Sotho Selatan | Sesotho | LTR | Mesin |
| 95 | `sn` | Shona | ChiShona | LTR | Mesin |
| 96 | `sd` | Sindhi | سنڌي | RTL | Mesin |
| 97 | `sk` | Slovak | Slovenčina | LTR | Mesin |
| 98 | `sl` | Slovenia | Slovenščina | LTR | Mesin |
| 99 | `so` | Somalia | Soomaali | LTR | Mesin |
| 100 | `sw` | Swahili | Kiswahili | LTR | Mesin |
| 101 | `sv` | Swedia | Svenska | LTR | Mesin |
| 102 | `tg` | Tajik | Тоҷикӣ | LTR | Mesin |
| 103 | `tt` | Tatar | Татар | LTR | Mesin |
| 104 | `tk` | Turkmen | Türkmen dili | LTR | Mesin |
| 105 | `ug` | Uyghur | ئۇيغۇرچە | RTL | Mesin |
| 106 | `uz` | Uzbek | O‘zbek | LTR | Mesin |
| 107 | `cy` | Welsh | Cymraeg | LTR | Mesin |
| 108 | `xh` | Xhosa | IsiXhosa | LTR | Mesin |
| 109 | `yi` | Yiddish | ייִדיש | RTL | Mesin |
| 110 | `yo` | Yoruba | Èdè Yorùbá | LTR | Mesin |
| 111 | `zu` | Zulu | IsiZulu | LTR | Mesin |
| 112 | `as` | Assam | অসমীয়া | LTR | Mesin |
| 113 | `ay` | Aymara | Aymara | LTR | Mesin |
| 114 | `bm` | Bambara | Bamanakan | LTR | Mesin |
| 115 | `bho` | Bhojpuri | भोजपुरी | LTR | Mesin |
| 116 | `ckb` | Kurdi Sorani | کوردیی ناوەندی | RTL | Mesin |
| 117 | `dv` | Divehi | Divehi | RTL | Mesin |
| 118 | `doi` | Dogri | डोगरी | LTR | Mesin |
| 119 | `ee` | Ewe | Eʋegbe | LTR | Mesin |
| 120 | `gn` | Guarani | Guarani | LTR | Mesin |
| 121 | `gom` | Konkani | कोंकणी | LTR | Mesin |
| 122 | `kri` | Krio | Krio | LTR | Mesin |
| 123 | `lg` | Ganda | Luganda | LTR | Mesin |
| 124 | `ln` | Lingala | Lingála | LTR | Mesin |
| 125 | `lus` | Mizo | Mizo | LTR | Mesin |
| 126 | `mai` | Maithili | मैथिली | LTR | Mesin |
| 127 | `mni-Mtei` | Manipuri (Meitei Mayek) | মৈতৈলোন্ (মীতৈ ময়েক) | LTR | Mesin |
| 128 | `om` | Oromo | Oromoo | LTR | Mesin |
| 129 | `qu` | Quechua | Runasimi | LTR | Mesin |
| 130 | `sa` | Sanskerta | संस्कृत भाषा | LTR | Mesin |
| 131 | `ti` | Tigrinya | ትግርኛ | LTR | Mesin |
| 132 | `ts` | Tsonga | Tsonga | LTR | Mesin |
| 133 | `ak` | Akan | Akan | LTR | Mesin |
| 134 | `ab` | Abkhaz | Abkhazian | LTR | Mesin |
| 135 | `ace` | Aceh | Acehnese | LTR | Mesin |
| 136 | `ach` | Acoli | Acoli | LTR | Mesin |
| 137 | `alz` | Alur | Alur | LTR | Mesin |
| 138 | `av` | Avar | Avaric | LTR | Mesin |
| 139 | `awa` | Awadhi | Awadhi | LTR | Mesin |
| 140 | `ba` | Bashkir | Bashkir | LTR | Mesin |
| 141 | `bal` | Baluchi | Baluchi | RTL | Mesin |
| 142 | `ban` | Bali | Balinese | LTR | Mesin |
| 143 | `bbc` | Batak Toba | Batak Toba | LTR | Mesin |
| 144 | `bci` | Baoulé | Baoulé | LTR | Mesin |
| 145 | `bem` | Bemba | Ichibemba | LTR | Mesin |
| 146 | `bew` | Betawi | Betawi | LTR | Mesin |
| 147 | `bik` | Bikol | Bikol | LTR | Mesin |
| 148 | `br` | Breton | Brezhoneg | LTR | Mesin |
| 149 | `bts` | Batak Simalungun | Batak Simalungun | LTR | Mesin |
| 150 | `btx` | Batak Karo | Batak Karo | LTR | Mesin |
| 151 | `bua` | Buriat | Buriat | LTR | Mesin |
| 152 | `ch` | Chamorro | Chamorro | LTR | Mesin |
| 153 | `ce` | Chechen | Нохчийн | LTR | Mesin |
| 154 | `chk` | Chuuke | Chuukese | LTR | Mesin |
| 155 | `cv` | Chuvash | Чӑваш | LTR | Mesin |
| 156 | `crh` | Tatar Krimea | Crimean Tatar | LTR | Mesin |
| 157 | `fo` | Faroe | Føroyskt | LTR | Mesin |
| 158 | `fon` | Fon | Fon | LTR | Mesin |
| 159 | `fur` | Friuli | Furlan | LTR | Mesin |
| 160 | `ff` | Fula | Pulaar | LTR | Mesin |
| 161 | `gaa` | Ga | Gã | LTR | Mesin |
| 162 | `gv` | Manx | Gaelg | LTR | Mesin |
| 163 | `hil` | Hiligaynon | Hiligaynon | LTR | Mesin |
| 164 | `hrx` | Hunsrik | Hunsrik | LTR | Mesin |
| 165 | `iba` | Iban | Iban | LTR | Mesin |
| 166 | `jam` | Jamaican Creole English | Jamaican Creole English | LTR | Mesin |
| 167 | `kac` | Kachin | Kachin | LTR | Mesin |
| 168 | `kl` | Kalaallisut | Kalaallisut | LTR | Mesin |
| 169 | `kek` | Q’eqchi’ | Q’eqchi’ | LTR | Mesin |
| 170 | `kha` | Khasi | Khasi | LTR | Mesin |
| 171 | `ktu` | Kituba | Kituba | LTR | Mesin |
| 172 | `kv` | Komi | Komi | LTR | Mesin |
| 173 | `kg` | Kongo | Kongo | LTR | Mesin |
| 174 | `kr` | Kanuri | Kanuri | LTR | Mesin |
| 175 | `li` | Limburgia | Limburgish | LTR | Mesin |
| 176 | `lij` | Liguria | Ligure | LTR | Mesin |
| 177 | `lmo` | Lombard | Lombard | LTR | Mesin |
| 178 | `ltg` | Latgalian | Latgalian | LTR | Mesin |
| 179 | `luo` | Luo | Dholuo | LTR | Mesin |
| 180 | `mad` | Madura | Madurese | LTR | Mesin |
| 181 | `mak` | Makasar | Makasar | LTR | Mesin |
| 182 | `mam` | Mam | Mam | LTR | Mesin |
| 183 | `mfe` | Morisien | Kreol morisien | LTR | Mesin |
| 184 | `min` | Minangkabau | Minangkabau | LTR | Mesin |
| 185 | `ms-Arab` | Melayu (Arab) | Melayu (Arab) | RTL | Mesin |
| 186 | `nhe` | Eastern Huasteca Nahuatl | Eastern Huasteca Nahuatl | LTR | Mesin |
| 187 | `nr` | Ndebele Selatan | South Ndebele | LTR | Mesin |
| 188 | `nso` | Sotho Utara | Sesotho sa Leboa | LTR | Mesin |
| 189 | `nus` | Nuer | Thok Nath | LTR | Mesin |
| 190 | `oc` | Ositania | Occitan | LTR | Mesin |
| 191 | `os` | Ossetia | Ирон | LTR | Mesin |
| 192 | `pag` | Pangasina | Pangasinan | LTR | Mesin |
| 193 | `pam` | Pampanga | Pampanga | LTR | Mesin |
| 194 | `pap` | Papiamento | Papiamento | LTR | Mesin |
| 195 | `rom` | Romani | Romany | LTR | Mesin |
| 196 | `rn` | Rundi | Ikirundi | LTR | Mesin |
| 197 | `sah` | Sakha | Саха тыла | LTR | Mesin |
| 198 | `sat` | Santali | ᱥᱟᱱᱛᱟᱲᱤ | LTR | Mesin |
| 199 | `se` | Sami Utara | Davvisámegiella | LTR | Mesin |
| 200 | `sg` | Sango | Sängö | LTR | Mesin |
| 201 | `shn` | Shan | Shan | LTR | Mesin |
| 202 | `szl` | Silesia | Ślōnski | LTR | Mesin |
| 203 | `tcy` | Tulu | Tulu | LTR | Mesin |
| 204 | `tet` | Tetun | Tetum | LTR | Mesin |
| 205 | `tiv` | Tiv | Tiv | LTR | Mesin |
| 206 | `tpi` | Tok Pisin | Tok Pisin | LTR | Mesin |
| 207 | `tum` | Tumbuka | Tumbuka | LTR | Mesin |
| 208 | `tyv` | Tuvinia | Tuvinian | LTR | Mesin |
| 209 | `udm` | Udmurt | Udmurt | LTR | Mesin |
| 210 | `ve` | Venda | Venda | LTR | Mesin |
| 211 | `vec` | Venesia | Veneto | LTR | Mesin |
| 212 | `war` | Warai | Waray | LTR | Mesin |
| 213 | `wo` | Wolof | Wolof | LTR | Mesin |
| 214 | `yua` | Yucatec Maya | Yucatec Maya | LTR | Mesin |
| 215 | `zap` | Zapotek | Zapotec | LTR | Mesin |

</details>

### Bahasa awal per negara

Tabel `C` di `web/src/i18n/geo.ts`, sebagaimana dipakai situs. Negara yang tidak ada di tabel memakai bahasa browser, lalu bahasa Inggris.

<details>
<summary>Tampilkan 180 negara dan wilayah</summary>

| Negara | Kode | Bahasa awal | Juga dipilih bila browser mengutamakannya |
|---|---|---|---|
| Afganistan | `AF` | Pashto (`ps`) | Persia (`fa`) |
| Afrika Selatan | `ZA` | Inggris (`en`) | Afrikaans (`af`), Zulu (`zu`), Xhosa (`xh`) |
| Albania | `AL` | Albania (`sq`) | tidak ada |
| Aljazair | `DZ` | Arab (`ar`) | Prancis (`fr`) |
| Amerika Serikat | `US` | Inggris (`en`) | Spanyol (`es`) |
| Andorra | `AD` | Katalan (`ca`) | tidak ada |
| Angola | `AO` | Portugis (`pt`) | tidak ada |
| Arab Saudi | `SA` | Arab (`ar`) | tidak ada |
| Argentina | `AR` | Spanyol (`es`) | tidak ada |
| Armenia | `AM` | Armenia (`hy`) | tidak ada |
| Australia | `AU` | Inggris (`en`) | tidak ada |
| Austria | `AT` | Jerman (`de`) | tidak ada |
| Azerbaijan | `AZ` | Azerbaijani (`az`) | tidak ada |
| Bahrain | `BH` | Arab (`ar`) | tidak ada |
| Bangladesh | `BD` | Bengali (`bn`) | tidak ada |
| Belanda | `NL` | Belanda (`nl`) | tidak ada |
| Belarus | `BY` | Belarusia (`be`) | Rusia (`ru`) |
| Belgia | `BE` | Belanda (`nl`) | Prancis (`fr`), Jerman (`de`) |
| Belize | `BZ` | Inggris (`en`) | Spanyol (`es`) |
| Benin | `BJ` | Prancis (`fr`) | tidak ada |
| Bhutan | `BT` | Inggris (`en`) | tidak ada |
| Bolivia | `BO` | Spanyol (`es`) | Quechua (`qu`), Aymara (`ay`) |
| Bosnia dan Herzegovina | `BA` | Bosnia (`bs`) | tidak ada |
| Botswana | `BW` | Inggris (`en`) | tidak ada |
| Brasil | `BR` | Portugis (`pt`) | tidak ada |
| Brunei | `BN` | Melayu (`ms`) | tidak ada |
| Bulgaria | `BG` | Bulgaria (`bg`) | tidak ada |
| Burkina Faso | `BF` | Prancis (`fr`) | tidak ada |
| Burundi | `BI` | Rundi (`rn`) | Prancis (`fr`) |
| Ceko | `CZ` | Ceko (`cs`) | tidak ada |
| Chad | `TD` | Prancis (`fr`) | Arab (`ar`) |
| Cile | `CL` | Spanyol (`es`) | tidak ada |
| Côte d’Ivoire | `CI` | Prancis (`fr`) | tidak ada |
| Denmark | `DK` | Dansk (`da`) | tidak ada |
| Ekuador | `EC` | Spanyol (`es`) | Quechua (`qu`) |
| El Salvador | `SV` | Spanyol (`es`) | tidak ada |
| Eritrea | `ER` | Tigrinya (`ti`) | Arab (`ar`) |
| Estonia | `EE` | Estonia (`et`) | tidak ada |
| eSwatini | `SZ` | Inggris (`en`) | tidak ada |
| Etiopia | `ET` | Amharik (`am`) | Oromo (`om`), Tigrinya (`ti`) |
| Fiji | `FJ` | Inggris (`en`) | Fiji (`fj`) |
| Filipina | `PH` | Inggris (`en`) | Filipino (`tl`), Cebuano (`ceb`) |
| Finlandia | `FI` | Suomi (`fi`) | Swedia (`sv`) |
| Gabon | `GA` | Prancis (`fr`) | tidak ada |
| Gambia | `GM` | Inggris (`en`) | tidak ada |
| Georgia | `GE` | Georgia (`ka`) | tidak ada |
| Ghana | `GH` | Inggris (`en`) | Akan (`ak`), Ewe (`ee`) |
| Greenland | `GL` | Kalaallisut (`kl`) | tidak ada |
| Guatemala | `GT` | Spanyol (`es`) | tidak ada |
| Guinea | `GN` | Prancis (`fr`) | tidak ada |
| Guinea Ekuatorial | `GQ` | Spanyol (`es`) | tidak ada |
| Guinea-Bissau | `GW` | Portugis (`pt`) | tidak ada |
| Haiti | `HT` | Kreol Haiti (`ht`) | Prancis (`fr`) |
| Honduras | `HN` | Spanyol (`es`) | tidak ada |
| Hong Kong DAK Tiongkok | `HK` | Tionghoa (Taiwan) (`zh-TW`) | Inggris (`en`) |
| Hungaria | `HU` | Hungaria (`hu`) | tidak ada |
| India | `IN` | Hindi (`hi`) | Inggris (`en`), Bengali (`bn`), Telugu (`te`), Marathi (`mr`), Tamil (`ta`), Urdu (`ur`), Gujarat (`gu`), Kannada (`kn`), Malayalam (`ml`), Oriya (`or`), Punjabi (`pa`), Assam (`as`) |
| Indonesia | `ID` | Indonesia (`id`) | Jawa (`jv`), Sunda (`su`) |
| Inggris Raya | `GB` | Inggris (`en`) | Welsh (`cy`), Gaelik Skotlandia (`gd`) |
| Irak | `IQ` | Arab (`ar`) | Kurdi Sorani (`ckb`) |
| Iran | `IR` | Persia (`fa`) | tidak ada |
| Irlandia | `IE` | Inggris (`en`) | Irlandia (`ga`) |
| Islandia | `IS` | Islandia (`is`) | tidak ada |
| Israel | `IL` | Ibrani (`he`) | Arab (`ar`) |
| Italia | `IT` | Italia (`it`) | tidak ada |
| Jamaika | `JM` | Inggris (`en`) | tidak ada |
| Jepang | `JP` | Jepang (`ja`) | tidak ada |
| Jerman | `DE` | Jerman (`de`) | tidak ada |
| Jibuti | `DJ` | Prancis (`fr`) | Arab (`ar`), Somalia (`so`) |
| Kamboja | `KH` | Khmer (`km`) | tidak ada |
| Kamerun | `CM` | Prancis (`fr`) | Inggris (`en`) |
| Kanada | `CA` | Inggris (`en`) | Prancis (`fr`) |
| Kazakhstan | `KZ` | Kazakh (`kk`) | Rusia (`ru`) |
| Kenya | `KE` | Inggris (`en`) | Swahili (`sw`) |
| Kepulauan Faroe | `FO` | Faroe (`fo`) | tidak ada |
| Kirgizstan | `KG` | Kirgiz (`ky`) | Rusia (`ru`) |
| Kolombia | `CO` | Spanyol (`es`) | tidak ada |
| Kongo - Brazzaville | `CG` | Prancis (`fr`) | Lingala (`ln`) |
| Kongo - Kinshasa | `CD` | Prancis (`fr`) | Lingala (`ln`) |
| Korea Selatan | `KR` | Korea (`ko`) | tidak ada |
| Korea Utara | `KP` | Korea (`ko`) | tidak ada |
| Kosta Rika | `CR` | Spanyol (`es`) | tidak ada |
| Kroasia | `HR` | Kroasia (`hr`) | tidak ada |
| Kuba | `CU` | Spanyol (`es`) | tidak ada |
| Kuwait | `KW` | Arab (`ar`) | tidak ada |
| Laos | `LA` | Lao (`lo`) | tidak ada |
| Latvia | `LV` | Latvia (`lv`) | tidak ada |
| Lebanon | `LB` | Arab (`ar`) | Prancis (`fr`) |
| Lesotho | `LS` | Sotho Selatan (`st`) | Inggris (`en`) |
| Liberia | `LR` | Inggris (`en`) | tidak ada |
| Libya | `LY` | Arab (`ar`) | tidak ada |
| Liechtenstein | `LI` | Jerman (`de`) | tidak ada |
| Lituania | `LT` | Lituania (`lt`) | tidak ada |
| Luksemburg | `LU` | Luksemburg (`lb`) | Prancis (`fr`), Jerman (`de`) |
| Madagaskar | `MG` | Malagasi (`mg`) | Prancis (`fr`) |
| Makau DAK Tiongkok | `MO` | Tionghoa (Taiwan) (`zh-TW`) | Portugis (`pt`) |
| Makedonia Utara | `MK` | Makedonia (`mk`) | tidak ada |
| Maladewa | `MV` | Divehi (`dv`) | tidak ada |
| Malawi | `MW` | Inggris (`en`) | Nyanja (`ny`) |
| Malaysia | `MY` | Melayu (`ms`) | Inggris (`en`) |
| Mali | `ML` | Prancis (`fr`) | Bambara (`bm`) |
| Malta | `MT` | Malta (`mt`) | Inggris (`en`) |
| Maroko | `MA` | Arab (`ar`) | Prancis (`fr`) |
| Mauritania | `MR` | Arab (`ar`) | tidak ada |
| Mauritius | `MU` | Morisien (`mfe`) | Inggris (`en`), Prancis (`fr`) |
| Meksiko | `MX` | Spanyol (`es`) | tidak ada |
| Mesir | `EG` | Arab (`ar`) | tidak ada |
| Moldova | `MD` | Rumania (`ro`) | tidak ada |
| Monako | `MC` | Prancis (`fr`) | tidak ada |
| Mongolia | `MN` | Mongolia (`mn`) | tidak ada |
| Montenegro | `ME` | Serbia (`sr`) | tidak ada |
| Mozambik | `MZ` | Portugis (`pt`) | tidak ada |
| Myanmar (Burma) | `MM` | Burma (`my`) | tidak ada |
| Namibia | `NA` | Inggris (`en`) | Afrikaans (`af`) |
| Nepal | `NP` | Nepali (`ne`) | tidak ada |
| Niger | `NE` | Prancis (`fr`) | Hausa (`ha`) |
| Nigeria | `NG` | Inggris (`en`) | Hausa (`ha`), Yoruba (`yo`), Igbo (`ig`) |
| Nikaragua | `NI` | Spanyol (`es`) | tidak ada |
| Norwegia | `NO` | Norwegia (`no`) | tidak ada |
| Oman | `OM` | Arab (`ar`) | tidak ada |
| Pakistan | `PK` | Urdu (`ur`) | Inggris (`en`), Punjabi (`pa`) |
| Panama | `PA` | Spanyol (`es`) | tidak ada |
| Papua Nugini | `PG` | Inggris (`en`) | Tok Pisin (`tpi`) |
| Paraguay | `PY` | Spanyol (`es`) | Guarani (`gn`) |
| Peru | `PE` | Spanyol (`es`) | Quechua (`qu`) |
| Polandia | `PL` | Polski (`pl`) | tidak ada |
| Portugal | `PT` | Portugis (`pt`) | tidak ada |
| Prancis | `FR` | Prancis (`fr`) | tidak ada |
| Puerto Riko | `PR` | Spanyol (`es`) | Inggris (`en`) |
| Qatar | `QA` | Arab (`ar`) | tidak ada |
| Republik Afrika Tengah | `CF` | Prancis (`fr`) | Sango (`sg`) |
| Republik Dominika | `DO` | Spanyol (`es`) | tidak ada |
| Rumania | `RO` | Rumania (`ro`) | tidak ada |
| Rusia | `RU` | Rusia (`ru`) | tidak ada |
| Rwanda | `RW` | Kinyarwanda (`rw`) | Inggris (`en`), Prancis (`fr`) |
| Samoa | `WS` | Samoa (`sm`) | Inggris (`en`) |
| Selandia Baru | `NZ` | Inggris (`en`) | Maori (`mi`) |
| Senegal | `SN` | Prancis (`fr`) | Wolof (`wo`) |
| Serbia | `RS` | Serbia (`sr`) | tidak ada |
| Sierra Leone | `SL` | Inggris (`en`) | Krio (`kri`) |
| Singapura | `SG` | Inggris (`en`) | Tionghoa (Tiongkok) (`zh-CN`), Melayu (`ms`), Tamil (`ta`) |
| Siprus | `CY` | Yunani (`el`) | Turki (`tr`) |
| Slovakia | `SK` | Slovak (`sk`) | tidak ada |
| Slovenia | `SI` | Slovenia (`sl`) | tidak ada |
| Somalia | `SO` | Somalia (`so`) | Arab (`ar`) |
| Spanyol | `ES` | Spanyol (`es`) | Katalan (`ca`), Basque (`eu`), Galisia (`gl`) |
| Sri Lanka | `LK` | Sinhala (`si`) | Tamil (`ta`) |
| Sudan | `SD` | Arab (`ar`) | Inggris (`en`) |
| Sudan Selatan | `SS` | Inggris (`en`) | tidak ada |
| Suriah | `SY` | Arab (`ar`) | tidak ada |
| Suriname | `SR` | Belanda (`nl`) | tidak ada |
| Swedia | `SE` | Swedia (`sv`) | tidak ada |
| Swiss | `CH` | Jerman (`de`) | Prancis (`fr`), Italia (`it`) |
| Taiwan | `TW` | Tionghoa (Taiwan) (`zh-TW`) | tidak ada |
| Tajikistan | `TJ` | Tajik (`tg`) | Rusia (`ru`) |
| Tanjung Verde | `CV` | Portugis (`pt`) | tidak ada |
| Tanzania | `TZ` | Swahili (`sw`) | Inggris (`en`) |
| Thailand | `TH` | Thai (`th`) | tidak ada |
| Timor Leste | `TL` | Tetun (`tet`) | Portugis (`pt`) |
| Tiongkok | `CN` | Tionghoa (Tiongkok) (`zh-CN`) | tidak ada |
| Togo | `TG` | Prancis (`fr`) | Ewe (`ee`) |
| Tonga | `TO` | Tonga (`to`) | Inggris (`en`) |
| Trinidad dan Tobago | `TT` | Inggris (`en`) | tidak ada |
| Tunisia | `TN` | Arab (`ar`) | Prancis (`fr`) |
| Turki | `TR` | Turki (`tr`) | tidak ada |
| Turkmenistan | `TM` | Turkmen (`tk`) | tidak ada |
| Uganda | `UG` | Inggris (`en`) | Swahili (`sw`), Ganda (`lg`) |
| Ukraina | `UA` | Ukraina (`uk`) | tidak ada |
| Uni Emirat Arab | `AE` | Arab (`ar`) | tidak ada |
| Uruguay | `UY` | Spanyol (`es`) | tidak ada |
| Uzbekistan | `UZ` | Uzbek (`uz`) | tidak ada |
| Vatikan | `VA` | Italia (`it`) | tidak ada |
| Venezuela | `VE` | Spanyol (`es`) | tidak ada |
| Vietnam | `VN` | Vietnam (`vi`) | tidak ada |
| Wilayah Palestina | `PS` | Arab (`ar`) | tidak ada |
| Yaman | `YE` | Arab (`ar`) | tidak ada |
| Yordania | `JO` | Arab (`ar`) | tidak ada |
| Yunani | `GR` | Yunani (`el`) | tidak ada |
| Zambia | `ZM` | Inggris (`en`) | tidak ada |
| Zimbabwe | `ZW` | Inggris (`en`) | Shona (`sn`) |

</details>

### Semua teks di situs

Teks situs dalam bahasa Indonesia yang ditulis tangan (`web/src/i18n/id.ts`). Placeholder dalam kurung kurawal diisi saat berjalan.

<details>
<summary>Tampilkan 163 kunci</summary>

| Kunci | Bahasa Indonesia (ditulis tangan) |
|---|---|
| `nav.how` | Cara main |
| `nav.villains` | Villain hari ini |
| `nav.check` | Cek Seeker |
| `nav.proof` | Bukti on-chain |
| `nav.apk` | Unduh APK |
| `theme.light` | Terang |
| `theme.dark` | Gelap |
| `lang.search` | Cari dari 200+ bahasa |
| `lang.machine` | Terjemahan mesin |
| `lang.human` | Ditulis tim kami |
| `lang.english` | Baca versi asli bahasa Inggris |
| `skip` | Langsung ke isi |
| `hero.kicker` | Untuk Solana Seeker dan semua ponsel Android |
| `hero.title` | Airdrop yang harus kamu rebut. |
| `hero.body` | Snatchdrop memunculkan koin Solana yang sedang trending di ruangan sekitarmu. Setiap koin dijaga villain, dan villain itu dibentuk dari data pasar token tersebut. Kalahkan villain-nya, tanda tangani dengan wallet, lalu airdrop itu jadi milikmu. |
| `hero.ctaApk` | Unduh untuk Android |
| `hero.ctaVideo` | Tonton panduannya |
| `hero.note` | Hadiah devnet selama MVP. Satu Seeker, satu pemain. |
| `hero.tapHint` | Tap salah satu koin |
| `duel.guard` | Penjaga |
| `duel.helpers` | Sisa anak buah |
| `duel.you` | Kamu |
| `duel.hint` | Tap secepatnya. Dia membalas tiap {s} detik. |
| `duel.frozen` | Kamu dibekukan 1,5 detik |
| `duel.healed` | Dia mencetak nyawa tambahan |
| `duel.win` | Dapat |
| `duel.winBody` | {amount} dalam SNATCH. Di aplikasi, wallet-mu menandatangani dan hadiahnya masuk ke Solana. |
| `duel.lose` | Koinnya masih dipegang penjaga. |
| `duel.again` | Lawan lagi |
| `duel.another` | Koin lain |
| `duel.claim` | Klaim di aplikasi |
| `duel.loading` | Memanggil penjaga hari ini… |
| `duel.coins` | {n} koin di sekitarmu |
| `video.title` | Dari tap pertama sampai klaim ditandatangani |
| `video.body` | Seluruh alur dalam kurang dari tiga menit: cari koin, kalahkan penjaganya, tanda tangan, lalu buka transaksinya di explorer Solana. |
| `apk.title` | Mainkan di ponselmu |
| `apk.body` | Pasang APK di Seeker atau ponsel Android 8 ke atas. Semua wallet yang mendukung Mobile Wallet Adapter bisa dipakai, termasuk Seed Vault, Phantom, dan Solflare. |
| `apk.download` | Unduh APK |
| `apk.meta` | Versi {v} · {size} MB · Solana devnet |
| `apk.scan` | Pindai untuk memasang di Android |
| `apk.store` | Dibuat untuk Solana dApp Store. |
| `problem.title` | Airdrop gratis bocor ke mana-mana. |
| `problem.body` | Proyek terus mengirim token ke pemilik Seeker. Sebagian besar langsung dijual dalam hitungan hari, dan pemburu dengan lima puluh wallet mengambil jatah besar sebelum orang sungguhan kebagian. |
| `problem.stat1` | token airdrop cepat dijual di beberapa airdrop, sering pada transaksi pertama setelah klaim |
| `problem.stat1src` | Messias, Yaish & Livshits, arXiv 2312.02752, sembilan airdrop besar |
| `problem.stat2` | penurunan harga SKR dalam sembilan hari setelah airdrop Seeker, dari sekitar $0,045 ke $0,016 |
| `problem.stat2src` | Harga harian CoinGecko, 22 sampai 31 Januari 2026 |
| `problem.stat3` | Seeker Genesis Token dicetak untuk setiap ponsel Seeker. Itulah kunci kami melawan pemburu banyak akun. |
| `problem.stat3src` | Solana Mobile, dokumentasi skr-genesis-token |
| `problem.fix` | Snatchdrop mengubah dua hal. Airdrop harus direbut dengan usaha, dan setiap Seeker Genesis Token dihitung tepat satu pemain. |
| `how.title` | Empat langkah, sekitar dua menit |
| `how.s1t` | Lihat sekeliling |
| `how.s1b` | Buka kamera. Koin melayang di ruanganmu, yaitu token Solana yang sedang trending di CoinGecko saat ini. |
| `how.s2t` | Lawan penjaganya |
| `how.s2b` | Tap koin, lalu villain penjaganya muncul. Tap untuk memukul, geser untuk menghindar. Kecepatan, nyawa, dan anak buahnya berasal dari data token yang hidup. |
| `how.s3t` | Tanda tangani klaim |
| `how.s3b` | Wallet-mu menandatangani lewat Mobile Wallet Adapter. Biaya jaringan kami yang bayar, jadi wallet kosong pun bisa. |
| `how.s4t` | Simpan hadiahnya |
| `how.s4b` | Hadiah masuk ke wallet-mu di Solana devnet, lengkap dengan nilai dolarnya dari CoinGecko. |
| `villains.title` | Villain hari ini |
| `villains.body` | Diambil dari CoinGecko setiap lima menit. Balik kartunya untuk melihat kenapa villain itu bertarung seperti itu. |
| `villains.loading` | Meminta data pool trending ke CoinGecko… |
| `villains.error` | CoinGecko tidak menjawab. Kami tampilkan potret data terakhir yang tersimpan. |
| `villains.attack` | Menyerang tiap |
| `villains.hp` | Nyawa |
| `villains.minions` | Anak buah |
| `villains.prize` | Hadiah per tangkapan |
| `villains.guest` | tamu |
| `villains.hidden` | Tidak dimasukkan ke game |
| `villains.flip` | Kenapa? |
| `villains.back` | Kembali |
| `villains.liq` | Likuiditas pool |
| `villains.vol` | Volatilitas per jam |
| `villains.top10` | 10 pemegang teratas |
| `villains.sells` | Jual per beli (24 jam) |
| `villains.age` | Umur pool |
| `villains.score` | Skor GeckoTerminal |
| `villains.hours` | j |
| `villains.updated` | Diperbarui |
| `arch.warden` | Penjaga |
| `arch.jitter` | Si Gelisah |
| `arch.hoarder` | Si Tamak |
| `arch.dumper` | Si Pembuang |
| `arch.frostbite` | Si Beku |
| `arch.printer` | Si Pencetak |
| `arch.fresh` | Cat Basah |
| `archd.warden` | Pasar tenang. Tangannya lambat, jagaannya rapat. |
| `archd.jitter` | Harga berayun lebih dari 25% per jam. Serangannya cepat dan zig-zag. |
| `archd.hoarder` | Segelintir wallet memegang sebagian besar suplai, jadi ia membawa anak buah. |
| `archd.dumper` | Hari ini penjual lebih banyak dari pembeli. Pukulannya 25% lebih keras. |
| `archd.frostbite` | Penerbit bisa membekukan akun token. Ia bisa membekukanmu 1,5 detik. |
| `archd.printer` | Penerbit masih bisa mencetak token baru. Ia pulih sekali di setiap duel. |
| `archd.fresh` | Pool ini belum berumur sehari, jadi hadiahnya dibagi dua. |
| `rules.title` | Cara villain dibentuk |
| `rules.body` | Setiap statistik berasal dari satu data CoinGecko. Tidak ada penyesuaian manual per token. |
| `rules.c1` | Statistik |
| `rules.c2` | Data |
| `rules.c3` | Aturan |
| `rules.speed` | Kecepatan serangan |
| `rules.speedD` | OHLCV, 24 candle per jam |
| `rules.speedR` | jeda = 2,0 dtk − 3 × volatilitas per jam, dibatasi 0,6 sampai 2,0 dtk |
| `rules.hp` | Nyawa |
| `rules.hpD` | Likuiditas pool |
| `rules.hpR` | 100 × log10(likuiditas ÷ $1.000) |
| `rules.prize` | Hadiah |
| `rules.prizeD` | Likuiditas pool |
| `rules.prizeR` | 0,5% likuiditas per hari, dibagi untuk 100 tangkapan. Kalau semua pemenang menjual bersamaan, harga hanya bergeser sekitar 2%. |
| `rules.minions` | Anak buah |
| `rules.minionsD` | Porsi 10 pemegang teratas |
| `rules.minionsR` | satu anak buah per 10%, maksimal empat |
| `rules.dump` | Mode Dump |
| `rules.dumpD` | Jual dan beli 24 jam |
| `rules.dumpR` | jual lebih banyak dari beli: pukulan 25% lebih keras |
| `rules.skills` | Bekukan dan Cetak |
| `rules.skillsD` | Freeze dan mint authority |
| `rules.skillsR` | otoritas yang masih aktif memberi villain skill tersebut |
| `rules.filter` | Penyaring |
| `rules.filterD` | Skor GeckoTerminal, tanda honeypot |
| `rules.filterR` | skor di bawah 50 atau honeypot: koin tidak pernah muncul |
| `check.title` | Kamu punya Seeker Genesis Token? |
| `check.body` | Sambungkan wallet dan kami cek token itu di mainnet. Pemegangnya bermain untuk hadiah penuh. Yang lain tetap bisa bermain sebagai tamu dengan seperempat hadiah. |
| `check.connect` | Sambungkan wallet |
| `check.checking` | Membaca mainnet… |
| `check.yes` | Seeker Genesis Token #{n} ditemukan. Kamu bermain untuk hadiah penuh. |
| `check.no` | Tidak ada Seeker Genesis Token di wallet ini. Kamu tetap bisa bermain sebagai tamu. |
| `check.disconnect` | Putuskan |
| `check.paste` | Atau tempel alamat apa saja |
| `check.go` | Cek |
| `wallet.title` | Pilih wallet |
| `wallet.detected` | Terpasang |
| `wallet.get` | Pasang |
| `wallet.connecting` | Menunggu {w}… |
| `wallet.close` | Tutup |
| `wallet.note` | Hanya membaca. Halaman ini tidak pernah meminta transaksi. |
| `proof.title` | Setiap klaim tercatat di Solana |
| `proof.body` | Langsung dari devnet: mint hadiah, treasury yang membayar biaya, dan klaim terbaru beserta memonya. |
| `proof.mint` | Mint hadiah (SNATCH) |
| `proof.treasury` | Treasury |
| `proof.left` | Sisa hadiah |
| `proof.claims` | Jumlah klaim |
| `proof.latest` | Klaim terbaru |
| `proof.none` | Belum ada klaim hari ini. |
| `sponsor.title` | Mau bikin airdrop? |
| `sponsor.body` | Danai perburuan, bukan daftar alamat. Batas harianmu mengikuti likuiditasmu sendiri, setiap Seeker dapat satu kesempatan, dan setiap pembayaran adalah transaksi Solana yang publik. |
| `sponsor.p1` | Batas mengikuti likuiditas |
| `sponsor.p2` | Satu pemain per Seeker |
| `sponsor.p3` | Dibayar dan tercatat on-chain |
| `faq.title` | Pertanyaan |
| `faq.q1` | Apakah hadiahnya uang sungguhan? |
| `faq.a1` | Belum. Selama MVP hadiahnya SNATCH di Solana devnet yang tidak punya nilai pasar. Angka dolar menunjukkan nilai tangkapan yang sama di kampanye yang didanai. |
| `faq.q2` | Apakah harus punya Seeker? |
| `faq.a2` | Tidak. Semua ponsel Android dengan wallet Solana bisa main. Seeker Genesis Token membuka hadiah penuh. |
| `faq.q3` | Bagaimana kalau kamera mati? |
| `faq.a3` | Koin melayang di atas ruangan bergambar, dan kamu geser layar untuk melihat sekeliling. Selebihnya sama. |
| `faq.q4` | Kenapa sebuah koin tidak muncul? |
| `faq.a4` | Kalau skor GeckoTerminal-nya di bawah 50 atau ditandai honeypot, kami tidak memasukkannya. Game tidak boleh menggiring orang ke jebakan. |
| `faq.q5` | Bisakah klaim koin yang sama dua kali? |
| `faq.a5` | Satu kali per koin per hari untuk setiap wallet. Yang kami cek adalah memo klaim on-chain. |
| `footer.data` | Data pasar disediakan oleh CoinGecko |
| `footer.privacy` | Privasi |
| `footer.terms` | Ketentuan |
| `footer.source` | Kode sumber |
| `footer.made` | Dibangun di Solana devnet. Bukan nasihat keuangan. |

</details>

### Semua teks di aplikasi

Teks aplikasi Android dalam bahasa Indonesia yang ditulis tangan (`app/src/snatch/strings/id.ts`).

<details>
<summary>Tampilkan 113 kunci</summary>

| Kunci | Bahasa Indonesia (ditulis tangan) |
|---|---|
| `tab.hunt` | Buru |
| `tab.proof` | Bukti |
| `tab.me` | Saya |
| `hunt.kicker` | Penjaga hari ini |
| `hunt.title` | Airdrop yang harus kamu rebut. |
| `hunt.nearby` | {n} koin di sekitar |
| `hunt.loading` | Memanggil penjaga hari ini… |
| `hunt.error` | Penjaga tidak bisa dihubungi. Tarik ke bawah untuk mencoba lagi. |
| `hunt.tap` | Ketuk satu koin |
| `hunt.updated` | Data CoinGecko, {time} |
| `hunt.camera` | Kamera |
| `hunt.room` | Kamar |
| `hunt.cameraDenied` | Kamera mati, jadi penjaga menunggu di kamar gambar. |
| `hunt.hiddenTitle` | Disembunyikan hari ini |
| `hunt.hiddenBody` | Koin ini gagal cek keamanan, jadi tidak ada yang memperebutkannya. |
| `hunt.caught` | SNATCH × {n} |
| `card.attack` | Memukul tiap {s} dtk |
| `card.hp` | {n} HP |
| `card.helpers` | {n} anak buah |
| `card.prize` | {amount} per tangkapan |
| `card.guest` | tamu {amount} |
| `arch.warden` | Penjaga |
| `arch.jitter` | Si Gelisah |
| `arch.hoarder` | Si Tamak |
| `arch.dumper` | Si Pembuang |
| `arch.frostbite` | Si Beku |
| `arch.printer` | Si Pencetak |
| `arch.fresh` | Cat Basah |
| `archd.warden` | Pasar tenang. Tangannya lambat, jagaannya rapat. |
| `archd.jitter` | Harga berayun lebih dari 25% per jam. Serangannya cepat dan zig-zag. |
| `archd.hoarder` | Segelintir wallet memegang sebagian besar suplai, jadi ia membawa anak buah. |
| `archd.dumper` | Hari ini penjual lebih banyak dari pembeli. Pukulannya 25% lebih keras. |
| `archd.frostbite` | Penerbit bisa membekukan akun token. Ia bisa membekukanmu 1,5 detik. |
| `archd.printer` | Penerbit masih bisa mencetak token baru. Ia pulih sekali di setiap duel. |
| `archd.fresh` | Pool ini belum berumur sehari, jadi hadiahnya dibagi dua. |
| `duel.guard` | Penjaga |
| `duel.helpers` | Sisa anak buah |
| `duel.you` | Kamu |
| `duel.hint` | Ketuk cepat. Ia membalas tiap {s} dtk. |
| `duel.hint2` | Ketuk untuk memukul. Geser saat ia menyala untuk menghindar. Ia mengayun tiap {s} dtk. |
| `duel.swipe` | Geser sekarang! |
| `duel.dodged` | Lolos |
| `duel.frozen` | Beku 1,5 dtk |
| `duel.healed` | Ia mencetak penyembuh |
| `duel.win` | Tertangkap |
| `duel.lose` | Penjaga mempertahankan koinnya. |
| `duel.again` | Lawan lagi |
| `duel.another` | Koin lain |
| `duel.stats` | {hits} ketukan dalam {s} dtk |
| `duel.start` | Mulai duel |
| `duel.practice` | Ronde latihan. Sambungkan wallet untuk merebut hadiahnya. |
| `duel.connect` | Sambungkan wallet |
| `duel.locking` | Mengunci hadiah untuk wallet-mu… |
| `duel.locked` | Hadiah dikunci untuk wallet-mu |
| `duel.seekerPrize` | Hadiah Seeker |
| `duel.guestPrize` | Hadiah tamu, 25% |
| `duel.skills` | Kemampuannya |
| `duel.skill.dump` | Penjual lebih banyak dari pembeli: pukulannya 15, bukan 12. |
| `duel.skill.freeze` | Otoritas freeze aktif: sekali per duel, ketukanmu terkunci 1,5 dtk. |
| `duel.skill.mint` | Otoritas mint aktif: sekali per duel, ia memulihkan 20% HP. |
| `duel.skill.fresh` | Pool belum berumur 24 jam: hadiahnya dibagi dua. |
| `duel.skill.helpers` | Anak buahnya menahan pukulan pertama. Masing-masing 40 HP. |
| `duel.skill.none` | Tanpa trik. Hanya HP dan ayunan yang stabil. |
| `duel.winBody` | {amount} dalam SNATCH menunggu. Kamu tanda tangan, treasury membayar biayanya. |
| `duel.winPractice` | Tadi latihan. Sambungkan wallet, tangkapan berikutnya dibayar. |
| `duel.claim` | Tanda tangan dan klaim |
| `duel.signing` | Menunggu wallet-mu… |
| `duel.sending` | Mengirim ke Solana devnet… |
| `duel.claimed` | Masuk ke wallet-mu |
| `duel.claimedBody` | {amount} SNATCH terkirim. Transaksi {sig}. |
| `duel.explorer` | Lihat di Explorer |
| `duel.back` | Kembali berburu |
| `duel.gone` | Koin ini sudah tidak dijaga. Tarik daftar buruan untuk memperbarui. |
| `proof.kicker` | Bukti on-chain |
| `proof.title` | Setiap tangkapan adalah transaksi devnet. |
| `proof.left` | Sisa SNATCH di treasury |
| `proof.claims` | Klaim tercatat |
| `proof.treasury` | Treasury |
| `proof.mint` | Mint hadiah |
| `proof.fees` | Sisa SOL untuk biaya |
| `proof.latest` | Klaim terbaru |
| `proof.none` | Belum ada klaim. |
| `proof.loading` | Membaca devnet… |
| `proof.data` | Data pasar dari CoinGecko |
| `me.kicker` | Pojokmu |
| `me.wallet` | Wallet |
| `me.connect` | Sambungkan wallet |
| `me.disconnect` | Putuskan |
| `me.noWallet` | Belum ada wallet. Kamu tetap bisa latihan. |
| `me.seeker` | Seeker Genesis Token |
| `me.seekerYes` | Seeker terverifikasi #{n}. Hadiah penuh di setiap tangkapan. |
| `me.seekerYesPlain` | Seeker terverifikasi. Hadiah penuh di setiap tangkapan. |
| `me.seekerNo` | Wallet ini tidak punya Genesis Token. Kamu main sebagai tamu dengan 25% hadiah. |
| `me.checking` | Memeriksa mainnet… |
| `me.theme` | Tema |
| `me.system` | Sistem |
| `me.light` | Terang |
| `me.dark` | Gelap |
| `me.language` | Bahasa |
| `me.search` | Cari di 200+ bahasa |
| `me.machine` | Terjemahan mesin |
| `me.more` | Lainnya |
| `me.site` | Situs |
| `me.privacy` | Privasi |
| `me.terms` | Ketentuan |
| `me.devnet` | Hadiah berupa token devnet tanpa nilai uang. |
| `me.version` | Versi {v} |
| `err.cancel` | Permintaan wallet ditutup. |
| `err.generic` | Ada yang salah: {msg} |
| `time.now` | baru saja |
| `time.min` | {n} mnt lalu |
| `time.hour` | {n} jam lalu |
| `time.day` | {n} hr lalu |

</details>

## Desain

Snatchdrop dibuat agar terasa seperti brosur arcade cetak, bukan dasbor. Tampilannya sama di aplikasi dan di situs.

### Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| Signal | `#ff5b24` | Aksi utama, logo, latar ikon aplikasi, cincin fokus |
| Gold | `#ffc233` | Hadiah, sorotan, konfeti |
| Cobalt | `#2c45ff` | Tautan, sisi pemain dalam duel |
| Mint | `#19c59a` | Sukses, klaim yang berhasil, harga naik |
| Brick | `#b8321a` | Kerusakan, error, harga turun |
| Ice | `#8fd8ff` | Efek beku Frostbite |
| Night | `#16120e` | Latar tema gelap, layar splash |
| Cream | `#f2ecdf` | Latar tema terang |
| Room | `#2a2620` | Gambar ruangan di belakang koin |

Kedua tema dibangun dari token yang sama: tema terang mencetak tinta di atas krem, tema gelap mencetak krem di atas night. Situs mengikuti pengaturan sistem sampai pengunjung menekan tombol tema; aplikasi menawarkan System, Light, dan Dark.

### Huruf

| Huruf | Kegunaan |
|---|---|
| Archivo 700 (variabel di web, potongan statis di aplikasi) | Judul, angka penting (darah, hadiah), tombol |
| IBM Plex Mono Regular dan SemiBold | Data: alamat, memo, statistik, waktu, keterangan |

### Bentuk dan gerak

- Garis tinta tebal dan bayangan offset yang tegas, bukan blur dan gradasi.
- Koin naik-turun dengan ritmenya masing-masing dan bergeser mengikuti sensor gerak; di situs koin bergeser mengikuti penunjuk.
- Nyala penjaga saat ancang-ancang adalah satu-satunya animasi yang wajib dibaca pemain, jadi itulah yang paling terang di layar.
- Semua animasi di situs berhenti saat `prefers-reduced-motion: reduce`.

### Gambar

Tujuh potret penjaga, minion, tanda logo, dan gambar ruangan digambar khusus untuk Snatchdrop sebagai gambar vektor (`design/art/`) lalu dirender ke PNG untuk aplikasi. Logo dompet adalah tanda resmi dari setiap dompet.

## Aksesibilitas

| Bagian | Yang dilakukan |
|---|---|
| Keyboard | Tautan "Skip to content", cincin `:focus-visible` yang jelas dengan warna signal, setiap koin dan kartu di situs bisa dijangkau dan dipakai dengan keyboard |
| Pembaca layar | Koin punya label seperti "Punch: Warden"; ticker berlabel "Trending Solana pools on CoinGecko"; tombol punya teks, bukan hanya ikon |
| Gerak | `prefers-reduced-motion` mematikan efek melayang, membalik, dan konfeti di situs |
| Bahasa | `<html lang>` dan `dir` mengikuti bahasa yang dipilih, sehingga pembaca layar memilih suara yang tepat dan aksara kanan-ke-kiri dibaca dengan urutan yang benar |
| Warna | Harga memakai warna sekaligus tanda (`+` / `−`); trik penjaga ditulis dengan kata-kata, bukan hanya ikon |
| Target sentuh | Tombol utama di aplikasi setinggi minimal 48 dp; duel menerima ketukan di mana saja di arena |

## Performa

| Item | Hasil ukur |
|---|---|
| JavaScript situs | 299 KB, 93 KB setelah gzip, satu bundle |
| CSS situs | 36 KB |
| Font | File WOFF2 per aksara, hanya dimuat bila aksara itu dipakai |
| Terjemahan | Hanya file bahasa yang dipilih yang diambil; Inggris dan Indonesia ikut di bundle |
| Cache API | Cache edge 5 menit untuk penjaga, 30 detik untuk bukti, 60 detik untuk cek Seeker; cache CoinGecko di memori fungsi yang masih hangat |
| Panggilan CoinGecko | Paling banyak 21 per pembaruan, paralel; satu pembaruan melayani semua pengunjung selama 5 menit |
| Data aplikasi | React Query menyimpan setiap jawaban; daftar Hunt diperbarui setiap 5 menit, Proof setiap 30 detik |
| Penyimpanan aplikasi | MMKV (sinkron, native) untuk bahasa, tema, ruangan atau kamera, dan penghitung tangkapan |

## Keamanan dan privasi

### Kunci

| Rahasia | Tempat disimpan | Tidak pernah ada di |
|---|---|---|
| Kunci CoinGecko API | Environment variable Vercel | APK, bundle situs, repositori |
| Kunci treasury devnet | Environment variable Vercel, `.env.local` developer | APK, bundle situs, repositori, log |
| Rahasia penanda tangan duel | Environment variable Vercel | APK, bundle situs, repositori |
| Kunci tanda tangan rilis | Folder di direktori home developer | Repositori, hasil build |

`.gitignore` mengecualikan `.env*` (kecuali `.env.example`), `*.jks`, `*.keystore`, `keystore.properties`, file keypair, hasil build, dan APK.

### Yang bisa dan tidak bisa dilakukan treasury

- Treasury memegang SOL devnet untuk biaya dan suplai SNATCH. Treasury tidak punya dana mainnet.
- API hanya mengirim klaim yang ia susun sendiri, dan hanya setelah pemain menandatanganinya.
- Dompet pemain hanya menandatangani klaim; Snatchdrop tidak pernah meminta tanda tangan lain dan tidak pernah melihat kunci privat.

### Data yang dipakai

| Data | Kenapa | Disimpan? |
|---|---|---|
| Alamat dompet publik | Cek Seeker, duel, klaim | Hanya di chain, dalam klaim yang ditandatangani pemain |
| Hasil duel | Memeriksa klaim | Tidak |
| Negara (dari IP, oleh Vercel) | Memilih bahasa awal situs | Tidak, dan kode Snatchdrop tidak pernah melihat IP-nya |
| Tema, bahasa, ruangan atau kamera, jumlah tangkapan | Pengaturan | Hanya di perangkat |
| Gambar kamera | Menggambar ruangan | Tidak pernah keluar dari ponsel, tidak pernah direkam |
| Sensor gerak | Menggeser tampilan | Tidak pernah keluar dari ponsel |

Tidak ada akun, cookie, analitik, atau pelacak iklan. Teks lengkapnya ada di [snatchdrop.vercel.app/privacy](https://snatchdrop.vercel.app/privacy).

### Izin Android

| Izin | Kenapa | Dideklarasikan di |
|---|---|---|
| `CAMERA` | Tampilan ruangan di belakang koin, hanya setelah pemain mengetuk **Camera** | `app.json` dan plugin expo-camera, dengan alasan "Snatchdrop shows the coins in the room around you." |
| `INTERNET` | API Snatchdrop | bawaan |
| `VIBRATE` | Haptic | `app.json` |
| `RECORD_AUDIO`, `SYSTEM_ALERT_WINDOW`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE` | Tidak dibutuhkan | Dihapus dengan `blockedPermissions` |

## Pengujian dan verifikasi

| Pemeriksaan | Perintah atau metode | Hasil | Tanggal |
|---|---|---|---|
| Cek tipe aplikasi | `npx tsc --noEmit` di `app/` | Lolos, 0 error | 12 Des 2026 |
| Cek tipe dan build situs | `npm run build` di `web/` | Lolos | 12 Des 2026 |
| Proyek native Android | `npx expo prebuild -p android --clean` | Lolos, tanda tangan rilis disisipkan oleh plugin | 12 Des 2026 |
| APK rilis | `./gradlew assembleRelease` | Lolos (gradlew assembleRelease, 98.4 MB; SHA-256: `4a11e98fc70cfd8cb797b6f1f844f23b9d854db58447575351efac95f1454947`) | 12 Des 2026 |
| Tanda tangan APK | `apksigner verify --print-certs` | Ditandatangani CN=Snatchdrop, O=Snatchdrop, C=ID | 12 Des 2026 |
| API end to end | `node scripts/api-test.mjs`: villains → duel → claim → pemain menandatangani → submit, terhadap CoinGecko dan devnet live | Klaim terkonfirmasi di devnet, transaksi `5wcBtEkC…eMzZ4UUCV` | 11 Des 2026 |
| API produksi | `curl` ke setiap rute | `villains` 200 (10 koin, 2 disembunyikan), `stats` 200, `geo` 200, `seeker` 200 / 400, `duel` 400 untuk dompet salah, `claim` 405 untuk GET | 12 Des 2026 |
| Situs di browser nyata | Playwright (Chromium): memuat, koin, kartu penjaga, duel latihan, tema, tiga bahasa, cek Seeker, lebar ponsel | 10 kartu, 5 koin, duel latihan dimenangkan (31 ketukan), tema gelap diterapkan, bahasa Indonesia, Jepang, dan Arab (kanan ke kiri) tampil, cek Seeker menjawab, tidak ada scroll horizontal di 390 px | 11 Des 2026 |
| Matematika penjaga | Contoh perhitungan di atas dihitung ulang manual dari jawaban live | Cocok (darah 253, serangan 1,68 dtk, 1 pembantu, $16,88 per tangkapan) | 12 Des 2026 |
| Terjemahan | Jumlah kunci per file bahasa | 213 file situs × 163 kunci, 213 bahasa aplikasi × 113 kunci, tidak ada kunci yang hilang | 12 Des 2026 |

## Hasil uji, 13 Desember 2026

| Pemeriksaan | Perintah atau cara | Hasil |
|---|---|---|
| Tipe web | `npx tsc --noEmit` di `web/` | Lolos |
| Build web | `npm run build` di `web/` | Lolos |
| Tipe aplikasi | `npx tsc --noEmit` di `app/` | Lolos |
| Terjemahan | `node scripts/check-locales.mjs --dry` di `web/` | 0 teks jatuh ke bahasa Inggris, web dan aplikasi |
| APK rilis | `gradlew assembleRelease` | Lolos, 98.4 MB (SHA-256: `4a11e98fc70cfd8cb797b6f1f844f23b9d854db58447575351efac95f1454947`) |
| Tanda tangan APK | `apksigner verify --print-certs` | Ditandatangani `CN=Snatchdrop, O=Snatchdrop, C=ID`, bukan kunci debug |
| Metadata APK | `aapt dump badging` | `app.snatchdrop`, versionCode 1, versionName 1.0.0, minSdk 24 |
| Di emulator | Emulator Android 15 dengan Fake Wallet Mobile Wallet Adapter | Guard live dimuat dari `/api/villains`; wallet terhubung; duel melawan CALYPSO menang (25 ketukan); layar klaim membuka wallet untuk tanda tangan |
| API produksi | `curl` ke produksi | `/api/villains`, `/api/stats`, `/api/seeker?wallet=<alamat>`, `/api/geo` menjawab 200 |

## Pemecahan masalah

| Gejala | Penyebab | Solusi |
|---|---|---|
| Dompet tidak terbuka saat mengetuk **Connect wallet** | Belum ada dompet Mobile Wallet Adapter yang terpasang | Pasang Seed Vault Wallet (Seeker), Phantom, Solflare, atau Fake Wallet di emulator |
| Phantom menampilkan transaksi kosong atau gagal | Phantom berada di mainnet | Nyalakan *Settings → Developer Settings → Testnet Mode* |
| "Blockhash not found" atau klaim gagal setelah jeda lama | Transaksi klaim berlaku sekitar satu menit | Ketuk **Sign and claim** lagi; transaksi baru disusun setiap kali |
| "You already took today's … drop" | Satu klaim per koin per dompet per hari UTC | Pilih koin lain, atau kembali setelah 00.00 UTC |
| "Today's … drop is fully claimed" | Jatah harian koin sudah habis | Pilih koin lain |
| "This coin is no longer guarded" | Koin keluar dari daftar trending CoinGecko | Tarik daftar Hunt ke bawah untuk memuat ulang |
| "Duel ticket expired. Start a new duel." | Duel dimulai terlalu lama sebelum klaim | Kembali dan mulai duel baru |
| Kamera tetap hitam | Izin kamera ditolak | Izinkan di pengaturan Android, atau tetap bermain di mode Room |
| Cek Seeker menyatakan tamu padahal di Seeker | Dompet yang terhubung bukan dompet yang memegang Genesis Token | Hubungkan akun Seed Vault yang memegang token itu |
| Situs terbuka dalam bahasa yang tidak diduga | Pilihan berdasarkan negara | Pilih bahasa di menu header (akan diingat), atau pakai `?lang=en` |
| `/api/villains` menjawab 502 | CoinGecko tidak terjangkau, kunci salah, atau batas laju | Periksa `COINGECKO_API_KEY`; sementara itu situs menampilkan snapshot tersimpan |
| Fungsi Vercel crash dengan `ERR_REQUIRE_ESM` yang menyebut `uuid` | `uuid` baru yang hanya ESM di bawah `rpc-websockets` | Pertahankan entri `overrides` di `web/package.json` dan pasang ulang dengan `npm ci` |
| Fungsi Vercel crash saat mengimpor `@solana/spl-token` | Paket itu tidak termuat di dalam bundle fungsi | Pakai helper di `web/api/_lib/solana.js` |
| `npm ci` gagal dengan `EPERM` di Windows | Dev server yang berjalan sedang membuka file binary native | Hentikan dev server, lalu jalankan `npm ci` lagi |
| `expo prebuild` gagal dengan "Cannot find module './android'" | Instalasi `@expo/config-plugins` rusak | Hapus `app/node_modules` lalu jalankan `npm ci` |
| Windows: `ninja: error: mkdir(CMakeFiles/...): No such file or directory` di task `buildCMakeRelWithDebInfo` | Path build native lebih panjang dari batas 260 karakter Windows karena proyek ada di folder yang dalam | Build dari salinan di folder nyata yang pendek seperti `E:\sd\app` (lihat [Membangun APK rilis](#membangun-apk-rilis)) |
| `adb install` gagal dengan `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Build debug dengan kunci lain sudah terpasang | `adb uninstall app.snatchdrop`, lalu pasang lagi |
| Build rilis ditandatangani kunci debug | `keystore.properties` tidak ditemukan | Atur `SNATCHDROP_SIGNING` atau buat `~/.snatchdrop-release/keystore.properties`, lalu jalankan `expo prebuild --clean` |

## Keterbatasan yang diketahui

| Keterbatasan | Dampak | Rencana |
|---|---|---|
| Hadiah ada di devnet | SNATCH tidak punya nilai pasar | Kampanye sponsor di mainnet |
| Daftar trending berubah setiap beberapa menit | Sebuah koin bisa keluar dari daftar antara membuka duelnya dan memulai duel; aplikasi lalu memberi tahu | Membiarkan duel koin tetap terbuka sepanjang hari setelah koin itu tampil |
| Proof menghitung 200 tanda tangan terakhir akun SNATCH treasury | Klaim yang lebih lama tidak ikut dihitung di layar Proof | Menelusuri seluruh riwayat, atau mengindeks klaim |
| Cache CoinGecko di dalam fungsi hanya hidup selama instance itu hangat | Dua instance bisa berbeda beberapa menit | Cache edge di depannya sudah menyajikan satu salinan untuk semua orang |
| Batas harian ditegakkan oleh API, berdasarkan memo publik | Aturannya bisa diperiksa siapa pun, tetapi ditegakkan di luar chain | Memindahkan batas ke program on-chain yang juga menyimpan deposit sponsor |
| Ruangan kamera adalah lapisan 2D | Koin tidak menempel ke permukaan nyata | Deteksi bidang dengan ARCore |
| Cek Seeker butuh RPC mainnet | RPC publik yang lambat bisa menunda pengecekan | RPC khusus di produksi |

## Pertanyaan yang sering diajukan

**Apakah ini uang sungguhan?**
Tidak selama MVP. Hadiahnya token SNATCH di Solana devnet tanpa nilai pasar. Jumlah dolar di samping setiap hadiah adalah bayaran tangkapan yang sama dalam kampanye berdana, dihitung dari data CoinGecko.

**Apakah aku butuh SOL untuk bermain?**
Tidak. Treasury membayar biaya jaringan setiap klaim, dan klaim pertama juga membayar akun token SNATCH milikmu.

**Apakah aku butuh Seeker?**
Tidak. Ponsel Android apa pun dengan dompet Mobile Wallet Adapter bisa dipakai. Seeker Genesis Token memberi hadiah penuh; tanpa itu kamu bermain sebagai tamu untuk 25%.

**Kenapa tidak bisa dimainkan di browser?**
Game ini butuh kamera, sensor gerak, haptic, dan dompet yang menandatangani di perangkat yang sama. Situs menampilkan penjaga hari ini dan memberimu duel latihan, tetapi duel sungguhan dan klaimnya ada di aplikasi.

**Dari mana koin-koinnya berasal?**
Pool Solana yang trending di CoinGecko dalam 24 jam terakhir, diperbarui setiap lima menit. Koin yang gagal cek keamanan tidak ditampilkan dan dicantumkan beserta alasannya.

**Kenapa penjaga koin besar begitu kuat?**
Darah bertambah mengikuti logaritma likuiditas pool. Pool yang sepuluh kali lebih dalam menambah 100 darah, jadi koin besar lebih sulit tetapi tidak pernah mustahil.

**Bisakah dicurangi dengan banyak dompet?**
Kamu bisa bermain dengan banyak dompet sebagai tamu, tetapi masing-masing hanya mendapat seperempat hadiah, masing-masing hanya bisa mengambil setiap koin sekali sehari, jatah harian setiap koin dibatasi, dan hadiah penuh butuh Seeker Genesis Token, yang hanya ada satu per ponsel.

**Apakah Snatchdrop menyuruhku membeli koin-koin ini?**
Tidak. Trik seorang penjaga menggambarkan risiko di data token itu (freeze authority, mint authority, tekanan jual, pemegang yang terpusat). Koin yang tampak seperti jebakan tidak ditampilkan sama sekali.

**Apa yang direkam kamera?**
Tidak ada. Gambarnya digambar di belakang koin di ponselmu dan tidak pernah keluar dari ponsel.

**Kenapa devnet?**
Supaya seluruh alurnya nyata (dompet nyata, tanda tangan nyata, transaksi yang terkonfirmasi nyata) tanpa mempertaruhkan uang siapa pun selama game ini masih baru.

**Bagaimana cara memastikan sebuah klaim benar-benar terjadi?**
Buka transaksinya dari aplikasi, tab Proof, atau situs di Solana Explorer. Memonya berbunyi `snatchdrop|v1|<hari>|<token>`.

**Apa yang terjadi pukul 00.00 UTC?**
Hari baru dimulai: setiap dompet bisa mengambil jatah setiap koin lagi, dan jatah harian setiap koin diisi ulang berdasarkan pool-nya pada saat itu.

**Bahasa apa saja yang didukung?**
215, dipilih otomatis dari negaramu atau bahasa ponselmu. Bahasa Inggris dan Indonesia ditulis tangan; sisanya diterjemahkan mesin dan ditandai demikian.

**Apakah dompetku aman?**
Snatchdrop hanya meminta dompetmu menandatangani transaksi klaim yang kamu lihat. Snatchdrop tidak pernah melihat kunci privatmu dan tidak pernah meminta tanda tangan lain.

**Apa berikutnya?**
Kampanye berdana tempat tim token menyediakan token sungguhan di mainnet, notifikasi saat jatah baru dibuka, dan papan mingguan untuk pemilik Seeker. Lihat [peta jalan](#peta-jalan).

## Persyaratan track, satu per satu

| Persyaratan | Cara Snatchdrop memenuhinya | Lokasi |
|---|---|---|
| Mulai dari template resmi | Dibuat dari template Expo milik Solana Mobile (`@solana/kit` + `@wallet-ui/react-native-kit`, Mobile Wallet Adapter sudah terpasang), lalu dibangun ulang menjadi game ini | `app/` |
| Aplikasi Android native | Expo SDK 58 / React Native 0.88, dikompilasi menjadi APK native. Tanpa web view, tanpa situs yang dibungkus | `app/` |
| Alur dompet yang berfungsi | Connect dan sign lewat Mobile Wallet Adapter; klaim ditandatangani dompet pemain dan terkonfirmasi di devnet | `providers.tsx`, `duel.tsx`, `me.tsx` |
| CoinGecko API sebagai inti | Koin yang muncul, setiap statistik penjaga, setiap hadiah, dan filter keamanan berasal dari tiga endpoint on-chain CoinGecko | `web/api/_lib/villain.js`, [Cara CoinGecko API dipakai](#cara-coingecko-api-dipakai) |
| Atribusi CoinGecko | Di jawaban API, di layar Hunt dan Proof, dan di situs | [Atribusi](#atribusi) |
| Kunci API tidak ada di APK | Semua panggilan CoinGecko lewat API Snatchdrop; kuncinya hanya ada di environment variable server | `web/api/_lib/cg.js` |
| Sudah di-deploy | Situs dan API live; hadiah di devnet | [snatchdrop.vercel.app](https://snatchdrop.vercel.app) |
| APK yang bisa dipasang, ditautkan dari README | APK rilis bertanda tangan | [GitHub release v1.0.0](https://github.com/bryankwandou/snatchdrop/releases/latest/download/snatchdrop.apk) |
| Video demo maksimal 3 menit | Walkthrough dengan narasi, menampilkan alur dompet | [X (1:35)](https://x.com/nayrbryanGaming/status/2132066264768233639) · [walkthrough.mp4](https://snatchdrop.vercel.app/media/walkthrough.mp4) |
| README dengan langkah setup, `.env.example`, bagian CoinGecko dan Solana Mobile, tangkapan layar | File ini, `.env.example` di folder utama, tangkapan layar di `docs/screens/` | |
| Hanya masuk akal di ponsel | Ruangan kamera, sensor gerak, haptic, dompet di perangkat yang sama, Seeker Genesis Token | [Kenapa hanya masuk akal di ponsel](#kenapa-hanya-masuk-akal-di-ponsel) |
| Fitur khusus Seeker (bonus) | Cek Seeker Genesis Token dengan nomor anggota, hadiah penuh untuk pemilik Seeker | `web/api/seeker.js` |
| Siap untuk dApp Store (bonus) | Nama paket, kunci tanda tangan, teks listing, dan aset sudah disiapkan | [Menerbitkan ke Solana dApp Store](#menerbitkan-ke-solana-dapp-store) |
| Dibuat selama hackathon | Proyek baru, dimulai dan dibangun pada Desember 2026 | Riwayat git |

## Karya terdahulu

| Karya terdahulu | Yang ditunjukkannya | Yang diubah Snatchdrop |
|---|---|---|
| Pokémon GO (2016) | Berburu sesuatu di ruang sekitar lewat kamera menyenangkan bagi jutaan orang | Yang diburu adalah token sungguhan, dan penjaganya dibangun dari pasar token itu |
| BONK untuk pemilik Saga (2023), SKR untuk pemilik Seeker (2026) | Pemilik ponsel menyambut airdrop | Airdrop harus direbut, sekali per koin per hari, dan hadiah penuh terikat pada satu Genesis Token per ponsel |
| Airdrop klasik | Token gratis menyebarkan proyek dengan cepat | Token gratis diborong farmer dan dibuang; Snatchdrop membatasi setiap jatah sesuai likuiditas pool-nya |
| Game play-to-earn seperti Axie Infinity | Imbalan untuk bermain mendatangkan pemain | Imbalan tanpa usaha dan banyak akun per orang merusak ekonomi game itu; Snatchdrop butuh usaha dan menghitung satu pemain per Seeker |

## Riset di balik desain

| Sumber | Isinya | Muncul di mana |
|---|---|---|
| Messias, Yaish, Livshits, "Airdrops: Giving Money Away Is Harder Than It Seems", [arXiv 2312.02752](https://arxiv.org/abs/2312.02752) | Airdrop besar sering cepat dijual dan direbut farmer yang memakai banyak alamat | Airdrop harus direbut; batas harian per koin |
| Douceur, "The Sybil Attack", IPTPS 2002 | Tanpa identitas yang langka, satu pihak bisa menyamar menjadi banyak pihak | Satu Seeker Genesis Token per pemain |
| Norton, Mochon, Ariely, "The IKEA effect: When labor leads to love", Journal of Consumer Psychology, 2012 | Orang lebih menghargai sesuatu yang mereka usahakan daripada yang diberikan begitu saja | Duel sebelum klaim |
| Harga harian CoinGecko untuk SKR, 22 sampai 31 Januari 2026 | SKR turun dari sekitar $0,045 menjadi sekitar $0,016 setelah airdrop Seeker | Pernyataan masalah |
| Matematika market maker constant-product (`x × y = k`) | Menjual 1% cadangan token sebuah pool menggeser harga sekitar 2% | Batas harian 0,5% dari likuiditas |

## Peta jalan

### Selesai di build ini

- [x] Penjaga live dari pool Solana trending, OHLCV, dan informasi token CoinGecko
- [x] Filter keamanan (skor GeckoTerminal, tanda honeypot, likuiditas, data yang tidak ada)
- [x] Ruangan kamera dengan gambar ruangan sebagai cadangan, paralaks sensor gerak, haptic
- [x] Duel ketuk-dan-hindar dengan tujuh jenis penjaga, pembantu, efek beku, dan pemulihan
- [x] Connect dan sign lewat Mobile Wallet Adapter
- [x] Cek Seeker Genesis Token di mainnet dengan nomor anggota
- [x] Klaim SNATCH di devnet dengan biaya dibayarkan dan memo publik
- [x] Layar bukti dan endpoint statistik publik
- [x] Situs dengan penjaga live, duel latihan, cek Seeker, bukti, unduhan APK, 215 bahasa, tema terang dan gelap, bahasa dipilih dari negara pengunjung
- [x] Aplikasi dalam 215 bahasa, dipilih dari bahasa ponsel
- [x] APK rilis bertanda tangan

### Berikutnya

- [ ] Kampanye sponsor: tim token menyetor token sungguhan untuk kampanye di mainnet; pelepasan harian tetap terikat pada likuiditas pool mereka
- [ ] Notifikasi push saat jatah hari baru dibuka dan saat koin yang diikuti pemain mulai trending
- [ ] Papan mingguan untuk pemilik Seeker
- [ ] Masuk dengan Seeker Connect sebagai jalur kedua di samping Mobile Wallet Adapter
- [ ] Nama domain `.skr` di papan peringkat
- [ ] Program on-chain kecil yang menyimpan deposit sponsor dan menegakkan batas harian di chain

## Catatan perubahan

| Tanggal | Perubahan |
|---|---|
| 12 Des 2026 | Bahasa situs mengikuti negara pengunjung (`/api/geo`); bahasa aplikasi mengikuti ponsel; plugin tanda tangan rilis; parameter cek Seeker di aplikasi diperbaiki; koin tanpa data keamanan token disembunyikan |
| 11 Des 2026 | Treasury devnet dan mint SNATCH dibuat; API di-deploy ke Vercel; klaim end-to-end pertama terkonfirmasi di devnet; situs diuji di Chromium untuk berbagai bahasa, tema, dan lebar ponsel; layar aplikasi dibangun (Hunt, Duel, Proof, Me) |

## Kredit

| Apa | Kredit |
|---|---|
| Data pasar | [CoinGecko API](https://www.coingecko.com/en/api) |
| Koneksi dompet | Mobile Wallet Adapter milik Solana Mobile, lewat `@wallet-ui/react-native-kit` |
| Cek Seeker Genesis Token | `@solana-mobile/skr-genesis-token` |
| Template aplikasi | Template Expo milik Solana Mobile |
| Font | Archivo (Omnibus-Type), IBM Plex Mono (IBM), SIL Open Font License 1.1 |
| Ikon | Ionicons, MIT License |
| Logo dompet | Phantom, Solflare, Backpack, Coinbase Wallet, Trust Wallet, dan Ledger; merek dagang milik pemiliknya, dipakai untuk mengenali setiap dompet |
| Gambar penjaga, ruangan, logo | Digambar khusus untuk Snatchdrop |
| Musik walkthrough | Soundtrack orisinal yang digubah dan disintesis untuk Snatchdrop |
| Narasi walkthrough | Suara sintetis (suara neural Microsoft "Andrew", en-US) membacakan naskah yang ditulis untuk Snatchdrop |

## Glosarium

| Istilah | Arti |
|---|---|
| **Seeker** | Ponsel kedua Solana Mobile, dengan dompet Seed Vault bawaan |
| **Seeker Genesis Token (SGT)** | Token Token-2022 soulbound yang dicetak sekali untuk setiap Seeker; bukti Snatchdrop untuk satu pemain per ponsel |
| **SKR** | Token Solana Mobile, dibagikan kepada pemilik Seeker pada Januari 2026 |
| **Mobile Wallet Adapter (MWA)** | Protokol yang dipakai aplikasi Android untuk meminta aplikasi dompet di ponsel yang sama agar terhubung dan menandatangani |
| **Seed Vault** | Penyimpanan kunci dan dompet aman di Seeker |
| **Fake Wallet** | Aplikasi dompet uji dari Solana Mobile untuk mencoba alur MWA di emulator |
| **Devnet** | Jaringan uji publik Solana; token di sana tidak punya nilai pasar |
| **Token-2022** | Program token Solana yang lebih baru dengan ekstensi seperti metadata on-chain |
| **Associated token account** | Alamat akun token standar untuk pasangan dompet dan mint tertentu |
| **Memo** | Teks pendek yang dicatat dalam transaksi oleh program Memo; Snatchdrop menulis `snatchdrop|v1|<hari>|<token>` |
| **Pembayar biaya (fee payer)** | Akun yang membayar biaya jaringan sebuah transaksi; untuk klaim, treasury Snatchdrop |
| **Pool trending** | Pool yang diurutkan CoinGecko sebagai trending di sebuah jaringan dalam suatu periode (di sini 24 jam) |
| **OHLCV** | Harga pembukaan, tertinggi, terendah, penutupan, dan volume untuk setiap rentang waktu (di sini satu jam) |
| **Likuiditas (`reserve_in_usd`)** | Nilai USD dari kedua sisi sebuah pool |
| **Volatilitas per jam (σ)** | Simpangan baku log return per jam selama 24 candle terakhir |
| **Skor GeckoTerminal** | Skor 0 sampai 100 dari data on-chain CoinGecko yang merangkum sinyal kepercayaan sebuah pool |
| **Honeypot** | Token yang bisa dibeli tetapi tidak bisa dijual |
| **Mint authority** | Kunci yang bisa mencetak token baru |
| **Freeze authority** | Kunci yang bisa membekukan akun token para pemegang |
| **Penjaga** | Penjahat yang melindungi sebuah koin; dibangun dari data koin itu |
| **Pembantu** | Minion ber-40 HP yang harus jatuh sebelum penjaganya; satu per 10% yang dipegang 10 pemegang teratas |
| **Jatah (drop)** | Kumpulan hadiah harian sebuah koin di Snatchdrop |
| **Tangkapan (catch)** | Satu duel yang dimenangkan beserta klaimnya |
| **Tiket duel** | Catatan bertanda tangan server yang mengunci statistik penjaga dan hadiah untuk satu dompet |
| **SNATCH** | Token hadiah devnet Snatchdrop |

## Lisensi

Aplikasi Android di `app/` berawal dari template Expo milik Solana Mobile yang berlisensi Apache License 2.0; file lisensinya disimpan di `app/LICENSE`. Semua kode, gambar, musik, teks, dan dokumentasi lain di repositori ini: © 2026 Vincentius Bryan Kwandou. Hak cipta dilindungi.
