"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmberButton } from "@/components/ui/EmberButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { HiArrowsRightLeft, HiShieldCheck, HiLockClosed, HiChevronRight } from "react-icons/hi2";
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

const heroWords = ["Fire", "Confidence", "Speed"];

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
    detail: "Explore swap interface →",
    icon: <HiArrowsRightLeft className={neonIconClass} />,
    gradient: "from-ember-500/20 to-transparent",
    num: "01",
  },
  {
    title: "Earn Yield",
    description:
      "Provide liquidity and earn trading fees proportional to your pool share.",
    detail: "View liquidity pools →",
    icon: <RiVipDiamondFill className={neonIconClass} />,
    gradient: "from-purple-500/20 to-transparent",
    num: "02",
  },
  {
    title: "Fully Decentralized",
    description:
      "Non-custodial, permissionless, and fully on-chain. Your keys, your crypto.",
    detail: "Read our security docs →",
    icon: <HiShieldCheck className={neonIconClass} />,
    gradient: "from-blue-500/20 to-transparent",
    num: "03",
  },
  {
    title: "Low Fees",
    description:
      "Only 0.3% swap fee, with rewards going directly to liquidity providers.",
    detail: "See fee breakdown →",
    icon: <TbBolt className={neonIconClass} />,
    gradient: "from-amber-500/20 to-transparent",
    num: "04",
  },
];

const stats = [
  { label: "Total Value Locked", value: "$200K+", trend: "↑ 12% this week" },
  { label: "Total Swaps", value: "1,247", trend: "↑ 8% this week" },
  { label: "Unique Users", value: "89", trend: "↑ 15% this week" },
  { label: "Pool APY", value: "24.8%", trend: "↑ 3% this week" },
];

const howItWorks = [
  {
    icon: <HiWallet className="text-xl" />,
    title: "Connect Wallet",
    desc: "Connect your MetaMask or any WalletConnect-compatible wallet to get started.",
    step: 1,
    time: "~5 seconds",
  },
  {
    icon: <HiCurrencyDollar className="text-xl" />,
    title: "Choose Tokens",
    desc: "Select the tokens you want to swap or the pool you want to provide liquidity to.",
    step: 2,
    time: "~10 seconds",
  },
  {
    icon: <HiArrowTrendingUp className="text-xl" />,
    title: "Trade or Earn",
    desc: "Execute swaps instantly or earn fees by providing liquidity to the AMM pool.",
    step: 3,
    time: "Instant",
  },
];

const wallets = [
  {
    name: "MetaMask",
    icon: <SiMeta className="text-3xl" />,
    hoverClasses: "hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] hover:border-amber-500/30",
  },
  {
    name: "WalletConnect",
    icon: <TbWallet className="text-3xl" />,
    hoverClasses: "hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] hover:border-blue-500/30",
  },
  {
    name: "Coinbase",
    icon: <TbBrandCoinbase className="text-3xl" />,
    hoverClasses: "hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] hover:border-blue-600/30",
  },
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

const protocolMetrics = [
  { label: "Transactions/Hour", value: "~142", change: "+8.3%" },
  { label: "Gas Saved (ETH)", value: "12.4", change: "+3.1%" },
  { label: "Active Pools", value: "6", change: "New" },
  { label: "Protocol Revenue", value: "$1,847", change: "+21%" },
];

function handleCardMouseMove(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty(
    "--mouse-x",
    `${((e.clientX - rect.left) / rect.width) * 100}%`
  );
  e.currentTarget.style.setProperty(
    "--mouse-y",
    `${((e.clientY - rect.top) / rect.height) * 100}%`
  );
}

function handleCardMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--mouse-x", "50%");
  e.currentTarget.style.setProperty("--mouse-y", "50%");
}

