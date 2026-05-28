"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

type GlassVariant = "default" | "premium";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hoverable?: boolean;
  variant?: GlassVariant;
  accentColor?: "ember" | "blue" | "green" | "purple" | "orange";
}

const accentGradients: Record<string, string> = {
  ember: "from-transparent via-ember-500/40 to-transparent",
  blue: "from-transparent via-blue-500/40 to-transparent",
  green: "from-transparent via-emerald-500/40 to-transparent",
  purple: "from-transparent via-purple-500/40 to-transparent",
  orange: "from-transparent via-orange-500/40 to-transparent",
};

const accentHoverBorders: Record<string, string> = {
  ember: "hover:border-ember-500/20 hover:shadow-ember",
  blue: "hover:border-blue-500/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]",
  green: "hover:border-emerald-500/20 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
  purple: "hover:border-purple-500/20 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]",
  orange: "hover:border-orange-500/20 hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]",
};

export function GlassCard({
  children,
  className = "",
  glow = false,
  hoverable = true,
  variant = "default",
  accentColor = "ember",
  ...props
}: GlassCardProps) {
  const isPremium = variant === "premium";

  const baseCard = isPremium
    ? "border-white/[0.1] bg-gradient-to-br from-white/[0.07] via-ember-500/[0.02] to-white/[0.02] backdrop-blur-[60px] shadow-[0_12px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)]"
    : "border-white/[0.06] bg-gradient-to-br from-white/[0.05] to-white/[0.01] backdrop-blur-[40px] shadow-glass";

  const hoverClass = hoverable
    ? `hover:-translate-y-[2px] hover:shadow-card-hover ${accentHoverBorders[accentColor]} transition-[transform,box-shadow,border-color] duration-300`
    : "";

  const hoverStyle = hoverable
    ? { transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }
    : undefined;

  return (
    <motion.div
      className={`
        relative overflow-hidden rounded-2xl border
        ${baseCard}
        ${hoverClass}
        ${glow ? "shadow-ember animate-pulse-glow" : ""}
        ${className}
      `}
      style={hoverStyle}
      {...props}
    >
      {/* Top gradient accent line with animated shimmer */}
      <div className="absolute top-0 left-0 right-0 h-[1px] overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-r ${accentGradients[accentColor]}`} />
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      {/* Animated grain noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          animation: "float-orb 8s ease-in-out infinite",
        }}
      />

      {isPremium && (
        <div className="absolute inset-0 pointer-events-none card-inner-glow" />
      )}

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
