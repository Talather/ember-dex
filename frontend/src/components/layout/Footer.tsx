"use client";

import { motion } from "framer-motion";
import { HiFire } from "react-icons/hi2";
import { RiTwitterXFill, RiDiscordFill, RiGithubFill } from "react-icons/ri";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="relative z-10 mt-20"
    >
      {/* Top gradient line separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-ember-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-ember-500 to-ember-700
                              flex items-center justify-center shadow-ember">
                <HiFire className="w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              </div>
              <span className="text-xl font-bold text-white">
                Ember<span className="text-ember-400">DEX</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              A decentralized exchange built for the next generation of DeFi.
              Trade, provide liquidity, and earn rewards.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-ember-400
                           hover:bg-white/10 transition-all hover:shadow-[0_0_12px_rgba(255,51,51,0.2)]"
              >
                <RiTwitterXFill className="w-4 h-4 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-ember-400
                           hover:bg-white/10 transition-all hover:shadow-[0_0_12px_rgba(255,51,51,0.2)]"
              >
                <RiDiscordFill className="w-4 h-4 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-ember-400
                           hover:bg-white/10 transition-all hover:shadow-[0_0_12px_rgba(255,51,51,0.2)]"
              >
                <RiGithubFill className="w-4 h-4 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]" />
              </a>
            </div>
          </div>

          {/* Protocol Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Protocol</h4>
            <ul className="space-y-2.5">
              {["Swap", "Liquidity", "Pools", "Dashboard"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-ember-400 transition-colors
                               relative group"
                  >
                    {item}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ember-400
                                     group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Developers</h4>
            <ul className="space-y-2.5">
              {["Documentation", "GitHub", "Smart Contracts", "Bug Bounty"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-ember-400 transition-colors
                               relative group"
                  >
                    {item}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ember-400
                                     group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Community</h4>
            <ul className="space-y-2.5">
              {["Discord", "Twitter", "Blog", "Governance"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-ember-400 transition-colors
                               relative group"
                  >
                    {item}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ember-400
                                     group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent mt-10 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            &copy; 2026 EmberDEX. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-gray-600 hover:text-ember-400 transition-colors text-sm relative group"
            >
              Terms
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ember-400 group-hover:w-full transition-all duration-300" />
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-ember-400 transition-colors text-sm relative group"
            >
              Privacy
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ember-400 group-hover:w-full transition-all duration-300" />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
