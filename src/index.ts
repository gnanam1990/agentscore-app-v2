import { Hono } from "hono";
import { cors } from "hono/cors";
import { computeScore, getTier, type ScoreFactors } from "./scoring.js";

const app = new Hono();
app.use("*", cors());

app.get("/health", (c) => c.json({ status: "ok" }));

app.get("/v1/score/:address", (c) => {
  const address = c.req.param("address");

  // Mock factors for demo
  const factors: ScoreFactors = {
    age: Math.random() * 1000,
    volume: Math.random() * 1000,
    kpass: Math.random() > 0.5 ? 1000 : 0,
    reliability: Math.random() * 1000,
    diversity: Math.random() * 1000,
    governance: Math.random() * 1000,
  };

  const score = computeScore(factors);
  const tier = getTier(score);

  return c.json({
    address,
    score,
    tier,
    factors,
    computed_at: new Date().toISOString(),
  });
});

app.get("/v1/leaderboard", (c) => {
  return c.json({
    agents: [],
    total: 0,
    message: "No agents scored yet",
  });
});

app.get("/v1/stats", (c) => {
  return c.json({
    total_agents: 0,
    average_score: 0,
    tier_distribution: {
      untrusted: 0,
      rookie: 0,
      verified: 0,
      trusted: 0,
      elite: 0,
    },
  });
});

export default app;
