import { HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const IssueHeading: React.FC = async () => {
  const t = await getTranslations('home')

  return (
    <div className='flex items-center gap-4'>
      <HeadingLine orientation='vertical' />
      <h2 className='text-3xl uppercase'>{t('in_this_issue')}</h2>
    </div>
  )
}
