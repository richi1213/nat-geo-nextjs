import { ArticlesGridLayout } from '@/components/layouts/articles'
import { ArticleCard } from '@/components/ui'
import { fetchRecentArticlesByCategory } from '@/supabase/api/articles/article-services'
import { ArticleCategory } from '@/supabase/types'

export const CategoryArticlesGrid: React.FC<{
  category: ArticleCategory
}> = async ({ category }) => {
  const data = await fetchRecentArticlesByCategory(category)

  const recentArticles = data?.articles || []

  return (
    <ArticlesGridLayout>
      {recentArticles?.map((article, index) => (
        <ArticleCard
          key={article.id}
          article={article}
          variant={index === 0 ? 'hero' : 'standard'}
        />
      ))}
    </ArticlesGridLayout>
  )
}
