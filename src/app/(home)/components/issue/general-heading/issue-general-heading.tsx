import { UnderlinedButton, HeadingLine } from '@/components/ui'
import { getTranslations } from 'next-intl/server'

export const IssueGeneralHeading: React.FC = async () => {
  const t = await getTranslations('home')

  return (
    <div className='text-center'>
      <h2 className='md:7xl text-5xl font-bold uppercase'>
        {t('january_2025_issue')}
      </h2>
      <p className='my-4 text-lg'>
        <UnderlinedButton
          className='bg-inherit text-lg text-foreground hover:text-background'
          size='sm'
        >
          {t('subscribe')}
        </UnderlinedButton>{' '}
        {t('to_see_stories')}
      </p>
      <HeadingLine />
    </div>
  )
}
