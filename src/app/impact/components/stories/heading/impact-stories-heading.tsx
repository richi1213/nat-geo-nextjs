import { getTranslations } from 'next-intl/server'

export const ImpactStoriesHeading: React.FC = async () => {
  const t = await getTranslations('impact')
  return (
    <h2 className='text-center text-5xl font-bold uppercase'>
      {t('stories_of_impact')}
    </h2>
  )
}
