import { ArticleCard } from '@/components/ui'
import { fetchRandomArticles } from '@/supabase/api/articles/article-services'

export const ArticlesGrid: React.FC = async () => {
  const articles = await fetchRandomArticles(3)

  console.log(articles)

  return (
    <div className='order-1 lg:order-2 lg:col-span-8'>
      <div className='space-y-6'>
        <ArticleCard article={articles[0]} variant='hero' />
        <div className='grid gap-4 sm:grid-cols-2'>
          {articles.slice(1).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  )
}
