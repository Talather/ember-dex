"use client";

import { motion } from "framer-motion";
import { ReactNode, ButtonHTMLAttributes } from "react";

interface EmberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "glow";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

export function EmberButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className = "",
  ...props
}: EmberButtonProps) {
  const baseClasses =
    "relative font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden";

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-ember-500 to-ember-700 text-white shadow-ember hover:shadow-ember-lg hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-ember-500/30",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5",
    glow: "bg-gradient-to-r from-ember-500 to-ember-700 text-white shadow-[0_0_20px_rgba(255,51,51,0.4)] hover:shadow-[0_0_35px_rgba(255,51,51,0.6)] hover:-translate-y-0.5 active:translate-y-0 animate-[breathing_3s_ease-in-out_infinite]",
  };

  const disabledClasses =
    "opacity-40 cursor-not-allowed !translate-y-0 !shadow-none saturate-50 pointer-events-none";

  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={`
        ${baseClasses}
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${fullWidth ? "w-full" : ""}
        ${disabled || loading ? disabledClasses : ""}
        ${className}
      `}
      disabled={disabled || loading}
      {...(props as any)}
    >
      {/* Shimmer effect on hover */}
      {!disabled && !loading && (
        <span className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none overflow-hidden">
          <span className="absolute inset-0 -translate-x-full animate-[shimmer_2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </span>
      )}
      {loading && (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
