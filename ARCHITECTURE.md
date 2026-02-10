# Architecture: BountyBlink

**Mission:** Enable instant, friction-free funding of GitHub issues via Solana Blinks (Actions).
**Target:** Superteam Open Innovation Track.

## 1. Problem
Developer bounties are high-friction. You have to sign up for a platform, link wallets, etc.
**Solution:** A "Blink" that turns any GitHub Issue URL into a funding card. Share the link on X/Discord, and anyone can click "Pledge 1 SOL" to fund the issue.

## 2. User Flow
1.  **Creation:** Dev visits `bountyblink.vercel.app`. Pastes GitHub Issue URL.
2.  **Generation:** App mints a unique "Bounty Account" (PDA or simple Keypair managed by app logic for MVP) or just creates the Action URL `host/api/actions/fund?issue=123`.
3.  **Sharing:** Dev shares the link on Twitter (X). It renders as a Blink.
4.  **Funding:** Funder sees the card: "Fix bug #402 - 0 SOL raised". Clicks "Contribute 0.5 SOL".
5.  **Transaction:** Wallet pops up. User signs transfer to the Bounty Escrow.
6.  **Settlement:** (MVP) The bounty is held until the Issue is closed, then released to the assigned solver (manual/admin trigger for MVP to fit 4 days).

## 3. Technical Stack
- **Frontend/API:** Next.js 14 (App Router).
- **Solana Integration:** `@solana/actions`, `@solana/web3.js`.
- **Database:** Simple JSON/LocalStorage or Supabase (if needed) to track bounty metadata (Issue ID <-> Wallet Address).
- **Hosting:** Vercel.

## 4. MVP Scope (4 Days)
- **Day 1 (Feb 11):** Scaffold Next.js, implement GET /api/actions/json (The Blink Metadata).
- **Day 2 (Feb 12):** Implement POST /api/actions/fund (The Transaction Logic).
- **Day 3 (Feb 13):** GitHub API integration (fetch issue title/status to render in Blink).
- **Day 4 (Feb 14):** Polish, Devnet testing, README, Video Demo.

## 5. Security Strategy (Hackathon Level)
- Use standard SPL Token transfers.
- No complex smart contracts (to save time). Logic handles the "escrow" via a generated keypair per issue (custodial for MVP reliability) or direct P2P if solver is known.
- *Revision:* To be non-custodial and trustless, we should ideally use a smart contract, but for a 4-day sprint, a "Tiplink" style escrow or direct donation to the repo maintainer is safer.
- **Decision:** Direct Donation Mode. The Blink sends funds *directly* to the wallet registered in the Repo's `FUNDING.json` or the Issue creator. Simplifies architecture significantly.

## 6. Architecture Diagram
[User] -> [Twitter/X Blink] -> [BountyBlink API]
                                      |
                                      v
                               [GitHub API (Verify Issue)]
                                      |
                                      v
                               [Construct Transaction]
                                      |
                                      v
[User Wallet] <--(Sign TX)--- [Transfer SOL to Maintainer]
