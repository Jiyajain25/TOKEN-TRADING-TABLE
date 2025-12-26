"use client"

import { memo } from "react"
import Image from "next/image"

interface TokenLogoProps {
  symbol: string
  logo?: string
  size?: number
}

export const TokenLogo = memo(function TokenLogo({ symbol, logo, size = 32 }: TokenLogoProps) {
  if (logo) {
    return <Image src={logo || "/placeholder.svg"} alt={symbol} width={size} height={size} className="rounded-full" />
  }

  return (
    <div
      className="flex items-center justify-center rounded-full bg-primary/20 text-primary font-semibold"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {symbol.substring(0, 2).toUpperCase()}
    </div>
  )
})
