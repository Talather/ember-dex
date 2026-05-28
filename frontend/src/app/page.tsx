"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmberButton } from "@/components/ui/EmberButton";
import { GlassCard } from "@/components/ui/GlassCard";

const AnimatedBackground = dynamic(
  () => import("@/components/three/AnimatedBackground").then((mod) => mod.AnimatedBackground),
  { ssr: false }
);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const features = [
  {
    title: "Instant Swaps",
    description: "Trade tokens instantly with minimal slippage using our constant-product AMM.",
    icon: "🔄",
    gradient: "from-ember-500/20 to-transparent",
  },
  {
    title: "Earn Yield",
    description: "Provide liquidity and earn trading fees proportional to your pool share.",
    icon: "💎",
    gradient: "from-purple-500/20 to-transparent",
  },
  {
    title: "Fully Decentralized",
    description: "Non-custodial, permissionless, and fully on-chain. Your keys, your crypto.",
    icon: "🔐",
    gradient: "from-blue-500/20 to-transparent",
  },
  {
    title: "Low Fees",
    description: "Only 0.3% swap fee, with rewards going directly to liquidity providers.",
    icon: "⚡",
    gradient: "from-amber-500/20 to-transparent",
  },
];

const stats = [
  { label: "Total Value Locked", value: "$200K+" },
  { label: "Total Swaps", value: "1,247" },
  { label: "Unique Users", value: "89" },
  { label: "Pool APY", value: "24.8%" },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-4xl mx-auto text-center pt-20">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                       bg-ember-500/10 border border-ember-500/20 mb-8"
          >
            <span className="h-2 w-2 rounded-full bg-ember-400 animate-pulse" />
            <span className="text-sm text-ember-300 font-medium">
              Now Live on Sepolia Testnet
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="text-white">Trade with </span>
            <span className="bg-gradient-to-r from-ember-400 via-ember-500 to-red-600 
                           bg-clip-text text-transparent neon-text">
              Fire
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The next-generation decentralized exchange. Swap tokens, provide liquidity,
            and earn rewards — all powered by an autonomous market maker.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/swap">
              <EmberButton size="lg" className="min-w-[200px]">
                Start Trading
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </EmberButton>
            </Link>
            <Link href="/liquidity">
              <EmberButton variant="secondary" size="lg" className="min-w-[200px]">
                Add Liquidity
              </EmberButton>
            </Link>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-ember-400/60" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Built for <span className="text-ember-400">DeFi</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Everything you need in a decentralized exchange, with a focus on simplicity and performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient}
                                  flex items-center justify-center text-2xl mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It <span className="text-ember-400">Works</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {[
              { step: "01", title: "Connect Wallet", desc: "Connect your MetaMask or any WalletConnect-compatible wallet to get started." },
              { step: "02", title: "Choose Tokens", desc: "Select the tokens you want to swap or the pool you want to provide liquidity to." },
              { step: "03", title: "Trade or Earn", desc: "Execute swaps instantly or earn fees by providing liquidity to the AMM pool." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-6 items-start"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-ember-500/20 to-ember-700/10
                                border border-ember-500/20 flex items-center justify-center">
                  <span className="text-ember-400 font-bold text-lg">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <GlassCard className="p-12 text-center glow-border" glow>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to start trading?
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Join the EmberDEX community and experience the future of decentralized trading.
            </p>
            <Link href="/swap">
              <EmberButton size="lg">
                Launch App
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </EmberButton>
            </Link>
          </GlassCard>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
