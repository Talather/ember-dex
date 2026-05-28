"use client";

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

export default function DashboardPage() {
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
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <RiDashboardFill className="w-7 h-7 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            </div>
            <p className="text-gray-400">
              Overview of protocol metrics and your positions
            </p>
          </div>

          <DashboardView />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
