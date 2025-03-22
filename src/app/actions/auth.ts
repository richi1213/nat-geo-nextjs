'use server'

export const register = async (formData: FormData): Promise<AuthResponse> => {
  const { data, error } = await supabaseWithSchema.auth.signUp({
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

  if (error) {
    return {
      data: {
        user: null,
        session: null,
      },
      error,
    }
  }

  return {
    data: {
      user: data.user,
      session: data.session,
    },
    error: null,
  }
}
