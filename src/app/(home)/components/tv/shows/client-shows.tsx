'use client'

import { ShowCard } from '@/components/ui'
import { StackedCarousel } from '@/components/ui/nat-geo/carousels/stacked-carousel'

export const ClientShows: React.FC<{ data: string[] }> = ({ data }) => {
  if (!data) <div>not data found</div>

  return (
    <div>
      <StackedCarousel>
        {data?.map((show) => <ShowCard key={show} imageUrl={show} />)}
      </StackedCarousel>
    </div>
  )
}
