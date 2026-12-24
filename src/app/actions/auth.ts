'use server'

import { AuthError, User, type AuthResponse } from '@supabase/supabase-js'
import { createServerSideClient } from '@/utils/supabase/server'
import {
  getEmailSchema,
  getLoginSchema,
  getRegistrationSchema,
} from '@/lib/schemas/auth-schemas'

export const checkIfUserExists = async (
  formData: FormData,
): Promise<AuthResponse> => {
  const supabase = await createServerSideClient()

  const email = formData.get('email') as string

  const emailSchema = getEmailSchema()
  const parseResult = emailSchema.safeParse({ email })

  if (!parseResult.success) {
    return {
      data: { user: null, session: null },
      error: new Error(parseResult.error.errors[0].message) as AuthError,
    }
  }

  try {
    // profiles.email is not publicly readable, so ask the database for a yes/no
    const { data: exists, error } = await supabase.rpc('email_exists', {
      email_to_check: email,
    })

    if (error || !exists) {
      return { data: { user: null, session: null }, error: null }
    }

    return {
      data: {
        user: { email } as User,
        session: null,
      },
      error: null,
    }
  } catch (error) {
    console.error('Error checking user existence:', error)
    return {
      data: { user: null, session: null },
      error: new Error('Error checking user existence') as AuthError,
    }
  }
}

export const signUp = async (formData: FormData): Promise<AuthResponse> => {
  const supabase = await createServerSideClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const first_name = formData.get('first_name') as string
  const last_name = formData.get('last_name') as string
  const username = formData.get('username') as string

  const signUpSchema = getRegistrationSchema()
  const parseResult = signUpSchema.safeParse({
    email,
    password,
    firstName: first_name,
    lastName: last_name,
    username,
  })

  if (!parseResult.success) {
    return {
      data: { user: null, session: null },
      error: {
        name: 'ValidationError',
        message: parseResult.error.errors.map((e) => e.message).join(', '),
      } as AuthError,
    }
  }

  try {
    const emailFormData = new FormData()
    emailFormData.set('email', email)

    const userExists = await checkIfUserExists(emailFormData)

    if (userExists.data.user) {
      return {
        data: {
          user: null,
          session: null,
        },
        error: {
          name: 'AuthError',
          message: 'User already exists',
        } as AuthError,
      }
    }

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
      // a plain object, because production builds hide messages of Error instances
      error: {
        name: 'AuthError',
        message: (error as AuthError).message,
      } as AuthError,
    }
  }
}

export const signIn = async (formData: FormData): Promise<AuthResponse> => {
  const supabase = await createServerSideClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // Validate input
  const signInSchema = getLoginSchema()
  const parseResult = signInSchema.safeParse({ email, password })

  if (!parseResult.success) {
    return {
      data: { user: null, session: null },
      error: {
        name: 'ValidationError',
        message: parseResult.error.errors.map((e) => e.message).join(', '),
      } as AuthError,
    }
  }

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
      // a plain object, because production builds hide messages of Error instances
      error: {
        name: 'AuthError',
        message: (error as AuthError).message,
      } as AuthError,
    }
  }
}

export const signOut = async (): Promise<AuthResponse> => {
  const supabase = await createServerSideClient()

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
