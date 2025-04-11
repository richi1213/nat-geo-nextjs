'use client'

import { Card, CardContent, LinkButton } from '@/components/ui'
import type { ShowCardProps } from './types'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'

export const ShowCard: React.FC<ShowCardProps> = ({ imageUrl }) => {
  const { t } = useTranslation('home')
  return (
    <Card className='rounded-none border-none'>
      <CardContent className='relative text-center'>
        <div className='h-[403px]'>
          <Image
            src={imageUrl}
            alt='show'
            className='h-full w-full object-cover'
            height={297}
            width={198}
          />
        </div>
        <div className='flex justify-center'>
          <div className='absolute top-[16rem] translate-y-12 transform'>
            <LinkButton variant='alternate'>{t('watch_now')}</LinkButton>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
