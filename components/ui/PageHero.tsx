'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import CoverOverlay from '@/components/ui/CoverOverlay'
import { useI18n } from '@/lib/i18n/I18nProvider'
import { cn } from '@/lib/utils'

type Crumb = { name: string; path: string }

/**
 * Banner das páginas internas (foto, breadcrumb, H1 e subtítulo). Overlay azul (mesmo tom da Home)
 * em degradê horizontal reforçado sob o texto — ver `CoverOverlay variant="text"`.
 *
 * Entrada: a foto surge em fade (véu que some, ver `.enter-veil`) e breadcrumb, título e subtítulo sobem em
 * sequência (100 ms entre eles). É CSS puro (app/globals.css): roda na primeira pintura, sem esperar a hidratação,
 * e o texto está sempre visível se o JavaScript falhar. O leve zoom da foto ao rolar (parallax) é independente.
 */
export default function PageHero({
  image,
  title,
  subtitle,
  breadcrumb,
  imageClassName = 'object-cover',
  titleClassName = 'max-w-3xl',
  subtitleClassName = 'max-w-2xl',
}: {
  /** Foto de fundo. Sem ela, a capa usa o azul-marinho sólido do rodapé (`bg-marinho`), sem overlay. */
  image?: string
  /** Enquadramento da foto (ex.: `object-cover object-[60%_45%]`). Padrão: centralizada. */
  imageClassName?: string
  title: string
  subtitle: string
  /** Largura máxima do H1 (padrão `max-w-3xl`). Títulos longos podem alargar para fechar em duas linhas. */
  titleClassName?: string
  /** Largura máxima do subtítulo (padrão `max-w-2xl`). */
  subtitleClassName?: string
  breadcrumb: Crumb[]
}) {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.1])

  return (
    <section ref={ref} className={cn('relative isolate overflow-hidden', image ? 'bg-preto' : 'bg-marinho')}>
      {image && (
        <>
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src={image} alt="" aria-hidden="true" fill priority sizes="100vw" className={imageClassName} />
            {/* Véu da cor do fundo que some em fade: a foto "surge" sem perder a elegibilidade a LCP (ver globals.css). */}
            <div aria-hidden="true" className="enter-veil absolute inset-0 bg-preto" />
          </motion.div>
          <CoverOverlay variant="text" />
        </>
      )}

      <div className="relative mx-auto flex min-h-[24rem] max-w-site flex-col justify-end px-6 pb-16 pt-36 sm:min-h-[28rem] lg:min-h-[30rem]">
        {/* Mesmo ritmo vertical da Hero da Home: breadcrumb → título (mt-7/8) < título → subtítulo (mt-6/7,5), ~25% menor que o anterior. */}
        <nav aria-label={t('a11y.breadcrumb')} className="enter-up">
          <ol className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1 text-cobalto-claro">
            {breadcrumb.map((crumb, index) => {
              const last = index === breadcrumb.length - 1
              return (
                <li key={crumb.path} className="flex items-center gap-x-2">
                  {last ? (
                    <span aria-current="page">{crumb.name}</span>
                  ) : (
                    <>
                      <Link href={crumb.path} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                        {crumb.name}
                      </Link>
                      <span aria-hidden="true" className="text-white/40">
                        /
                      </span>
                    </>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>
        <h1 className={cn('enter-up hero-title mt-7 text-balance text-white [--enter-delay:100ms] sm:mt-8', titleClassName)}>
          {title}
        </h1>
        <p
          className={cn(
            'enter-up mt-6 text-pretty text-lg leading-relaxed text-white/80 [--enter-delay:200ms] sm:mt-[1.875rem] sm:text-xl',
            subtitleClassName
          )}
        >
          {subtitle}
        </p>
      </div>
    </section>
  )
}
