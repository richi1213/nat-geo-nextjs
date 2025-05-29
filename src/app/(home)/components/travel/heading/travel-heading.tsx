import { HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const TravelHeading: React.FC = async () => {
  const t = await getTranslations('home')

  return (
    <div className='text-center'>
      <h2 className='md:7xl text-5xl font-bold uppercase'>{t('travel')}</h2>
      <HeadingLine />
    </div>
  )
}
