'use client'

import { useGetMe } from '@/hooks/auth/use-get-me'
import { ChevronsDown, Search } from 'lucide-react'
import {
  //   LanguagePicker,
  // MenuSheet,
  //   AuthSheet,
  //   UserMenu,
  //   ThemeToggler,
  LinkButton,
  MenuButton,
  UnderlinedButton,
} from '@/components/ui/nat-geo'
import { useTranslation } from 'react-i18next'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import { LanguagePicker } from '@/components/navbar/components/language-picker'
import { ThemeToggler } from '@/components/navbar/components/theme-toggler'
import { MenuSheet } from '@/components/navbar/components/menu-sheet'

export const NavbarList: React.FC = () => {
  const { firstName } = useGetMe()
  const { t } = useTranslation('header')

  return (
    <ul className='flex h-full items-center gap-5 text-primary-foreground'>
      <li>
        {/* <UserMenu>

        </UserMenu> */}

        <div className='flex items-center gap-1 font-normal'>
          {firstName as string}
        </div>

        {/* <AuthSheet>
             <MenuButton>{t('login')}</MenuButton>
           </AuthSheet> */}
      </li>
      <li className='hidden md:block'>
        <MenuButton className='font-thin' to={DEFAULT_LAYOUT_PATHS.SEARCH}>
          <Search />
        </MenuButton>
      </li>
      <li className='hidden md:block'>
        <UnderlinedButton size='sm'>
          <a
            href='https://www.nationalgeographic.com/newsletters/signup'
            target='_blank'
            rel='noopener noreferrer'
            className='no-underline'
          >
            {t('newsletters')}
          </a>
        </UnderlinedButton>
      </li>

      <li>
        <LinkButton>
          <a
            href='https://www.nationalgeographic.com/subscribe'
            target='_blank'
            rel='noopener noreferrer'
            className='no-underline'
          >
            {t('subscribe')}
          </a>
        </LinkButton>
      </li>
      <li>
        <LanguagePicker />
      </li>
      <li className='hidden xl:block'>
        <ThemeToggler />
      </li>
      <li>
        <MenuSheet>
          <MenuButton className='min-w-8 gap-1'>
            <span className='hidden md:block'>{t('menu')}</span>
            <ChevronsDown className='font-medium' />
          </MenuButton>
        </MenuSheet>
      </li>
    </ul>
  )
}
