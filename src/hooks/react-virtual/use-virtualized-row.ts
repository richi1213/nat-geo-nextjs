'use client'

import { useRef, useLayoutEffect, useState, useEffect } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import type { UseVirtualizedRowProps } from './types'
import { estimateRowHeight } from '@/utils'

export const useVirtualizedRow = ({
  itemCount,
  overscan = 6,
  paddingEnd = 0,
}: UseVirtualizedRowProps) => {
  const parentRef = useRef<HTMLDivElement>(null)

  const [windowWidth, setWindowWidth] = useState(0)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    setWindowWidth(window.innerWidth)
  }, [])

  const rowVirtualizer = useVirtualizer({
    count: itemCount,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateRowHeight(windowWidth || 1024), // fallback width
    overscan,
    paddingEnd,
  })

  useLayoutEffect(() => {
    if (!isClient) return

    const handleResize = () => {
      setWindowWidth(window.innerWidth)
      rowVirtualizer?.measure?.()
    }

    window.addEventListener('resize', handleResize)
    rowVirtualizer?.measure?.()

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [rowVirtualizer, isClient])

  return { parentRef, rowVirtualizer }
}
