"use client"

import { memo } from "react"
import { TrendingUp, Droplet, Users } from "lucide-react"
import { TokenLogo } from "./token-logo"
import { ChainBadge } from "./chain-badge"
import { PriceCell } from "./price-cell"
import { Card, CardContent } from "@/components/ui/card"
import type { Token } from "@/lib/types"
import { formatNumber } from "@/lib/utils/format"

interface TokenCardMobileProps {
  token: Token
  onClick: () => void
}

export const TokenCardMobile = memo(function TokenCardMobile({ token, onClick }: TokenCardMobileProps) {
  return (
    <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={onClick}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <TokenLogo symbol={token.symbol} logo={token.logo} size={48} />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold truncate">{token.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-muted-foreground font-mono">{token.symbol}</span>
              <ChainBadge chain={token.chain} />
            </div>
          </div>
        </div>

        <div className="mb-3">
          <PriceCell price={token.price} priceChange24h={token.priceChange24h} lastUpdated={token.lastUpdated} />
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1 text-muted-foreground">
              <TrendingUp className="h-3 w-3" />
              <span className="text-xs">MCap</span>
            </div>
            <p className="text-sm font-semibold">${formatNumber(token.marketCap)}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1 text-muted-foreground">
              <Droplet className="h-3 w-3" />
              <span className="text-xs">Liq</span>
            </div>
            <p className="text-sm font-semibold">${formatNumber(token.liquidity)}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1 text-muted-foreground">
              <Users className="h-3 w-3" />
              <span className="text-xs">Hold</span>
            </div>
            <p className="text-sm font-semibold">{formatNumber(token.holders)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
})
