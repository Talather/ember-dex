"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const [confirmed, setConfirmed] = useState(false);

  const tokenA = TOKEN_LIST[0];
  const tokenB = TOKEN_LIST[1];

  const userLPBalance = 1000;
  const lpToRemove = (userLPBalance * percentage) / 100;
  const estimatedA = (lpToRemove * 100000) / 100000;
  const estimatedB = (lpToRemove * 100000) / 100000;

  const remainingLP = userLPBalance - lpToRemove;
  const remainingA = 1000 - estimatedA;
  const remainingB = 1000 - estimatedB;

  const handleRemove = async () => {
    if (!isConnected) {
      toast.error("Connect your wallet first");
      return;
    }
    if (percentage <= 0) {
      toast.error("Select an amount to remove");
      return;
    }
    if (!confirmed) {
      toast.error("Please confirm you understand the action");
      return;
    }

    setIsRemoving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success(
        `Removed ${lpToRemove.toFixed(2)} LP tokens from pool`
      );
      setPercentage(0);
      setConfirmed(false);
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

        {/* Visual removal bar */}
        <div className="mb-3 h-4 w-full rounded-full overflow-hidden bg-dark-600 relative">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-ember-500 via-ember-400 to-orange-400"
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.3 }}
          />
          {percentage > 0 && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: `linear-gradient(90deg, rgba(255,51,51,0.15) 0%, rgba(255,51,51,0.15) ${percentage}%, transparent ${percentage}%)`,
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </div>

        {/* Slider with ember fill */}
        <div className="relative">
          <div className="absolute top-1/2 -translate-y-1/2 left-0 h-2 rounded-full bg-dark-600 w-full" />
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 left-0 h-2 rounded-full bg-gradient-to-r from-ember-500 to-orange-400"
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.15 }}
          />
          <input
            type="range"
            min="0"
            max="100"
            value={percentage}
            onChange={(e) => setPercentage(parseInt(e.target.value))}
            className="relative w-full h-2 rounded-full appearance-none cursor-pointer bg-transparent z-10
                       [&::-webkit-slider-thumb]:appearance-none
                       [&::-webkit-slider-thumb]:w-5
                       [&::-webkit-slider-thumb]:h-5
                       [&::-webkit-slider-thumb]:rounded-full
                       [&::-webkit-slider-thumb]:bg-ember-500
                       [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(255,51,51,0.5)]
                       [&::-webkit-slider-thumb]:cursor-pointer
                       [&::-webkit-slider-thumb]:border-2
                       [&::-webkit-slider-thumb]:border-white/20"
          />
        </div>

        {/* Percentage Buttons with animated glow */}
        <div className="flex gap-2 mt-3">
          {[25, 50, 75, 100].map((val) => (
            <motion.button
              key={val}
              onClick={() => setPercentage(val)}
              whileTap={{ scale: 0.95 }}
              className={`relative flex-1 py-2 rounded-lg text-sm font-medium font-mono transition-all overflow-hidden
                ${percentage === val
                  ? "bg-ember-500/20 text-ember-400 border border-ember-500/30"
                  : "bg-white/5 text-gray-400 hover:text-white border border-transparent hover:border-white/10"}`}
            >
              {percentage === val && (
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  animate={{
                    boxShadow: [
                      "0 0 8px rgba(255,51,51,0.2)",
                      "0 0 16px rgba(255,51,51,0.35)",
                      "0 0 8px rgba(255,51,51,0.2)",
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
              <span className="relative z-10">{val}%</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Output Preview */}
      <AnimatePresence>
        {percentage > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-3 mb-4">
              <p className="text-sm text-gray-400 font-medium">You will receive</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <HiFire className="w-5 h-5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                  <span className="text-white font-medium">{tokenA.symbol}</span>
                </div>
                <span className="text-white font-medium font-mono">
                  {estimatedA.toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 4 })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <HiBolt className="w-5 h-5 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                  <span className="text-white font-medium">{tokenB.symbol}</span>
                </div>
                <span className="text-white font-medium font-mono">
                  {estimatedB.toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 4 })}
                </span>
              </div>
              <div className="border-t border-white/[0.04] pt-3 flex items-center justify-between text-sm">
                <span className="text-gray-400">LP Tokens burned</span>
                <span className="text-ember-400 font-medium font-mono">{lpToRemove.toFixed(4)}</span>
              </div>
            </div>

            {/* Before / After Comparison */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] mb-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Before &amp; After</p>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="text-gray-500 text-xs" />
                <div className="text-center text-gray-500 text-xs font-medium">Before</div>
                <div className="text-center text-gray-500 text-xs font-medium">After</div>

                <div className="text-gray-400 text-xs flex items-center">LP Tokens</div>
                <div className="text-center text-white font-mono text-xs">{userLPBalance.toLocaleString()}</div>
                <div className="text-center text-ember-400 font-mono text-xs">{remainingLP.toFixed(2)}</div>

                <div className="text-gray-400 text-xs flex items-center">{tokenA.symbol}</div>
                <div className="text-center text-white font-mono text-xs">{(1000).toLocaleString()}</div>
                <div className="text-center text-ember-400 font-mono text-xs">{remainingA.toFixed(2)}</div>

                <div className="text-gray-400 text-xs flex items-center">{tokenB.symbol}</div>
                <div className="text-center text-white font-mono text-xs">{(1000).toLocaleString()}</div>
                <div className="text-center text-ember-400 font-mono text-xs">{remainingB.toFixed(2)}</div>
              </div>
            </div>

            {/* Confirmation Checkbox */}
            <label className="flex items-start gap-3 mb-4 cursor-pointer group">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border border-white/20 bg-dark-800
                           accent-ember-500 cursor-pointer"
              />
              <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                I understand that removing liquidity will burn my LP tokens and return the underlying assets at the current pool ratio.
              </span>
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      <EmberButton
        fullWidth
        size="lg"
        loading={isRemoving}
        disabled={!isConnected || percentage <= 0 || (percentage > 0 && !confirmed)}
        onClick={handleRemove}
        variant={percentage > 0 ? "primary" : "secondary"}
      >
        {!isConnected
          ? "Connect Wallet"
          : percentage <= 0
          ? "Select Amount"
          : !confirmed
          ? "Confirm to Continue"
          : isRemoving
          ? "Removing..."
          : "Remove Liquidity"}
      </EmberButton>
    </GlassCard>
  );
}
