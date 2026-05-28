"use client";

import { motion } from "framer-motion";
import { HiFire, HiBolt, HiChevronDown } from "react-icons/hi2";
import type { IconType } from "react-icons";
import { useState, useCallback, ClipboardEvent } from "react";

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
  usdEstimate?: string;
}

function formatPastedNumber(raw: string): string {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const parts = cleaned.split(".");
  if (parts.length > 2) return parts[0] + "." + parts.slice(1).join("");
  return cleaned;
}

function truncateBalance(bal: string, maxLen = 10): string {
  if (bal.length <= maxLen) return bal;
  const dotIdx = bal.indexOf(".");
  if (dotIdx === -1 || dotIdx >= maxLen - 1) return bal.slice(0, maxLen) + "…";
  const intPart = bal.slice(0, dotIdx);
  const remaining = maxLen - intPart.length - 1;
  if (remaining <= 0) return intPart;
  return intPart + "." + bal.slice(dotIdx + 1, dotIdx + 1 + remaining) + "…";
}

export function TokenInput({
  label,
  value,
  onChange,
  token,
  onTokenSelect,
  balance,
  disabled = false,
  showMax = false,
  onMax,
  usdEstimate,
}: TokenInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const iconEntry = TOKEN_ICON_MAP[token.icon] ?? TOKEN_ICON_MAP[token.symbol];
  const IconComponent = iconEntry?.component;
  const iconClass = iconEntry?.className ?? "";

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text");
      const formatted = formatPastedNumber(pasted);
      if (formatted) onChange(formatted);
    },
    [onChange]
  );

  const simulatedUsd = usdEstimate ?? (value && parseFloat(value) > 0
    ? `~$${(parseFloat(value) * 2.45).toFixed(2)}`
    : null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        relative rounded-2xl border bg-dark-900/60 p-5
        transition-all duration-300 group
        ${disabled ? "opacity-50 pointer-events-none" : ""}
        ${isFocused
          ? "border-ember-500/30 ring-2 ring-ember-500/10 shadow-ember-sm"
          : "border-white/[0.06] hover:border-white/[0.1]"
        }
      `}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-400 font-medium">{label}</span>
        {balance && (
          <span className="text-sm text-gray-500">
            Balance:{" "}
            <span className="text-gray-300 font-mono" title={balance}>
              {truncateBalance(balance)}
            </span>
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onPaste={handlePaste}
            placeholder="0.0"
            disabled={disabled}
            className="w-full bg-transparent text-3xl font-semibold text-white font-mono
                       placeholder-gray-700 outline-none [appearance:textfield]
                       [&::-webkit-outer-spin-button]:appearance-none
                       [&::-webkit-inner-spin-button]:appearance-none"
          />
          {simulatedUsd && (
            <span className="block text-xs text-gray-500 mt-1 font-mono">
              {simulatedUsd}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {showMax && onMax && (
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={onMax}
              className="text-xs font-bold text-ember-400 hover:text-ember-300
                         bg-ember-500/10 hover:bg-ember-500/20 px-3 py-1.5 rounded-lg
                         transition-all hover:shadow-[0_0_12px_rgba(255,51,51,0.3)]
                         border border-ember-500/20 hover:border-ember-500/40"
            >
              MAX
            </motion.button>
          )}

          <div
            onClick={onTokenSelect}
            className={`flex items-center gap-2 rounded-full px-4 py-2
                        border border-white/10 bg-white/5
                        hover:bg-white/10 transition-all
                        hover:border-ember-500/30 hover:shadow-[0_0_12px_rgba(255,51,51,0.15)]
                        ${onTokenSelect ? "cursor-pointer" : ""}`}
          >
            {IconComponent && (
              <IconComponent className={`w-5 h-5 ${iconClass}`} />
            )}
            <span className="font-semibold text-white text-sm">{token.symbol}</span>
            {onTokenSelect && (
              <HiChevronDown className="w-4 h-4 text-gray-400 -mr-1" />
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-ember-500/20 to-transparent" />
    </motion.div>
  );
}
