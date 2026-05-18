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

```bash
# Get agent score
curl https://api.agentscore.xyz/v1/score/0x...

# Get leaderboard
curl https://api.agentscore.xyz/v1/leaderboard

# Get stats
curl https://api.agentscore.xyz/v1/stats
```

## Development

```bash
npm install
npm run dev
```
