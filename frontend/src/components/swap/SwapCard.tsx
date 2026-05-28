"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAccount } from "wagmi";
import { parseUnits, formatUnits } from "viem";
import { GlassCard } from "../ui/GlassCard";
import { EmberButton } from "../ui/EmberButton";
import { TokenInput } from "../ui/TokenInput";
import { TOKEN_LIST } from "@/utils/contracts";
import toast from "react-hot-toast";

export function SwapCard() {
  const { isConnected } = useAccount();
  const [inputAmount, setInputAmount] = useState("");
  const [outputAmount, setOutputAmount] = useState("");
  const [tokenInIndex, setTokenInIndex] = useState(0);
  const [tokenOutIndex, setTokenOutIndex] = useState(1);
  const [slippage, setSlippage] = useState("0.5");
  const [showSettings, setShowSettings] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);

  const tokenIn = TOKEN_LIST[tokenInIndex];
  const tokenOut = TOKEN_LIST[tokenOutIndex];

  // Simulated price calculation (in production, this reads from the contract)
  useEffect(() => {
    if (inputAmount && parseFloat(inputAmount) > 0) {
      const input = parseFloat(inputAmount);
      const reserveIn = 100000;
      const reserveOut = 100000;
      const fee = 0.003;
      const amountInWithFee = input * (1 - fee);
      const output = (amountInWithFee * reserveOut) / (reserveIn + amountInWithFee);
      setOutputAmount(output.toFixed(6));
    } else {
      setOutputAmount("");
    }
  }, [inputAmount, tokenInIndex, tokenOutIndex]);

  const handleFlipTokens = () => {
    setTokenInIndex(tokenOutIndex);
    setTokenOutIndex(tokenInIndex);
    setInputAmount(outputAmount);
    setOutputAmount(inputAmount);
  };

  const handleSwap = async () => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }
    if (!inputAmount || parseFloat(inputAmount) <= 0) {
      toast.error("Enter an amount");
      return;
    }

    setIsSwapping(true);
    try {
      // Simulate swap transaction
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success(
        `Swapped ${inputAmount} ${tokenIn.symbol} for ${outputAmount} ${tokenOut.symbol}`,
        { icon: "🔥" }
      );
      setInputAmount("");
      setOutputAmount("");
    } catch {
      toast.error("Swap failed. Please try again.");
    } finally {
      setIsSwapping(false);
    }
  };

  const exchangeRate =
    inputAmount && outputAmount
      ? (parseFloat(outputAmount) / parseFloat(inputAmount)).toFixed(6)
      : null;

  return (
    <GlassCard
      className="w-full max-w-[480px] mx-auto p-6"
      glow
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Swap</h2>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>

      {/* Slippage Settings */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="rounded-xl border border-white/[0.06] bg-dark-900/40 p-4">
              <p className="text-sm text-gray-400 mb-3">Slippage Tolerance</p>
              <div className="flex gap-2">
                {["0.1", "0.5", "1.0"].map((val) => (
                  <button
                    key={val}
                    onClick={() => setSlippage(val)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                      ${slippage === val
                        ? "bg-ember-500/20 text-ember-400 border border-ember-500/30"
                        : "bg-white/5 text-gray-400 border border-transparent hover:text-white"}`}
                  >
                    {val}%
                  </button>
                ))}
                <input
                  type="number"
                  value={slippage}
                  onChange={(e) => setSlippage(e.target.value)}
                  className="w-20 px-3 py-1.5 rounded-lg text-sm bg-white/5 border border-white/10
                             text-white text-center outline-none focus:border-ember-500/40"
                  placeholder="Custom"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Token Inputs */}
      <div className="space-y-1 relative">
        <TokenInput
          label="You pay"
          value={inputAmount}
          onChange={setInputAmount}
          token={tokenIn}
          balance="100,000.00"
          showMax
          onMax={() => setInputAmount("100000")}
        />

        {/* Flip button */}
        <div className="flex justify-center -my-3 relative z-10">
          <motion.button
            whileHover={{ rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={handleFlipTokens}
            className="h-10 w-10 rounded-xl border border-white/10 bg-dark-800
                       flex items-center justify-center text-gray-400 hover:text-ember-400
                       hover:border-ember-500/30 transition-colors shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </motion.button>
        </div>

        <TokenInput
          label="You receive"
          value={outputAmount}
          onChange={() => {}}
          token={tokenOut}
          balance="100,000.00"
          disabled
        />
      </div>

      {/* Exchange Rate */}
      {exchangeRate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Rate</span>
            <span className="text-gray-300">
              1 {tokenIn.symbol} = {exchangeRate} {tokenOut.symbol}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-gray-400">Slippage</span>
            <span className="text-gray-300">{slippage}%</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-gray-400">Fee</span>
            <span className="text-gray-300">0.3%</span>
          </div>
        </motion.div>
      )}

      {/* Swap Button */}
      <div className="mt-6">
        {!isConnected ? (
          <EmberButton fullWidth size="lg" disabled>
            Connect Wallet to Swap
          </EmberButton>
        ) : (
          <EmberButton
            fullWidth
            size="lg"
            loading={isSwapping}
            disabled={!inputAmount || parseFloat(inputAmount) <= 0}
            onClick={handleSwap}
          >
            {isSwapping ? "Swapping..." : "Swap"}
          </EmberButton>
        )}
      </div>
    </GlassCard>
  );
}
