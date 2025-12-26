import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Token, SortField, SortOrder, TokenFilters, PriceUpdate } from "@/lib/types"

interface TokensState {
  tokens: Token[]
  sortField: SortField
  sortOrder: SortOrder
  filters: TokenFilters
}

const initialState: TokensState = {
  tokens: [],
  sortField: "createdAt",
  sortOrder: "desc",
  filters: {
    search: "",
    chain: "all",
    minLiquidity: 0,
    maxPrice: Number.POSITIVE_INFINITY,
  },
}

const tokensSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload
    },
    updateTokenPrice: (state, action: PayloadAction<PriceUpdate>) => {
      const token = state.tokens.find((t) => t.id === action.payload.tokenId)
      if (token) {
        token.price = action.payload.price
        token.priceChange24h = action.payload.priceChange24h
        token.lastUpdated = action.payload.timestamp
      }
    },
    setSortField: (state, action: PayloadAction<SortField>) => {
      state.sortField = action.payload
    },
    setSortOrder: (state, action: PayloadAction<SortOrder>) => {
      state.sortOrder = action.payload
    },
    setFilters: (state, action: PayloadAction<Partial<TokenFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
  },
})

export const { setTokens, updateTokenPrice, setSortField, setSortOrder, setFilters } = tokensSlice.actions
export default tokensSlice.reducer
