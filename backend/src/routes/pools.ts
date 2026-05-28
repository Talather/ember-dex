import { Router, Request, Response } from "express";

const router = Router();

interface PoolData {
  id: string;
  tokenA: { symbol: string; name: string; reserve: string };
  tokenB: { symbol: string; name: string; reserve: string };
  tvl: string;
  volume24h: string;
  fees24h: string;
  apy: string;
}

const pools: PoolData[] = [
  {
    id: "ember-blaze",
    tokenA: { symbol: "EMBER", name: "Ember Token", reserve: "100000.00" },
    tokenB: { symbol: "BLAZE", name: "Blaze Token", reserve: "100000.00" },
    tvl: "$200,000",
    volume24h: "$45,230",
    fees24h: "$135.69",
    apy: "24.8%",
  },
];

router.get("/", (_req: Request, res: Response) => {
  res.json({ pools });
});

router.get("/:poolId", (req: Request, res: Response) => {
  const pool = pools.find((p) => p.id === req.params.poolId);
  if (!pool) {
    res.status(404).json({ error: "Pool not found" });
    return;
  }
  res.json(pool);
});

export { router as poolRoutes };
