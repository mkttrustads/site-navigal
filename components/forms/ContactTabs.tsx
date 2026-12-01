'use client'

import { ArrowRight } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import MultiStepForm from '@/components/forms/MultiStepForm'
import type { FormType } from '@/content/forms'
import { useI18n } from '@/lib/i18n/I18nProvider'
import { cn } from '@/lib/utils'

/** Alterna entre os dois formulários; `?type=supplier` abre direto o de fornecedor. */
export default function ContactTabs() {
  const {
    t,
    content: { quoteCta },
  } = useI18n()
  const tabs: { type: FormType; label: string; intro: string }[] = [
    { type: 'quote', label: quoteCta.label, intro: t('contact.tab.quote.intro') },
    { type: 'supplier', label: t('contact.tab.supplier'), intro: t('contact.tab.supplier.intro') },
  ]
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const active: FormType = searchParams.get('type') === 'supplier' ? 'supplier' : 'quote'
  const current = tabs.find((tab) => tab.type === active)!

  return (
    <div>
      <div role="tablist" aria-label={t('contact.tabsLabel')} className="grid grid-cols-2 gap-1 rounded-card bg-off-white p-1">
        {tabs.map((tab) => (
          <button
            key={tab.type}
            type="button"
            role="tab"
            id={`tab-${tab.type}`}
            aria-selected={active === tab.type}
            aria-controls={`panel-${tab.type}`}
            onClick={() => router.replace(tab.type === 'quote' ? pathname : `${pathname}?type=${tab.type}`, { scroll: false })}
            className={cn(
              'flex items-center justify-center gap-2 rounded-[4px] px-4 py-3 text-sm font-semibold transition-colors sm:text-base',
              tab.type === 'quote'
                ? active === 'quote'
                  ? 'bg-cobalto font-bold text-white shadow-md ring-2 ring-cobalto/30'
                  : 'bg-cobalto/10 font-bold text-cobalto-escuro ring-1 ring-cobalto/40 hover:bg-cobalto hover:text-white'
                : active === 'supplier'
                  ? 'bg-preto text-white'
                  : 'text-preto/70 hover:text-preto'
            )}
          >
            {tab.label}
            {tab.type === 'quote' && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="mt-8">
        <p className="mb-8 text-lg leading-relaxed text-suave">{current.intro}</p>
        <MultiStepForm key={active} type={active} />
      </div>
    </div>
  )
}
