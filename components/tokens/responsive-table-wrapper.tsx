"use client"

import { memo, type ReactNode } from "react"
import { useMobile } from "@/hooks/use-mobile"

interface ResponsiveTableWrapperProps {
  children: ReactNode
  mobileView: ReactNode
}

export const ResponsiveTableWrapper = memo(function ResponsiveTableWrapper({
  children,
  mobileView,
}: ResponsiveTableWrapperProps) {
  const isMobile = useMobile()

  return <>{isMobile ? mobileView : children}</>
})
