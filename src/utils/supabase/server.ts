import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { Database } from '@/supabase/supabase.types'
import { SupabaseClient } from '@supabase/supabase-js'

// Make the function generic
export async function createClient<T = Database>(): Promise<SupabaseClient<T>> {
  const cookieStore = cookies()

  return createServerClient<T>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            )
          } catch {
            // Server Component warning can be safely ignored
          }
        },
      },
    },
  )
}
