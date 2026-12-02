'use client'

import Image from 'next/image'
import Section, { SectionHeading } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n/I18nProvider'

// Seção "O que fazemos" da Home: seis barreiras de entrada no Brasil e como a Navigal as resolve,
// com link para a página de Soluções, onde o detalhamento dos serviços continua (ver `SolutionsGrid`).
const items = [
  { icon: 'shield', key: 'home.what.item1' },
  { icon: 'search', key: 'home.what.item2' },
  { icon: 'scale', key: 'home.what.item3' },
  { icon: 'barChart', key: 'home.what.item4' },
  { icon: 'clipboard', key: 'home.what.item5' },
  { icon: 'wallet', key: 'home.what.item6' },
] as const

export default function WhatWeDo() {
  const { t } = useI18n()

  return (
    <Section className="py-0 sm:py-0 lg:py-0" containerClassName="!max-w-none !px-0">
      {/*
        Imagem "sangrada": ocupa a altura inteira da seção (topo ao fim) e encosta na borda esquerda da tela.
        O conteúdo da direita mantém o alinhamento do container do site (`max-w-site` + `px-6`).
        Abaixo de lg a imagem vai para cima do texto, em largura total.
      */}
      <div className="grid items-stretch lg:grid-cols-[0.85fr_1.15fr]">
        {/* Imagem sangrada (cola na borda da seção): só fade, sem deslocamento, para não abrir fresta no topo. */}
        <Reveal variant="fade" className="relative aspect-square overflow-hidden sm:aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]">
          <Image
            src="/images/port-container-ship.webp"
            alt={t('home.what.imageAlt')}
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[40%_50%]"
          />
        </Reveal>

        <div className="flex flex-col justify-center px-6 py-16 sm:py-20 lg:py-28 lg:pl-14 lg:pr-[max(1.5rem,calc((100vw-76rem)/2+1.5rem))] xl:pl-20">
          <SectionHeading eyebrow={t('home.what.eyebrow')} title={t('home.what.title')} intro={t('home.what.subtitle')} />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {items.map(({ icon, key }) => (
              <Reveal key={key} className="h-full">
                {/* O hover fica no elemento interno: o `Reveal` já usa transform na entrada. */}
                <div className="flex h-full flex-col gap-4 rounded-card border border-linha bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-cobalto/40 hover:shadow-[0_12px_28px_-14px_rgba(43,94,167,0.35)] motion-safe:hover:-translate-y-1">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card bg-cobalto/10 text-cobalto">
                    <Icon name={icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-preto">{t(`${key}.title`)}</h3>
                    <p className="mt-1.5 text-pretty text-sm leading-relaxed text-suave">{t(`${key}.desc`)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <Button href="/solutions" variant="link" arrow>
              {t('home.what.link')}
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
