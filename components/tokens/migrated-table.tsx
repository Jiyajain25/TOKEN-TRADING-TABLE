"use client"

import { memo, useMemo, useState, useCallback } from "react"
import { CheckCircle2, TrendingUp } from "lucide-react"
import { TokenLogo } from "./token-logo"
import { ChainBadge } from "./chain-badge"
import { PriceCell } from "./price-cell"
import { SortButton } from "./sort-button"
import { TokenDetailModal } from "./token-detail-modal"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import type { Token, SortField, SortOrder } from "@/lib/types"
import { formatNumber, formatTimeAgo } from "@/lib/utils/format"
import { cn } from "@/lib/utils"

interface MigratedTableProps {
  tokens: Token[]
}

export const MigratedTable = memo(function MigratedTable({ tokens }: MigratedTableProps) {
  const [sortField, setSortField] = useState<SortField>("marketCap")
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
          <div className="min-w-[1000px]">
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
              <div className="w-[130px]">
                <SortButton
                  label="Market Cap"
                  active={sortField === "marketCap"}
                  order={sortOrder}
                  onClick={() => handleSort("marketCap")}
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
              <div className="w-[110px]">
                <SortButton
                  label="Holders"
                  active={sortField === "holders"}
                  order={sortOrder}
                  onClick={() => handleSort("holders")}
                />
              </div>
              <div className="w-[110px]">Performance</div>
              <div className="w-[100px]">Migrated</div>
            </div>

            {/* Rows */}
            <div className="divide-y">
              {sortedTokens.map((token, index) => {
                const isTopPerformer = token.priceChange24h > 10
                const migrationTime = formatTimeAgo(token.createdAt + 86400000) // Simulate migration time

                return (
                  <div
                    key={token.id}
                    className="flex items-center gap-4 px-4 py-4 hover:bg-muted/50 transition-colors cursor-pointer group"
                    onClick={() => handleRowClick(token)}
                  >
                    <div className="w-12 text-sm text-muted-foreground flex items-center gap-1">
                      {index + 1}
                      {index < 3 && <TrendingUp className="h-3 w-3 text-success" />}
                    </div>

                    {/* Token Info */}
                    <div className="flex-1 min-w-[220px] flex items-center gap-3">
                      <div className="relative">
                        <TokenLogo symbol={token.symbol} logo={token.logo} size={40} />
                        <div className="absolute -bottom-1 -right-1 bg-success rounded-full p-0.5">
                          <CheckCircle2 className="h-3 w-3 text-background" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold truncate">{token.name}</span>
                          {isTopPerformer && (
                            <Tooltip>
                              <TooltipTrigger>
                                <Badge
                                  variant="default"
                                  className="bg-success text-background border-0 text-xs px-1.5 py-0"
                                >
                                  Hot
                                </Badge>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Top performing token in the past 24h</p>
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </div>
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

                    {/* Market Cap */}
                    <Tooltip>
                      <TooltipTrigger className="w-[130px] text-sm font-medium text-left">
                        ${formatNumber(token.marketCap)}
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Fully Diluted Market Cap</p>
                        <p className="text-xs text-muted-foreground">
                          ${token.marketCap.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Liquidity */}
                    <div className="w-[120px] text-sm font-medium">${formatNumber(token.liquidity)}</div>

                    {/* Holders */}
                    <div className="w-[110px] text-sm font-medium">{formatNumber(token.holders)}</div>

                    {/* Performance Badge */}
                    <div className="w-[110px]">
                      <Badge
                        variant="outline"
                        className={cn(
                          "font-semibold border-0",
                          token.priceChange24h >= 20
                            ? "bg-success/20 text-success"
                            : token.priceChange24h >= 5
                              ? "bg-success/10 text-success"
                              : token.priceChange24h >= 0
                                ? "bg-muted text-muted-foreground"
                                : "bg-destructive/20 text-destructive",
                        )}
                      >
                        {token.priceChange24h >= 20
                          ? "Excellent"
                          : token.priceChange24h >= 5
                            ? "Good"
                            : token.priceChange24h >= 0
                              ? "Stable"
                              : "Declining"}
                      </Badge>
                    </div>

                    {/* Migration Time */}
                    <div className="w-[100px]">
                      <Tooltip>
                        <TooltipTrigger className="text-xs text-muted-foreground">{migrationTime}</TooltipTrigger>
                        <TooltipContent>
                          <p>Successfully migrated from initial launch</p>
                        </TooltipContent>
                      </Tooltip>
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
