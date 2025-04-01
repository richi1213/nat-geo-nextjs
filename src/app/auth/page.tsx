'use client'

import { checkIfUserExists } from '@/app/actions/auth'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import { Button, Input } from '@/components/ui'
import { AuthError, type AuthResponse } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { useActionState, useTransition } from 'react'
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
  const [isPending, startTransition] = useTransition()

  const [state, formAction] = useActionState<AuthResponse, FormData>(
    async (prevState: AuthResponse, formData: FormData) => {
      try {
        const result = await checkIfUserExists(formData)

        if (result.data.user) {
          router.push(DEFAULT_LAYOUT_PATHS.SIGN_IN)
        } else if (!result.data.user) {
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

  const { register, handleSubmit, formState } = useForm<EmailSchema>({
    mode: 'onBlur',
    defaultValues: {
      email: email || '',
    },
    resolver: zodResolver(getEmailSchema(t)),
  })

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData()
    formData.append('email', data.email)
    setEmail(data.email)

    startTransition(() => {
      formAction(formData)
    })
  })

  return (
    <div className='space-y-6 text-secondary'>
      <h2 className='mb-2 text-3xl font-semibold'>
        {t('enter_your_email_to_continue')}
      </h2>
      <p>{t('log_in_to_national_geographic')}</p>
      <form className='space-y-6 py-2' onSubmit={onSubmit}>
        <Input
          {...register('email')}
          type='email'
          name='email'
          placeholder={t('email')}
          className='h-12 bg-gray-100'
        />
        {formState.errors.email ? (
          <p className='text-destructive text-sm' role='alert'>
            {formState.errors.email.message}
          </p>
        ) : null}
        {state.error?.message ? (
          <p className='text-destructive text-sm' role='alert'>
            {state.error.message}
          </p>
        ) : null}
        <Button
          type='submit'
          disabled={formState.isSubmitting || isPending}
          className='h-12 w-full bg-primary hover:bg-primary-foreground hover:text-foreground'
        >
          {t('continue')}
        </Button>
      </form>
    </div>
  )
}

export default AuthPage
