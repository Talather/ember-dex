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
        <div key={i} className="relative overflow-hidden rounded-lg" style={{ width: `${100 - i * 15}%` }}>
          <motion.div
            className="h-4 rounded-lg bg-white/[0.07]"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.12 }}
          />
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="glass-card p-6 space-y-4">
      <LoadingSkeleton lines={1} />
      <div className="relative h-12 rounded-xl bg-white/[0.07] overflow-hidden">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>
      <LoadingSkeleton lines={3} />
    </div>
  );
}

export function SwapSkeleton() {
  return (
    <div className="glass-card p-6 max-w-md mx-auto space-y-4">
      <div className="relative h-6 w-24 rounded bg-white/[0.07] overflow-hidden">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      {/* Token input skeleton */}
      <div className="rounded-2xl border border-white/[0.06] bg-dark-900/40 p-5 space-y-3">
        <div className="flex justify-between">
          <div className="h-3 w-12 rounded bg-white/[0.07]" />
          <div className="h-3 w-20 rounded bg-white/[0.07]" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-8 w-32 rounded bg-white/[0.06]" />
          <div className="h-9 w-24 rounded-full bg-white/[0.07]" />
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative h-10 w-10 rounded-full bg-white/[0.07] overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>
      </div>

      {/* Second token input skeleton */}
      <div className="rounded-2xl border border-white/[0.06] bg-dark-900/40 p-5 space-y-3">
        <div className="flex justify-between">
          <div className="h-3 w-12 rounded bg-white/[0.07]" />
          <div className="h-3 w-20 rounded bg-white/[0.07]" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-8 w-32 rounded bg-white/[0.06]" />
          <div className="h-9 w-24 rounded-full bg-white/[0.07]" />
        </div>
      </div>

      <div className="relative h-14 rounded-xl bg-ember-500/15 overflow-hidden">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-ember-500/[0.1] to-transparent" />
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="glass-card p-5 space-y-3">
          <div className="flex items-start justify-between">
            <div className="h-3 w-16 rounded bg-white/[0.07]" />
            <div className="h-6 w-6 rounded bg-white/[0.07]" />
          </div>
          <div className="relative h-7 w-28 rounded bg-white/[0.07] overflow-hidden">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
          </div>
          <div className="h-3 w-14 rounded bg-white/[0.07]" />
        </div>
      ))}
    </div>
  );
}

export function PoolSkeleton() {
  return (
    <div className="glass-card p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/[0.07]" />
          <div className="space-y-2">
            <div className="h-4 w-24 rounded bg-white/[0.07]" />
            <div className="h-3 w-16 rounded bg-white/[0.06]" />
          </div>
        </div>
        <div className="h-8 w-20 rounded-lg bg-white/[0.07]" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 w-12 rounded bg-white/[0.06]" />
            <div className="relative h-5 w-20 rounded bg-white/[0.07] overflow-hidden">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
            </div>
          </div>
        ))}
      </div>

      <div className="h-px w-full bg-white/[0.06]" />

      <div className="flex gap-3">
        <div className="h-10 flex-1 rounded-xl bg-white/[0.07]" />
        <div className="h-10 flex-1 rounded-xl bg-white/[0.07]" />
      </div>
    </div>
  );
}
