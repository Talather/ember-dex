import { Router, Request, Response } from "express";

const router = Router();

const tokens = [
  {
    symbol: "EMBER",
    name: "Ember Token",
    address: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
    decimals: 18,
    logoColor: "#FF4444",
    price: "1.00",
  },
  {
    symbol: "BLAZE",
    name: "Blaze Token",
    address: "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
    decimals: 18,
    logoColor: "#FF8C00",
    price: "1.00",
  },
];

router.get("/", (_req: Request, res: Response) => {
  res.json({ tokens });
});

router.get("/:symbol", (req: Request, res: Response) => {
  const token = tokens.find(
    (t) => t.symbol.toLowerCase() === req.params.symbol.toLowerCase()
  );
  if (!token) {
    res.status(404).json({ error: "Token not found" });
    return;
  }
  res.json(token);
});

export { router as tokenRoutes };
