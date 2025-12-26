"use client"

import { useEffect, useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "@/lib/store/store"
import { setTokens } from "@/lib/store/slices/tokens-slice"
import { useTokens } from "@/lib/hooks/use-tokens"
import { useWebSocketMock } from "@/lib/hooks/use-websocket-mock"
import { useMobile } from "@/hooks/use-mobile"
import { NewPairsTable } from "./new-pairs-table"
import { FinalStretchTable } from "./final-stretch-table"
import { MigratedTable } from "./migrated-table"
import { TokenListMobile } from "./token-list-mobile"
import { TableSkeleton } from "./table-skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Token } from "@/lib/types"

export function TokensDashboard() {
  const dispatch = useDispatch()
  const tokens = useSelector((state: RootState) => state.tokens.tokens)
  const { data, isLoading } = useTokens()
  const isMobile = useMobile()

  useEffect(() => {
    if (data && data.length > 0) {
      dispatch(setTokens(data))
    }
  }, [data, dispatch])

  useWebSocketMock(tokens)

  const newPairs = useMemo(() => tokens.filter((token: Token) => token.status === "new"), [tokens])

  const finalStretch = useMemo(() => tokens.filter((token: Token) => token.status === "final-stretch"), [tokens])

  const migrated = useMemo(() => tokens.filter((token: Token) => token.status === "migrated"), [tokens])

  if (isLoading) {
    return (
      <div className="container max-w-7xl mx-auto py-4 md:py-8 px-4">
        <div className="mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Token Discovery</h1>
          <p className="text-muted-foreground text-sm md:text-base">Discover and track new token pairs in real-time</p>
        </div>
        <TableSkeleton />
      </div>
    )
  }

  return (
    <div className="container max-w-7xl mx-auto py-4 md:py-8 px-2 md:px-4">
      <div className="mb-6 md:mb-8 px-2 md:px-0">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Token Discovery</h1>
        <p className="text-muted-foreground text-sm md:text-base">Discover and track new token pairs in real-time</p>
      </div>

      <Tabs defaultValue="new-pairs" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3 mb-4 md:mb-6 mx-2 md:mx-0">
          <TabsTrigger value="new-pairs" className="relative text-xs md:text-sm">
            <span className="hidden sm:inline">New Pairs</span>
            <span className="sm:hidden">New</span>
            {newPairs.length > 0 && (
              <span className="ml-1 md:ml-2 inline-flex items-center justify-center rounded-full bg-primary/20 px-1.5 md:px-2 py-0.5 text-xs font-medium text-primary">
                {newPairs.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="final-stretch" className="relative text-xs md:text-sm">
            <span className="hidden sm:inline">Final Stretch</span>
            <span className="sm:hidden">Final</span>
            {finalStretch.length > 0 && (
              <span className="ml-1 md:ml-2 inline-flex items-center justify-center rounded-full bg-warning/20 px-1.5 md:px-2 py-0.5 text-xs font-medium text-warning">
                {finalStretch.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="migrated" className="relative text-xs md:text-sm">
            Migrated
            {migrated.length > 0 && (
              <span className="ml-1 md:ml-2 inline-flex items-center justify-center rounded-full bg-success/20 px-1.5 md:px-2 py-0.5 text-xs font-medium text-success">
                {migrated.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="new-pairs" className="rounded-lg border bg-card overflow-hidden">
          {isMobile ? <TokenListMobile tokens={newPairs} /> : <NewPairsTable tokens={newPairs} />}
        </TabsContent>

        <TabsContent value="final-stretch" className="rounded-lg border bg-card overflow-hidden">
          {isMobile ? <TokenListMobile tokens={finalStretch} /> : <FinalStretchTable tokens={finalStretch} />}
        </TabsContent>

        <TabsContent value="migrated" className="rounded-lg border bg-card overflow-hidden">
          {isMobile ? <TokenListMobile tokens={migrated} /> : <MigratedTable tokens={migrated} />}
        </TabsContent>
      </Tabs>
    </div>
  )
}
