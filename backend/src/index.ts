import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { swapRoutes } from "./routes/swaps";
import { poolRoutes } from "./routes/pools";
import { tokenRoutes } from "./routes/tokens";
import { analyticsRoutes } from "./routes/analytics";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/swaps", swapRoutes);
app.use("/api/pools", poolRoutes);
app.use("/api/tokens", tokenRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: Date.now() });
});

app.listen(PORT, () => {
  console.log(`Ember DEX API running on port ${PORT}`);
});

export default app;
