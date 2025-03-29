import { DEFAULT_LAYOUT_PATHS } from '@/app/enums'
import { Card, CardContent, LinkButton } from '@/components/ui'
import { X } from 'lucide-react'
import React, { type PropsWithChildren } from 'react'

const AuthLayout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div
      className='z-[100] flex h-[100vh] w-full items-center justify-center bg-cover bg-center text-primary-foreground'
      style={{
        backgroundImage: "url('/images/natgeo-background.webp')",
      }}
    >
      <Card className='rounded-2xl bg-foreground text-background'>
        <CardContent>
          <div className='mx-auto max-w-[440px] p-6'>{children}</div>
        </CardContent>
      </Card>

      <LinkButton to={DEFAULT_LAYOUT_PATHS.HOME}>
        <X className='size-5' />
      </LinkButton>
    </div>
  )
}

export default AuthLayout
