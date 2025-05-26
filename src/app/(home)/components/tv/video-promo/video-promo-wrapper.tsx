'use client'

import { useTranslations } from 'next-intl'
import { VideoPromo } from './video-promo'

export const VideoPromoWrapper = () => {
  const t = useTranslations('home')
  return (
    <VideoPromo
      title={t('oceanxplorers')}
      description={t('oceanxplorers_description')}
      videoUrl='/videos/ocean-x-plorers.mp4'
    />
  )
}
