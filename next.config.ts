import { type NextConfig } from 'next'
import nextI18NextConfig from './next-i18next.config'

const { i18n } = nextI18NextConfig

const nextConfig: NextConfig = {
  i18n,
  images: {
    domains: ['llygfgzmjrtnslczavce.supabase.co'],
  },
}

export default nextConfig
