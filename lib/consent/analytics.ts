import { GA_ID_VALID, GA_MEASUREMENT_ID } from './config'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const SCRIPT_ID = 'ga4-script'

/** `true` quando há um ID de medição válido configurado (senão o Google Analytics nem é carregado). */
export const analyticsAvailable = GA_ID_VALID

function gtag(...args: unknown[]) {
  // O gtag.js exige o objeto `arguments` (não um array) no dataLayer.
  ;(window.dataLayer = window.dataLayer ?? []).push(arguments)
}

/**
 * Liga o Google Analytics 4. Só é chamado DEPOIS do consentimento: o script do Google não é nem baixado antes.
 * Modo de consentimento v2 começa tudo negado; só `analytics_storage` é concedido. Publicidade segue negada
 * e os recursos de publicidade ficam desligados, como diz a Política de Privacidade.
 */
export function enableAnalytics() {
  if (!analyticsAvailable) return
  ;(window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = false
  if (!window.gtag) {
    window.dataLayer = window.dataLayer ?? []
    window.gtag = gtag
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    })
    gtag('js', new Date())
    gtag('config', GA_MEASUREMENT_ID, {
      send_page_view: false, // as visualizações são enviadas por `trackPageView` (o site troca de rota sem recarregar)
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })
  }
  window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`
    document.head.appendChild(script)
  }
}

/** Revoga o consentimento: para de enviar dados e apaga os cookies do GA deste domínio. */
export function disableAnalytics() {
  if (!analyticsAvailable) return
  ;(window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = true
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
  deleteGaCookies()
}

function deleteGaCookies() {
  const host = window.location.hostname
  // O GA grava no domínio raiz (ex.: .exemplo.com); tenta o host e cada sufixo dele.
  const parts = host.split('.')
  const domains = new Set<string | undefined>([undefined, host])
  for (let i = 0; i < parts.length - 1; i++) domains.add(`.${parts.slice(i).join('.')}`)
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name.startsWith('_gat'))
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`
    }
  }
}

/** Envia uma visualização de página (só faz algo se o GA estiver ligado). */
export function trackPageView() {
  window.gtag?.('event', 'page_view', {
    page_title: document.title,
    page_location: window.location.href,
    page_path: window.location.pathname + window.location.search,
  })
}
