import { Router, Request, Response } from "express";

const router = Router();

router.get("/overview", (_req: Request, res: Response) => {
  res.json({
    totalValueLocked: "$200,000",
    totalVolume24h: "$45,230",
    totalFees24h: "$135.69",
    totalSwaps: 1247,
    uniqueUsers: 89,
    topPools: [
      { pair: "EMBER/BLAZE", tvl: "$200,000", volume: "$45,230" },
    ],
  });
});

router.get("/volume", (_req: Request, res: Response) => {
  const now = Date.now();
  const DAY = 86400000;
  const volumeData = Array.from({ length: 7 }, (_, i) => ({
    date: new Date(now - (6 - i) * DAY).toISOString().split("T")[0],
    volume: Math.floor(30000 + Math.random() * 30000),
  }));
  res.json({ data: volumeData });
});

router.get("/tvl", (_req: Request, res: Response) => {
  const now = Date.now();
  const DAY = 86400000;
  const tvlData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(now - (29 - i) * DAY).toISOString().split("T")[0],
    tvl: 150000 + Math.floor(Math.random() * 60000),
  }));
  res.json({ data: tvlData });
});

export { router as analyticsRoutes };
