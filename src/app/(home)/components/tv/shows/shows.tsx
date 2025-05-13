import { ShowCard } from '@/components/ui'
import { StackedCarousel } from '@/components/ui/nat-geo/carousels/stacked-carousel'
import { fetchFilesFromSupabase } from '@/supabase/api/storage'

export const Shows: React.FC = async () => {
  const data = await fetchFilesFromSupabase('shows-2')

  if (!data) return <div>not data found</div>

  return (
    <div>
      <StackedCarousel>
        {data?.map((show) => <ShowCard key={show} imageUrl={show} />)}
      </StackedCarousel>
    </div>
  )
}
