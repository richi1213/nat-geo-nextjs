'use client'

import { HeadingLine } from '@/components/ui'
import { useTranslations } from 'next-intl'

export const Heading: React.FC = () => {
  const t = useTranslations('home')

  return (
    <div className='text-center'>
      <h2 className='md:7xl text-5xl font-bold uppercase'>{t('travel')}</h2>
      <HeadingLine />
    </div>
  )
}
