"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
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
    tokenA: { symbol: "EMBER", icon: "🔥" },
    tokenB: { symbol: "BLAZE", icon: "⚡" },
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
              <h1 className="text-3xl font-bold text-white mb-2">Pools</h1>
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
                <GlassCard className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Pool Identity */}
                    <div className="flex items-center gap-3 min-w-[200px]">
                      <div className="flex -space-x-1">
                        <span className="text-3xl">{pool.tokenA.icon}</span>
                        <span className="text-3xl">{pool.tokenB.icon}</span>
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
                        <p className="text-sm text-gray-400">TVL</p>
                        <p className="text-lg font-semibold text-white">{pool.tvl}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">24h Volume</p>
                        <p className="text-lg font-semibold text-white">{pool.volume24h}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">24h Fees</p>
                        <p className="text-lg font-semibold text-white">{pool.fees24h}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">APY</p>
                        <p className="text-lg font-semibold text-green-400">{pool.apy}</p>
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
                      <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02]">
                        <span className="text-sm text-gray-400">
                          {pool.tokenA.icon} {pool.tokenA.symbol} Reserve
                        </span>
                        <span className="text-sm font-medium text-white">{pool.reserveA}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02]">
                        <span className="text-sm text-gray-400">
                          {pool.tokenB.icon} {pool.tokenB.symbol} Reserve
                        </span>
                        <span className="text-sm font-medium text-white">{pool.reserveB}</span>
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
