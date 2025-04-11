import { ClientShows } from '@/app/(home)/components/tv/shows/client-shows'
import { fetchFilesFromSupabase } from '@/supabase/api/storage'

export const Shows: React.FC = async () => {
  const data = await fetchFilesFromSupabase('shows-2')

  if (!data) return <div>not data found</div>

  return <ClientShows data={data} />
}
