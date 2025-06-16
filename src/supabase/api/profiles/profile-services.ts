import { Tables } from '@/supabase/supabase.types'
import { createServerSideClient } from '@/utils/supabase/server'

export const checkIfUserExists = async (email: string): Promise<boolean> => {
  const supabase = await createServerSideClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('email')
    .eq('email', email)
    .single()

  if (error && error.code !== 'PGRST116') {
    throw new Error('Error checking user existence')
  }

  return !!data
}

export const fetchAuthorById = async (
  id: string,
): Promise<Tables<'profiles'>> => {
  const supabase = await createServerSideClient()

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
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
