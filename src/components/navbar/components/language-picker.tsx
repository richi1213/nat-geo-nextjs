'use client'

import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui'
import { Globe } from 'lucide-react'
import { type Language } from '../types'
import { useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'

const languages = {
  en: { name: 'English', flag: '🇬🇧' },
  ka: { name: 'ქართული', flag: '🇬🇪' },
} as const

export const LanguagePicker: React.FC = () => {
  const locale = useLocale()
  const router = useRouter()

  const [isPending, startTransition] = useTransition()

  const changeLanguage = (lang: Language) => () => {
    startTransition(() => {
      document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000; SameSite=Lax`
      router.refresh()
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          disabled={isPending}
          className='gap-0 space-x-2 rounded-none px-0 text-primary-foreground hover:bg-foreground hover:text-chart-5 focus:outline-none focus:ring-0 focus-visible:ring-0'
        >
          <Globe className='size-5' />
          <span className='font-bold uppercase'>{locale}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-56 rounded-none border-2 border-none bg-background p-0'>
        {(Object.keys(languages) as Language[]).map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={changeLanguage(lang)}
            disabled={isPending || lang === locale}
            className='flex items-center space-x-2 rounded-none text-foreground transition-all duration-300 hover:bg-accent hover:text-primary-foreground'
          >
            <span className='text-2xl'>{languages[lang].flag}</span>
            <span className='font-semibold'>{languages[lang].name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
