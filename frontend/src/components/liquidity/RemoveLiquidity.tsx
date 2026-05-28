"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import { HiFire, HiBolt, HiMinus } from "react-icons/hi2";
import { GlassCard } from "../ui/GlassCard";
import { EmberButton } from "../ui/EmberButton";
import { TOKEN_LIST } from "@/utils/contracts";
import toast from "react-hot-toast";

export function RemoveLiquidity() {
  const { isConnected } = useAccount();
  const [percentage, setPercentage] = useState(0);
  const [isRemoving, setIsRemoving] = useState(false);

  const tokenA = TOKEN_LIST[0];
  const tokenB = TOKEN_LIST[1];

  const userLPBalance = 1000;
  const lpToRemove = (userLPBalance * percentage) / 100;
  const estimatedA = (lpToRemove * 100000) / 100000;
  const estimatedB = (lpToRemove * 100000) / 100000;

  const handleRemove = async () => {
    if (!isConnected) {
      toast.error("Connect your wallet first");
      return;
    }
    if (percentage <= 0) {
      toast.error("Select an amount to remove");
      return;
    }

    setIsRemoving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success(
        `Removed ${lpToRemove.toFixed(2)} LP tokens from pool`
      );
      setPercentage(0);
    } catch {
      toast.error("Failed to remove liquidity");
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <GlassCard
      className="w-full max-w-[480px] mx-auto p-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-3 mb-2">
        <HiMinus className="w-5 h-5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
        <h2 className="text-xl font-bold text-white">Remove Liquidity</h2>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-ember-500/30 to-transparent mb-5" />

      {/* Percentage Selector */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-400">Amount to remove</span>
          <span className="text-3xl font-bold text-white font-mono">{percentage}%</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={percentage}
          onChange={(e) => setPercentage(parseInt(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer
                     bg-dark-600 accent-ember-500
                     [&::-webkit-slider-thumb]:appearance-none
                     [&::-webkit-slider-thumb]:w-5
                     [&::-webkit-slider-thumb]:h-5
                     [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:bg-ember-500
                     [&::-webkit-slider-thumb]:shadow-ember
                     [&::-webkit-slider-thumb]:cursor-pointer"
        />

        <div className="flex gap-2 mt-3">
          {[25, 50, 75, 100].map((val) => (
            <button
              key={val}
              onClick={() => setPercentage(val)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium font-mono transition-all
                ${percentage === val
                  ? "bg-ember-500/20 text-ember-400 border border-ember-500/30 shadow-[0_0_10px_rgba(255,51,51,0.2)]"
                  : "bg-white/5 text-gray-400 hover:text-white border border-transparent hover:border-white/10"}`}
            >
              {val}%
            </button>
          ))}
        </div>
      </div>

      {/* Output Preview */}
      {percentage > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-3 mb-6"
        >
          <p className="text-sm text-gray-400 font-medium">You will receive</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <HiFire className="w-5 h-5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              <span className="text-white font-medium">{tokenA.symbol}</span>
            </div>
            <span className="text-white font-medium font-mono">
              {estimatedA.toFixed(4)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <HiBolt className="w-5 h-5 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
              <span className="text-white font-medium">{tokenB.symbol}</span>
            </div>
            <span className="text-white font-medium font-mono">
              {estimatedB.toFixed(4)}
            </span>
          </div>
          <div className="border-t border-white/[0.04] pt-3 flex items-center justify-between text-sm">
            <span className="text-gray-400">LP Tokens burned</span>
            <span className="text-ember-400 font-medium font-mono">{lpToRemove.toFixed(4)}</span>
          </div>
        </motion.div>
      )}

      <EmberButton
        fullWidth
        size="lg"
        loading={isRemoving}
        disabled={!isConnected || percentage <= 0}
        onClick={handleRemove}
        variant={percentage > 0 ? "primary" : "secondary"}
      >
        {!isConnected
          ? "Connect Wallet"
          : percentage <= 0
          ? "Select Amount"
          : isRemoving
          ? "Removing..."
          : "Remove Liquidity"}
      </EmberButton>
    </GlassCard>
  );
}
