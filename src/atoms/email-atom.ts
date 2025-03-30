import { atomWithStorage } from 'jotai/utils'

export const emailAtom = atomWithStorage<string | null>('authEmail', null)
