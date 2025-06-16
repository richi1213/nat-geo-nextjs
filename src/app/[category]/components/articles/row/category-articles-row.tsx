'use client'

import {
  ArticleHorizontalCard,
  LinkButton,
  VirtualizedList,
} from '@/components/ui'
import { useArticlesByCategory } from '@/hooks/swr/use-articles-by-category'
import { cn } from '@/lib/utils'
import { ArticleCategory } from '@/supabase/types'
import { estimateRowHeight } from '@/utils'
import { RefreshCcw } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

export const CategoryArticlesRow: React.FC = () => {
  const t = useTranslations('common')
  const { category } = useParams<{ category: ArticleCategory }>()
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetching } =
    useArticlesByCategory(category)
  const articles = data ? data.pages.flatMap((page) => page.articles) : []

  return (
    <div className='mb-0 mt-6 space-x-4'>
      <VirtualizedList
        items={articles}
        CardComponent={ArticleHorizontalCard}
        itemCount={hasNextPage ? articles.length + 1 : articles.length}
        estimateSize={estimateRowHeight}
        overscan={5}
        paddingEnd={-500}
      />
      <div className='mt-8 text-center'>
        <LinkButton
          variant='penguin'
          onClick={() => fetchNextPage()}
          disabled={isFetching && !isFetchingNextPage}
          className={cn({ hidden: !hasNextPage })}
        >
          <RefreshCcw />
          {t('load_more')}
        </LinkButton>
      </div>
    </div>
  )
}
