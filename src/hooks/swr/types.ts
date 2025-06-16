import { ShowCardArticle } from '@/supabase/types'

export type PageData = {
  articles: ShowCardArticle[]
  hasNextPage: boolean
}
