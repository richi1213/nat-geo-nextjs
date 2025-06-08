import { fetchArticlesByCategory } from '@/supabase/api/articles/article-services'
import type { ArticleCategory, ShowCardArticle } from '@/supabase/types'
import {
  useInfiniteQuery,
  type UseInfiniteQueryResult,
} from '@tanstack/react-query'

export const useArticlesByCategory = (
  category: ArticleCategory,
): UseInfiniteQueryResult<
  {
    pages: { articles: ShowCardArticle[]; hasNextPage: boolean }[]
    pageParams: number[]
  },
  Error
> => {
  return useInfiniteQuery({
    queryKey: ['articles', category],
    queryFn: ({ pageParam = 1 }) =>
      fetchArticlesByCategory(category, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.hasNextPage ? allPages.length + 1 : undefined,
    staleTime: 10 * 60 * 1000,
    enabled: !!category,
  })
}
