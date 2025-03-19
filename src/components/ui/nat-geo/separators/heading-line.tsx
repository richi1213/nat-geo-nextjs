'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui'
import type { HeadingLineProps } from './types'

export const HeadingLine = ({
  className,
  orientation = 'horizontal',
  ...props
}: HeadingLineProps) => {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <Separator
      ref={ref}
      decorative
      orientation={orientation}
      className={cn(
        'bg-primary',
        orientation === 'horizontal' && 'mx-auto mt-2 h-1 w-10',
        orientation === 'vertical' && 'my-auto h-10 w-1',
        className,
      )}
      {...props}
    />
  )
}
