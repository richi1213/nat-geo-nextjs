import type { LinkButtonVariants } from './link-button'
import type { UnderlinedButtonVariants } from './underlined-button'

type ButtonWithVariantProps<T> = Omit<
  React.ComponentProps<'button'>,
  'variant'
> &
  T & { to?: string }

export type MenuButtonProps = React.ComponentProps<'button'> & {
  to?: string
}

export type LinkButtonProps = ButtonWithVariantProps<LinkButtonVariants>
export type UnderlinedButtonProps =
  ButtonWithVariantProps<UnderlinedButtonVariants>
