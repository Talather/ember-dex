"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { HiArrowsRightLeft, HiCheckCircle, HiLockClosed, HiFire, HiBolt } from "react-icons/hi2";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SwapCard } from "@/components/swap/SwapCard";
import { GlassCard } from "@/components/ui/GlassCard";

const AnimatedBackground = dynamic(
  () => import("@/components/three/AnimatedBackground").then((mod) => mod.AnimatedBackground),
  { ssr: false }
);

const recentSwaps = [
  { from: "EMBER", to: "BLAZE", amountIn: "1,000", amountOut: "997.01", time: "2 min ago" },
  { from: "BLAZE", to: "EMBER", amountIn: "500", amountOut: "498.50", time: "15 min ago" },
  { from: "EMBER", to: "BLAZE", amountIn: "2,500", amountOut: "2,492.53", time: "1 hr ago" },
];

export default function SwapPage() {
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
          {/* Page Header with token pair icons and live price */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="flex items-center gap-1">
                <HiFire className="w-7 h-7 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                <HiBolt className="w-7 h-7 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
              </div>
              <h1 className="text-3xl font-bold text-white">Swap Tokens</h1>
            </div>
            <p className="text-gray-400 max-w-md mx-auto mb-2">
              Trade tokens instantly with minimal slippage
            </p>
            <div className="flex items-center justify-center gap-2 text-sm">
              <span className="text-gray-500">EMBER/BLAZE</span>
              <span className="text-white font-mono font-medium">1.0000</span>
              <span className="text-green-400 text-xs font-mono">+0.12%</span>
            </div>
          </div>

          <SwapCard />

          {/* Quick Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-[480px] mx-auto mt-6 flex items-center justify-center gap-6 text-sm text-gray-500"
          >
            <div className="flex items-center gap-2">
              <HiCheckCircle className="w-4 h-4 text-green-400 drop-shadow-[0_0_6px_rgba(74,222,128,0.5)]" />
              Pool Active
            </div>
            <div className="flex items-center gap-2">
              <HiArrowsRightLeft className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              <span className="font-mono">Fee: 0.3%</span>
            </div>
            <div className="flex items-center gap-2">
              <HiLockClosed className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              <span className="font-mono">TVL: $200K</span>
            </div>
          </motion.div>

          {/* Popular Pairs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-[480px] mx-auto mt-8"
          >
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Popular Pairs</h3>
            <GlassCard className="p-4" hoverable={false}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-1">
                    <HiFire className="w-6 h-6 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                    <HiBolt className="w-6 h-6 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">EMBER / BLAZE</p>
                    <p className="text-xs text-gray-500">0.3% fee</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-mono text-sm">$45,230</p>
                  <p className="text-xs text-gray-500">24h volume</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Recent Swaps */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="max-w-[480px] mx-auto mt-6"
          >
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Recent Swaps</h3>
            <div className="space-y-2">
              {recentSwaps.map((swap, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.65 + i * 0.08 }}
                >
                  <GlassCard className="p-3" hoverable={false}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          {swap.from === "EMBER" ? (
                            <HiFire className="w-4 h-4 text-ember-400" />
                          ) : (
                            <HiBolt className="w-4 h-4 text-orange-400" />
                          )}
                          <span className="text-xs text-gray-400 font-mono">{swap.amountIn}</span>
                          <HiArrowsRightLeft className="w-3 h-3 text-gray-600" />
                          {swap.to === "BLAZE" ? (
                            <HiBolt className="w-4 h-4 text-orange-400" />
                          ) : (
                            <HiFire className="w-4 h-4 text-ember-400" />
                          )}
                          <span className="text-xs text-white font-mono">{swap.amountOut}</span>
                        </div>
                      </div>
                      <span className="text-[11px] text-gray-600">{swap.time}</span>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
