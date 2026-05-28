"use client";

import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { ReactNode, ButtonHTMLAttributes, useCallback, useRef, useState } from "react";

interface RippleData {
  id: number;
  x: number;
  y: number;
}

interface EmberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "glow" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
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
  onClick,
  ...props
}: EmberButtonProps) {
  const [ripples, setRipples] = useState<RippleData[]>([]);
  const rippleCounter = useRef(0);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = ++rippleCounter.current;
      setRipples((prev) => [...prev, { id, x, y }]);
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
      onClick?.(e);
    },
    [disabled, loading, onClick]
  );

  const baseClasses =
    "relative font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-900";

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    icon: "p-3 aspect-square",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-ember-500 via-red-500 to-ember-700 text-white shadow-ember hover:shadow-ember-lg hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-ember-500/30",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5",
    outline:
      "bg-transparent border-2 border-ember-500/50 text-ember-400 hover:bg-ember-500/10 hover:border-ember-500/80 hover:text-ember-300",
    glow: "bg-gradient-to-r from-ember-500 via-red-500 to-ember-700 text-white shadow-[0_0_20px_rgba(255,51,51,0.4)] hover:shadow-[0_0_35px_rgba(255,51,51,0.6)] hover:-translate-y-0.5 active:translate-y-0 animate-[breathing_3s_ease-in-out_infinite]",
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
      onClick={handleClick}
      {...(props as any)}
    >
      {/* Subtle shimmer effect */}
      {!disabled && !loading && (variant === "primary" || variant === "glow") && (
        <span className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </span>
      )}

      {/* Ripple effect */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            className="absolute rounded-full bg-white/25 pointer-events-none"
            initial={{ width: 0, height: 0, opacity: 0.5 }}
            animate={{ width: 200, height: 200, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              left: ripple.x - 100,
              top: ripple.y - 100,
            }}
          />
        ))}
      </AnimatePresence>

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
