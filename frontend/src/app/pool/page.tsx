"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  HiFire,
  HiBolt,
  HiLockClosed,
  HiChartBar,
  HiBanknotes,
  HiMagnifyingGlass,
  HiChevronDown,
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
    tvlNum: 200000,
    volume24h: "$45,230",
    volumeNum: 45230,
    fees24h: "$135.69",
    feesNum: 135.69,
    apy: "24.8%",
    apyNum: 24.8,
    reserveA: "100,000",
    reserveB: "100,000",
    reserveANum: 100000,
    reserveBNum: 100000,
    trendBars: [55, 70, 60, 85, 75, 90, 80],
  },
];

const sortOptions = ["TVL", "Volume", "APY", "Fees"] as const;
type SortOption = typeof sortOptions[number];

export default function PoolPage() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("TVL");
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const filteredPools = pools.filter(
    (p) =>
      p.tokenA.symbol.toLowerCase().includes(search.toLowerCase()) ||
      p.tokenB.symbol.toLowerCase().includes(search.toLowerCase())
  );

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

          {/* Search / Filter / Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="flex-1 relative">
              <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pools by token..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-dark-800/50 border border-white/[0.06]
                           text-white outline-none focus:border-ember-500/30 placeholder-gray-600 transition-colors"
              />
            </div>
            <div className="relative">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm bg-dark-800/50
                           border border-white/[0.06] text-gray-400 hover:text-white transition-colors"
              >
                Sort by: <span className="text-white font-medium">{sortBy}</span>
                <HiChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {showSortDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="absolute right-0 top-full mt-1 w-40 rounded-xl bg-dark-800 border border-white/[0.06]
                               shadow-xl overflow-hidden z-20"
                  >
                    {sortOptions.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => { setSortBy(opt); setShowSortDropdown(false); }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors
                          ${sortBy === opt
                            ? "bg-ember-500/10 text-ember-400"
                            : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Pool List */}
          <div className="space-y-4">
            {filteredPools.map((pool, i) => (
              <motion.div
                key={pool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/40 to-transparent" />

                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Pool Identity + Mini Chart */}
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
                      {/* Mini chart trend */}
                      <div className="flex items-end gap-[2px] h-5 ml-2">
                        {pool.trendBars.map((h, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: idx * 0.05 + 0.2, duration: 0.3 }}
                            className="w-[3px] rounded-full bg-gradient-to-t from-ember-500/60 to-orange-400/60"
                          />
                        ))}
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

                  {/* Reserves with Visual Ratio Bar */}
                  <div className="mt-4 pt-4 border-t border-white/[0.04]">
                    {/* Visual ratio bar */}
                    <div className="mb-3">
                      <div className="h-2 w-full rounded-full overflow-hidden flex">
                        <div
                          className="h-full bg-gradient-to-r from-ember-600 to-ember-400 rounded-l-full"
                          style={{ width: `${(pool.reserveANum / (pool.reserveANum + pool.reserveBNum)) * 100}%` }}
                        />
                        <div
                          className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-r-full"
                          style={{ width: `${(pool.reserveBNum / (pool.reserveANum + pool.reserveBNum)) * 100}%` }}
                        />
                      </div>
                    </div>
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
