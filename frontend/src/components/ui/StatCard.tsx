"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value?: string;
  change?: string;
  icon?: ReactNode;
  delay?: number;
  trend?: number[];
}

function MiniSparkline({ points }: { points: number[] }) {
  if (points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const isUp = points[points.length - 1] >= points[0];

  return (
    <div className="flex items-end gap-[3px] h-4 ml-2">
      {points.map((p, i) => {
        const height = ((p - min) / range) * 14 + 2;
        return (
          <motion.div
            key={i}
            className={`w-[3px] rounded-full ${isUp ? "bg-green-400/70" : "bg-red-400/70"}`}
            initial={{ height: 0 }}
            animate={{ height }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          />
        );
      })}
    </div>
  );
}

function StatSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="h-3 w-16 rounded bg-white/[0.06]" />
      <div className="h-7 w-28 rounded bg-white/[0.06]" />
      <div className="h-3 w-12 rounded bg-white/[0.06]" />
    </div>
  );
}

export function StatCard({ title, value, change, icon, delay = 0, trend }: StatCardProps) {
  const isPositive = change?.startsWith("+");
  const isLoading = value === undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card-hover p-5 group"
    >
      {isLoading ? (
        <StatSkeleton />
      ) : (
        <>
          <div className="flex items-start justify-between mb-3">
            <span className="text-sm text-gray-400">{title}</span>
            {icon && (
              <span className="text-ember-400 text-xl neon-icon transition-transform duration-300 group-hover:rotate-[15deg] group-hover:scale-110">
                {icon}
              </span>
            )}
          </div>
          <div className="flex items-baseline">
            <div
              className="text-2xl font-bold text-white mb-1 font-mono tracking-tight"
              style={{ fontFeatureSettings: '"tnum"' }}
            >
              {value}
            </div>
            {trend && trend.length >= 2 && <MiniSparkline points={trend} />}
          </div>
          {change && (
            <span
              className={`text-sm font-medium inline-block mt-1 ${
                isPositive ? "price-up" : "price-down"
              }`}
            >
              {change}
            </span>
          )}
        </>
      )}

      {/* Bottom accent bar animates in on mount */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ember-500/50 to-transparent"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.3, ease: "easeOut" }}
        style={{ transformOrigin: "center" }}
      />
    </motion.div>
  );
}
