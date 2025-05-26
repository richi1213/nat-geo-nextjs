import { ArticleCard } from '@/components/ui'
import { fetchRandomArticles } from '@/supabase/api/articles/article-services'

export const ExpeditionGrid: React.FC = async () => {
  const data = await fetchRandomArticles(3, 'travel')

  if (!data) return <div>No data</div>
  return (
    <div className='mt-6 lg:col-span-8'>
      <div className='space-y-6'>
        <ArticleCard article={data[0]} variant='hero' />
        <div className='grid gap-4 sm:grid-cols-2'>
          {data.slice(1).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  )
}
