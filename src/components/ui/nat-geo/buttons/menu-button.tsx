import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import type { MenuButtonProps } from './types'

export function MenuButton({
  to,
  className,
  children,
  ...props
}: MenuButtonProps) {
  const buttonClasses = cn(
    'rounded-none bg-foreground font-extrabold uppercase tracking-[0.15rem] shadow-none hover:bg-foreground hover:text-chart-5 px-0',
    className,
  )

  if (to) {
    return (
      <Link href={to}>
        <Button className={buttonClasses} {...props}>
          {children}
        </Button>
      </Link>
    )
  }

  return (
    <Button className={buttonClasses} {...props}>
      {children}
    </Button>
  )
}
