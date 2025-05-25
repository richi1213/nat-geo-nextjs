import { DiscoverMoreHeading } from './heading/discover-more-heading'
import { MovieCard, TwoDimensionalCarousel } from '@/components/ui'
import { fetchFilesFromSupabase } from '@/supabase/api/storage'

export const DiscoverMore: React.FC = async () => {
  const data = await fetchFilesFromSupabase('shows-1')

  if (!data) <div>not data found</div>

  return (
    <section className='mx-auto w-full max-w-5xl space-y-16 px-0'>
      <DiscoverMoreHeading />
      <TwoDimensionalCarousel>
        {data?.map((show) => <MovieCard key={show} imageUrl={show} />)}
      </TwoDimensionalCarousel>
    </section>
  )
}
