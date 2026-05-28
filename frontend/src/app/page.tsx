"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmberButton } from "@/components/ui/EmberButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { HiArrowsRightLeft, HiShieldCheck, HiLockClosed } from "react-icons/hi2";
import { HiWallet, HiCurrencyDollar, HiArrowTrendingUp } from "react-icons/hi2";
import { RiVipDiamondFill } from "react-icons/ri";
import { TbBolt, TbBrandCoinbase } from "react-icons/tb";
import { RiShieldKeyholeFill, RiOpenSourceFill, RiLink } from "react-icons/ri";
import { TbWallet } from "react-icons/tb";
import { SiMeta } from "react-icons/si";

const AnimatedBackground = dynamic(
  () =>
    import("@/components/three/AnimatedBackground").then(
      (mod) => mod.AnimatedBackground
    ),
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

const neonIconClass =
  "text-2xl text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]";

const features = [
  {
    title: "Instant Swaps",
    description:
      "Trade tokens instantly with minimal slippage using our constant-product AMM.",
    icon: <HiArrowsRightLeft className={neonIconClass} />,
    gradient: "from-ember-500/20 to-transparent",
  },
  {
    title: "Earn Yield",
    description:
      "Provide liquidity and earn trading fees proportional to your pool share.",
    icon: <RiVipDiamondFill className={neonIconClass} />,
    gradient: "from-purple-500/20 to-transparent",
  },
  {
    title: "Fully Decentralized",
    description:
      "Non-custodial, permissionless, and fully on-chain. Your keys, your crypto.",
    icon: <HiShieldCheck className={neonIconClass} />,
    gradient: "from-blue-500/20 to-transparent",
  },
  {
    title: "Low Fees",
    description:
      "Only 0.3% swap fee, with rewards going directly to liquidity providers.",
    icon: <TbBolt className={neonIconClass} />,
    gradient: "from-amber-500/20 to-transparent",
  },
];

const stats = [
  { label: "Total Value Locked", value: "$200K+" },
  { label: "Total Swaps", value: "1,247" },
  { label: "Unique Users", value: "89" },
  { label: "Pool APY", value: "24.8%" },
];

const howItWorks = [
  {
    icon: <HiWallet className="text-xl" />,
    title: "Connect Wallet",
    desc: "Connect your MetaMask or any WalletConnect-compatible wallet to get started.",
  },
  {
    icon: <HiCurrencyDollar className="text-xl" />,
    title: "Choose Tokens",
    desc: "Select the tokens you want to swap or the pool you want to provide liquidity to.",
  },
  {
    icon: <HiArrowTrendingUp className="text-xl" />,
    title: "Trade or Earn",
    desc: "Execute swaps instantly or earn fees by providing liquidity to the AMM pool.",
  },
];

const wallets = [
  { name: "MetaMask", icon: <SiMeta className="text-3xl" /> },
  {
    name: "WalletConnect",
    icon: <TbWallet className="text-3xl" />,
  },
  { name: "Coinbase", icon: <TbBrandCoinbase className="text-3xl" /> },
];

const securityFeatures = [
  {
    icon: <RiLink className={neonIconClass} />,
    title: "On-Chain",
    desc: "All trades execute directly on the blockchain with full transparency.",
  },
  {
    icon: <RiShieldKeyholeFill className={neonIconClass} />,
    title: "Audited",
    desc: "Smart contracts reviewed and audited by security professionals.",
  },
  {
    icon: <RiOpenSourceFill className={neonIconClass} />,
    title: "Open Source",
    desc: "Fully open-source codebase. Verify everything yourself.",
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-5xl mx-auto text-center pt-20">
          {/* Animated gradient orb */}
          <div
            className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,51,51,0.12) 0%, transparent 70%)",
              animation: "float-orb 6s ease-in-out infinite",
              transform: "translate(-50%, -50%)",
            }}
          />

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full
                       bg-ember-500/10 border border-ember-500/20 mb-10"
          >
            <span className="absolute inset-0 rounded-full animate-[pulse-ring_2s_ease-in-out_infinite] border border-ember-500/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-ember-400 animate-pulse" />
            <span className="text-sm text-ember-300 font-semibold tracking-wide">
              Now Live on Sepolia Testnet
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-4 relative"
          >
            <span className="text-white">Trade with </span>
            <span
              className="bg-gradient-to-r from-ember-400 via-ember-500 to-red-600 
                           bg-clip-text text-transparent neon-text"
            >
              Fire
            </span>
          </motion.h1>

          {/* Animated glow line */}
          <div className="flex justify-center mb-8">
            <div
              className="h-[2px] rounded-full bg-gradient-to-r from-transparent via-ember-500 to-transparent"
              style={{ animation: "glow-line 3s ease-in-out infinite" }}
            />
          </div>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            The next-generation decentralized exchange. Swap tokens, provide
            liquidity, and earn rewards — all powered by an autonomous market
            maker.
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
                <HiArrowsRightLeft className="w-5 h-5" />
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
              <GlassCard
                key={i}
                className="p-4 text-center"
                hoverable={false}
              >
                <p
                  className="text-2xl sm:text-3xl font-bold text-white"
                  style={{ fontFeatureSettings: '"tnum"' }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">
                  {stat.label}
                </p>
              </GlassCard>
            ))}
          </motion.div>

          {/* Powered by tag */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 inline-flex items-center gap-2 text-xs text-gray-600"
          >
            <TbBolt className="text-ember-500/60" />
            <span>0.3% protocol fee — 100% to LPs</span>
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
              Built for <span className="text-gradient">DeFi</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Everything you need in a decentralized exchange, with a focus on
              simplicity and performance.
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
                <GlassCard className="p-8 h-full hover:scale-[1.02] transition-transform duration-300">
                  {/* Gradient top border */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-ember-500 via-ember-400 to-transparent" />
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${feature.gradient}
                                border border-white/10 flex items-center justify-center mb-5
                                shadow-[0_0_20px_rgba(255,51,51,0.15)]`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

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
              How It <span className="text-gradient">Works</span>
            </h2>
          </motion.div>

          <div className="relative space-y-6">
            {/* Connecting dotted line */}
            <div className="absolute left-7 top-10 bottom-10 w-px border-l-2 border-dashed border-ember-500/20" />

            {howItWorks.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <GlassCard className="p-6 ml-0">
                  <div className="flex gap-6 items-start">
                    <div
                      className="relative z-10 flex-shrink-0 w-14 h-14 rounded-full
                                  bg-gradient-to-br from-ember-500/20 to-ember-700/10
                                  border border-ember-500/30 flex items-center justify-center
                                  shadow-[0_0_16px_rgba(255,51,51,0.2)]"
                    >
                      <span className="text-ember-400 neon-icon">{item.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Supported Wallets Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Supported <span className="text-gradient">Wallets</span>
            </h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Connect with your favorite wallet in seconds.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {wallets.map((wallet, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 flex flex-col items-center gap-3 hover:scale-[1.03] transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-ember-400 neon-icon">
                    {wallet.icon}
                  </div>
                  <span className="text-sm font-medium text-white">
                    {wallet.name}
                  </span>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* Security Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              <span className="text-gradient">Security</span> First
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              Your assets are protected by battle-tested smart contracts with
              full transparency.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {securityFeatures.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-8 text-center h-full hover:scale-[1.02] transition-transform duration-300">
                  <div className="w-14 h-14 rounded-full bg-ember-500/10 border border-ember-500/20 flex items-center justify-center mx-auto mb-4 shadow-[0_0_16px_rgba(255,51,51,0.15)]">
                    {feat.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <GlassCard
            className="p-16 text-center gradient-border-animated"
            glow
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to start trading?
            </h2>
            <p className="text-gray-400 mb-10 max-w-lg mx-auto">
              Join the EmberDEX community and experience the future of
              decentralized trading.
            </p>
            <Link href="/swap">
              <EmberButton size="lg" variant="glow">
                Launch App
                <HiArrowsRightLeft className="w-5 h-5" />
              </EmberButton>
            </Link>
            {/* Trust badges */}
            <div className="mt-10 flex items-center justify-center gap-6 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <HiShieldCheck className="text-ember-400/60 text-sm" />
                Audited
              </span>
              <span className="flex items-center gap-1.5">
                <HiLockClosed className="text-ember-400/60 text-sm" />
                Non-custodial
              </span>
              <span className="flex items-center gap-1.5">
                <TbBolt className="text-ember-400/60 text-sm" />
                0.3% fee
              </span>
            </div>
          </GlassCard>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
