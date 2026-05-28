"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import { GlassCard } from "../ui/GlassCard";
import { EmberButton } from "../ui/EmberButton";
import { TokenInput } from "../ui/TokenInput";
import { TOKEN_LIST } from "@/utils/contracts";
import toast from "react-hot-toast";

export function AddLiquidity() {
  const { isConnected } = useAccount();
  const [amountA, setAmountA] = useState("");
  const [amountB, setAmountB] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const tokenA = TOKEN_LIST[0];
  const tokenB = TOKEN_LIST[1];

  // Maintain 1:1 ratio based on pool reserves (simulated)
  const handleAmountAChange = (value: string) => {
    setAmountA(value);
    if (value && parseFloat(value) > 0) {
      setAmountB(value); // 1:1 ratio in initial pool
    } else {
      setAmountB("");
    }
  };

  const handleAddLiquidity = async () => {
    if (!isConnected) {
      toast.error("Connect your wallet first");
      return;
    }
    if (!amountA || !amountB || parseFloat(amountA) <= 0) {
      toast.error("Enter valid amounts");
      return;
    }

    setIsAdding(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      toast.success(
        `Added ${amountA} ${tokenA.symbol} + ${amountB} ${tokenB.symbol} to pool`,
        { icon: "💧" }
      );
      setAmountA("");
      setAmountB("");
    } catch {
      toast.error("Failed to add liquidity");
    } finally {
      setIsAdding(false);
    }
  };

  // Simulated LP share calculation
  const lpEstimate = amountA && amountB
    ? Math.sqrt(parseFloat(amountA) * parseFloat(amountB)).toFixed(4)
    : "0";

  const sharePercent = amountA
    ? ((parseFloat(amountA) / (100000 + parseFloat(amountA))) * 100).toFixed(4)
    : "0";

  return (
    <GlassCard
      className="w-full max-w-[480px] mx-auto p-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-xl font-bold text-white mb-6">Add Liquidity</h2>

      <div className="space-y-3">
        <TokenInput
          label={`Deposit ${tokenA.symbol}`}
          value={amountA}
          onChange={handleAmountAChange}
          token={tokenA}
          balance="100,000.00"
          showMax
          onMax={() => handleAmountAChange("100000")}
        />

        <div className="flex justify-center">
          <div className="h-8 w-8 rounded-lg bg-dark-800 border border-white/10
                          flex items-center justify-center text-ember-400">
            <span className="text-lg font-bold">+</span>
          </div>
        </div>

        <TokenInput
          label={`Deposit ${tokenB.symbol}`}
          value={amountB}
          onChange={setAmountB}
          token={tokenB}
          balance="100,000.00"
        />
      </div>

      {/* Pool Info */}
      {amountA && parseFloat(amountA) > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-2"
        >
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">LP Tokens to receive</span>
            <span className="text-white font-medium">{lpEstimate} EMBER-LP</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Pool share</span>
            <span className="text-white font-medium">{sharePercent}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Rate</span>
            <span className="text-gray-300">
              1 {tokenA.symbol} = 1.0000 {tokenB.symbol}
            </span>
          </div>
        </motion.div>
      )}

      <div className="mt-6">
        {!isConnected ? (
          <EmberButton fullWidth size="lg" disabled>
            Connect Wallet
          </EmberButton>
        ) : (
          <EmberButton
            fullWidth
            size="lg"
            loading={isAdding}
            disabled={!amountA || !amountB || parseFloat(amountA) <= 0}
            onClick={handleAddLiquidity}
          >
            {isAdding ? "Adding Liquidity..." : "Add Liquidity"}
          </EmberButton>
        )}
      </div>
    </GlassCard>
  );
}
