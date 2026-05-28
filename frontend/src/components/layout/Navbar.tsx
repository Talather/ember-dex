"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useState, useEffect } from "react";
import { HiArrowsRightLeft, HiSquares2X2, HiBars3, HiXMark } from "react-icons/hi2";
import { RiWaterFlashFill, RiDashboardFill } from "react-icons/ri";
import type { IconType } from "react-icons";
import { useAccount } from "wagmi";

const navLinks: { href: string; label: string; icon: IconType }[] = [
  { href: "/swap", label: "Swap", icon: HiArrowsRightLeft },
  { href: "/liquidity", label: "Liquidity", icon: RiWaterFlashFill },
  { href: "/pool", label: "Pools", icon: HiSquares2X2 },
  { href: "/dashboard", label: "Dashboard", icon: RiDashboardFill },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isConnected } = useAccount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`relative flex h-16 items-center justify-between
                        mt-3 rounded-2xl border px-6
                        transition-all duration-500
                        ${scrolled
                          ? "border-ember-500/20 bg-dark-900/90 backdrop-blur-3xl shadow-[0_8px_32px_rgba(0,0,0,0.5),0_2px_8px_rgba(255,51,51,0.08)]"
                          : "border-white/[0.08] bg-dark-900/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                        }`}
          >
            {/* Glowing bottom border on scroll */}
            <div
              className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-ember-500/30 to-transparent
                          transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}
            />

            {/* Logo with fire animation on hover */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div
                  className="h-8 w-8 rounded-lg bg-gradient-to-br from-ember-500 to-ember-700
                              flex items-center justify-center shadow-ember
                              group-hover:shadow-ember-lg group-hover:scale-110
                              transition-all duration-300"
                >
                  <motion.span
                    animate={{
                      textShadow: [
                        "0 0 8px rgba(255,68,68,0.4)",
                        "0 0 16px rgba(255,68,68,0.8)",
                        "0 0 8px rgba(255,68,68,0.4)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="text-lg font-bold text-white"
                  >
                    E
                  </motion.span>
                </div>
                <div
                  className="absolute -inset-1 rounded-lg bg-ember-500/20 blur-md opacity-0
                              group-hover:opacity-100 transition-opacity duration-300 animate-pulse"
                />
                <div
                  className="absolute -inset-2 rounded-lg bg-ember-500/10 blur-xl opacity-0
                              group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
              <span className="text-xl font-bold text-white hidden sm:block">
                Ember<span className="text-ember-400">DEX</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const IconComp = link.icon;
                const isDashboard = link.label === "Dashboard";
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
                      ${isActive ? "text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-lg bg-white/[0.06] border border-white/[0.08]"
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <IconComp
                        className={`w-4 h-4 ${
                          isActive
                            ? "text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]"
                            : ""
                        }`}
                      />
                      {link.label}
                      {isDashboard && (
                        <span className="absolute -top-1 -right-2 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                      )}
                    </span>
                    {/* Active bottom dot indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavDot"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-ember-400
                                   shadow-[0_0_6px_rgba(255,51,51,0.8)]"
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Wallet & Mobile Menu */}
            <div className="flex items-center gap-3">
              {/* Desktop wallet with pulse ring */}
              <div className="relative hidden sm:block">
                {!isConnected && (
                  <div
                    className="absolute -inset-1 rounded-xl border-2 border-ember-500/30 pointer-events-none z-0"
                    style={{ animation: "wallet-ring-pulse 2s ease-in-out infinite" }}
                  />
                )}
                <ConnectButton
                  accountStatus="address"
                  chainStatus="icon"
                  showBalance={false}
                />
              </div>
              {/* Mobile wallet */}
              <div className="relative sm:hidden">
                {!isConnected && (
                  <div
                    className="absolute -inset-1 rounded-xl border-2 border-ember-500/30 pointer-events-none z-0"
                    style={{ animation: "wallet-ring-pulse 2s ease-in-out infinite" }}
                  />
                )}
                <ConnectButton accountStatus="avatar" chainStatus="none" showBalance={false} />
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
              >
                {mobileOpen ? (
                  <HiXMark className="w-6 h-6" />
                ) : (
                  <HiBars3 className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu — slides in from right with backdrop blur */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[60] w-72 md:hidden
                         bg-dark-900/95 backdrop-blur-2xl border-l border-white/[0.08]
                         shadow-[-8px_0_32px_rgba(0,0,0,0.5)] p-6 pt-20"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white transition-colors"
              >
                <HiXMark className="w-6 h-6" />
              </button>
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const IconComp = link.icon;
                  const isActive = pathname === link.href;
                  const isDashboard = link.label === "Dashboard";
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors relative
                        ${isActive
                          ? "text-white bg-white/[0.06]"
                          : "text-gray-400 hover:text-white hover:bg-white/[0.03]"}`}
                    >
                      <IconComp
                        className={`w-4 h-4 ${
                          isActive
                            ? "text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]"
                            : ""
                        }`}
                      />
                      {link.label}
                      {isDashboard && (
                        <span className="ml-auto h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes wallet-ring-pulse {
          0%, 100% { opacity: 0; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.06); }
        }
      `}</style>
    </>
  );
}
