import { HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const StoryHeading: React.FC = async () => {
  const t = await getTranslations('home')

  return (
    <div className='flex items-center gap-4'>
      <HeadingLine orientation='vertical' />
      <h2 className='text-3xl uppercase'>{t('latest_stories')}</h2>
    </div>
  )
}
