"use client";

import { motion } from "framer-motion";
import { HiFire, HiBolt } from "react-icons/hi2";
import type { IconType } from "react-icons";

const TOKEN_ICON_MAP: Record<string, { component: IconType; className: string }> = {
  EMBER: {
    component: HiFire,
    className: "text-ember-400 drop-shadow-[0_0_8px_rgba(255,51,51,0.6)]",
  },
  BLAZE: {
    component: HiBolt,
    className: "text-orange-400 drop-shadow-[0_0_8px_rgba(255,140,0,0.6)]",
  },
};

interface Token {
  symbol: string;
  name: string;
  icon: string;
  color: string;
}

interface TokenInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  token: Token;
  onTokenSelect?: () => void;
  balance?: string;
  disabled?: boolean;
  showMax?: boolean;
  onMax?: () => void;
}

export function TokenInput({
  label,
  value,
  onChange,
  token,
  balance,
  disabled = false,
  showMax = false,
  onMax,
}: TokenInputProps) {
  const iconEntry = TOKEN_ICON_MAP[token.icon] ?? TOKEN_ICON_MAP[token.symbol];
  const IconComponent = iconEntry?.component;
  const iconClass = iconEntry?.className ?? "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl border border-white/[0.06] bg-dark-900/60 p-5
                 hover:border-white/[0.1] transition-colors group"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-400 font-medium">{label}</span>
        {balance && (
          <span className="text-sm text-gray-500">
            Balance: <span className="text-gray-300 font-mono">{balance}</span>
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.0"
          disabled={disabled}
          className="flex-1 bg-transparent text-3xl font-semibold text-white font-mono
                     placeholder-gray-700 outline-none [appearance:textfield]
                     [&::-webkit-outer-spin-button]:appearance-none
                     [&::-webkit-inner-spin-button]:appearance-none"
        />

        <div className="flex items-center gap-2">
          {showMax && onMax && (
            <button
              onClick={onMax}
              className="text-xs font-bold text-ember-400 hover:text-ember-300
                         bg-ember-500/10 hover:bg-ember-500/20 px-3 py-1.5 rounded-lg
                         transition-all hover:shadow-[0_0_12px_rgba(255,51,51,0.3)]
                         border border-ember-500/20 hover:border-ember-500/40"
            >
              MAX
            </button>
          )}

          <div
            className="flex items-center gap-2.5 rounded-full px-4 py-2
                        border border-white/10 bg-white/5 cursor-pointer
                        hover:bg-white/10 transition-all
                        hover:border-ember-500/30 hover:shadow-[0_0_12px_rgba(255,51,51,0.15)]"
          >
            {IconComponent && (
              <IconComponent className={`w-5 h-5 ${iconClass}`} />
            )}
            <span className="font-semibold text-white text-sm">{token.symbol}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-ember-500/20 to-transparent" />
    </motion.div>
  );
}
