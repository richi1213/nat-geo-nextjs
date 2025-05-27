import { LinkButton } from '@/components/ui'
import { ImpactIntroGeneralHeading, ImpactPromo } from '.'
import { getTranslations } from 'next-intl/server'
import { ArticleCategories } from '@/app/enums'

export const ImpactIntro: React.FC = async () => {
  const t = await getTranslations('home')

  return (
    <section className='flex justify-center px-8 py-14 text-foreground bg-foreground'>
      <div className='w-full max-w-5xl'>
        <ImpactIntroGeneralHeading />
        <ImpactPromo />
        <div className='mt-16 text-center'>
          <LinkButton variant='alternate' to={ArticleCategories.IMPACT}>
            {t('discover_more')}
          </LinkButton>
        </div>
      </div>
    </section>
  )
}
