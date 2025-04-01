'use client'

import { signIn } from '@/app/actions/auth'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import { emailAtom } from '@/atoms/email-atom'
import { Button, Input } from '@/components/ui'
import { getLoginSchema, type LoginSchema } from '@/lib/schemas/auth-schemas'
import { initialState } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthError, type AuthResponse } from '@supabase/supabase-js'
import { useAtomValue } from 'jotai'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useActionState, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

const SignIn = () => {
  const { t } = useTranslation('header')
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isPending, startTransition] = useTransition()

  const email = useAtomValue(emailAtom)

  const [, formAction] = useActionState<AuthResponse, FormData>(
    async (prevState: AuthResponse, formData: FormData) => {
      try {
        const result: AuthResponse = await signIn(formData)

        if (result.data.user) {
          toast.success(t('successfully_logged_in', { ns: 'notifications' }))
          router.push(DEFAULT_LAYOUT_PATHS.HOME)
          localStorage.removeItem('authEmail')
          console.log(result)
        } else {
          toast.error(result.error?.message)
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

  const { register, handleSubmit, formState } = useForm<LoginSchema>({
    mode: 'onBlur',
    defaultValues: { password: '', email: email ?? '' },
    resolver: zodResolver(getLoginSchema(t)),
  })

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData()
    formData.append('email', email ?? '')
    formData.append('password', data.password)

    startTransition(() => {
      formAction(formData)
    })
  })

  return (
    <>
      <div className='mb-8 text-secondary'>
        <h2 className='mb-2 text-2xl font-semibold'>
          {t('good_news_my_disney_account')}
        </h2>
        <p>
          {t('log_in_with_my_disney')} <br />
          <span className='font-semibold'>{email}</span>{' '}
          <Link
            href={`/${DEFAULT_LAYOUT_PATHS.AUTH}`}
            className='text-blue-600 hover:underline'
          >
            {t('edit')}
          </Link>
        </p>
      </div>

      <form className='space-y-6' onSubmit={onSubmit}>
        <div className='relative'>
          <Input
            {...register('password')}
            name='password'
            placeholder={t('placeholder_password')}
            className='h-12 bg-gray-100 pr-10'
            type={showPassword ? 'text' : 'password'}
          />
          <button
            type='button'
            onClick={() => setShowPassword(!showPassword)}
            className='absolute right-3 top-1/2 -translate-y-1/2'
          >
            {showPassword ? (
              <EyeOffIcon className='h-5 w-5' />
            ) : (
              <EyeIcon className='h-5 w-5' />
            )}
          </button>
        </div>

        {formState.errors.password && (
          <p className='text-destructive text-sm'>
            {formState.errors.password.message}
          </p>
        )}
        <Button
          type='submit'
          className='h-12 w-full bg-primary text-base font-semibold hover:bg-primary-foreground hover:text-foreground'
          disabled={formState.isSubmitting || isPending}
        >
          {t('agree_and_continue')}
        </Button>
      </form>
    </>
  )
}

export default SignIn
