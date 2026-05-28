"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="relative z-10 border-t border-white/[0.04] mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-ember-500 to-ember-700
                              flex items-center justify-center shadow-ember">
                <span className="text-lg font-bold text-white">E</span>
              </div>
              <span className="text-xl font-bold text-white">
                Ember<span className="text-ember-400">DEX</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              A decentralized exchange built for the next generation of DeFi.
              Trade, provide liquidity, and earn rewards.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Protocol</h4>
            <ul className="space-y-2">
              {["Swap", "Liquidity", "Pools", "Dashboard"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-ember-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Developers</h4>
            <ul className="space-y-2">
              {["Documentation", "GitHub", "Smart Contracts", "Bug Bounty"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-ember-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Community</h4>
            <ul className="space-y-2">
              {["Discord", "Twitter", "Blog", "Governance"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-ember-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.04] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            &copy; 2026 EmberDEX. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-600 hover:text-ember-400 transition-colors text-sm">
              Terms
            </a>
            <a href="#" className="text-gray-600 hover:text-ember-400 transition-colors text-sm">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
