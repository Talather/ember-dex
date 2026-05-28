"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { HiPlus, HiMinus, HiLockClosed, HiChartBar } from "react-icons/hi2";
import { RiWaterFlashFill } from "react-icons/ri";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AddLiquidity } from "@/components/liquidity/AddLiquidity";
import { RemoveLiquidity } from "@/components/liquidity/RemoveLiquidity";

const AnimatedBackground = dynamic(
  () => import("@/components/three/AnimatedBackground").then((mod) => mod.AnimatedBackground),
  { ssr: false }
);

export default function LiquidityPage() {
  const [tab, setTab] = useState<"add" | "remove">("add");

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

          {/* Tab Switcher */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-xl border border-white/[0.06] bg-dark-800/50 p-1">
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
                      className="absolute inset-0 rounded-lg bg-ember-500/20 border border-ember-500/20"
                      transition={{ type: "spring", duration: 0.4 }}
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

          {/* Pool Info Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-[480px] mx-auto mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]"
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
