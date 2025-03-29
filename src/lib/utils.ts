import { type AuthResponse } from '@supabase/supabase-js'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const initialState: AuthResponse = {
  data: {
    user: null,
    session: null,
  },
  error: null,
}
