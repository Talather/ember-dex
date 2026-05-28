"use client";

import { motion } from "framer-motion";
import { HiFire, HiArrowUp } from "react-icons/hi2";
import { RiTwitterXFill, RiDiscordFill, RiGithubFill } from "react-icons/ri";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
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
            {/* Social icons with individual brand colors */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-white
                           hover:bg-white/10 transition-all hover:shadow-[0_0_12px_rgba(255,255,255,0.1)]"
              >
                <RiTwitterXFill className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-[#5865F2]
                           hover:bg-[#5865F2]/10 transition-all hover:shadow-[0_0_12px_rgba(88,101,242,0.25)]"
              >
                <RiDiscordFill className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-white
                           hover:bg-white/10 transition-all hover:shadow-[0_0_12px_rgba(255,255,255,0.1)]"
              >
                <RiGithubFill className="w-4 h-4" />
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

          {/* Newsletter Signup */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Stay Updated</h4>
            <p className="text-sm text-gray-500 mb-3">
              Get the latest EmberDEX news and updates.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-lg px-3 py-2
                           text-sm text-white placeholder-gray-600
                           focus:outline-none focus:border-ember-500/50 transition-colors"
              />
              <button
                className="px-3 py-2 bg-ember-500/20 border border-ember-500/30 rounded-lg
                           text-sm text-ember-400 hover:bg-ember-500/30 transition-colors
                           whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
            <p className="text-[10px] text-gray-600 mt-2">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        {/* Built with tech stack */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-10 pt-8 border-t border-white/[0.04]">
          <span className="text-xs text-gray-600">Built with</span>
          {["Next.js", "Solidity", "Three.js"].map((tech) => (
            <span
              key={tech}
              className="text-[11px] text-gray-500 bg-white/[0.04] border border-white/[0.06]
                         px-2.5 py-1 rounded-md hover:border-ember-500/20 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent mt-8 mb-6" />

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
            {/* Back to top button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-ember-400
                         transition-colors ml-2 group"
            >
              <HiArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
              Back to top
            </button>
          </div>
        </div>

        {/* Large EmberDEX wordmark */}
        <div className="text-center mt-10 select-none pointer-events-none overflow-hidden">
          <span className="text-6xl sm:text-8xl lg:text-9xl font-extrabold text-white/[0.02] tracking-tighter">
            EmberDEX
          </span>
        </div>
      </div>
    </motion.footer>
  );
}
