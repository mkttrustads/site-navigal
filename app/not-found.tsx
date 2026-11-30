'use client'

import Button from '@/components/ui/Button'
import { useI18n } from '@/lib/i18n/I18nProvider'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-preto text-white">
      <div className="relative mx-auto w-full max-w-site px-6 pt-24">
        {/* Mesma entrada das capas (CSS puro, ver app/globals.css): sobe em sequência, 100 ms entre os blocos. */}
        <p className="enter-up eyebrow text-cobalto-claro">{t('notFound.eyebrow')}</p>
        <h1 className="enter-up hero-title mt-4 max-w-2xl [--enter-delay:100ms]">{t('notFound.title')}</h1>
        <p className="enter-up mt-5 max-w-xl text-lg text-white/75 [--enter-delay:200ms]">{t('notFound.body')}</p>
        <Button href="/" arrow className="enter-up mt-10 [--enter-delay:300ms]">
          {t('notFound.back')}
        </Button>
      </div>
    </section>
  )
}
