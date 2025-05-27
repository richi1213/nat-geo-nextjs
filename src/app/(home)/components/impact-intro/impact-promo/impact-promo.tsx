import Link from 'next/link'
import { ImpactPromoFigure, ImpactPromoText } from '.'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'

export const ImpactPromo: React.FC = () => {
  return (
    <Link
      className='mt-16 flex flex-col gap-4 md:flex-row md:items-center'
      href={DEFAULT_LAYOUT_PATHS.HOME}
    >
      <ImpactPromoFigure />
      <ImpactPromoText />
    </Link>
  )
}
