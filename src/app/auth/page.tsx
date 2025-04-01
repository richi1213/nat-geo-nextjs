'use client'

import { checkIfUserExists } from '@/app/actions/auth'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import { Button, Input } from '@/components/ui'
import { AuthError, type AuthResponse } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import Form from 'next/form'
import React, { useActionState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { initialState } from '@/lib/utils'
import { useAtom } from 'jotai'
import { emailAtom } from '@/atoms/email-atom'
import { zodResolver } from '@hookform/resolvers/zod'
import { type EmailSchema, getEmailSchema } from '@/lib/schemas/auth-schemas'

const AuthPage = () => {
  const { t } = useTranslation('header')
  const router = useRouter()
  const [email, setEmail] = useAtom(emailAtom)

  const [state, formAction, isPending] = useActionState<AuthResponse, FormData>(
    async (prevState: AuthResponse, formData: FormData) => {
      try {
        const result = await checkIfUserExists(formData)

        const emailValue = formData.get('email') as string
        setEmail(emailValue)

        if (result.data.user) {
          router.push(DEFAULT_LAYOUT_PATHS.SIGN_IN)
        } else if (!result.data.user) {
          // router.push(DEFAULT_LAYOUT_PATHS.SIGN_UP)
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

  const { register } = useForm<EmailSchema>({
    mode: 'onBlur',
    defaultValues: {
      email: email || '',
    },
    values: { email: state.data.user?.email ?? '' },
    resolver: zodResolver(getEmailSchema(t)),
  })

  return (
    <div className='space-y-6 text-secondary'>
      <h2 className='mb-2 text-3xl font-semibold'>
        {t('enter_your_email_to_continue')}
      </h2>
      <p>{t('log_in_to_national_geographic')}</p>

      <Form className='space-y-6 py-2' action={formAction}>
        <Input
          {...register('email')}
          type='email'
          name='email'
          placeholder={t('email')}
          className='h-12 bg-gray-100'
        />
        {state.error?.message ? (
          <p className='text-destructive text-sm' role='alert'>
            {state.error.message}
          </p>
        ) : null}

        <Button
          type='submit'
          disabled={isPending}
          className='h-12 w-full bg-primary hover:bg-primary-foreground hover:text-foreground'
        >
          {t('continue')}
        </Button>
      </Form>
    </div>
  )
}

export default AuthPage
