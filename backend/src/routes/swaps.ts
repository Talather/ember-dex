import { Router, Request, Response } from "express";

const router = Router();

interface SwapRecord {
  id: string;
  user: string;
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
  amountOut: string;
  txHash: string;
  timestamp: number;
}

// In-memory store (replace with DB in production)
const swapHistory: SwapRecord[] = [
  {
    id: "1",
    user: "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18",
    tokenIn: "EMBER",
    tokenOut: "BLAZE",
    amountIn: "1000.00",
    amountOut: "987.05",
    txHash: "0xabc123...def456",
    timestamp: Date.now() - 3600000,
  },
  {
    id: "2",
    user: "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199",
    tokenIn: "BLAZE",
    tokenOut: "EMBER",
    amountIn: "500.00",
    amountOut: "502.51",
    txHash: "0x789abc...123def",
    timestamp: Date.now() - 7200000,
  },
  {
    id: "3",
    user: "0xdD2FD4581271e230360230F9337D5c0430Bf44C0",
    tokenIn: "EMBER",
    tokenOut: "BLAZE",
    amountIn: "2500.00",
    amountOut: "2438.12",
    txHash: "0xfed321...cba987",
    timestamp: Date.now() - 10800000,
  },
];

router.get("/", (_req: Request, res: Response) => {
  res.json({ swaps: swapHistory, total: swapHistory.length });
});

router.get("/:userAddress", (req: Request, res: Response) => {
  const userSwaps = swapHistory.filter(
    (s) => s.user.toLowerCase() === req.params.userAddress.toLowerCase()
  );
  res.json({ swaps: userSwaps, total: userSwaps.length });
});

router.post("/", (req: Request, res: Response) => {
  const swap: SwapRecord = {
    id: String(swapHistory.length + 1),
    ...req.body,
    timestamp: Date.now(),
  };
  swapHistory.unshift(swap);
  res.status(201).json(swap);
});

export { router as swapRoutes };
