import { getTranslations } from 'next-intl/server'
import { VideoPromo, NatGeoTvHeading, Shows, DiscoverMore } from '.'
import { Suspense } from 'react'
import { Loading } from '@/components/ui'

export const Tv: React.FC = async () => {
  const t = await getTranslations('home')
  return (
    <section className='flex flex-col justify-center bg-background py-8 text-foreground'>
      <VideoPromo
        title={t('oceanxplorers')}
        description={t('oceanxplorers_description')}
        videoUrl='/videos/ocean-x-plorers.mp4'
      />

      <Suspense fallback={<Loading />}>
        <DiscoverMore />
      </Suspense>

      <NatGeoTvHeading />

      <Suspense fallback={<Loading />}>
        <Shows />
      </Suspense>
    </section>
  )
}
