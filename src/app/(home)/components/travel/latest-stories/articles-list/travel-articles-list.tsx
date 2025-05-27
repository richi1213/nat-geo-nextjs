import { ArticleCategories } from '@/app/enums'
import { MiniArticleCard, UnderlinedButton } from '@/components/ui'
import { fetchRandomArticles } from '@/supabase/api/articles/article-services'
import { getTranslations } from 'next-intl/server'

export const TravelArticlesList: React.FC = async () => {
  const t = await getTranslations('common')

  const data = await fetchRandomArticles(6, 'travel')

  if (!data) return <div>No data</div>

  return (
    <div className='space-y-4'>
      <div className='grid sm:grid-cols-2 lg:grid-cols-1'>
        {data.map((article) => (
          <MiniArticleCard key={article.id} article={article} />
        ))}
      </div>
      <div className='text-center lg:text-left xl:text-left'>
        <UnderlinedButton
          to={`/${ArticleCategories.TRAVEL}`}
          size='sm'
          className='bg-inherit font-semibold uppercase tracking-widest text-foreground hover:text-background'
        >
          {t('see_more')}
        </UnderlinedButton>
      </div>
    </div>
  )
}
