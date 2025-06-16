import { useEffect, useState } from 'react'
import { Session } from '@supabase/supabase-js'
import { createClientSideClient } from '@/utils/supabase/client'

export const useAuth = () => {
  const [session, setSession] = useState<Session | null>(null)
  const supabase = createClientSideClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  return { session }
}
