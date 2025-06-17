import { ShowCardArticle } from '@/supabase/types'

export type ArticleCardProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: 'hero' | 'standard'
  article: ShowCardArticle
}
