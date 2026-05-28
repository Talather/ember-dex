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
        bg-gradient-to-br from-white/[0.04] to-white/[0.01]
        backdrop-blur-xl shadow-glass
        ${hoverable ? "transition-all duration-300 hover:border-ember-500/20 hover:shadow-ember" : ""}
        ${glow ? "shadow-ember animate-pulse-glow" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
