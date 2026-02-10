# DECISIONS.md - BountyBlink

## 2026-02-10: Project Inception
- **Context:** Superteam Open Innovation Track. Deadline Feb 15, 2026.
- **Constraint:** Web Search unavailable (API key missing).
- **Decision:** Pivoted to internal heuristic analysis of Solana ecosystem trends (Blinks, DePIN, Payments).
- **Selection:** Selected **"BountyBlink"** - A Solana Action/Blink integration for funding GitHub issues instantly.
- **Why:** 
    1.  **Trend Alignment:** "Blinks" (Blockchain Links) are the meta for 2025/2026 usability.
    2.  **Utility:** Directly useful for the developer ecosystem (and Superteam bounties).
    3.  **Feasibility:** Core logic is off-chain (Next.js action handler) + on-chain transfer. Buildable in 4 days.

## 2026-02-10: Stack Selection
- **Framework:** Next.js (standard for Blink Actions).
- **Library:** `@solana/web3.js` (v2 if stable, else v1.98), `@solana/actions` (standard spec).
- **Network:** Devnet (per rules).

## 2026-02-10: Logic-First Verification
- **Issue:** Host environment stalls prevent full Next.js build.
- **Decision:** Prioritize verification of core Solana logic via standalone scripts (`scripts/validate-tx.js`).
- **Why:** Ensures the transaction payload being shipped is valid on the Solana protocol level, regardless of the UI compilation state.
