"use client";

import { motion } from "framer-motion";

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-white/[0.06] bg-dark-900/60 p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">{label}</span>
        {balance && (
          <span className="text-sm text-gray-500">
            Balance: <span className="text-gray-300">{balance}</span>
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
          className="flex-1 bg-transparent text-2xl font-medium text-white
                     placeholder-gray-600 outline-none [appearance:textfield]
                     [&::-webkit-outer-spin-button]:appearance-none
                     [&::-webkit-inner-spin-button]:appearance-none"
        />
        <div className="flex items-center gap-2">
          {showMax && onMax && (
            <button
              onClick={onMax}
              className="text-xs font-semibold text-ember-400 hover:text-ember-300 
                         bg-ember-500/10 px-2 py-1 rounded-md transition-colors"
            >
              MAX
            </button>
          )}
          <div
            className="flex items-center gap-2 rounded-full px-3 py-1.5
                        border border-white/10 bg-white/5 cursor-pointer
                        hover:bg-white/10 transition-colors"
          >
            <span className="text-lg">{token.icon}</span>
            <span className="font-semibold text-white">{token.symbol}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
