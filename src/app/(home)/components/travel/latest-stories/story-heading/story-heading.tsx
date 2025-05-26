'use client'

import { HeadingLine } from '@/components/ui'
import { useTranslation } from 'next-i18next'

export const StoryHeading: React.FC = () => {
  const { t } = useTranslation('home')

  return (
    <div className='flex items-center gap-4'>
      <HeadingLine orientation='vertical' />
      <h2 className='text-3xl uppercase'>{t('latest_stories')}</h2>
    </div>
  )
}
