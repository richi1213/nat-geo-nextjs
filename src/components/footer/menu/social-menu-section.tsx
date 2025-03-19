'use client'

import { socialLinks } from '@/components/footer/utils/links'
import { Button } from '@/components/ui/button'
import { useTranslation } from 'react-i18next'

export const SocialMenuSection: React.FC = () => {
  const { t } = useTranslation('footer')
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium uppercase tracking-widest">
        {t('follow_us')}
      </h4>
      <div className="grid grid-cols-2 justify-center gap-1 md:grid-cols-6 md:flex-row md:justify-start">
        {socialLinks.map((link, index) => (
          <Button
            key={index}
            variant="ghost"
            size="icon"
            className="hover:bg-transparent hover:text-primary"
          >
            <a
              href={link.href}
              aria-label={link.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.icon}
            </a>
          </Button>
        ))}
      </div>
    </div>
  )
}
