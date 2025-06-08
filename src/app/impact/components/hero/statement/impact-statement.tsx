import { StatementTitle } from '.'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

export const ImpactStatement: React.FC = async () => {
  const t = await getTranslations('impact')
  return (
    <div className='flex flex-col items-center space-y-5'>
      <StatementTitle />
      <h1 className='text-3xl font-bold tracking-wide sm:text-5xl'>
        {t('national_geographic_society')}
      </h1>
      <p className='max-w-3xl text-center text-lg leading-loose'>
        {t('support_diverse_community')}
      </p>
      <Image
        src='/images/small_ngseal_east.avif'
        alt='nat geo society logo'
        width={400}
        height={267}
      />
    </div>
  )
}
