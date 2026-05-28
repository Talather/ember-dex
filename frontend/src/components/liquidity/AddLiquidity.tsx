"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import { HiPlus } from "react-icons/hi2";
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

  const handleAmountAChange = (value: string) => {
    setAmountA(value);
    if (value && parseFloat(value) > 0) {
      setAmountB(value);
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
        `Added ${amountA} ${tokenA.symbol} + ${amountB} ${tokenB.symbol} to pool`
      );
      setAmountA("");
      setAmountB("");
    } catch {
      toast.error("Failed to add liquidity");
    } finally {
      setIsAdding(false);
    }
  };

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
      <h2 className="text-xl font-bold text-white mb-2">Add Liquidity</h2>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-ember-500/30 to-transparent mb-5" />

      <div className="space-y-1 relative">
        <TokenInput
          label={`Deposit ${tokenA.symbol}`}
          value={amountA}
          onChange={handleAmountAChange}
          token={tokenA}
          balance="100,000.00"
          showMax
          onMax={() => handleAmountAChange("100000")}
        />

        {/* Plus icon connector */}
        <div className="flex justify-center -my-3 relative z-10">
          <div className="h-10 w-10 rounded-2xl bg-dark-800 border border-white/10
                          flex items-center justify-center
                          shadow-[0_0_12px_rgba(255,51,51,0.15)]">
            <HiPlus className="w-5 h-5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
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

      {/* Pool Info Preview */}
      {amountA && parseFloat(amountA) > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-3"
        >
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">LP Tokens to receive</span>
            <span className="text-white font-medium font-mono">{lpEstimate} EMBER-LP</span>
          </div>
          <div className="h-px bg-white/[0.04]" />
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Pool share</span>
            <span className="text-white font-medium font-mono">{sharePercent}%</span>
          </div>
          <div className="h-px bg-white/[0.04]" />
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Rate</span>
            <span className="text-gray-300 font-mono">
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
