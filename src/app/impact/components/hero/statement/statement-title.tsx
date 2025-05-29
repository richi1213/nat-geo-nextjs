import { HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const StatementTitle: React.FC = async () => {
  const t = await getTranslations('impact')
  return (
    <div className='flex items-center gap-5'>
      <HeadingLine orientation='vertical' className='h-5' />
      <a
        href='https://www.nationalgeographic.org/society/'
        target='_blank'
        rel='noopener noreferrer'
        className='font-semibold uppercase tracking-widest hover:underline'
      >
        {t('impact_driven_nonprofit')}
      </a>
      <HeadingLine orientation='vertical' className='h-5' />
    </div>
  )
}
