"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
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
            <h1 className="text-3xl font-bold text-white mb-2">Liquidity</h1>
            <p className="text-gray-400">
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
                  className={`relative px-6 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${tab === t ? "text-white" : "text-gray-400 hover:text-white"}`}
                >
                  {tab === t && (
                    <motion.div
                      layoutId="liquidityTab"
                      className="absolute inset-0 rounded-lg bg-ember-500/20 border border-ember-500/20"
                      transition={{ type: "spring", duration: 0.4 }}
                    />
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
                <p className="text-gray-500">Pool TVL</p>
                <p className="text-white font-medium">$200,000</p>
              </div>
              <div>
                <p className="text-gray-500">APY</p>
                <p className="text-green-400 font-medium">24.8%</p>
              </div>
              <div>
                <p className="text-gray-500">Your Share</p>
                <p className="text-white font-medium">1.00%</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
