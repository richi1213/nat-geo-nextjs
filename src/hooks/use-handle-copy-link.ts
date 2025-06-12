import { toast } from 'sonner'
import { useTranslations } from 'next-intl'

export const useHandleCopyLink = () => {
  const t = useTranslations('notifications')

  return () => {
    const currentUrl = window.location.href

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        toast.success(t('copySuccess'), {
          description: t('copySuccessDescription'),
        })
      })
      .catch(() => {
        toast.error(t('copyError'))
      })
  }
}
