import { MayLikeCard } from '@/components/ui'
import { MayLikeArticleProps } from './types'
import { ArticlesGridLayout } from '@/components/layouts/articles'
import { getTranslations } from 'next-intl/server'
import { fetchMayLikeArticles } from '@/supabase/api/articles/article-services'

export const MayLikeArticles: React.FC<MayLikeArticleProps> = async ({
  currentArticleId,
  currentCategoryId,
  currentAuthorId,
}) => {
  const t = await getTranslations('common')

  const { articles } = await fetchMayLikeArticles({
    currentArticleId,
    currentCategoryId,
    currentAuthorId,
  })

  const mayLikeArticles = articles || []

  return (
    <div className='mx-auto mt-24 max-w-6xl px-4'>
      <h2 className='text-2xl font-bold capitalize lg:text-3xl'>
        {t('may_like')}
      </h2>
      <ArticlesGridLayout>
        {mayLikeArticles?.map((article, index) => (
          <MayLikeCard
            key={article.id}
            article={article}
            variant={index === 0 ? 'hero' : 'standard'}
          />
        ))}
      </ArticlesGridLayout>
    </div>
  )
}
