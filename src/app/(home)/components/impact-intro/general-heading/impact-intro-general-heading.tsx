import { HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const ImpactIntroGeneralHeading: React.FC = async () => {
  const t = await getTranslations('home')
  return (
    <div className='text-center'>
      <h2 className='md:5xl text-3xl font-bold uppercase text-primary-foreground'>
        {t('national_geographic_society_mission')}
      </h2>
      <HeadingLine />
    </div>
  )
}
