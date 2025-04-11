'use client'

import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui'
import type { HeadingLineProps } from './types'

export const HeadingLine = ({
  className,
  orientation = 'horizontal',
  ...props
}: HeadingLineProps) => {
  return (
    <Separator
      decorative
      orientation={orientation}
      className={cn(
        'bg-primary',
        orientation === 'horizontal' && 'mx-auto mt-2 w-10 h-1',
        orientation === 'vertical' && 'my-auto h-10 w-1',
        className,
      )}
      {...props}
    />
  )
}
