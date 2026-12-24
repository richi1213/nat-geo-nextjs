import { type NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  images: {
    domains: ['bklyefxhamwcexdupjip.supabase.co'],
  },
}

const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
