"use client"

import { memo } from "react"
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { SortOrder } from "@/lib/types"

interface SortButtonProps {
  label: string
  active: boolean
  order?: SortOrder
  onClick: () => void
}

export const SortButton = memo(function SortButton({ label, active, order, onClick }: SortButtonProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className={cn("h-8 gap-2 font-medium", active && "text-primary")}
    >
      {label}
      {active ? (
        order === "asc" ? (
          <ArrowUp className="h-4 w-4" />
        ) : (
          <ArrowDown className="h-4 w-4" />
        )
      ) : (
        <ArrowUpDown className="h-4 w-4 opacity-50" />
      )}
    </Button>
  )
})
