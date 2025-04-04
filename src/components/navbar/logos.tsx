import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import Image from 'next/image'
import Link from 'next/link'

export const Logos: React.FC = () => {
  return (
    <Link href={DEFAULT_LAYOUT_PATHS.HOME}>
      <picture className='hidden cursor-pointer md:block'>
        <source srcSet='/images/natgeo-logo.svg' type='image/svg+xml' />
        <Image
          src='/images/natgeo-logo.webp'
          alt='National Full Geographic Logo'
          width={109}
          height={32}
        />
      </picture>
      <picture className='cursor-pointer md:hidden'>
        <source srcSet='/images/ng-border.svg' type='image/svg+xml' />
        <Image
          src='/images/ng-border.avif'
          alt='National Geographic Logo'
          width={22}
          height={32}
        />
      </picture>
    </Link>
  )
}
