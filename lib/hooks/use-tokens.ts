import { useQuery } from "@tanstack/react-query"
import type { Token } from "@/lib/types"

// Mock data generator
function generateMockTokens(): Token[] {
  const tokens: Token[] = []
  const chains: Array<"SOL" | "ETH" | "BASE"> = ["SOL", "ETH", "BASE"]
  const statuses: Array<"new" | "final-stretch" | "migrated"> = ["new", "final-stretch", "migrated"]

  for (let i = 0; i < 50; i++) {
    tokens.push({
      id: `token-${i}`,
      name: `Token ${i}`,
      symbol: `TKN${i}`,
      address: `0x${Math.random().toString(16).substring(2, 42)}`,
      price: Math.random() * 100,
      priceChange24h: (Math.random() - 0.5) * 50,
      volume24h: Math.random() * 1000000,
      marketCap: Math.random() * 10000000,
      liquidity: Math.random() * 500000,
      holders: Math.floor(Math.random() * 10000),
      status: statuses[Math.floor(i / 17) % 3],
      createdAt: Date.now() - Math.random() * 86400000,
      lastUpdated: Date.now(),
      chain: chains[i % 3],
    })
  }

  return tokens
}

export function useTokens() {
  return useQuery({
    queryKey: ["tokens"],
    queryFn: async () => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return generateMockTokens()
    },
    staleTime: 30000,
  })
}
