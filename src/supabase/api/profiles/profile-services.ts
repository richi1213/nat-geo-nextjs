import { Tables } from '@/supabase/supabase.types'
import { createServerSideClient } from '@/utils/supabase/server'

export const fetchAuthorById = async (
  id: string,
): Promise<Omit<Tables<'profiles'>, 'email'>> => {
  const supabase = await createServerSideClient()

  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, first_name, last_name')
    .eq('id', id)
    .single()

  if (error) {
    throw new Error(`Failed to fetch author: ${error.message}`)
  }

  if (!data) {
    throw new Error('Author not found')
  }

  return data
}
