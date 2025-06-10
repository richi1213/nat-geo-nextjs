import localFont from 'next/font/local'

export const natGeoEn = localFont({
  variable: '--font-sans',
  src: [
    {
      path: '../app/fonts/geographeditweb-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/geographeditweb-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../app/fonts/geographeditweb-regularitalic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../app/fonts/geographweb-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
})

const natGeoKa = localFont({
  variable: '--font-sans',
  src: [
    {
      path: '../app/fonts/ka_kolheti.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/bpg-nino-mtavruli-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
})

export const fonts = {
  en: natGeoEn,
  ka: natGeoKa,
}