export default function HomePage() {
  const router = useRouter();
  const [wordIndex, setWordIndex] = useState(0);
  const [ctaIdle, setCtaIdle] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setCtaIdle(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "s" && tag !== "INPUT" && tag !== "TEXTAREA") {
        router.push("/swap");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [router]);

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      {/* ===== Marquee Ticker ===== */}
      <div className="relative z-10 pt-[76px]">
        <div className="overflow-hidden border-b border-ember-500/10 bg-gradient-to-r from-ember-500/[0.03] via-transparent to-ember-500/[0.03]">
          <div
            className="flex whitespace-nowrap py-2"
            style={{ animation: "marquee 30s linear infinite", width: "fit-content" }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-[11px] text-ember-400/40 font-medium tracking-[0.2em] uppercase mx-8 shrink-0"
              >
                EmberDEX &bull; Decentralized Trading &bull; 0.3% Fees &bull; Non-Custodial
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Hero Section ===== */}
      <section
        className="relative z-10 flex items-center justify-center min-h-[92vh] px-4"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,51,51,0.06) 0%, transparent 60%)",
        }}
      >
        <div className="max-w-5xl mx-auto text-center pt-10">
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

          {/* Badge with animated arrow */}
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
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <HiChevronRight className="w-4 h-4 text-ember-400" />
            </motion.span>
          </motion.div>

          {/* Heading with animated word rotator */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tighter mb-4 relative"
          >
            <span className="text-white">Trade with </span>
            <span className="relative inline-block align-baseline">
              <span className="invisible">Confidence</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={heroWords[wordIndex]}
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 bg-gradient-to-r from-ember-400 via-ember-500 to-red-600
                             bg-clip-text text-transparent neon-text"
                >
                  {heroWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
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
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            The next-generation decentralized exchange. Swap tokens, provide
            liquidity, and earn rewards — all powered by an autonomous market
            maker.
          </motion.p>

          {/* Keyboard shortcut hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mb-8"
          >
            <kbd className="inline-flex items-center justify-center w-6 h-6 text-[10px] text-gray-500 bg-white/5 border border-white/10 rounded font-mono">
              S
            </kbd>
            <span className="text-[10px] text-gray-600 ml-1.5">Press to start swapping</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/swap">
              <EmberButton
                size="lg"
                className={`min-w-[200px] ${ctaIdle ? "animate-[cta-attention-pulse_2s_ease-in-out_infinite]" : ""}`}
              >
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

          {/* Floating Token Pair Visualization */}
          <div className="relative w-20 h-20 mx-auto mt-10 mb-4">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                         w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600
                         border-2 border-amber-300/30 flex items-center justify-center
                         text-white font-bold text-[10px] shadow-[0_0_20px_rgba(245,158,11,0.3)]"
              style={{ animation: "orbit 6s linear infinite" }}
            >
              ETH
            </div>
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                         w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600
                         border-2 border-blue-300/30 flex items-center justify-center
                         text-white font-bold text-[10px] shadow-[0_0_20px_rgba(59,130,246,0.3)]"
              style={{ animation: "orbit 6s linear infinite reverse" }}
            >
              USDC
            </div>
            <div className="absolute inset-[-8px] rounded-full border border-dashed border-white/10 animate-[spin_12s_linear_infinite]" />
          </div>

          {/* Stats Bar with animated entrance and trends */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <GlassCard
                  className="p-3 sm:p-4 text-center"
                  hoverable={false}
                >
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-white"
                    style={{ fontFeatureSettings: '"tnum"' }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-[10px] sm:text-xs text-gray-500 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-[10px] text-emerald-400/70 mt-0.5 font-medium">
                    {stat.trend}
                  </p>
                </GlassCard>
              </motion.div>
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

        {/* Scroll indicator with text */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em]">
            Scroll to explore
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-ember-400/60" />
          </div>
        </motion.div>
      </section>

      {/* ===== Features Section ===== */}
      <section
        className="relative z-10 py-16 md:py-24 px-4"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(255,51,51,0.04) 0%, transparent 50%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Built for <span className="text-gradient">DeFi</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              Everything you need in a decentralized exchange, with a focus on
              simplicity and performance.
            </p>
          </motion.div>

          {/* Features grid with dot grid background */}
          <div className="relative">
            <div
              className="absolute inset-0 -m-8 pointer-events-none opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,51,51,0.12) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
                maskImage:
                  "radial-gradient(ellipse at center, black 20%, transparent 70%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at center, black 20%, transparent 70%)",
              }}
            />

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                  style={
                    { "--mouse-x": "50%", "--mouse-y": "50%" } as React.CSSProperties
                  }
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                >
                  <GlassCard className="p-6 sm:p-8 h-full hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                    {/* Mouse-follow gradient overlay */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[inherit]"
                      style={{
                        background:
                          "radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(255,51,51,0.08), transparent 60%)",
                      }}
                    />
                    {/* Gradient top border */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-ember-500 via-ember-400 to-transparent" />
                    {/* Numbered corner badge */}
                    <div
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ember-500/10
                                  border border-ember-500/20 flex items-center justify-center
                                  text-[10px] font-bold text-ember-400/70"
                    >
                      {feature.num}
                    </div>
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
                    {/* Hover reveal detail */}
                    <div className="mt-3 overflow-hidden max-h-0 group-hover:max-h-10 transition-all duration-500 ease-out">
                      <span className="text-xs text-ember-400 font-medium">
                        {feature.detail}
                      </span>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== How It Works ===== */}
      <section
        className="relative z-10 py-16 md:py-24 px-4"
        style={{
          background:
            "radial-gradient(ellipse at 80% 80%, rgba(147,51,234,0.04) 0%, transparent 50%)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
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
                <GlassCard className="p-5 sm:p-6 ml-0">
                  <div className="flex gap-4 sm:gap-6 items-start">
                    <div className="relative z-10 flex-shrink-0">
                      {/* Prominent step number */}
                      <div
                        className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-ember-500
                                    flex items-center justify-center text-[10px] font-bold text-white
                                    shadow-[0_0_10px_rgba(255,51,51,0.4)] z-20"
                      >
                        {item.step}
                      </div>
                      <div
                        className="w-14 h-14 rounded-full
                                    bg-gradient-to-br from-ember-500/20 to-ember-700/10
                                    border border-ember-500/30 flex items-center justify-center
                                    shadow-[0_0_16px_rgba(255,51,51,0.2)]"
                      >
                        <span className="text-ember-400 neon-icon">
                          {item.icon}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-lg sm:text-xl font-semibold text-white">
                          {item.title}
                        </h3>
                        {/* Estimated time label */}
                        <span
                          className="px-2 py-0.5 text-[10px] font-medium text-ember-400/80
                                      bg-ember-500/10 border border-ember-500/20 rounded-full"
                        >
                          {item.time}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm sm:text-base">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== Supported Wallets ===== */}
      <section
        className="relative z-10 py-16 md:py-24 px-4"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(59,130,246,0.03) 0%, transparent 50%)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Supported <span className="text-gradient">Wallets</span>
            </h2>
            <p className="text-gray-400 max-w-md mx-auto text-sm sm:text-base">
              Connect with your favorite wallet in seconds.
            </p>
            {/* "Connect in seconds" animated subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-ember-400/60 text-xs mt-2 tracking-wider uppercase"
            >
              Connect in seconds
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {wallets.map((wallet, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard
                  className={`p-6 flex flex-col items-center gap-3 hover:scale-[1.03]
                              transition-all duration-300 ${wallet.hoverClasses}`}
                >
                  <div
                    className="w-16 h-16 rounded-full bg-white/5 border border-white/10
                               flex items-center justify-center text-ember-400 neon-icon
                               transition-all duration-300"
                  >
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

      {/* ===== Security Section ===== */}
      <section
        className="relative z-10 py-16 md:py-24 px-4"
        style={{
          background:
            "radial-gradient(ellipse at 70% 20%, rgba(16,185,129,0.03) 0%, transparent 50%)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              <span className="text-gradient">Security</span> First
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto text-sm sm:text-base">
              Your assets are protected by battle-tested smart contracts with
              full transparency.
            </p>
          </motion.div>

          {/* Pulsing shield animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-10"
          >
            <div className="relative">
              <div
                className="w-20 h-20 rounded-full bg-ember-500/10 border border-ember-500/20
                           flex items-center justify-center"
                style={{ animation: "shield-pulse 3s ease-in-out infinite" }}
              >
                <HiShieldCheck className="w-10 h-10 text-ember-400 drop-shadow-[0_0_12px_rgba(255,51,51,0.5)]" />
              </div>
              <div
                className="absolute inset-0 rounded-full border border-ember-500/10"
                style={{ animation: "shield-pulse 3s ease-in-out infinite 0.5s" }}
              />
              <div
                className="absolute -inset-3 rounded-full border border-ember-500/5"
                style={{ animation: "shield-pulse 3s ease-in-out infinite 1s" }}
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {securityFeatures.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 sm:p-8 text-center h-full hover:scale-[1.02] transition-transform duration-300">
                  <div
                    className="w-14 h-14 rounded-full bg-ember-500/10 border border-ember-500/20
                               flex items-center justify-center mx-auto mb-4
                               shadow-[0_0_16px_rgba(255,51,51,0.15)]"
                  >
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

      {/* ===== Protocol Metrics Section ===== */}
      <section
        className="relative z-10 py-16 md:py-24 px-4"
        style={{
          background:
            "radial-gradient(ellipse at 30% 60%, rgba(245,158,11,0.03) 0%, transparent 50%)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Protocol <span className="text-gradient">Metrics</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto text-sm sm:text-base">
              Real-time performance numbers from the EmberDEX protocol.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {protocolMetrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-4 sm:p-6 text-center hover:scale-[1.02] transition-transform duration-300">
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                    className="text-2xl sm:text-3xl font-bold text-white mb-1"
                    style={{ fontFeatureSettings: '"tnum"' }}
                  >
                    {metric.value}
                  </motion.p>
                  <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider mb-1.5">
                    {metric.label}
                  </p>
                  <span
                    className="inline-block text-[10px] font-medium text-emerald-400/80
                               bg-emerald-500/10 px-2 py-0.5 rounded-full"
                  >
                    {metric.change}
                  </span>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== CTA Section ===== */}
      <section
        className="relative z-10 py-16 md:py-24 px-4"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(255,51,51,0.05) 0%, transparent 50%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto cta-particles"
        >
          <GlassCard
            className="p-10 sm:p-16 text-center gradient-border-animated overflow-hidden"
            glow
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to start trading?
            </h2>
            <p className="text-gray-400 mb-8 sm:mb-10 max-w-lg mx-auto text-sm sm:text-base">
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
            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-4 sm:gap-6 text-xs text-gray-500">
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

      {/* Custom keyframes for landing page animations */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(30px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(30px) rotate(-360deg); }
        }
        @keyframes cta-attention-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255, 51, 51, 0.4); }
          50% { box-shadow: 0 0 0 12px rgba(255, 51, 51, 0); }
        }
        @keyframes shield-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.08); opacity: 1; }
        }
        .cta-particles {
          position: relative;
        }
        .cta-particles::before,
        .cta-particles::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .cta-particles::before {
          width: 3px;
          height: 3px;
          top: 0;
          left: 0;
          box-shadow:
            30px 20px 0 rgba(255,51,51,0.3),
            85px -15px 0 rgba(255,51,51,0.2),
            -20px 55px 0 rgba(255,51,51,0.25),
            150px 75px 0 rgba(255,51,51,0.15),
            -40px -25px 0 rgba(255,51,51,0.2),
            200px 40px 0 rgba(255,51,51,0.18);
          animation: float-particle 8s ease-in-out infinite;
        }
        .cta-particles::after {
          width: 3px;
          height: 3px;
          bottom: 0;
          right: 0;
          box-shadow:
            -30px -20px 0 rgba(255,51,51,0.2),
            -85px 15px 0 rgba(255,51,51,0.3),
            20px -55px 0 rgba(255,51,51,0.15),
            -150px -75px 0 rgba(255,51,51,0.25),
            40px 25px 0 rgba(255,51,51,0.2),
            -200px -40px 0 rgba(255,51,51,0.18);
          animation: float-particle 8s ease-in-out infinite -4s;
        }
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-15px) translateX(8px); }
          50% { transform: translateY(-5px) translateX(-5px); }
          75% { transform: translateY(-20px) translateX(12px); }
        }
      `}</style>
    </div>
  );
}
