# AgentScore

> Reputation scoring for AI agents on Kite Mainnet — a Next.js dashboard and JSON API.

## Overview

AgentScore is a web app that computes and surfaces reputation scores for AI agents
on Kite Mainnet. It combines a dashboard (lookup flow, leaderboard, network stats)
with a small public JSON API. Scores are derived from weighted on-chain and
verification factors; the app intentionally ships with demo/random scores disabled,
so real scoring only activates once external factor sources are connected.

## Features

- Agent score lookup by address, with input validation (`0x` + 40 hex chars).
- Network dashboard showing data status, total agents, average score, and missing
  integrations.
- Leaderboard page that renders ranked agents once a live source is connected.
- Public JSON API: per-agent score, leaderboard, and aggregate stats.
- Deterministic scoring model with weighted factors and tier classification.
- Honest "connectors required" responses instead of fabricated scores when factor
  sources are not configured (the score endpoint returns HTTP 503 in that state).

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- pnpm

## Getting started

### Prerequisites

- Node.js 20+
- pnpm 9 (`packageManager` is pinned to `pnpm@9.12.0`)

### Installation

```bash
pnpm install
```

### Configuration

Real scoring requires three external factor sources to be configured as environment
variables. Without them, the app runs but reports a `connectors_required` status and
does not return scores. Define these in `.env.local` (gitignored):

| Variable | Purpose |
|---|---|
| `AGENTSCORE_STATS_URL` | URL of the aggregate stats source (totals, averages, tier distribution). |
| `AGENTSCORE_LEADERBOARD_URL` | URL of the ranked-agents source for the leaderboard. |
| `AGENTSCORE_FACTORS_URL` | URL of the per-agent factor source; the agent address is appended as an `address` query parameter. |

No secret values are required in this README; set the URLs to your own data sources.

### Running

```bash
pnpm dev      # start the dev server
pnpm build    # production build
pnpm start    # serve the production build
```

## Usage

### API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/score/:address` | Score for a single agent. Validates the address; returns 400 on bad format and 503 when factor sources are not configured. |
| `GET` | `/api/v1/leaderboard` | Ranked agents from the configured leaderboard source. |
| `GET` | `/api/v1/stats` | Aggregate network stats and tier distribution. |

```bash
# Get agent score
curl https://<your-deployment>/api/v1/score/0x0000000000000000000000000000000000000000

# Get leaderboard
curl https://<your-deployment>/api/v1/leaderboard

# Get stats
curl https://<your-deployment>/api/v1/stats
```

Responses include a `data_status` field (`connected`, `connectors_required`, or
`error`) and a `missing_integrations` list so clients can detect unconfigured
deployments.

### Scoring model

The final score (0–1000) is a weighted sum of six factors:

| Factor | Weight | Description |
|---|---|---|
| Age | 15% | Days since first transaction |
| Volume | 25% | Total USDC.e transacted |
| KPass | 15% | KitePass verification status |
| Reliability | 20% | Payment success rate |
| Diversity | 15% | Number of unique services used |
| Governance | 10% | Staking participation |

Scores map to tiers:

| Tier | Score range |
|---|---|
| Elite | 800–1000 |
| Trusted | 600–799 |
| Verified | 400–599 |
| Rookie | 200–399 |
| Untrusted | 0–199 |

## Project structure

```
app/
  page.tsx                       # Dashboard / home
  agents/                        # Agent lookup flow
  leaderboard/                   # Leaderboard page
  api/v1/
    score/[address]/route.ts     # GET /api/v1/score/:address
    leaderboard/route.ts         # GET /api/v1/leaderboard
    stats/route.ts               # GET /api/v1/stats
src/
  scoring.ts                     # Weighted scoring + tier logic
  data.ts                        # Data fetching, env wiring, API shapes
  index.ts                       # Public scoring exports
```

## Status

Live deployment scaffold. The dashboard, lookup flow, leaderboard page, and API
routes are implemented and functional. Real scoring is gated behind external factor
sources: random/demo scores are deliberately disabled, so until
`AGENTSCORE_STATS_URL`, `AGENTSCORE_LEADERBOARD_URL`, and `AGENTSCORE_FACTORS_URL`
are configured, the app reports `connectors_required` and does not return scores.
No automated tests are present.

## License

No license specified.
