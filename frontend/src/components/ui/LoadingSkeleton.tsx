"use client";

import { motion } from "framer-motion";

interface LoadingSkeletonProps {
  className?: string;
  lines?: number;
}

export function LoadingSkeleton({ className = "", lines = 1 }: LoadingSkeletonProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <motion.div
          key={i}
          className="h-4 rounded-lg bg-white/5"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
          style={{ width: `${100 - i * 15}%` }}
        />
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="glass-card p-6 space-y-4">
      <LoadingSkeleton lines={1} />
      <div className="h-12 rounded-xl bg-white/5 animate-pulse" />
      <LoadingSkeleton lines={3} />
    </div>
  );
}

export function SwapSkeleton() {
  return (
    <div className="glass-card p-6 max-w-md mx-auto space-y-4">
      <div className="h-6 w-24 rounded bg-white/5 animate-pulse" />
      <div className="h-24 rounded-xl bg-white/[0.03] animate-pulse" />
      <div className="flex justify-center">
        <div className="h-10 w-10 rounded-full bg-white/5 animate-pulse" />
      </div>
      <div className="h-24 rounded-xl bg-white/[0.03] animate-pulse" />
      <div className="h-14 rounded-xl bg-ember-500/20 animate-pulse" />
    </div>
  );
}
