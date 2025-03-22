'use server'

import { AuthError, type AuthResponse } from '@supabase/supabase-js'
import { createClient } from '@/utils/supabase/client'

const supabase = createClient()

export const register = async (formData: FormData): Promise<AuthResponse> => {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const first_name = formData.get('first_name') as string
  const last_name = formData.get('last_name') as string
  const username = formData.get('username') as string

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name,
          last_name,
          username,
        },
      },
    })

    if (error) throw error

    return {
      data: {
        user: data.user,
        session: data.session,
      },
      error: null,
    }
  } catch (error) {
    return {
      data: {
        user: null,
        session: null,
      },
      error: error as AuthError,
    }
  }
}

export const login = async (formData: FormData): Promise<AuthResponse> => {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    return {
      data: {
        user: data.user,
        session: data.session,
      },
      error: null,
    }
  } catch (error) {
    return {
      data: {
        user: null,
        session: null,
      },
      error: error as AuthError,
    }
  }
}

export const logout = async (): Promise<AuthResponse> => {
  try {
    const { error } = await supabase.auth.signOut()

    if (error) throw error

    return {
      data: {
        user: null,
        session: null,
      },
      error: null,
    }
  } catch (error) {
    return {
      data: {
        user: null,
        session: null,
      },
      error: error as AuthError,
    }
  }
}
