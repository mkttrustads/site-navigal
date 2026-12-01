// Configuração única do consentimento de cookies (banner, central de preferências e Google Analytics).
//
// Base: Política de Privacidade (seção 3): "Nós também utilizamos Google Analytics, sem publicidade
// personalizada e com banner de consentimento", e o visitante pode "conceder ou não" permissão por categoria.
// O site NÃO usa cookies de publicidade: por isso só há duas categorias com efeito real (necessários e
// desempenho/analytics). Não existe toggle que não controle nada.

/** ID de medição do GA4 (ex.: G-XXXXXXXXXX), definido na Vercel. Sem ele, nada do Google é carregado. */
export const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '').trim()

/** Aceita só o formato do GA4: o valor vai para uma URL e para um nome de cookie. */
export const GA_ID_VALID = /^G-[A-Z0-9]{6,12}$/.test(GA_MEASUREMENT_ID)

/** Chave do registro de consentimento no `localStorage` (mesmo padrão do idioma). */
export const CONSENT_STORAGE_KEY = 'navigal-cookie-consent'

/** Mude ao alterar as categorias ou finalidades: força o banner a pedir o consentimento de novo. */
export const CONSENT_VERSION = 1

/** Validade do consentimento: depois disso o banner volta (boa prática, 12 meses). */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

/** Evento disparado no `window` para abrir a central de preferências (link do rodapé, outros botões). */
export const OPEN_PREFERENCES_EVENT = 'navigal:open-cookie-preferences'

export type ConsentRecord = {
  v: number
  /** Cookies de desempenho (Google Analytics). Necessários não dependem de consentimento. */
  analytics: boolean
  /** Epoch em ms de quando o visitante decidiu. */
  ts: number
}
