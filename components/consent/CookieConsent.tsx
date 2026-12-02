'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { useI18n } from '@/lib/i18n/I18nProvider'
import type { UiKey } from '@/lib/i18n/translate'
import { OPEN_PREFERENCES_EVENT } from '@/lib/consent/config'
import { initConsent, saveConsent, useConsent } from '@/lib/consent/store'
import { analyticsAvailable, disableAnalytics, enableAnalytics, trackPageView } from '@/lib/consent/analytics'
import { cn } from '@/lib/utils'

const btnBase =
  'inline-flex items-center justify-center rounded-card px-5 py-3 font-body text-base font-semibold transition-colors duration-200'
// Aceitar e Rejeitar têm o mesmo peso visual (sem "dark pattern"): mesmo tamanho, ambos com destaque.
const btnSolid = cn(btnBase, 'bg-cobalto text-white hover:bg-cobalto-escuro')
const btnOutline = cn(btnBase, 'border border-cobalto text-cobalto hover:bg-cobalto hover:text-white')
const btnGhost = cn(btnBase, 'text-marinho underline underline-offset-4 hover:text-cobalto')

/**
 * Consentimento de cookies: banner na primeira visita, central de preferências (aberta pelo banner ou pelo link
 * "Preferências de cookies" do rodapé) e controle do Google Analytics. Montado uma vez no layout.
 *
 * O Google Analytics só é carregado depois do "sim" do visitante, e é desligado (com apagamento dos cookies _ga)
 * se ele revogar. Sem `NEXT_PUBLIC_GA_MEASUREMENT_ID`, o banner continua funcionando e nada do Google é carregado.
 */
export default function CookieConsent() {
  const consent = useConsent()
  const pathname = usePathname()
  const [dialogOpen, setDialogOpen] = useState(false)
  // Banner reaberto pelo link "Preferências de cookies" do rodapé (quando já existe uma decisão salva).
  const [bannerReopened, setBannerReopened] = useState(false)

  useEffect(() => {
    initConsent()
  }, [])

  useEffect(() => {
    const open = () => setBannerReopened(true)
    window.addEventListener(OPEN_PREFERENCES_EVENT, open)
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, open)
  }, [])

  // Liga/desliga o GA conforme a decisão (inclusive decisões feitas em outra aba).
  useEffect(() => {
    if (consent.status !== 'decided') return
    if (consent.analytics) enableAnalytics()
    else disableAnalytics()
  }, [consent.status, consent.analytics])

  // Visualização de página: no carregamento (ou ao aceitar) e a cada troca de rota. O pequeno atraso deixa o
  // DocumentMeta atualizar o título antes do envio.
  useEffect(() => {
    if (consent.status !== 'decided' || !consent.analytics) return
    const timer = window.setTimeout(trackPageView, 150)
    return () => window.clearTimeout(timer)
  }, [consent.status, consent.analytics, pathname])

  const decide = useCallback((analytics: boolean) => {
    saveConsent(analytics)
    setDialogOpen(false)
    setBannerReopened(false)
  }, [])

  return (
    <>
      {(consent.status === 'pending' || (consent.status === 'decided' && bannerReopened)) && !dialogOpen && (
        <Banner
          onDecide={decide}
          onCustomize={() => setDialogOpen(true)}
          onClose={consent.status === 'decided' ? () => setBannerReopened(false) : undefined}
        />
      )}
      {dialogOpen && <PreferencesDialog initialAnalytics={consent.analytics} onDecide={decide} onClose={() => setDialogOpen(false)} />}
    </>
  )
}

function usePolicyHref() {
  const { locale } = useI18n()
  return `/documents/privacy-policy-${locale === 'pt' ? 'pt-br' : locale}.pdf`
}

