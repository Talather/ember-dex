"use client";

import { useReadContract } from "wagmi";
import { CONTRACTS, POOL_ABI, ERC20_ABI } from "@/utils/contracts";

export function usePoolReserves() {
  const { data, isLoading, error, refetch } = useReadContract({
    address: CONTRACTS.POOL,
    abi: POOL_ABI,
    functionName: "getReserves",
  });

  return {
    reserveA: data?.[0] ?? BigInt(0),
    reserveB: data?.[1] ?? BigInt(0),
    isLoading,
    error,
    refetch,
  };
}

export function usePoolPrice() {
  const { data, isLoading, error } = useReadContract({
    address: CONTRACTS.POOL,
    abi: POOL_ABI,
    functionName: "getPrice",
  });

  return {
    priceAinB: data?.[0] ?? BigInt(0),
    priceBinA: data?.[1] ?? BigInt(0),
    isLoading,
    error,
  };
}

export function useAmountOut(tokenIn: `0x${string}`, amountIn: bigint) {
  const { data, isLoading, error } = useReadContract({
    address: CONTRACTS.POOL,
    abi: POOL_ABI,
    functionName: "getAmountOut",
    args: [tokenIn, amountIn],
    query: { enabled: amountIn > BigInt(0) },
  });

  return {
    amountOut: data ?? BigInt(0),
    isLoading,
    error,
  };
}

export function useLPBalance(address: `0x${string}` | undefined) {
  const { data, isLoading, error } = useReadContract({
    address: CONTRACTS.LP_TOKEN,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  return {
    balance: data ?? BigInt(0),
    isLoading,
    error,
  };
}
