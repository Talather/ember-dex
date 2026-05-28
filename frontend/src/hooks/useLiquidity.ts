"use client";

import { useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
import { parseUnits } from "viem";
import { CONTRACTS, POOL_ABI, ERC20_ABI } from "@/utils/contracts";
import toast from "react-hot-toast";

export function useAddLiquidity() {
  const { address } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  const { writeContractAsync: approveA } = useWriteContract();
  const { writeContractAsync: approveB } = useWriteContract();
  const { writeContractAsync: addLiquidity } = useWriteContract();

  const execute = async (amountA: string, amountB: string, decimals = 18) => {
    if (!address) {
      toast.error("Wallet not connected");
      return;
    }

    setIsLoading(true);
    try {
      const parsedA = parseUnits(amountA, decimals);
      const parsedB = parseUnits(amountB, decimals);

      toast.loading("Approving Token A...", { id: "liq-approve-a" });
      await approveA({
        address: CONTRACTS.TOKEN_A,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [CONTRACTS.POOL, parsedA],
      });
      toast.success("Token A approved!", { id: "liq-approve-a" });

      toast.loading("Approving Token B...", { id: "liq-approve-b" });
      await approveB({
        address: CONTRACTS.TOKEN_B,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [CONTRACTS.POOL, parsedB],
      });
      toast.success("Token B approved!", { id: "liq-approve-b" });

      toast.loading("Adding liquidity...", { id: "liq-add" });
      const tx = await addLiquidity({
        address: CONTRACTS.POOL,
        abi: POOL_ABI,
        functionName: "addLiquidity",
        args: [parsedA, parsedB],
      });
      toast.success("Liquidity added!", { id: "liq-add" });

      return tx;
    } catch (err: any) {
      const message = err?.shortMessage || err?.message || "Failed to add liquidity";
      toast.error(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { addLiquidity: execute, isLoading };
}

export function useRemoveLiquidity() {
  const { address } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  const { writeContractAsync: removeLiquidity } = useWriteContract();

  const execute = async (lpAmount: string, decimals = 18) => {
    if (!address) {
      toast.error("Wallet not connected");
      return;
    }

    setIsLoading(true);
    try {
      const parsedAmount = parseUnits(lpAmount, decimals);

      toast.loading("Removing liquidity...", { id: "liq-remove" });
      const tx = await removeLiquidity({
        address: CONTRACTS.POOL,
        abi: POOL_ABI,
        functionName: "removeLiquidity",
        args: [parsedAmount],
      });
      toast.success("Liquidity removed!", { id: "liq-remove" });

      return tx;
    } catch (err: any) {
      const message = err?.shortMessage || err?.message || "Failed to remove liquidity";
      toast.error(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { removeLiquidity: execute, isLoading };
}
