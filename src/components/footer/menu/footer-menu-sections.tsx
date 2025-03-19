'use client'

import { FooterMenuSectionProps } from '@/components/footer/types'
import { useTranslation } from 'react-i18next'

export const FooterMenuSection: React.FC<FooterMenuSectionProps> = ({
  title,
  links,
}) => {
  const { t } = useTranslation('footer')

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium uppercase tracking-widest">{title}</h4>
      <ul className="flex flex-col capitalize">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs hover:underline"
            >
              {t(link.label)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
