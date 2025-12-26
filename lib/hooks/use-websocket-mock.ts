"use client"

import { useEffect, useRef } from "react"
import { useDispatch } from "react-redux"
import { updateTokenPrice } from "@/lib/store/slices/tokens-slice"
import type { Token } from "@/lib/types"

export function useWebSocketMock(tokens: Token[]) {
  const dispatch = useDispatch()
  const intervalRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (tokens.length === 0) return

    // Simulate WebSocket price updates every 2-5 seconds
    intervalRef.current = setInterval(
      () => {
        const randomToken = tokens[Math.floor(Math.random() * tokens.length)]
        const priceChange = (Math.random() - 0.5) * 0.1 // ±10% change
        const newPrice = randomToken.price * (1 + priceChange)
        const newPriceChange24h = randomToken.priceChange24h + priceChange * 100

        dispatch(
          updateTokenPrice({
            tokenId: randomToken.id,
            price: newPrice,
            priceChange24h: newPriceChange24h,
            timestamp: Date.now(),
          }),
        )
      },
      Math.random() * 3000 + 2000,
    ) // 2-5 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [tokens, dispatch])
}
