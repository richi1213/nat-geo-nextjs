import Image from 'next/image'

export const ImpactPromoFigure: React.FC = () => {
  return (
    <figure>
      <Image
        src='/images/impact-promo.avif'
        alt='impact promo'
        width={512}
        height={342}
      />
    </figure>
  )
}
