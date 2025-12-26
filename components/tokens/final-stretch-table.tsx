"use client"

import { memo, useMemo, useState, useCallback } from "react"
import { Clock } from "lucide-react"
import { TokenLogo } from "./token-logo"
import { ChainBadge } from "./chain-badge"
import { PriceCell } from "./price-cell"
import { SortButton } from "./sort-button"
import { TokenDetailModal } from "./token-detail-modal"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import type { Token, SortField, SortOrder } from "@/lib/types"
import { formatNumber } from "@/lib/utils/format"
import { cn } from "@/lib/utils"

interface FinalStretchTableProps {
  tokens: Token[]
}

export const FinalStretchTable = memo(function FinalStretchTable({ tokens }: FinalStretchTableProps) {
  const [sortField, setSortField] = useState<SortField>("volume24h")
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
          <div className="min-w-[900px]">
            {/* Header */}
            <div className="flex items-center gap-4 px-4 py-3 border-b bg-card/50 sticky top-0 z-10">
              <div className="w-12">#</div>
              <div className="flex-1 min-w-[220px]">Token</div>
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
                  label="Volume 24h"
                  active={sortField === "volume24h"}
                  order={sortOrder}
                  onClick={() => handleSort("volume24h")}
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
              <div className="w-[100px]">Progress</div>
              <div className="w-[100px]">
                <Tooltip>
                  <TooltipTrigger className="flex items-center gap-1 text-sm font-medium">
                    Status
                    <Clock className="h-3 w-3" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Time until migration milestone</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y">
              {sortedTokens.map((token, index) => {
                // Calculate progress percentage (based on volume vs market cap ratio)
                const progress = Math.min(Math.round((token.volume24h / token.marketCap) * 100), 100)

                return (
                  <div
                    key={token.id}
                    className="flex items-center gap-4 px-4 py-4 hover:bg-muted/50 transition-colors cursor-pointer group"
                    onClick={() => handleRowClick(token)}
                  >
                    <div className="w-12 text-sm text-muted-foreground">{index + 1}</div>

                    {/* Token Info */}
                    <div className="flex-1 min-w-[220px] flex items-center gap-3">
                      <TokenLogo symbol={token.symbol} logo={token.logo} size={40} />
                      <div className="min-w-0">
                        <div className="font-semibold truncate">{token.name}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-muted-foreground font-mono">{token.symbol}</span>
                          <ChainBadge chain={token.chain} />
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="w-[140px]">
                      <PriceCell
                        price={token.price}
                        priceChange24h={token.priceChange24h}
                        lastUpdated={token.lastUpdated}
                      />
                    </div>

                    {/* Volume */}
                    <Tooltip>
                      <TooltipTrigger className="w-[120px] text-sm font-medium text-left">
                        ${formatNumber(token.volume24h)}
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>24h Trading Volume</p>
                        <p className="text-xs text-muted-foreground">
                          ${token.volume24h.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Liquidity */}
                    <div className="w-[120px] text-sm font-medium">${formatNumber(token.liquidity)}</div>

                    {/* Progress Bar */}
                    <div className="w-[100px]">
                      <div className="space-y-1">
                        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div
                            className={cn(
                              "h-full transition-all duration-500 rounded-full",
                              progress >= 80 ? "bg-success" : progress >= 50 ? "bg-warning" : "bg-muted-foreground",
                            )}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-center text-muted-foreground">{progress}%</p>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="w-[100px]">
                      <Badge
                        variant="outline"
                        className={cn(
                          progress >= 80
                            ? "border-success text-success"
                            : progress >= 50
                              ? "border-warning text-warning"
                              : "border-muted-foreground text-muted-foreground",
                        )}
                      >
                        {progress >= 80 ? "Near Goal" : progress >= 50 ? "In Progress" : "Early"}
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </TooltipProvider>

      <TokenDetailModal token={selectedToken} open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
})
