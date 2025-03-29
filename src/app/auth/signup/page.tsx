'use client'

import { Button, Input } from '@/components/ui'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useActionState, useState } from 'react'
import { initialState } from '@/lib/utils'
import Form from 'next/form'
import { AuthError, type AuthResponse } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import { toast } from 'sonner'
import { signUp } from '@/app/actions/auth'

const SignUp = () => {
  const { t } = useTranslation(['header', 'notifications'])

  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)
  const [state, formAction, isPending] = useActionState<AuthResponse, FormData>(
    async (prevState: AuthResponse, formData: FormData) => {
      try {
        const result: AuthResponse = await signUp(formData)

        if (result.data.user) {
          toast.success(t('successfully_signed_up'))
          router.push(DEFAULT_LAYOUT_PATHS.HOME)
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

  const { register } = useForm({
    values: state.data.user?.user_metadata,
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      userName: '',
      password: '',
    },
  })

  return (
    <>
      <div className='mb-8 text-secondary'>
        <h2 className='mb-2 text-2xl font-semibold'>
          {t('create_account_title')}
        </h2>
      </div>

      <Form action={formAction} className='space-y-6'>
        <Input
          {...register('firstName')}
          placeholder={t('placeholder_first_name')}
          className='h-12 bg-gray-100'
          name='firstName'
        />

        <Input
          {...register('lastName')}
          name='lastName'
          placeholder={t('placeholder_last_name')}
          className='h-12 bg-gray-100'
        />

        <Input
          {...register('userName')}
          name='userName'
          placeholder={t('placeholder_username')}
          className='h-12 bg-gray-100'
        />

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
              <EyeOffIcon className='h-5 w-5 ' />
            ) : (
              <EyeIcon className='h-5 w-5 ' />
            )}
          </button>
        </div>

        <Button
          type='submit'
          className='h-12 w-full bg-primary text-base font-semibold hover:bg-primary-foreground hover:text-foreground'
          disabled={isPending}
        >
          {t('agree_and_continue')}
        </Button>
      </Form>
    </>
  )
}

export default SignUp
