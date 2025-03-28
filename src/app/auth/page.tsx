'use client'

import { checkIfUserExists } from '@/app/actions/auth'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Input,
} from '@/components/ui'
import { AuthError, type AuthResponse } from '@supabase/supabase-js'
import { useRouter } from 'next/router'
import React, { useActionState } from 'react'
import { useTranslation } from 'react-i18next'

const initialState: AuthResponse = {
  data: {
    user: null,
    session: null,
  },
  error: null,
}

const AuthPage = () => {
  const { t } = useTranslation('header')
  const router = useRouter()

  const [state, formAction, isPending] = useActionState<AuthResponse, FormData>(
    async (prevState: AuthResponse, formData: FormData) => {
      try {
        const result = await checkIfUserExists(formData)

        if (result.data) {
          router.push(DEFAULT_LAYOUT_PATHS.SIGN_IN)
        }

        if (!result.data) {
          router.push(DEFAULT_LAYOUT_PATHS.SIGN_UP)
        }

        return result
      } catch (error) {
        return {
          data: { user: null, session: null },
          error: error as AuthError,
        }
      }
    },
    initialState,
  )

  return (
    <div className="mx-auto max-w-[440px] p-6">
      <div className="space-y-6 text-secondary">
        <h2 className="mb-2 text-3xl font-semibold">
          {t('enter_your_email_to_continue')}
        </h2>
        <p>{t('log_in_to_national_geographic')}</p>
        <Form>
          <form className="space-y-6 py-2" action={formAction}>
            <FormField
              //   control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder={t('email')}
                      className="h-12 bg-gray-100"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="h-12 w-full bg-primary hover:bg-primary-foreground hover:text-foreground"
            >
              {t('continue')}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  )
}
export default AuthPage
