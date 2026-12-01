'use client'

import { usePathname } from 'next/navigation'
import Button from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import Footer from '@/components/layout/Footer'
import { useI18n } from '@/lib/i18n/I18nProvider'
import type { UiKey } from '@/lib/i18n/translate'

/**
 * CTA final de cada página (quando houver) + rodapé, numa única composição visual.
 *
 * O contêiner (`bg-marinho`) envolve as duas partes e a transição de cores é uma camada só (`.cta-sky`, em
 * app/globals.css): começa em branco puro atrás do CTA e chega ao azul-marinho do rodapé, sem divisão no meio.
 * Páginas sem CTA (Solutions, Products, Suppliers, Contact, 404) recebem só o rodapé, em azul-marinho sólido.
 * A Home também: o CTA dela tem fundo branco e o carrossel de setores (components/sections/HomeCta.tsx).
 *
 * Para dar CTA a uma página nova, ou trocar o texto de uma existente, edite `CTA_BY_ROUTE`:
 * `title` e `body` são chaves de `content/i18n/*` (EN, PT-BR e ES). Sem `body`, usa o texto padrão (`cta.body`).
 */
const CTA_BY_ROUTE: Record<string, { title: UiKey; body?: UiKey }> = {
  '/about': { title: 'about.cta.title' },
}

export default function CtaFooter() {
  const pathname = usePathname()
  const route = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const cta = CTA_BY_ROUTE[route]

  return (
    <div data-site-end className="relative isolate bg-marinho">
      {cta && <CtaSection title={cta.title} body={cta.body} />}
      <Footer />
    </div>
  )
}

function CtaSection({ title, body }: { title: UiKey; body?: UiKey }) {
  const {
    t,
    content: { quoteCta },
  } = useI18n()
  return (
    // Sem `overflow-hidden`: a camada do degradê desce além da base do CTA, para dentro do rodapé.
    // Respiro depois dos botões (`pb`): 128px no celular, 160px no tablet e 192px no desktop (≥ lg).
    <section className="relative text-marinho" aria-labelledby="cta-title">
      <div aria-hidden="true" className="cta-sky" />
      <div className="cta-center relative mx-auto max-w-site px-6 pb-32 pt-16 sm:pb-40 sm:pt-20 lg:pb-48">
        <div className="mx-auto max-w-2xl">
          {/* Só o conteúdo entra em cena; a camada do degradê (`.cta-sky`) é fixa e nunca anima. */}
          <Reveal as="h2" id="cta-title" className="text-balance text-[clamp(2rem,3.4vw,3rem)]">
            {t(title)}
          </Reveal>
          <Reveal as="p" className="mt-5 whitespace-pre-line text-pretty text-lg leading-relaxed text-marinho/80">
            {t(body ?? 'cta.body')}
          </Reveal>
          <Reveal className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <Button href={quoteCta.href} arrow>
              {quoteCta.label}
            </Button>
            {/* Contorno em marinho: o `outline` padrão usa a cor do texto herdada, pensada para fundo escuro. */}
            <Button href="/products" variant="outline" className="border-marinho/50 text-marinho hover:bg-marinho/5">
              {t('common.viewProducts')}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
