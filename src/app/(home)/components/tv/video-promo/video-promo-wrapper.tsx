'use client'

import { useTranslation } from 'react-i18next'
import { VideoPromo } from './video-promo'

export const VideoPromoWrapper = () => {
  const { t } = useTranslation('home')
  return (
    <VideoPromo
      title={t('oceanxplorers')}
      description={t('oceanxplorers_description')}
      videoUrl='/videos/ocean-x-plorers.mp4'
    />
  )
}
