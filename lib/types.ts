export type TokenStatus = "new" | "final-stretch" | "migrated"

export interface Token {
  id: string
  name: string
  symbol: string
  address: string
  price: number
  priceChange24h: number
  volume24h: number
  marketCap: number
  liquidity: number
  holders: number
  status: TokenStatus
  createdAt: number
  lastUpdated: number
  logo?: string
  chain: "SOL" | "ETH" | "BASE"
}

export interface PriceUpdate {
  tokenId: string
  price: number
  priceChange24h: number
  timestamp: number
}

export type SortField = "price" | "priceChange24h" | "volume24h" | "marketCap" | "liquidity" | "holders" | "createdAt"
export type SortOrder = "asc" | "desc"

export interface TokenFilters {
  search: string
  chain: "all" | "SOL" | "ETH" | "BASE"
  minLiquidity: number
  maxPrice: number
}
