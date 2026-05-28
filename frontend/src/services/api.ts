const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function fetcher<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function fetchSwapHistory() {
  return fetcher<{ swaps: any[]; total: number }>("/swaps");
}

export async function fetchUserSwaps(address: string) {
  return fetcher<{ swaps: any[]; total: number }>(`/swaps/${address}`);
}

export async function fetchPoolData() {
  return fetcher<{ pools: any[] }>("/pools");
}

export async function fetchPoolById(poolId: string) {
  return fetcher<any>(`/pools/${poolId}`);
}

export async function fetchTokens() {
  return fetcher<{ tokens: any[] }>("/tokens");
}

export async function fetchAnalyticsOverview() {
  return fetcher<any>("/analytics/overview");
}

export async function fetchVolumeData() {
  return fetcher<{ data: any[] }>("/analytics/volume");
}

export async function fetchTVLData() {
  return fetcher<{ data: any[] }>("/analytics/tvl");
}

export async function postSwap(swapData: {
  user: string;
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
  amountOut: string;
  txHash: string;
}) {
  const res = await fetch(`${API_BASE}/swaps`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(swapData),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}
