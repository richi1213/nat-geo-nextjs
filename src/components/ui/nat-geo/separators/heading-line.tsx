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
        // Use data attribute selectors to match specificity and override
        'data-[orientation=horizontal]:mx-auto data-[orientation=horizontal]:mt-2 data-[orientation=horizontal]:!w-10 data-[orientation=horizontal]:!h-1',
        'data-[orientation=vertical]:my-auto data-[orientation=vertical]:!h-10 data-[orientation=vertical]:!w-1',
        className,
      )}
      {...props}
    />
  )
}
