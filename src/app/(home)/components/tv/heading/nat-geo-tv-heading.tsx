import { HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const NatGeoTvHeading: React.FC = async () => {
  const t = await getTranslations('home')
  return (
    <div className='my-36 text-center text-5xl font-bold'>
      <h2 className='uppercase'>{t('nat_geo_tv')}</h2>
      <HeadingLine className='mt-6 w-12' />
    </div>
  )
}
