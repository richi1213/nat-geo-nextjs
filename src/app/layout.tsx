import './globals.css'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale } from 'next-intl/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Toaster } from '@/components/ui'
import { ThemeProvider } from '@/components/theme/theme-provider'
import { fonts, natGeoEn } from '@/utils/fonts'

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()

  const selectedFont = fonts[locale as keyof typeof fonts] || natGeoEn

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={selectedFont.className}
    >
      <body>
        <ThemeProvider>
          <NextIntlClientProvider locale={locale}>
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
