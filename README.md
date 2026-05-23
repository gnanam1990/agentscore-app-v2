# AgentScore

Reputation system for AI agents on Kite Mainnet.

## Scoring Factors

| Factor | Weight | Description |
|---|---|---|
| Age | 15% | Days since first transaction |
| Volume | 25% | Total USDC.e transacted |
| KPass | 15% | KitePass verification status |
| Reliability | 20% | Payment success rate |
| Diversity | 15% | Number of unique services used |
| Governance | 10% | Staking participation |

## Tiers

| Tier | Score Range | Color |
|---|---|---|
| Elite | 800-1000 | Blue |
| Trusted | 600-799 | Green |
| Verified | 400-599 | Yellow |
| Rookie | 200-399 | Orange |
| Untrusted | 0-199 | Red |

## API

Production: https://agentscore-app-v2.vercel.app

```bash
# Get agent score
curl https://agentscore-app-v2.vercel.app/api/v1/score/0x...

# Get leaderboard
curl https://agentscore-app-v2.vercel.app/api/v1/leaderboard

# Get stats
curl https://agentscore-app-v2.vercel.app/api/v1/stats
```

## Deployment

- **Production:** https://agentscore-app-v2.vercel.app
- **Host:** Vercel project `agentscore-app-v2`
- **Status:** Next dashboard, lookup flow, leaderboard page, and API routes verified on 2026-05-23.
- **Data:** random/demo scores are disabled. Real scoring requires `AGENTSCORE_STATS_URL`, `AGENTSCORE_LEADERBOARD_URL`, and `AGENTSCORE_FACTORS_URL`.

## Development

```bash
pnpm install
pnpm dev
```
