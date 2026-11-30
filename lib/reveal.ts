import { PENDING_ATTR } from '@/lib/i18n/config'
import { REVEAL_DELAY_ATTR, REVEAL_DONE_ATTR, REVEAL_READY_ATTR } from '@/lib/reveal-config'

/**
 * Motor do scroll reveal: revela cada elemento `[data-reveal]` UMA vez, quando ele entra na tela.
 * Só cliente (chamado pelo ref de `components/ui/Reveal.tsx`). Todo o visual (opacity/transform, duração,
 * curva, deslocamento) vive em CSS (bloco "Motion" de app/globals.css); aqui só se decide QUANDO e COM QUE ATRASO.
 *
 * - Um par de IntersectionObservers para a página inteira (não um por elemento).
 * - Escalonamento por LOTE: elementos que entram na tela juntos (a mesma linha de cards, título + subtítulo)
 *   ganham atrasos crescentes na ordem do DOM. Quem entra sozinho não espera ninguém. Por isso um card lá embaixo
 *   numa grade empilhada (mobile) não "gasta" o stagger antes de ser visto.
 * - Quem já ficou PARA CIMA da tela (salto de rolagem: tecla End, âncora, rolagem restaurada ao recarregar) é revelado
 *   na hora, sem escalonamento, para não sobrar buraco em branco quando o visitante rolar de volta.
 * - Rede de segurança: elementos que ficam só espiando pela borda inferior (fim da página, onde não dá para rolar
 *   mais) são revelados depois de `SAFETY_MS`, para nada ficar invisível.
 * - Se o elemento tem imagens ainda carregando, espera por elas (até `IMAGE_WAIT_MS`) para a imagem não surgir
 *   "estourada" no meio do fade.
 * - Troca de idioma salvo: enquanto a página está escondida (`data-i18n-pending`), a revelação espera, para a
 *   animação ser vista e não consumida às cegas.
 * - Teclado: foco dentro de um elemento ainda escondido o revela na hora (ninguém deve focar um link invisível).
 */

/** Intervalo entre elementos sequenciais (ms). Referência do design: 80–120 ms. */
const STEP_MS = 90
/** Teto de passos de escalonamento (6 × 90 ms = 540 ms): lotes grandes (salto de rolagem) não demoram a aparecer. */
const MAX_STEPS = 6
/** O gatilho fica 10% acima da base da tela: o elemento já está um pouco dentro dela quando começa a animar. */
const TRIGGER_MARGIN = '0px 0px -10% 0px'
/** Quanto um elemento pode ficar espiando pela borda inferior até ser revelado mesmo assim (ms). */
const SAFETY_MS = 700
/** Se o elemento está INTEIRO na tela mas ainda na faixa de baixo (barra de copyright no fim da página), basta isto (ms). */
const FULLY_VISIBLE_MS = 150
/** Espera máxima por imagens ainda carregando dentro do elemento (ms). */
const IMAGE_WAIT_MS = 1200

type Listener = (delayMs: number) => void

const listeners = new WeakMap<Element, Set<Listener>>()
const scheduled = new WeakSet<Element>()
const safetyTimers = new Map<Element, number>()

let main: IntersectionObserver | null = null
let safety: IntersectionObserver | null = null
let skipped: IntersectionObserver | null = null

const noop = () => {}

function isDone(el: Element) {
  return el.hasAttribute(REVEAL_DONE_ATTR)
}

function observers() {
  if (!main || !safety || !skipped) {
    main = new IntersectionObserver(onMainIntersect, { rootMargin: TRIGGER_MARGIN })
    // Sem margem: qualquer pixel visível conta. Só arma o cronômetro de segurança. O limiar 1 distingue "espiando"
    // (SAFETY_MS) de "inteiro na tela" (FULLY_VISIBLE_MS).
    safety = new IntersectionObserver(onSafetyIntersect, { threshold: [0, 1] })
    // Região = tudo que está acima da base da tela (margem superior enorme, como em NetworkStory). Um IntersectionObserver
    // só avisa quando o estado muda: num salto de rolagem o elemento vai de "abaixo" para "acima" sem nunca cruzar a
    // tela, e só esta região (false → true) denuncia isso.
    skipped = new IntersectionObserver(onSkippedIntersect, { rootMargin: '100000px 0px 0px 0px' })
    document.addEventListener('focusin', onFocusIn)
  }
  return { main, safety, skipped }
}

function onFocusIn(event: FocusEvent) {
  const host = (event.target as Element | null)?.closest<HTMLElement>(`[data-reveal]:not([${REVEAL_DONE_ATTR}])`)
  if (host) reveal(host, 0)
}

/** Espera o idioma salvo ser aplicado (a página fica `visibility: hidden` até lá). */
function whenLocaleReady(run: () => void) {
  const root = document.documentElement
  if (!root.hasAttribute(PENDING_ATTR)) return run()
  const watcher = new MutationObserver(() => {
    if (root.hasAttribute(PENDING_ATTR)) return
    watcher.disconnect()
    run()
  })
  watcher.observe(root, { attributes: true, attributeFilter: [PENDING_ATTR] })
}

