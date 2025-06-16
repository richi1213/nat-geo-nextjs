'use client'

import useSWRInfinite from 'swr/infinite'
import { fetchArticlesByCategory } from '@/supabase/api/articles/article-services'
import { type PageData } from '@/hooks/swr/types'
import { type ArticleCategory } from '@/supabase/types'

export const useArticlesByCategory = (category: ArticleCategory) => {
  const getKey = (pageIndex: number, previousPageData: PageData | null) => {
    if (!category) return null
    if (pageIndex === 0) return ['articles', category, 1]
    if (previousPageData && !previousPageData.hasNextPage) return null

    // Return key for next page (pageIndex is 0-based, but our API expects 1-based)
    return ['articles', category, pageIndex + 1]
  }

  // Fetcher function that extracts page number from key
  const fetcher = async ([, category, pageParam]: [
    string,
    ArticleCategory,
    number,
  ]) => {
    return fetchArticlesByCategory(category, pageParam)
  }

  const { data, error, isLoading, isValidating, mutate, size, setSize } =
    useSWRInfinite<PageData, Error>(getKey, fetcher, {
      dedupingInterval: 10 * 60 * 1000,
      revalidateOnFocus: true,
      revalidateOnReconnect: false,
      errorRetryCount: 3,
    })

  const transformedData = data
    ? {
        pages: data,
        pageParams: Array.from({ length: data.length }, (_, i) => i + 1),
      }
    : undefined

  const articles = data?.flatMap((page) => page.articles) || []

  const hasNextPage =
    data && data.length > 0 ? data[data.length - 1].hasNextPage : false

  const isFetchingNextPage = isValidating && data && size > data.length

  const fetchNextPage = async () => {
    if (hasNextPage) {
      await setSize(size + 1)
    }
  }

  const refetch = async () => {
    await mutate()
  }

  return {
    data: transformedData,
    articles,
    isLoading,
    isError: !!error,
    error: error || null,
    isFetching: isValidating,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
    // setSize,
    // size,
    // mutate,
  }
}
