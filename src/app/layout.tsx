import './globals.css'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale } from 'next-intl/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Toaster } from '@/components/ui'
import { ThemeProvider } from '@/components/theme/theme-provider'
import localFont from 'next/font/local'

const natGeoFont = localFont({
  variable: '--font-nat-geo',
  src: [
    {
      path: './fonts/geographeditweb-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/geographeditweb-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/geographeditweb-regularitalic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/geographweb-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
})

const natGeoRegular2 = localFont({
  variable: '--font-nat-geo-regular-2',
  src: './fonts/geographweb-regular.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
})

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${natGeoFont.variable} ${natGeoRegular2.variable}`}
    >
      <body>
        <ThemeProvider>
          <NextIntlClientProvider>
            <header>
              <Navbar />
            </header>
            <main className='flex min-h-screen flex-grow flex-col'>
              <div className='w-auto'>{children}</div>
            </main>
            <Toaster />
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