function onMainIntersect(entries: IntersectionObserverEntry[]) {
  whenLocaleReady(() => {
    const batch = entries
      .filter((entry) => entry.isIntersecting)
      .map((entry) => entry.target as HTMLElement)
      // Ordem do DOM: título → subtítulo → cards, e cards da esquerda para a direita.
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    batch.forEach((el, index) => reveal(el, index))
  })
}

/**
 * Elemento inteiro acima da tela que NUNCA esteve na tela (o visitante saltou por cima dele, ou recarregou rolado):
 * revela sem escalonar, a animação roda fora da vista. Quem estava na tela e saiu pelo topo é tratado em `onSafetyIntersect`.
 */
function onSkippedIntersect(entries: IntersectionObserverEntry[]) {
  whenLocaleReady(() => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.boundingClientRect.bottom <= 0) reveal(entry.target as HTMLElement, 0)
    }
  })
}

function onSafetyIntersect(entries: IntersectionObserverEntry[]) {
  for (const entry of entries) {
    const el = entry.target as HTMLElement
    const timer = safetyTimers.get(el)
    if (entry.isIntersecting) {
      // Reinicia com a espera que cabe ao estado atual (mais curta se o elemento acabou de ficar inteiro na tela).
      if (timer !== undefined) window.clearTimeout(timer)
      const wait = entry.intersectionRatio >= 1 ? FULLY_VISIBLE_MS : SAFETY_MS
      safetyTimers.set(
        el,
        window.setTimeout(() => whenLocaleReady(() => reveal(el, 0)), wait)
      )
    } else {
      if (timer !== undefined) {
        window.clearTimeout(timer)
        safetyTimers.delete(el)
      }
      // Saiu da tela PELO TOPO sem ter sido revelado (estava na zona de espera dos 10% de baixo e o visitante
      // saltou adiante): revela agora. O observer de "saltados" não cobre este caso (o estado dele não muda).
      if (entry.boundingClientRect.bottom <= 0) whenLocaleReady(() => reveal(el, 0))
    }
  }
}

function stop(el: Element) {
  main?.unobserve(el)
  safety?.unobserve(el)
  skipped?.unobserve(el)
  const timer = safetyTimers.get(el)
  if (timer !== undefined) {
    window.clearTimeout(timer)
    safetyTimers.delete(el)
  }
}

/** Promessa das imagens ainda carregando dentro do elemento (ou `null` se não há nenhuma). */
function pendingImages(el: HTMLElement): Promise<void> | null {
  const loading = Array.from(el.querySelectorAll('img')).filter((img) => !img.complete)
  if (loading.length === 0) return null
  return new Promise((resolve) => {
    let left = loading.length
    const settle = () => {
      if (--left === 0) resolve()
    }
    loading.forEach((img) => {
      img.addEventListener('load', settle, { once: true })
      img.addEventListener('error', settle, { once: true })
    })
    window.setTimeout(resolve, IMAGE_WAIT_MS)
  })
}

function markRevealed(el: HTMLElement, delayMs: number) {
  if (isDone(el)) return
  // O atraso vai antes do atributo: os dois chegam juntos ao mesmo recálculo de estilo (sem piscar).
  el.style.setProperty('--reveal-delay', `${delayMs}ms`)
  el.setAttribute(REVEAL_DONE_ATTR, '')
  listeners.get(el)?.forEach((listener) => listener(delayMs))
}

function reveal(el: HTMLElement, order: number) {
  if (isDone(el) || scheduled.has(el) || !el.isConnected) return
  scheduled.add(el)
  stop(el)
  const extra = Number(el.getAttribute(REVEAL_DELAY_ATTR)) || 0
  const delayMs = extra + Math.min(order, MAX_STEPS) * STEP_MS
  const images = pendingImages(el)
  if (images) images.then(() => markRevealed(el, delayMs))
  else markRevealed(el, delayMs)
}

/**
 * Passa a observar `el`. Devolve a função que para de observar (use como cleanup do ref).
 * Sem IntersectionObserver (navegador muito antigo), revela na hora, sem animar.
 */
export function observeReveal(el: HTMLElement): () => void {
  // Avisa o watchdog do <html> de que o motor subiu (ver `revealBootScript`).
  document.documentElement.setAttribute(REVEAL_READY_ATTR, '')
  if (isDone(el)) return noop
  if (typeof IntersectionObserver === 'undefined') {
    markRevealed(el, 0)
    return noop
  }
  const o = observers()
  o.main.observe(el)
  o.safety.observe(el)
  o.skipped.observe(el)
  return () => stop(el)
}

/**
 * Executa `listener(atrasoMs)` no instante em que `el` é revelado (ou já, se foi). Usado para sincronizar efeitos
 * com a entrada do elemento, como a contagem dos big numbers. Devolve a função que cancela.
 */
export function onReveal(el: HTMLElement, listener: Listener): () => void {
  if (isDone(el)) {
    listener(0)
    return noop
  }
  const set = listeners.get(el) ?? new Set<Listener>()
  set.add(listener)
  listeners.set(el, set)
  return () => {
    set.delete(listener)
  }
}
