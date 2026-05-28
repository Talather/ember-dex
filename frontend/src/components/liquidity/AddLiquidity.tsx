"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAccount } from "wagmi";
import { HiPlus } from "react-icons/hi2";
import { GlassCard } from "../ui/GlassCard";
import { EmberButton } from "../ui/EmberButton";
import { TokenInput } from "../ui/TokenInput";
import { TOKEN_LIST } from "@/utils/contracts";
import toast from "react-hot-toast";

function AnimatedNumber({ value }: { value: string }) {
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    const target = parseFloat(value) || 0;
    const duration = 600;
    const start = parseFloat(display) || 0;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      setDisplay(current.toFixed(4));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span className="font-mono">{display}</span>;
}

export function AddLiquidity() {
  const { isConnected } = useAccount();
  const [amountA, setAmountA] = useState("");
  const [amountB, setAmountB] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const tokenA = TOKEN_LIST[0];
  const tokenB = TOKEN_LIST[1];
  const userBalanceA = 100000;
  const userBalanceB = 100000;
  const currentReserveA = 100000;
  const currentReserveB = 100000;

  const handleAmountAChange = (value: string) => {
    setAmountA(value);
    if (value && parseFloat(value) > 0) {
      setAmountB(value);
    } else {
      setAmountB("");
    }
  };

  const handlePercentage = (pct: number) => {
    const val = ((userBalanceA * pct) / 100).toString();
    handleAmountAChange(val);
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
    ? ((parseFloat(amountA) / (currentReserveA + parseFloat(amountA))) * 100).toFixed(4)
    : "0";

  const addA = parseFloat(amountA) || 0;
  const addB = parseFloat(amountB) || 0;
  const newReserveA = currentReserveA + addA;
  const newReserveB = currentReserveB + addB;
  const ratioA = newReserveA / (newReserveA + newReserveB) * 100;

  return (
    <GlassCard
      className="w-full max-w-[480px] mx-auto p-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-xl font-bold text-white mb-2">Add Liquidity</h2>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-ember-500/30 to-transparent mb-4" />

      {/* Current Pool State */}
      <div className="mb-4 px-3 py-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
        <p className="text-xs text-gray-500 mb-1">Current Pool</p>
        <p className="text-sm text-gray-300 font-mono">
          {currentReserveA.toLocaleString()} {tokenA.symbol} / {currentReserveB.toLocaleString()} {tokenB.symbol}
        </p>
      </div>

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

        {/* Percentage Buttons */}
        <div className="flex gap-2 pt-1 pb-2">
          {[25, 50, 75, 100].map((pct) => (
            <button
              key={pct}
              onClick={() => handlePercentage(pct)}
              className="flex-1 py-1.5 rounded-lg text-xs font-medium font-mono
                         bg-white/5 text-gray-400 hover:text-ember-400
                         border border-transparent hover:border-ember-500/20
                         transition-all hover:bg-ember-500/5"
            >
              {pct}%
            </button>
          ))}
        </div>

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

      {/* Pool Ratio Bar */}
      <AnimatePresence>
        {amountA && parseFloat(amountA) > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4"
          >
            <p className="text-xs text-gray-500 mb-2">Pool Ratio After Adding</p>
            <div className="h-3 w-full rounded-full overflow-hidden bg-dark-600 flex">
              <motion.div
                className="h-full bg-gradient-to-r from-ember-500 to-ember-400 rounded-l-full"
                initial={{ width: "50%" }}
                animate={{ width: `${ratioA}%` }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-r-full"
                initial={{ width: "50%" }}
                animate={{ width: `${100 - ratioA}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between mt-1.5 text-[11px] text-gray-500">
              <span className="font-mono">{tokenA.symbol} {ratioA.toFixed(1)}%</span>
              <span className="font-mono">{tokenB.symbol} {(100 - ratioA).toFixed(1)}%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pool Info Preview */}
      <AnimatePresence>
        {amountA && parseFloat(amountA) > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-3"
          >
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">LP Tokens to receive</span>
              <motion.span
                className="text-white font-medium"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <AnimatedNumber value={lpEstimate} /> EMBER-LP
              </motion.span>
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
      </AnimatePresence>

      {/* Your Position After Preview */}
      <AnimatePresence>
        {amountA && parseFloat(amountA) > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 p-4 rounded-xl bg-ember-500/5 border border-ember-500/10 space-y-2"
          >
            <p className="text-xs font-semibold text-ember-400 uppercase tracking-wider mb-2">Your Position After</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500 text-xs">{tokenA.symbol} Deposited</p>
                <p className="text-white font-mono">{(1000 + addA).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">{tokenB.symbol} Deposited</p>
                <p className="text-white font-mono">{(1000 + addB).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">Total LP Tokens</p>
                <p className="text-white font-mono">{(1000 + parseFloat(lpEstimate || "0")).toFixed(2)}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">Pool Share</p>
                <p className="text-white font-mono">{sharePercent}%</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
