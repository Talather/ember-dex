"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { RiDashboardFill } from "react-icons/ri";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DashboardView } from "@/components/dashboard/DashboardView";

const AnimatedBackground = dynamic(
  () => import("@/components/three/AnimatedBackground").then((mod) => mod.AnimatedBackground),
  { ssr: false }
);

const dateRanges = ["24h", "7d", "30d", "All"] as const;

export default function DashboardPage() {
  const [activeRange, setActiveRange] = useState<string>("24h");

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />

      {/* Subtle page-level gradient that shifts between sections */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="absolute top-0 left-0 right-0 h-[40vh] bg-gradient-to-b from-ember-500/[0.03] to-transparent" />
        <div className="absolute top-[40vh] left-0 right-0 h-[30vh] bg-gradient-to-b from-transparent via-orange-500/[0.02] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-ember-500/[0.02] to-transparent" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <RiDashboardFill className="w-7 h-7 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                <h1 className="text-3xl font-bold text-white">Dashboard</h1>
              </div>
              <p className="text-gray-400">
                Overview of protocol metrics and your positions
              </p>
            </div>

            {/* Date Range Filter Buttons */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-dark-800/50 border border-white/[0.06]">
              {dateRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-colors
                    ${activeRange === range ? "text-white" : "text-gray-500 hover:text-gray-300"}`}
                >
                  {activeRange === range && (
                    <motion.div
                      layoutId="dateRange"
                      className="absolute inset-0 rounded-lg bg-ember-500/15 border border-ember-500/20"
                      transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
                    />
                  )}
                  <span className="relative z-10 font-mono">{range}</span>
                </button>
              ))}
            </div>
          </div>

          <DashboardView />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
