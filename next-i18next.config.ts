import { type UserConfig } from 'next-i18next'

const nextI18NextConfig: UserConfig = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ka'],
  },
  ns: [
    'common',
    'header',
    'footer',
    'home',
    'impact',
    'notFound',
    'writeArticle',
    'editProfileForm',
    'notifications',
  ],
  defaultNS: 'common',
  reloadOnPrerender: true, // useful in dev mode
}

export default nextI18NextConfig
