import { type ArticleCategory } from '@/supabase/types'

export type CategorySelectorProps = {
  onSelect: (category: ArticleCategory) => void
  placeholder?: string
  label?: string
  className?: string
}
