"use client"

import { memo, useState, useCallback } from "react"
import { TokenCardMobile } from "./token-card-mobile"
import { TokenDetailModal } from "./token-detail-modal"
import type { Token } from "@/lib/types"

interface TokenListMobileProps {
  tokens: Token[]
}

export const TokenListMobile = memo(function TokenListMobile({ tokens }: TokenListMobileProps) {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleTokenClick = useCallback((token: Token) => {
    setSelectedToken(token)
    setModalOpen(true)
  }, [])

  return (
    <>
      <div className="space-y-3 p-4">
        {tokens.map((token) => (
          <TokenCardMobile key={token.id} token={token} onClick={() => handleTokenClick(token)} />
        ))}
      </div>
      <TokenDetailModal token={selectedToken} open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
})
