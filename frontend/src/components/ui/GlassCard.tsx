"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hoverable?: boolean;
}

export function GlassCard({
  children,
  className = "",
  glow = false,
  hoverable = true,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={`
        relative overflow-hidden rounded-2xl
        border border-white/[0.06]
        bg-gradient-to-br from-white/[0.05] to-white/[0.01]
        backdrop-blur-[40px] shadow-glass
        ${hoverable ? "transition-all duration-300 hover:border-ember-500/20 hover:shadow-ember hover:scale-[1.01]" : ""}
        ${glow ? "shadow-ember animate-pulse-glow" : ""}
        ${className}
      `}
      {...props}
    >
      {/* Top gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-ember-500/40 to-transparent" />
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
