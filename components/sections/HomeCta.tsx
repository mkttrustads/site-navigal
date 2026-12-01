'use client'

import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { IndustriesMarquee } from '@/components/sections/IndustriesMarquee'
import { useI18n } from '@/lib/i18n/I18nProvider'

/**
 * Seção final da Home: título → subtítulo → carrossel de setores → botões, sobre fundo branco uniforme.
 * Textos e botões ficam centralizados; o carrossel vai de ponta a ponta da tela (sem o container central).
 * Nas outras páginas o CTA final continua em `components/layout/CtaFooter.tsx`.
 */
export default function HomeCta() {
  const {
    t,
    content: { quoteCta },
  } = useI18n()

  return (
    <Section containerClassName="!max-w-none !px-0" aria-labelledby="cta-title">
      <div className="cta-center mx-auto max-w-2xl px-6 text-marinho">
        <Reveal as="h2" id="cta-title" className="text-balance text-[clamp(2rem,3.4vw,3rem)]">
          {t('home.cta.title')}
        </Reveal>
        <Reveal as="p" className="mt-6 whitespace-pre-line text-pretty text-lg leading-relaxed text-marinho/80">
          {t('home.cta.body')}
        </Reveal>
      </div>

      <div className="mt-14 sm:mt-16">
        <IndustriesMarquee />
      </div>

      <Reveal className="mt-12 flex flex-col items-stretch gap-3 px-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
        <Button href={quoteCta.href} arrow>
          {quoteCta.label}
        </Button>
        {/* Contorno em marinho: o `outline` padrão usa a cor do texto herdada, pensada para fundo escuro. */}
        <Button href="/products" variant="outline" className="border-marinho/50 text-marinho hover:bg-marinho/5">
          {t('common.viewProducts')}
        </Button>
      </Reveal>
    </Section>
  )
}
