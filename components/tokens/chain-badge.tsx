"use client"

import { memo } from "react"
import { Badge } from "@/components/ui/badge"

interface ChainBadgeProps {
  chain: "SOL" | "ETH" | "BASE"
}

const chainColors = {
  SOL: "bg-[oklch(0.7_0.15_260)] text-white border-0",
  ETH: "bg-[oklch(0.65_0.2_240)] text-white border-0",
  BASE: "bg-[oklch(0.6_0.2_220)] text-white border-0",
}

export const ChainBadge = memo(function ChainBadge({ chain }: ChainBadgeProps) {
  return (
    <Badge className={chainColors[chain]} variant="outline">
      {chain}
    </Badge>
  )
})
