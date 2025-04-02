import { type Language } from '@/components/navbar/types'
import { Languages } from '@/utils/enums'
import { atomWithStorage } from 'jotai/utils'

export const languageAtom = atomWithStorage<Language>('language', Languages.EN)
