"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { HiArrowsRightLeft, HiCheckCircle, HiLockClosed } from "react-icons/hi2";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SwapCard } from "@/components/swap/SwapCard";

const AnimatedBackground = dynamic(
  () => import("@/components/three/AnimatedBackground").then((mod) => mod.AnimatedBackground),
  { ssr: false }
);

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
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <HiArrowsRightLeft className="w-7 h-7 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              <h1 className="text-3xl font-bold text-white">Swap Tokens</h1>
            </div>
            <p className="text-gray-400 max-w-md mx-auto">
              Trade tokens instantly with minimal slippage
            </p>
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
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
