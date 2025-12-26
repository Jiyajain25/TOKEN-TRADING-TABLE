"use client"

import { memo } from "react"
import { Copy, ExternalLink, TrendingUp, Users, Droplet } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { TokenLogo } from "./token-logo"
import { ChainBadge } from "./chain-badge"
import { PriceCell } from "./price-cell"
import type { Token } from "@/lib/types"
import { formatNumber, copyToClipboard } from "@/lib/utils/format"

interface TokenDetailModalProps {
  token: Token | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const TokenDetailModal = memo(function TokenDetailModal({ token, open, onOpenChange }: TokenDetailModalProps) {
  if (!token) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <TokenLogo symbol={token.symbol} logo={token.logo} size={48} />
            <div className="flex-1">
              <DialogTitle className="text-2xl">{token.name}</DialogTitle>
              <div className="flex items-center gap-2 mt-1">
                <DialogDescription className="font-mono text-sm">{token.symbol}</DialogDescription>
                <ChainBadge chain={token.chain} />
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Price Information */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Price</h3>
            <PriceCell price={token.price} priceChange24h={token.priceChange24h} lastUpdated={token.lastUpdated} />
          </div>

          {/* Token Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-card border">
              <TrendingUp className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Market Cap</p>
                <p className="text-lg font-semibold">${formatNumber(token.marketCap)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-card border">
              <Droplet className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Liquidity</p>
                <p className="text-lg font-semibold">${formatNumber(token.liquidity)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-card border">
              <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Holders</p>
                <p className="text-lg font-semibold">{formatNumber(token.holders)}</p>
              </div>
            </div>
          </div>

          {/* Volume */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">24h Volume</h3>
            <p className="text-2xl font-bold">${formatNumber(token.volume24h)}</p>
          </div>

          {/* Contract Address */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Contract Address</h3>
            <div className="flex items-center gap-2">
              <code className="flex-1 px-3 py-2 rounded-md bg-muted text-sm font-mono">{token.address}</code>
              <Button size="sm" variant="outline" onClick={() => copyToClipboard(token.address)}>
                <Copy className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
})