function Banner({
  onDecide,
  onCustomize,
  onClose,
}: {
  onDecide: (analytics: boolean) => void
  onCustomize: () => void
  onClose?: () => void
}) {
  const { t } = useI18n()
  const policyHref = usePolicyHref()
  const titleId = useId()

  return (
    <section
      role="region"
      aria-labelledby={titleId}
      // z-[60]: acima do cabeçalho (z-50), do voltar ao topo e do botão de contato (z-40).
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-linha bg-white font-body shadow-[0_-12px_40px_-12px_rgba(13,13,13,0.25)]"
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={t('cookies.dialog.close')}
          title={t('cookies.dialog.close')}
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full text-suave transition-colors hover:bg-off-white hover:text-preto"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      )}
      <div className="mx-auto flex max-w-site flex-col gap-5 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:pt-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-3xl">
          <h2 id={titleId} className="text-lg font-semibold leading-snug text-preto" style={{ fontWeight: 600 }}>
            {t('cookies.banner.title')}
          </h2>
          <p className="mt-1.5 text-pretty text-sm leading-relaxed text-suave sm:text-base">
            {t('cookies.banner.body')}{' '}
            <a href={policyHref} target="_blank" rel="noopener noreferrer" className="text-cobalto underline underline-offset-4 hover:text-cobalto-escuro">
              {t('cookies.banner.policy')}
              <span className="sr-only"> ({t('footer.opensInNewTab')})</span>
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0 lg:flex-nowrap">
          <button type="button" onClick={onCustomize} className={btnGhost}>
            {t('cookies.customize')}
          </button>
          <button type="button" onClick={() => onDecide(false)} className={btnOutline}>
            {t('cookies.reject')}
          </button>
          <button type="button" onClick={() => onDecide(true)} className={btnSolid}>
            {t('cookies.accept')}
          </button>
        </div>
      </div>
    </section>
  )
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

type Item = { id: string; name: string; purpose: UiKey; duration: UiKey }

const NECESSARY_ITEMS: Item[] = [
  { id: 'consent', name: 'navigal-cookie-consent', purpose: 'cookies.item.consent', duration: 'cookies.duration.12m' },
  { id: 'locale', name: 'navigal-locale', purpose: 'cookies.item.locale', duration: 'cookies.duration.until' },
]
const ANALYTICS_ITEMS: Item[] = [
  { id: 'ga', name: '_ga', purpose: 'cookies.item.ga', duration: 'cookies.duration.2y' },
  { id: 'ga-id', name: '_ga_*', purpose: 'cookies.item.gaId', duration: 'cookies.duration.2y' },
]

function PreferencesDialog({
  initialAnalytics,
  onDecide,
  onClose,
}: {
  initialAnalytics: boolean
  onDecide: (analytics: boolean) => void
  onClose: () => void
}) {
  const { t } = useI18n()
  const policyHref = usePolicyHref()
  const [analytics, setAnalytics] = useState(initialAnalytics)
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const descId = useId()

  // Foco: entra no diálogo, prende o Tab dentro dele, fecha com Esc e devolve o foco a quem abriu.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const panel = panelRef.current
    panel?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      if (previous && document.contains(previous)) previous.focus({ preventScroll: true })
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-preto/60 p-0 font-body sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className="flex max-h-[100dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl outline-none sm:max-h-[min(90dvh,48rem)] sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-linha px-6 py-5">
          <div>
            <h2 id={titleId} className="text-2xl leading-tight text-preto">
              {t('cookies.dialog.title')}
            </h2>
            <p id={descId} className="mt-2 text-pretty text-base leading-relaxed text-suave">
              {t('cookies.dialog.intro')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('cookies.dialog.close')}
            title={t('cookies.dialog.close')}
            className="-mr-3 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-suave transition-colors hover:bg-off-white hover:text-preto"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto px-6 py-5">
          <Category
            title={t('cookies.necessary.title')}
            description={t('cookies.necessary.description')}
            control={<span className="text-sm font-semibold text-cobalto">{t('cookies.necessary.always')}</span>}
            items={NECESSARY_ITEMS}
          />
          <Category
            title={t('cookies.analytics.title')}
            description={t('cookies.analytics.description')}
            note={analyticsAvailable ? undefined : t('cookies.analytics.unavailable')}
            control={
              <Switch
                checked={analytics}
                onChange={setAnalytics}
                disabled={!analyticsAvailable}
                label={t('cookies.analytics.title')}
              />
            }
            items={ANALYTICS_ITEMS}
          />
          <p className="text-sm leading-relaxed text-suave">{t('cookies.ads.note')}</p>
          <p className="text-sm leading-relaxed text-suave">
            <a href={policyHref} target="_blank" rel="noopener noreferrer" className="text-cobalto underline underline-offset-4 hover:text-cobalto-escuro">
              {t('cookies.banner.policy')}
              <span className="sr-only"> ({t('footer.opensInNewTab')})</span>
            </a>
            {' · '}
            <a href="mailto:dpo@trust.group" className="text-cobalto underline underline-offset-4 hover:text-cobalto-escuro">
              dpo@trust.group
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-linha bg-off-white px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:justify-end">
          <button type="button" onClick={() => onDecide(false)} className={btnOutline}>
            {t('cookies.dialog.rejectAll')}
          </button>
          <button type="button" onClick={() => onDecide(analyticsAvailable)} className={btnOutline}>
            {t('cookies.dialog.acceptAll')}
          </button>
          <button type="button" onClick={() => onDecide(analytics)} className={btnSolid}>
            {t('cookies.dialog.save')}
          </button>
        </div>
      </div>
    </div>
  )
}

function Category({
  title,
  description,
  note,
  control,
  items,
}: {
  title: string
  description: string
  note?: string
  control: React.ReactNode
  items: Item[]
}) {
  const { t } = useI18n()
  return (
    <div className="rounded-card border border-linha p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold leading-snug text-preto" style={{ fontWeight: 600 }}>
            {title}
          </h3>
          <p className="mt-1 text-pretty text-sm leading-relaxed text-suave">{description}</p>
          {note && <p className="mt-1 text-sm font-semibold text-suave">{note}</p>}
        </div>
        <div className="shrink-0 pt-0.5">{control}</div>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead>
            <tr className="border-b border-linha text-suave">
              <th scope="col" className="py-1.5 pr-3 font-semibold">{t('cookies.table.name')}</th>
              <th scope="col" className="py-1.5 pr-3 font-semibold">{t('cookies.table.purpose')}</th>
              <th scope="col" className="py-1.5 font-semibold">{t('cookies.table.duration')}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-linha/60 last:border-0 align-top">
                <td className="py-1.5 pr-3 font-mono text-xs text-preto">{item.name}</td>
                <td className="py-1.5 pr-3 text-suave">{t(item.purpose)}</td>
                <td className="py-1.5 text-suave">{t(item.duration)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Switch({ checked, onChange, disabled, label }: { checked: boolean; onChange: (value: boolean) => void; disabled?: boolean; label: string }) {
  const on = checked && !disabled
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        on ? 'bg-cobalto' : 'bg-suave/50'
      )}
    >
      <span
        aria-hidden="true"
        className={cn('inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 motion-reduce:transition-none', on ? 'translate-x-6' : 'translate-x-1')}
      />
    </button>
  )
}
