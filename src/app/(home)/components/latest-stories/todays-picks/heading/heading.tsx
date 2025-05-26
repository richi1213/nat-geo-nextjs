'use client'

import { HeadingLine } from '@/components/ui'
import { useTranslation } from 'next-i18next'

export const Heading: React.FC = () => {
  const { t } = useTranslation('home')
  return (
    <div className='flex items-center gap-4'>
      <HeadingLine orientation='vertical' />
      <h2 className='text-3xl uppercase'>{t('todays_picks')}</h2>
    </div>
  )
}
