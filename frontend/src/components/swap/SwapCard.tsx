"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAccount } from "wagmi";
import { HiCog6Tooth, HiArrowsRightLeft, HiArrowPath, HiExclamationTriangle } from "react-icons/hi2";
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
  const [isAutoSlippage, setIsAutoSlippage] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapProgress, setSwapProgress] = useState(0);
  const [priceImpact, setPriceImpact] = useState(0);
  const [deadline, setDeadline] = useState("30");

  const tokenIn = TOKEN_LIST[tokenInIndex];
  const tokenOut = TOKEN_LIST[tokenOutIndex];

  useEffect(() => {
    if (inputAmount && parseFloat(inputAmount) > 0) {
      const input = parseFloat(inputAmount);
      const reserveIn = 100000;
      const reserveOut = 100000;
      const fee = 0.003;
      const amountInWithFee = input * (1 - fee);
      const output = (amountInWithFee * reserveOut) / (reserveIn + amountInWithFee);
      setOutputAmount(output.toFixed(6));
      const idealOutput = input * (reserveOut / reserveIn);
      const impact = ((idealOutput - output) / idealOutput) * 100;
      setPriceImpact(impact);
    } else {
      setOutputAmount("");
      setPriceImpact(0);
    }
  }, [inputAmount, tokenInIndex, tokenOutIndex]);

  const handleFlipTokens = () => {
    setTokenInIndex(tokenOutIndex);
    setTokenOutIndex(tokenInIndex);
    setInputAmount(outputAmount);
    setOutputAmount(inputAmount);
  };

  const refreshRate = useCallback(() => {
    if (inputAmount && parseFloat(inputAmount) > 0) {
      const input = parseFloat(inputAmount);
      const reserveIn = 100000;
      const reserveOut = 100000;
      const fee = 0.003;
      const amountInWithFee = input * (1 - fee);
      const output = (amountInWithFee * reserveOut) / (reserveIn + amountInWithFee);
      setOutputAmount(output.toFixed(6));
    }
  }, [inputAmount]);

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
    setSwapProgress(0);
    try {
      const interval = setInterval(() => {
        setSwapProgress((p) => Math.min(p + 5, 95));
      }, 100);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      clearInterval(interval);
      setSwapProgress(100);
      toast.success(
        `Swapped ${inputAmount} ${tokenIn.symbol} for ${outputAmount} ${tokenOut.symbol}`
      );
      setInputAmount("");
      setOutputAmount("");
    } catch {
      toast.error("Swap failed. Please try again.");
    } finally {
      setIsSwapping(false);
      setTimeout(() => setSwapProgress(0), 500);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && inputAmount && parseFloat(inputAmount) > 0 && isConnected && !isSwapping) {
        handleSwap();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputAmount, isConnected, isSwapping]);

  const exchangeRate =
    inputAmount && outputAmount
      ? (parseFloat(outputAmount) / parseFloat(inputAmount)).toFixed(6)
      : null;

  const minimumReceived =
    outputAmount && slippage
      ? (parseFloat(outputAmount) * (1 - parseFloat(slippage) / 100)).toFixed(6)
      : null;

  const miniChartBars = [65, 80, 55, 90, 72];

  const swapButtonStyle = !isConnected
    ? "opacity-60 grayscale"
    : !inputAmount || parseFloat(inputAmount) <= 0
    ? "opacity-70"
    : isSwapping
    ? "animate-pulse"
    : "";

  return (
    <div className="relative w-full max-w-[480px] mx-auto">
      <div className="absolute -inset-[2px] rounded-3xl bg-gradient-to-r from-ember-500/20 via-orange-500/10 to-ember-500/20 blur-sm opacity-60 animate-pulse pointer-events-none" />

      <GlassCard
        className="relative w-full p-6"
        glow
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-white">Swap</h2>
            {/* Mini chart preview */}
            <div className="flex items-end gap-[3px] h-4">
              {miniChartBars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="w-[3px] rounded-full bg-gradient-to-t from-ember-500 to-orange-400 opacity-70"
                />
              ))}
            </div>
          </div>
          <motion.button
            whileHover={{ rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-xl text-gray-400 hover:text-ember-400 hover:bg-white/5
                       transition-all hover:shadow-[0_0_12px_rgba(255,51,51,0.2)]"
          >
            <HiCog6Tooth className="w-5 h-5 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
          </motion.button>
        </div>

        {/* Swap progress bar */}
        <div className="h-[2px] w-full bg-white/[0.04] rounded-full mb-5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-ember-500 to-orange-400 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${swapProgress}%` }}
            transition={{ duration: 0.15 }}
          />
        </div>

        {/* Slippage & Deadline Settings */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-4 overflow-hidden"
            >
              <div className="rounded-xl border border-white/[0.06] bg-dark-900/40 p-4 space-y-4">
                <div>
                  <p className="text-sm text-gray-400 mb-3">Slippage Tolerance</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setIsAutoSlippage(true); setSlippage("0.5"); }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all
                        ${isAutoSlippage
                          ? "bg-ember-500/20 text-ember-400 border border-ember-500/30 shadow-[0_0_8px_rgba(255,51,51,0.2)]"
                          : "bg-white/5 text-gray-400 border border-transparent hover:text-white"}`}
                    >
                      Auto
                    </button>
                    {["0.1", "0.5", "1.0"].map((val) => (
                      <button
                        key={val}
                        onClick={() => { setIsAutoSlippage(false); setSlippage(val); }}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium font-mono transition-all
                          ${!isAutoSlippage && slippage === val
                            ? "bg-ember-500/20 text-ember-400 border border-ember-500/30 shadow-[0_0_8px_rgba(255,51,51,0.2)]"
                            : "bg-white/5 text-gray-400 border border-transparent hover:text-white"}`}
                      >
                        {val}%
                      </button>
                    ))}
                    <input
                      type="number"
                      value={isAutoSlippage ? "" : slippage}
                      onChange={(e) => { setIsAutoSlippage(false); setSlippage(e.target.value); }}
                      className="w-20 px-3 py-1.5 rounded-lg text-sm bg-white/5 border border-white/10
                                 text-white text-center font-mono outline-none focus:border-ember-500/40"
                      placeholder="Custom"
                    />
                  </div>
                </div>

                {/* Transaction Deadline */}
                <div>
                  <p className="text-sm text-gray-400 mb-3">Transaction Deadline</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-20 px-3 py-1.5 rounded-lg text-sm bg-white/5 border border-white/10
                                 text-white text-center font-mono outline-none focus:border-ember-500/40"
                    />
                    <span className="text-sm text-gray-400">minutes</span>
                  </div>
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
              whileHover={{ rotate: 180, scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={handleFlipTokens}
              className="h-12 w-12 rounded-2xl border border-white/10 bg-dark-800
                         flex items-center justify-center text-gray-400 hover:text-ember-400
                         hover:border-ember-500/40 transition-all shadow-lg
                         hover:shadow-[0_0_16px_rgba(255,51,51,0.3)]"
            >
              <HiArrowsRightLeft className="w-5 h-5 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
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

        {/* Price Impact Warning */}
        <AnimatePresence>
          {priceImpact > 1 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20"
            >
              <HiExclamationTriangle className="w-4 h-4 text-orange-400 flex-shrink-0" />
              <span className="text-sm text-orange-400 font-medium">
                High Price Impact: <span className="font-mono">{priceImpact.toFixed(2)}%</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Exchange Rate / Details */}
        {exchangeRate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Rate</span>
              <div className="flex items-center gap-2">
                <span className="text-gray-300 font-mono">
                  1 {tokenIn.symbol} = {exchangeRate} {tokenOut.symbol}
                </span>
                <motion.button
                  whileHover={{ rotate: 180 }}
                  whileTap={{ scale: 0.85 }}
                  onClick={refreshRate}
                  className="p-1 rounded-md text-gray-500 hover:text-ember-400 transition-colors"
                >
                  <HiArrowPath className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm mt-1.5">
              <span className="text-gray-400">Minimum received</span>
              <span className="text-gray-300 font-mono">{minimumReceived} {tokenOut.symbol}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1.5">
              <span className="text-gray-400">Slippage</span>
              <span className="text-gray-300 font-mono">{slippage}%{isAutoSlippage ? " (auto)" : ""}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1.5">
              <span className="text-gray-400">Fee</span>
              <span className="text-gray-300 font-mono">0.3%</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1.5">
              <span className="text-gray-400">Deadline</span>
              <span className="text-gray-300 font-mono">{deadline} min</span>
            </div>
          </motion.div>
        )}

        {/* Swap Button */}
        <div className={`mt-6 ${swapButtonStyle}`}>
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
              {isSwapping ? "Swapping..." : !inputAmount || parseFloat(inputAmount) <= 0 ? "Enter an amount" : "Swap"}
            </EmberButton>
          )}
        </div>

        {/* Keyboard hint */}
        {isConnected && inputAmount && parseFloat(inputAmount) > 0 && !isSwapping && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-[11px] text-gray-600 mt-2 tracking-wide"
          >
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400 font-mono text-[10px]">Enter</kbd> to swap
          </motion.p>
        )}

        <p className="text-center text-[11px] text-gray-600 mt-3 tracking-wide">
          Powered by EmberDEX
        </p>
      </GlassCard>
    </div>
  );
}
