'use client'

import { useSyncExternalStore } from 'react'
import { CONSENT_MAX_AGE_MS, CONSENT_STORAGE_KEY, CONSENT_VERSION, type ConsentRecord } from './config'

/**
 * Estado do consentimento. `unknown`: ainda no servidor/antes da hidratação (não mostra nada, evita
 * divergência de HTML); `pending`: sem decisão válida (mostra o banner); `decided`: há registro válido.
 */
export type ConsentState = {
  status: 'unknown' | 'pending' | 'decided'
  analytics: boolean
}

const SERVER_STATE: ConsentState = { status: 'unknown', analytics: false }
let state: ConsentState = SERVER_STATE
const listeners = new Set<() => void>()

function emit(next: ConsentState) {
  state = next
  listeners.forEach((listener) => listener())
}

function read(): ConsentState {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return { status: 'pending', analytics: false }
    const record = JSON.parse(raw) as Partial<ConsentRecord>
    const fresh = typeof record.ts === 'number' && Date.now() - record.ts < CONSENT_MAX_AGE_MS
    if (record.v !== CONSENT_VERSION || typeof record.analytics !== 'boolean' || !fresh) {
      return { status: 'pending', analytics: false }
    }
    return { status: 'decided', analytics: record.analytics }
  } catch {
    // localStorage bloqueado ou registro corrompido: trata como sem decisão (nada é rastreado).
    return { status: 'pending', analytics: false }
  }
}

/** Lê o registro salvo. Chamado uma vez, na montagem do componente. */
export function initConsent() {
  emit(read())
}

/** Salva a decisão do visitante e avisa quem escuta. Se não der para salvar, vale só nesta visita. */
export function saveConsent(analytics: boolean) {
  const record: ConsentRecord = { v: CONSENT_VERSION, analytics, ts: Date.now() }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record))
  } catch {
    // Sem persistência: o banner volta na próxima visita.
  }
  emit({ status: 'decided', analytics })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  function onStorage(event: StorageEvent) {
    if (event.key === CONSENT_STORAGE_KEY) emit(read()) // outra aba mudou a decisão
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribe, () => state, () => SERVER_STATE)
}
