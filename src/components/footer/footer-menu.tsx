'use client'

import { SocialMenuSection, FooterMenuSection } from '@/components/footer/menu'
import {
  legalLinks,
  ourSitesLinks,
  joinUsLinks,
} from '@/components/footer/utils/links'
import { Separator } from '@/components/ui/separator'

import { useTranslation } from 'react-i18next'

export const FooterMenu: React.FC = () => {
  const { t } = useTranslation('footer')
  return (
    <div className="col-span-full row-start-2 row-end-11 md:col-span-full md:row-start-1 md:row-end-11">
      <div className="grid grid-cols-2 gap-y-8 p-6 md:grid-cols-4">
        <FooterMenuSection title={t('legal')} links={legalLinks} />
        <FooterMenuSection title={t('our_sites')} links={ourSitesLinks} />
        <FooterMenuSection title={t('join_us')} links={joinUsLinks} />
        <SocialMenuSection />
      </div>
      <Separator />
    </div>
  )
}
