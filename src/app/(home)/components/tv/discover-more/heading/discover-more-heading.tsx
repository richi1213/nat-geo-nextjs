'use client'

import { useTranslation } from 'react-i18next'
import { UnderlinedButton } from '@/components/ui'

export const DiscoverMoreHeading = () => {
  const { t } = useTranslation('home')

  return (
    <div className='mb-6 flex flex-col items-center justify-between gap-3 sm:mb-5 sm:flex-row'>
      <div className='font-bold uppercase tracking-[0.2rem]'>
        {t('discover_more_disney')}
      </div>
      <UnderlinedButton className='z-[100] h-5 bg-transparent text-xs font-bold uppercase tracking-widest text-foreground hover:text-primary-foreground sm:text-center'>
        <a
          href='https://www.disneyplus.com/welcome/'
          target='_blank'
          rel='noopener noreferrer'
          className='no-underline'
        >
          {t('see_shows')}
        </a>
      </UnderlinedButton>
    </div>
  )
}
