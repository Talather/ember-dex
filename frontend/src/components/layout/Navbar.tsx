"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useState } from "react";
import { HiArrowsRightLeft, HiSquares2X2, HiBars3, HiXMark } from "react-icons/hi2";
import { RiWaterFlashFill, RiDashboardFill } from "react-icons/ri";
import type { IconType } from "react-icons";

const navLinks: { href: string; label: string; icon: IconType }[] = [
  { href: "/swap", label: "Swap", icon: HiArrowsRightLeft },
  { href: "/liquidity", label: "Liquidity", icon: RiWaterFlashFill },
  { href: "/pool", label: "Pools", icon: HiSquares2X2 },
  { href: "/dashboard", label: "Dashboard", icon: RiDashboardFill },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between
                        mt-3 rounded-2xl border border-white/[0.08]
                        bg-dark-900/70 backdrop-blur-2xl px-6
                        shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-ember-500 to-ember-700
                              flex items-center justify-center shadow-ember
                              group-hover:shadow-ember-lg transition-shadow duration-300">
                <motion.span
                  animate={{ textShadow: ["0 0 8px rgba(255,68,68,0.4)", "0 0 16px rgba(255,68,68,0.8)", "0 0 8px rgba(255,68,68,0.4)"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-lg font-bold text-white"
                >
                  E
                </motion.span>
              </div>
              <div className="absolute -inset-1 rounded-lg bg-ember-500/20 blur-md opacity-0
                              group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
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
                  <IconComp
                    className={`relative z-10 w-4 h-4 ${
                      isActive
                        ? "text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]"
                        : ""
                    }`}
                  />
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Wallet & Mobile Menu */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ConnectButton
                accountStatus="address"
                chainStatus="icon"
                showBalance={false}
              />
            </div>
            <div className="sm:hidden">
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

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 rounded-xl border border-white/[0.08] bg-dark-900/95
                       backdrop-blur-2xl p-3 space-y-1 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          >
            {navLinks.map((link) => {
              const IconComp = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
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
                </Link>
              );
            })}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
