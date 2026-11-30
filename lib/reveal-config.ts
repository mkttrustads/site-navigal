// Constantes compartilhadas do sistema de animação de entrada (motor em lib/reveal.ts, estilos em
// app/globals.css, componente em components/ui/Reveal.tsx). Mesmo padrão de lib/i18n/config.ts:
// um módulo sem código de navegador, importável pelo layout (servidor) e pelo motor (cliente).

/** Classe no <html> que liga o estado "escondido" dos elementos `[data-reveal]` (ver globals.css). */
export const REVEAL_ACTIVE_CLASS = 'reveal-js'

/** Atributo no <html> que o motor define quando está de pé. Sem ele, o watchdog desliga o reveal. */
export const REVEAL_READY_ATTR = 'data-reveal-ready'

/** Atributo no elemento: já foi revelado (e não será animado de novo). */
export const REVEAL_DONE_ATTR = 'data-reveal-in'

/** Atributo no elemento: atraso extra, em ms, somado ao escalonamento automático. */
export const REVEAL_DELAY_ATTR = 'data-reveal-delay'

/** Tempo (ms) que o motor tem para subir antes de o conteúdo ser liberado sem animação. */
export const REVEAL_FAILSAFE_MS = 4000

/**
 * Script inline (roda antes da primeira pintura). Liga o estado "escondido" do scroll reveal e arma um
 * watchdog: se o JavaScript do site não subir (bundle bloqueado, erro de hidratação, rede lenta demais), a classe é
 * removida e todo o conteúdo aparece sem animação. Sem JavaScript o script nem roda: nada fica escondido.
 */
export const revealBootScript = `(function(){var d=document.documentElement;d.classList.add(${JSON.stringify(
  REVEAL_ACTIVE_CLASS
)});setTimeout(function(){if(!d.hasAttribute(${JSON.stringify(REVEAL_READY_ATTR)}))d.classList.remove(${JSON.stringify(
  REVEAL_ACTIVE_CLASS
)})},${REVEAL_FAILSAFE_MS})})()`
