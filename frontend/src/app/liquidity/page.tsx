"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { HiPlus, HiMinus, HiLockClosed, HiChartBar, HiFire, HiBolt, HiCheckCircle } from "react-icons/hi2";
import { RiWaterFlashFill } from "react-icons/ri";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AddLiquidity } from "@/components/liquidity/AddLiquidity";
import { RemoveLiquidity } from "@/components/liquidity/RemoveLiquidity";
import { GlassCard } from "@/components/ui/GlassCard";

const AnimatedBackground = dynamic(
  () => import("@/components/three/AnimatedBackground").then((mod) => mod.AnimatedBackground),
  { ssr: false }
);

export default function LiquidityPage() {
  const [tab, setTab] = useState<"add" | "remove">("add");
  const [apyInput, setApyInput] = useState("");

  const estimatedYearlyEarnings = apyInput && parseFloat(apyInput) > 0
    ? (parseFloat(apyInput) * 0.248).toFixed(2)
    : null;

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <RiWaterFlashFill className="w-7 h-7 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              <h1 className="text-3xl font-bold text-white">Liquidity</h1>
            </div>
            <p className="text-gray-400 max-w-md mx-auto">
              Add or remove liquidity to earn trading fees
            </p>
          </div>

          {/* Your Active Positions Summary */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-[480px] mx-auto mb-6"
          >
            <GlassCard className="p-4" hoverable={false}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Your Active Positions</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 flex items-center gap-1">
                  <HiCheckCircle className="w-3 h-3" />
                  1 Active
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <HiFire className="w-5 h-5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                  <HiBolt className="w-5 h-5 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                  <span className="text-white font-medium text-sm">EMBER / BLAZE</span>
                </div>
                <div className="text-right">
                  <p className="text-white font-mono text-sm">1,000.00 LP</p>
                  <p className="text-xs text-gray-500 font-mono">1.00% share</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Tab Switcher with animated pill */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-xl border border-white/[0.06] bg-dark-800/50 p-1 relative">
              {(["add", "remove"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative px-6 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
                    ${tab === t ? "text-white" : "text-gray-400 hover:text-white"}`}
                >
                  {tab === t && (
                    <motion.div
                      layoutId="liquidityTab"
                      className="absolute inset-0 rounded-lg bg-ember-500/20 border border-ember-500/20
                                 shadow-[0_0_12px_rgba(255,51,51,0.15)]"
                      transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                    />
                  )}
                  {t === "add" ? (
                    <HiPlus className="relative z-10 w-4 h-4 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                  ) : (
                    <HiMinus className="relative z-10 w-4 h-4 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                  )}
                  <span className="relative z-10 capitalize">{t} Liquidity</span>
                </button>
              ))}
            </div>
          </div>

          {tab === "add" ? <AddLiquidity /> : <RemoveLiquidity />}

          {/* APY Calculator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="max-w-[480px] mx-auto mt-6"
          >
            <GlassCard className="p-4" hoverable={false}>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">APY Calculator</h4>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-xs text-gray-500">If you add</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-500 text-sm mr-1">$</span>
                    <input
                      type="number"
                      value={apyInput}
                      onChange={(e) => setApyInput(e.target.value)}
                      placeholder="1,000"
                      className="w-full px-2 py-1.5 rounded-lg text-sm bg-white/5 border border-white/10
                                 text-white font-mono outline-none focus:border-ember-500/40"
                    />
                  </div>
                </div>
                <div className="text-gray-600 text-lg">=</div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-xs text-gray-500">Est. yearly earnings</span>
                  </div>
                  <p className="text-lg font-semibold text-green-400 font-mono px-2 py-0.5">
                    {estimatedYearlyEarnings ? `$${estimatedYearlyEarnings}` : "—"}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-gray-600 mt-2">Based on current APY of 24.8%</p>
            </GlassCard>
          </motion.div>

          {/* Pool Info Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-[480px] mx-auto mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]"
          >
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <HiLockClosed className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                  <p className="text-gray-500">Pool TVL</p>
                </div>
                <p className="text-white font-medium font-mono">$200,000</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <HiChartBar className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                  <p className="text-gray-500">APY</p>
                </div>
                <p className="text-green-400 font-medium font-mono">24.8%</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <RiWaterFlashFill className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                  <p className="text-gray-500">Your Share</p>
                </div>
                <p className="text-white font-medium font-mono">1.00%</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
