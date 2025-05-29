import { ArticleCategories } from '@/app/enums'
import { ArticlesGridLayout } from '@/components/layouts/articles'
import { MayLikeCard } from '@/components/ui'
import { fetchRecentArticlesByCategory } from '@/supabase/api/articles/article-services'

export const ImpactArticlesGrid: React.FC = async () => {
  const data = await fetchRecentArticlesByCategory(ArticleCategories.IMPACT)

  const recentArticles = data?.articles || []
  return (
    <ArticlesGridLayout>
      {recentArticles?.map((article, index) => (
        <MayLikeCard
          key={article.id}
          article={article}
          variant={index === 0 ? 'hero' : 'standard'}
        />
      ))}
    </ArticlesGridLayout>
  )
}
