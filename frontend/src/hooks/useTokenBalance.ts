"use client";

import { useReadContract } from "wagmi";
import { ERC20_ABI } from "@/utils/contracts";

export function useTokenBalance(
  tokenAddress: `0x${string}`,
  userAddress: `0x${string}` | undefined
) {
  const { data, isLoading, error, refetch } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: userAddress ? [userAddress] : undefined,
    query: { enabled: !!userAddress },
  });

  return {
    balance: data ?? BigInt(0),
    isLoading,
    error,
    refetch,
  };
}

export function useTokenAllowance(
  tokenAddress: `0x${string}`,
  ownerAddress: `0x${string}` | undefined,
  spenderAddress: `0x${string}`
) {
  const { data, isLoading, error, refetch } = useReadContract({
    address: tokenAddress,
    abi: ERC20_ABI,
    functionName: "allowance",
    args: ownerAddress ? [ownerAddress, spenderAddress] : undefined,
    query: { enabled: !!ownerAddress },
  });

  return {
    allowance: data ?? BigInt(0),
    isLoading,
    error,
    refetch,
  };
}
