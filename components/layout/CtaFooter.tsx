'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import Footer from '@/components/layout/Footer'
import { useI18n } from '@/lib/i18n/I18nProvider'
import type { UiKey } from '@/lib/i18n/translate'

/**
 * CTA final de cada página (quando houver) + rodapé, numa única composição visual.
 *
 * O contêiner (`bg-marinho`) envolve as duas partes: o CTA tem foto de fundo com overlay azul-escuro (#071A33) e o rodapé, azul-marinho
 * sólido, com corte reto entre eles (sem degradê). Páginas sem CTA (Solutions, Products, Suppliers, Contact, 404) recebem só o rodapé, em azul-marinho sólido.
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
  const { t } = useI18n()
  return (
    // Respiro depois dos botões (`pb`): 128px no celular, 160px no tablet e 192px no desktop (≥ lg).
    <section className="relative isolate overflow-hidden bg-[#071A33] text-white" aria-labelledby="cta-title">
      <Image
        src="/images/cta-port-container-ship.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      {/* Overlay azul-escuro (#071A33) no padrão das capas: véu uniforme + degradê vertical; texto centralizado, então sem lateral. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#071A33]/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(7,26,51,0.84)_0%,rgba(7,26,51,0.6)_40%,rgba(7,26,51,0.36)_100%)]"
      />
      <div className="cta-center relative mx-auto max-w-site px-6 pb-20 pt-14 sm:pb-32 sm:pt-20 lg:pb-48">
        <div className="mx-auto max-w-2xl">
                    <Reveal as="h2" id="cta-title" className="text-balance text-[clamp(2rem,3.4vw,3rem)]">
            {t(title)}
          </Reveal>
          <Reveal as="p" className="mt-5 whitespace-pre-line text-pretty text-lg leading-relaxed text-white/90">
            {t(body ?? 'cta.body')}
          </Reveal>
          <Reveal className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            {/* Mesmos botões, links, ordem e dimensões da capa da Home (components/sections/HomeHero.tsx). */}
            <Button
              href="/suppliers"
              data-cta="cta-supplier"
              className="w-full border border-cobalto sm:w-auto sm:min-w-[14rem] focus-visible:outline-white focus-visible:outline-offset-4"
            >
              {t('home.hero.cta.supplier')}
            </Button>
            {/* Contorno branco sobre a foto escurecida (herda a cor do texto). */}
            <Button
              href="/contact?type=quote#contact-form"
              variant="outline"
              data-cta="cta-import"
              className="w-full border-white/60 text-white sm:w-auto sm:min-w-[14rem] focus-visible:outline-white focus-visible:outline-offset-4"
            >
              {t('home.hero.cta.import')}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
