'use client'

import { useCallback, type ComponentPropsWithoutRef, type ElementType } from 'react'
import { observeReveal } from '@/lib/reveal'

type RevealOwnProps = {
  /**
   * `up` (padrão): fade-in com deslocamento vertical de baixo para cima.
   * `fade`: só opacidade. Use em imagens "sangradas" (coladas na borda da seção), onde o deslocamento
   * abriria uma fresta, e em blocos que não devem se mover.
   */
  variant?: 'up' | 'fade'
  /** Atraso extra em ms, somado ao escalonamento automático (use raramente, para coreografias pontuais). */
  delay?: number
}

type RevealProps<T extends ElementType> = RevealOwnProps & { as?: T } & Omit<ComponentPropsWithoutRef<T>, keyof RevealOwnProps | 'as'>

/**
 * Elemento que aparece suavemente (opacity + transform) quando entra na área visível, uma única vez.
 * É a única primitiva de animação de entrada do site: títulos, textos, imagens, cards, botões, logos, rodapé.
 *
 * - Renderiza o próprio elemento (`as`, padrão `div`): a classe, o layout e a semântica são os de sempre.
 *   `<Reveal as="h2" className="...">` no lugar de `<h2 className="...">`.
 * - Cards em grade: use um `div` comum como contêiner e `<Reveal key={item.id}>` em cada card. Cards que entram na
 *   tela juntos aparecem em sequência (escalonamento por lote, ver lib/reveal.ts).
 * - Use sempre uma `key` ESTÁVEL em listas (o `id` do item, nunca texto traduzido nem índice): a troca de idioma
 *   atualiza o texto no lugar, sem remontar nem reanimar. O `check:i18n` acusa key por índice.
 * - O estado "escondido" é CSS e só existe com o motor de pé (classe `reveal-js` no <html>, ver app/globals.css):
 *   sem JavaScript, ou se o JavaScript falhar, o conteúdo aparece normalmente. Com `prefers-reduced-motion`
 *   nada é escondido nem animado.
 * - Não ponha `transform`/`opacity`/`transition` próprios no mesmo elemento (um hover com `translate`, por
 *   exemplo): ponha-os num filho. Cor, fundo e borda com `transition-colors` continuam funcionando.
 * - A animação nunca altera o layout: só opacity e transform.
 */
export function Reveal<T extends ElementType = 'div'>({ as, variant = 'up', delay, ...rest }: RevealProps<T>) {
  const Tag: ElementType = as ?? 'div'
  // Ref estável: o React só reexecuta o ref (e o cleanup) se o elemento for remontado.
  const ref = useCallback((el: HTMLElement | null) => (el ? observeReveal(el) : undefined), [])
  return <Tag ref={ref} data-reveal={variant} data-reveal-delay={delay} {...rest} />
}
