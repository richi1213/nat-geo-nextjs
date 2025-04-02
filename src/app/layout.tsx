import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Toaster } from '@/components/ui'
import { I18nProvider } from '@/i18n/i18n-provider'
import { ThemeProvider } from '@/components/theme/theme-provider'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <I18nProvider>
            <header>
              <Navbar />
            </header>
            <main className='flex min-h-screen flex-grow flex-col'>
              <div className='w-auto'>{children}</div>
            </main>
            <Toaster />
            <Footer />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
