"use client"

import { memo, useMemo, useState, useCallback } from "react"
import { Info, MoreHorizontal } from "lucide-react"
import { TokenLogo } from "./token-logo"
import { ChainBadge } from "./chain-badge"
import { PriceCell } from "./price-cell"
import { SortButton } from "./sort-button"
import { TokenDetailModal } from "./token-detail-modal"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import type { Token, SortField, SortOrder } from "@/lib/types"
import { formatNumber, formatAddress, formatTimeAgo } from "@/lib/utils/format"

interface NewPairsTableProps {
  tokens: Token[]
}

export const NewPairsTable = memo(function NewPairsTable({ tokens }: NewPairsTableProps) {
  const [sortField, setSortField] = useState<SortField>("createdAt")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")
  const [selectedToken, setSelectedToken] = useState<Token | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleSort = useCallback((field: SortField) => {
    setSortField((prev) => {
      if (prev === field) {
        setSortOrder((o) => (o === "asc" ? "desc" : "asc"))
        return field
      }
      setSortOrder("desc")
      return field
    })
  }, [])

  const sortedTokens = useMemo(() => {
    return [...tokens].sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]
      const multiplier = sortOrder === "asc" ? 1 : -1
      return (aVal < bVal ? -1 : aVal > bVal ? 1 : 0) * multiplier
    })
  }, [tokens, sortField, sortOrder])

  const handleRowClick = useCallback((token: Token) => {
    setSelectedToken(token)
    setModalOpen(true)
  }, [])

  return (
    <>
      <TooltipProvider>
        <div className="w-full overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="flex items-center gap-4 px-4 py-3 border-b bg-card/50 sticky top-0 z-10">
              <div className="w-12">#</div>
              <div className="flex-1 min-w-[200px]">
                <SortButton
                  label="Token"
                  active={sortField === "createdAt"}
                  order={sortOrder}
                  onClick={() => handleSort("createdAt")}
                />
              </div>
              <div className="w-[140px]">
                <SortButton
                  label="Price"
                  active={sortField === "price"}
                  order={sortOrder}
                  onClick={() => handleSort("price")}
                />
              </div>
              <div className="w-[120px]">
                <SortButton
                  label="Liquidity"
                  active={sortField === "liquidity"}
                  order={sortOrder}
                  onClick={() => handleSort("liquidity")}
                />
              </div>
              <div className="w-[120px]">
                <SortButton
                  label="Market Cap"
                  active={sortField === "marketCap"}
                  order={sortOrder}
                  onClick={() => handleSort("marketCap")}
                />
              </div>
              <div className="w-[100px]">
                <SortButton
                  label="Holders"
                  active={sortField === "holders"}
                  order={sortOrder}
                  onClick={() => handleSort("holders")}
                />
              </div>
              <div className="w-[80px]">Age</div>
              <div className="w-[40px]"></div>
            </div>

            {/* Rows */}
            <div className="divide-y">
              {sortedTokens.map((token, index) => (
                <div
                  key={token.id}
                  className="flex items-center gap-4 px-4 py-4 hover:bg-muted/50 transition-colors cursor-pointer group"
                  onClick={() => handleRowClick(token)}
                >
                  <div className="w-12 text-sm text-muted-foreground">{index + 1}</div>

                  {/* Token Info with Tooltip */}
                  <div className="flex-1 min-w-[200px] flex items-center gap-3">
                    <TokenLogo symbol={token.symbol} logo={token.logo} size={40} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold truncate">{token.name}</span>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button className="text-muted-foreground hover:text-foreground">
                              <Info className="h-4 w-4" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <div className="space-y-1">
                              <p className="font-medium">{token.symbol}</p>
                              <p className="text-xs">{formatAddress(token.address)}</p>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground font-mono">{token.symbol}</span>
                        <ChainBadge chain={token.chain} />
                      </div>
                    </div>
                  </div>

                  {/* Price with flash animation */}
                  <div className="w-[140px]">
                    <PriceCell
                      price={token.price}
                      priceChange24h={token.priceChange24h}
                      lastUpdated={token.lastUpdated}
                    />
                  </div>

                  {/* Liquidity */}
                  <div className="w-[120px] text-sm font-medium">${formatNumber(token.liquidity)}</div>

                  {/* Market Cap */}
                  <div className="w-[120px] text-sm font-medium">${formatNumber(token.marketCap)}</div>

                  {/* Holders */}
                  <div className="w-[100px] text-sm">{formatNumber(token.holders)}</div>

                  {/* Age */}
                  <div className="w-[80px] text-sm text-muted-foreground">{formatTimeAgo(token.createdAt)}</div>

                  {/* Actions with Popover */}
                  <div className="w-[40px]">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-48" align="end">
                        <div className="space-y-1">
                          <Button variant="ghost" className="w-full justify-start text-sm h-9">
                            View Details
                          </Button>
                          <Button variant="ghost" className="w-full justify-start text-sm h-9">
                            Copy Address
                          </Button>
                          <Button variant="ghost" className="w-full justify-start text-sm h-9">
                            View on Explorer
                          </Button>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </TooltipProvider>

      <TokenDetailModal token={selectedToken} open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
})
