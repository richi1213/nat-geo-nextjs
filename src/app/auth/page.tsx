'use client'

import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Input,
} from '@/components/ui'
import { EmailSchema, getEmailSchema } from '@/lib/schemas/auth-schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

const AuthPage = () => {
  const { t } = useTranslation('header')

  const form = useForm<EmailSchema>({
    resolver: zodResolver(getEmailSchema(t)),
  })

  return (
    <div className="mx-auto max-w-[440px] p-6">
      <div className="space-y-6 text-secondary">
        <h2 className="mb-2 text-3xl font-semibold">
          {t('enter_your_email_to_continue')}
        </h2>
        <p className="">{t('log_in_to_national_geographic')}</p>
        <Form {...form}>
          <form className="space-y-6 py-2">
            <FormField
              control={form.control}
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
