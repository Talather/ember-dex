"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  HiFire,
  HiBolt,
  HiLockClosed,
  HiChartBar,
  HiBanknotes,
} from "react-icons/hi2";
import { HiSquares2X2 } from "react-icons/hi2";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { EmberButton } from "@/components/ui/EmberButton";

const AnimatedBackground = dynamic(
  () => import("@/components/three/AnimatedBackground").then((mod) => mod.AnimatedBackground),
  { ssr: false }
);

const pools = [
  {
    id: "ember-blaze",
    tokenA: { symbol: "EMBER" },
    tokenB: { symbol: "BLAZE" },
    tvl: "$200,000",
    volume24h: "$45,230",
    fees24h: "$135.69",
    apy: "24.8%",
    reserveA: "100,000",
    reserveB: "100,000",
  },
];

export default function PoolPage() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <HiSquares2X2 className="w-7 h-7 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                <h1 className="text-3xl font-bold text-white">Pools</h1>
              </div>
              <p className="text-gray-400">Browse available liquidity pools</p>
            </div>
            <Link href="/liquidity">
              <EmberButton>New Position</EmberButton>
            </Link>
          </div>

          {/* Pool List */}
          <div className="space-y-4">
            {pools.map((pool, i) => (
              <motion.div
                key={pool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 relative overflow-hidden">
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/40 to-transparent" />

                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Pool Identity */}
                    <div className="flex items-center gap-3 min-w-[200px]">
                      <div className="flex -space-x-1">
                        <HiFire className="w-8 h-8 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                        <HiBolt className="w-8 h-8 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {pool.tokenA.symbol} / {pool.tokenB.symbol}
                        </h3>
                        <p className="text-sm text-gray-500">0.3% fee</p>
                      </div>
                    </div>

                    {/* Pool Stats */}
                    <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <HiLockClosed className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                          <p className="text-sm text-gray-400">TVL</p>
                        </div>
                        <p className="text-lg font-semibold text-white font-mono">{pool.tvl}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <HiChartBar className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                          <p className="text-sm text-gray-400">24h Volume</p>
                        </div>
                        <p className="text-lg font-semibold text-white font-mono">{pool.volume24h}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <HiBanknotes className="w-3.5 h-3.5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                          <p className="text-sm text-gray-400">24h Fees</p>
                        </div>
                        <p className="text-lg font-semibold text-white font-mono">{pool.fees24h}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <HiChartBar className="w-3.5 h-3.5 text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                          <p className="text-sm text-gray-400">APY</p>
                        </div>
                        <p className="text-lg font-semibold text-green-400 font-mono">{pool.apy}</p>
                      </div>
                    </div>

                    {/* Action */}
                    <Link href="/liquidity">
                      <EmberButton variant="secondary" size="sm">
                        Add Liquidity
                      </EmberButton>
                    </Link>
                  </div>

                  {/* Reserves */}
                  <div className="mt-4 pt-4 border-t border-white/[0.04]">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <span className="text-sm text-gray-400 flex items-center gap-2">
                          <HiFire className="w-4 h-4 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                          {pool.tokenA.symbol} Reserve
                        </span>
                        <span className="text-sm font-medium text-white font-mono">{pool.reserveA}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <span className="text-sm text-gray-400 flex items-center gap-2">
                          <HiBolt className="w-4 h-4 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                          {pool.tokenB.symbol} Reserve
                        </span>
                        <span className="text-sm font-medium text-white font-mono">{pool.reserveB}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
