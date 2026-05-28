"use client";

import { motion } from "framer-motion";
import {
  HiLockClosed,
  HiChartBar,
  HiBanknotes,
  HiArrowPath,
  HiFire,
  HiBolt,
  HiCheckCircle,
} from "react-icons/hi2";
import { GlassCard } from "../ui/GlassCard";
import { StatCard } from "../ui/StatCard";

const recentTransactions = [
  { type: "Swap", pair: "EMBER → BLAZE", amount: "1,000.00", value: "$1,000", time: "2 min ago", status: "success" },
  { type: "Add LP", pair: "EMBER + BLAZE", amount: "5,000.00", value: "$10,000", time: "15 min ago", status: "success" },
  { type: "Swap", pair: "BLAZE → EMBER", amount: "500.00", value: "$500", time: "32 min ago", status: "success" },
  { type: "Remove LP", pair: "EMBER + BLAZE", amount: "250.00", value: "$500", time: "1 hr ago", status: "success" },
  { type: "Swap", pair: "EMBER → BLAZE", amount: "2,500.00", value: "$2,500", time: "2 hr ago", status: "success" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function DashboardView() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Value Locked"
          value="$200,000"
          change="+12.5%"
          delay={0}
          icon={
            <HiLockClosed className="w-6 h-6 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
          }
        />
        <StatCard
          title="24h Volume"
          value="$45,230"
          change="+8.3%"
          delay={0.1}
          icon={
            <HiChartBar className="w-6 h-6 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
          }
        />
        <StatCard
          title="24h Fees"
          value="$135.69"
          change="+5.1%"
          delay={0.2}
          icon={
            <HiBanknotes className="w-6 h-6 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
          }
        />
        <StatCard
          title="Total Swaps"
          value="1,247"
          change="+23"
          delay={0.3}
          icon={
            <HiArrowPath className="w-6 h-6 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
          }
        />
      </div>

      {/* Visual separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-ember-500/20 to-transparent" />

      {/* Pool Overview & User Positions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pool Info */}
        <motion.div variants={itemVariants}>
          <GlassCard className="p-6" hoverable={false}>
            <h3 className="text-lg font-semibold text-white mb-4">Pool Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-1">
                    <HiFire className="w-7 h-7 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                    <HiBolt className="w-7 h-7 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                  </div>
                  <div>
                    <p className="font-medium text-white">EMBER / BLAZE</p>
                    <p className="text-sm text-gray-500">0.3% fee tier</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-white font-mono">$200,000</p>
                  <p className="text-sm text-green-400 font-mono">+12.5%</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center gap-2 mb-1">
                    <HiFire className="w-4 h-4 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                    <p className="text-sm text-gray-400">EMBER Reserve</p>
                  </div>
                  <p className="text-lg font-semibold text-white font-mono">100,000</p>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center gap-2 mb-1">
                    <HiBolt className="w-4 h-4 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                    <p className="text-sm text-gray-400">BLAZE Reserve</p>
                  </div>
                  <p className="text-lg font-semibold text-white font-mono">100,000</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-ember-500/5 border border-ember-500/10">
                <span className="text-sm text-gray-400">Current Price</span>
                <span className="text-sm font-medium text-white font-mono">1 EMBER = 1.0000 BLAZE</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* User Positions */}
        <motion.div variants={itemVariants}>
          <GlassCard className="p-6 relative overflow-hidden" hoverable={false}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/40 to-transparent" />
            <h3 className="text-lg font-semibold text-white mb-4">Your Positions</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <HiFire className="w-5 h-5 text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
                    <HiBolt className="w-5 h-5 text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]" />
                    <span className="font-medium text-white">EMBER / BLAZE</span>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 flex items-center gap-1">
                    <HiCheckCircle className="w-3 h-3 drop-shadow-[0_0_6px_rgba(74,222,128,0.5)]" />
                    Active
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-400">LP Tokens</p>
                    <p className="text-white font-medium font-mono">1,000.00</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Pool Share</p>
                    <p className="text-white font-medium font-mono">1.00%</p>
                  </div>
                  <div>
                    <p className="text-gray-400">EMBER Deposited</p>
                    <p className="text-white font-medium font-mono">1,000.00</p>
                  </div>
                  <div>
                    <p className="text-gray-400">BLAZE Deposited</p>
                    <p className="text-white font-medium font-mono">1,000.00</p>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-ember-500/5 border border-ember-500/10 text-center">
                <p className="text-sm text-gray-400">
                  Estimated earnings: <span className="text-ember-400 font-semibold font-mono">$13.57</span>
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Visual separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-ember-500/20 to-transparent" />

      {/* Recent Transactions */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6" hoverable={false}>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left text-xs text-gray-500 font-medium pb-3 uppercase tracking-wider">Type</th>
                  <th className="text-left text-xs text-gray-500 font-medium pb-3 uppercase tracking-wider">Pair</th>
                  <th className="text-right text-xs text-gray-500 font-medium pb-3 uppercase tracking-wider">Amount</th>
                  <th className="text-right text-xs text-gray-500 font-medium pb-3 uppercase tracking-wider">Value</th>
                  <th className="text-right text-xs text-gray-500 font-medium pb-3 uppercase tracking-wider">Time</th>
                  <th className="text-right text-xs text-gray-500 font-medium pb-3 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.3 }}
                    className="border-b border-white/[0.02] hover:bg-white/[0.03] transition-all duration-200 group"
                  >
                    <td className="py-3.5 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold
                        ${tx.type === "Swap"
                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          : tx.type === "Add LP"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-orange-500/10 text-orange-400 border border-orange-500/20"}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3.5 text-sm text-gray-300">{tx.pair}</td>
                    <td className="py-3.5 text-sm text-gray-300 text-right font-mono">{tx.amount}</td>
                    <td className="py-3.5 text-sm text-white font-medium text-right font-mono">{tx.value}</td>
                    <td className="py-3.5 text-sm text-gray-500 text-right">{tx.time}</td>
                    <td className="py-3.5 text-right">
                      <HiCheckCircle className="w-4 h-4 text-green-400 inline-block drop-shadow-[0_0_6px_rgba(74,222,128,0.5)]" />
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
