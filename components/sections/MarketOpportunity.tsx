'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Section, { SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n/I18nProvider'
import { cn } from '@/lib/utils'

/**
 * "The opportunity in Brazil" (/suppliers): indicadores de mercado em cards com foto, frase de destaque,
 * segmentos atendidos e fontes. Textos e indicadores vêm de `content/market.ts` (+ traduções), com a convenção
 * numérica de cada idioma. Dados transcritos da apresentação comercial, sem validação externa.
 *
 * Desktop (≥1024px): 5 cards em grade. Abaixo disso: carrossel horizontal com scroll-snap (toque/arrastar
 * nativos) e setas. O Reveal fica na trilha inteira, não em cada card: cards fora da tela (à direita) não
 * ficariam escondidos esperando a entrada.
 */
export default function MarketOpportunity() {
  const {
    t,
    content: { marketCards, marketSegments },
  } = useI18n()

  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [update])

  const scrollByCard = (direction: 1 | -1) => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' })
  }

  const arrow =
    'flex h-11 w-11 items-center justify-center rounded-full border border-linha bg-white text-cobalto transition-colors hover:border-cobalto hover:bg-cobalto hover:text-white disabled:pointer-events-none disabled:opacity-35'

  return (
    <Section id="brazil-opportunity" className="border-t border-linha">
      <SectionHeading title={t('market.title')} intro={t('market.subtitle')} />

      <Reveal
        className="mt-12 sm:mt-14"
        role="group"
        aria-roledescription="carousel"
        aria-label={t('market.carousel.label')}
      >
        <div
          ref={track}
          onScroll={update}
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
        >
          {marketCards.map((card) => (
            <article
              key={card.id}
              className="group relative aspect-[4/5] shrink-0 basis-[72%] snap-start overflow-hidden rounded-card bg-marinho [container-type:inline-size] sm:basis-[42%] md:basis-[31%] lg:basis-auto"
            >
              <Image
                src={card.image}
                alt={card.imageAlt}
                fill
                sizes="(min-width: 1024px) 220px, (min-width: 768px) 31vw, (min-width: 640px) 42vw, 72vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              {/* Véu escuro só na base: garante o contraste do texto branco sobre qualquer foto. */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-[7cqw] text-white">
                {/* Corpo proporcional à largura do card (cqw): o maior indicador ("US$ 70.000 M+", ES) cabe sem estourar. */}
                <p className="stat-numeral text-[min(2.25rem,14cqw)] font-semibold leading-[1.05] tracking-tight">
                  {card.figure}
                  <sup className="ml-0.5 align-top text-[0.4em] font-medium leading-none">{card.note}</sup>
                </p>
                <p className="mt-2 text-pretty text-sm leading-snug text-white/90">{card.label}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex justify-end gap-2 lg:hidden">
          <button type="button" className={arrow} onClick={() => scrollByCard(-1)} disabled={edge.start} aria-label={t('market.carousel.prev')}>
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" className={arrow} onClick={() => scrollByCard(1)} disabled={edge.end} aria-label={t('market.carousel.next')}>
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </Reveal>

      <Reveal as="p" className="mt-12 text-pretty text-[clamp(1.25rem,2vw,1.625rem)] font-bold leading-snug sm:mt-14">
        {t('market.highlight')}
      </Reveal>

      <Reveal as="hr" className="mt-10 border-0 border-t border-linha" />

      <div className="mt-8">
        <Reveal as="p" className="text-base font-semibold">
          {t('market.segments.label')}
        </Reveal>
        <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 max-sm:gap-x-6">
          {marketSegments.map((segment) => (
            <Reveal
              as="li"
              key={segment.id}
              className={cn(
                'text-lg text-cobalto',
                "after:ml-3 after:text-suave/50 after:content-['·'] last:after:hidden max-sm:after:hidden"
              )}
            >
              {segment.name}
            </Reveal>
          ))}
        </ul>
      </div>

      <Reveal as="p" className="mt-10 max-w-3xl text-[0.6875rem] leading-relaxed text-suave/80">
        {t('market.sources')}
      </Reveal>
    </Section>
  )
}
