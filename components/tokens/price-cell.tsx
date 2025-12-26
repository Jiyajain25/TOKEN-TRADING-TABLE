"use client"

import { memo, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface PriceCellProps {
  price: number
  priceChange24h: number
  lastUpdated: number
}

export const PriceCell = memo(function PriceCell({ price, priceChange24h, lastUpdated }: PriceCellProps) {
  const [flashClass, setFlashClass] = useState("")
  const [prevPrice, setPrevPrice] = useState(price)

  useEffect(() => {
    if (price !== prevPrice) {
      const isUp = price > prevPrice
      setFlashClass(isUp ? "price-flash-up" : "price-flash-down")
      setPrevPrice(price)

      const timer = setTimeout(() => setFlashClass(""), 600)
      return () => clearTimeout(timer)
    }
  }, [price, prevPrice])

  const isPositive = priceChange24h >= 0

  return (
    <div className={cn("flex flex-col gap-0.5", flashClass)}>
      <div className="font-mono text-sm font-medium">${price.toFixed(6)}</div>
      <div className={cn("text-xs font-medium", isPositive ? "text-success" : "text-destructive")}>
        {isPositive ? "+" : ""}
        {priceChange24h.toFixed(2)}%
      </div>
    </div>
  )
})
