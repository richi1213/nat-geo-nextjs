import { HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const ImpactGeneralHeading: React.FC = async () => {
  const t = await getTranslations('impact')
  return (
    <div className='text-center'>
      <h2 className='md:5xl text-3xl font-bold uppercase text-primary-foreground'>
        {t('invest_in_people')}
      </h2>
      <HeadingLine />
    </div>
  )
}
