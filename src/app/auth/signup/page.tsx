'use client'

import { Button, Input } from '@/components/ui'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useTranslations } from 'next-intl'
import { useActionState, useState, useTransition } from 'react'
import { initialState } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  getRegistrationSchema,
  type RegistrationSchema,
} from '@/lib/schemas/auth-schemas'
import { AuthError, type AuthResponse } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import { toast } from 'sonner'
import { signUp } from '@/app/actions/auth'
import { useAtomValue } from 'jotai'
import { emailAtom } from '@/atoms/email-atom'
import Link from 'next/link'

const SignUp = () => {
  const tH = useTranslations('header')
  const t = useTranslations('notifications')
  const email = useAtomValue(emailAtom)
  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)
  const [isPending, startTransition] = useTransition()

  const [, formAction] = useActionState<AuthResponse, FormData>(
    async (prevState: AuthResponse, formData: FormData) => {
      try {
        const result: AuthResponse = await signUp(formData)

        if (result.data.user) {
          toast.success(t('successfully_signed_up'))
          router.push(DEFAULT_LAYOUT_PATHS.HOME)
          localStorage.removeItem('authEmail')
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

  const { register, handleSubmit, formState } = useForm<
    Omit<RegistrationSchema, 'email'>
  >({
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      password: '',
    },
    // email comes from the previous step and is validated on the server
    resolver: zodResolver(getRegistrationSchema(tH).omit({ email: true })),
  })

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData()
    formData.append('email', email ?? '')
    formData.append('first_name', data.firstName)
    formData.append('last_name', data.lastName)
    formData.append('username', data.username)
    formData.append('password', data.password)

    startTransition(() => {
      formAction(formData)
    })
  })

  return (
    <>
      <div className='mb-8 text-secondary'>
        <h2 className='mb-2 text-2xl font-semibold'>
          {tH('create_account_title')}
        </h2>
        <p>
          {tH('create_account_description')} <br />
          {tH('create_your_account_using')}{' '}
          <span className='font-semibold'>{email}</span>{' '}
          <Link
            href={`/${DEFAULT_LAYOUT_PATHS.AUTH}`}
            className='text-blue-600 hover:underline'
          >
            {tH('edit')}
          </Link>
        </p>
      </div>

      <form className='space-y-6' onSubmit={onSubmit}>
        <Input
          {...register('firstName')}
          placeholder={tH('placeholder_first_name')}
          className='h-12 bg-gray-100'
          name='firstName'
        />

        {formState.errors.firstName && (
          <p className='text-destructive text-sm'>
            {formState.errors.firstName.message}
          </p>
        )}

        <Input
          {...register('lastName')}
          name='lastName'
          placeholder={tH('placeholder_last_name')}
          className='h-12 bg-gray-100'
        />

        {formState.errors.lastName && (
          <p className='text-destructive text-sm'>
            {formState.errors.lastName.message}
          </p>
        )}

        <Input
          {...register('username')}
          name='username'
          placeholder={tH('placeholder_username')}
          className='h-12 bg-gray-100'
        />

        {formState.errors.username && (
          <p className='text-destructive text-sm'>
            {formState.errors.username.message}
          </p>
        )}

        <div className='relative'>
          <Input
            {...register('password')}
            name='password'
            placeholder={tH('placeholder_password')}
            className='h-12 bg-gray-100 pr-10'
            type={showPassword ? 'text' : 'password'}
          />
          <button
            type='button'
            onClick={() => setShowPassword(!showPassword)}
            className='absolute right-3 top-1/2 -translate-y-1/2'
          >
            {showPassword ? (
              <EyeOffIcon className='h-5 w-5 ' />
            ) : (
              <EyeIcon className='h-5 w-5 ' />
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
          {tH('agree_and_continue')}
        </Button>
      </form>
    </>
  )
}

export default SignUp
