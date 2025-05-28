import { Card, CardContent } from '@/components/ui'
import type { ShowCardProps } from './types'
import Image from 'next/image'

export const MovieCard: React.FC<ShowCardProps> = ({ imageUrl }) => {
  return (
    <Card className='h-full overflow-hidden border-none'>
      <CardContent className='h-full'>
        <div className='relative'>
          <a
            href='https://www.natgeotv.com/'
            target='_blank'
            rel='noopener noreferrer'
          >
            <Image
              src={imageUrl}
              alt='show'
              className='h-full w-full object-cover transition-transform duration-300 hover:scale-105'
              width={180}
              height={266}
            />
          </a>
        </div>
      </CardContent>
    </Card>
  )
}
