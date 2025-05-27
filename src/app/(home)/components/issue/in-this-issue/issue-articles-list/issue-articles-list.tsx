import { MiniArticleCard, UnderlinedButton } from '@/components/ui'
import { fetchRandomArticles } from '@/supabase/api/articles/article-services'
import { getTranslations } from 'next-intl/server'

export const IssueArticlesList: React.FC = async () => {
  const t = await getTranslations('common')

  const data = await fetchRandomArticles(6)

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
          size='sm'
          className='bg-inherit font-semibold uppercase tracking-widest text-foreground hover:text-background'
        >
          <a
            href='https://www.nationalgeographic.com/magazine/issue/february-2025'
            target='_blank'
            rel='noopener noreferrer'
            className='no-underline'
          >
            {t('see_all')}
          </a>
        </UnderlinedButton>
      </div>
    </div>
  )
}
