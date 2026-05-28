"use client";

import { useState } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseUnits } from "viem";
import { CONTRACTS, POOL_ABI, ERC20_ABI } from "@/utils/contracts";
import toast from "react-hot-toast";

export function useSwap() {
  const { address } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  const { writeContractAsync: approve } = useWriteContract();
  const { writeContractAsync: swap } = useWriteContract();

  const executeSwap = async (
    tokenInAddress: `0x${string}`,
    amountIn: string,
    decimals = 18
  ) => {
    if (!address) {
      toast.error("Wallet not connected");
      return;
    }

    setIsLoading(true);
    try {
      const parsedAmount = parseUnits(amountIn, decimals);

      // Step 1: Approve token spending
      toast.loading("Approving token...", { id: "swap-approve" });
      const approveTx = await approve({
        address: tokenInAddress,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [CONTRACTS.POOL, parsedAmount],
      });
      toast.success("Token approved!", { id: "swap-approve" });

      // Step 2: Execute swap
      toast.loading("Executing swap...", { id: "swap-execute" });
      const swapTx = await swap({
        address: CONTRACTS.POOL,
        abi: POOL_ABI,
        functionName: "swap",
        args: [tokenInAddress, parsedAmount],
      });
      toast.success("Swap successful!", { id: "swap-execute" });

      return swapTx;
    } catch (err: any) {
      const message = err?.shortMessage || err?.message || "Swap failed";
      toast.error(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { executeSwap, isLoading };
}
