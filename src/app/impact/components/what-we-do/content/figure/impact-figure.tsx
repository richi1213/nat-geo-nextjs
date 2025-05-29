import Image from 'next/image'

export const ImpactFigure: React.FC = () => {
  return (
    <figure className='w-full max-w-[398px] pl-3 sm:max-w-[403px] lg:max-w-[392px]'>
      <Image
        src='/images/impact-figure.avif'
        alt='impact picture'
        className='aspect-[403/255] object-cover'
        width={380}
        height={245}
      />
    </figure>
  )
}
