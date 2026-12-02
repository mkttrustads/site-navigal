'use client'

import Image from 'next/image'
import Button from '@/components/ui/Button'
import CountUp from '@/components/ui/CountUp'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n/I18nProvider'
import type { UiKey } from '@/lib/i18n/translate'

/**
 * Hero da Home — "editorial industrial": tipografia grande, respiro, linhas finas como divisores.
 *
 * Ordem: H1 (o modelo em uma frase) → subtítulo → dois CTAs de mesmo peso (fornecedor / comprador)
 * → faixa de prova na base. Todo texto vem de `home.hero.*` (content/i18n/{en,pt,es}.ts).
 *
 * Entrada (CSS puro, sem JavaScript, ver app/globals.css): a foto surge em fade (véu que some, `.enter-veil`) e
 * título, subtítulo e CTAs sobem em sequência (100 ms entre eles). Só `opacity`/`transform`: não há deslocamento de layout, e o texto continua
 * visível se o JavaScript falhar. A faixa de prova (abaixo da capa) usa o scroll reveal e conta os números.
 *
 * Os números da faixa NÃO são digitados aqui: vêm de `bigNumbers` (content/site.ts), a mesma fonte da
 * página About, então não divergem. Só os rótulos curtos são específicos do hero.
 */

// id em `bigNumbers` → rótulo curto do hero. A ordem aqui é a ordem na tela.
const PROOF: { id: 'ranking' | 'years' | 'warehousing' | 'people'; label: UiKey }[] = [
  { id: 'ranking', label: 'home.hero.proof.ranking' },
  { id: 'years', label: 'home.hero.proof.years' },
  { id: 'warehousing', label: 'home.hero.proof.warehousing' },
  { id: 'people', label: 'home.hero.proof.people' },
]

/*
 * TODO: habilitar após confirmação — números próprios da Navigal. NÃO publicar antes de o Marketing confirmar.
 * (Receita do grupo também fica de fora, por regra.) Para ativar: criar as chaves `home.hero.proof.shipped` e
 * `home.hero.proof.urea` em en/pt/es, somar os dois itens a PROOF (hoje só aceita ids de `bigNumbers`; estes dois
 * precisam de valor próprio) e rever a grade da faixa, que foi desenhada para 4 itens.
 *
 *   { value: '11,000 t', label: 'shipped in 2025' }                 // 11.000 t embarcadas em 2025
 *   { value: 'Top 10',   label: 'automotive urea exporter' }        // Top 10 exportador de ureia automotiva
 */

// Foco visível sobre o fundo azul-marinho: o anel padrão do site (cobalto) tem só ~2,4:1 aqui; branco passa de 12:1.
const focusRing = 'focus-visible:outline-white focus-visible:outline-offset-4'

export default function HomeHero() {
  const {
    t,
    content: { bigNumbers, rankingFootnote },
  } = useI18n()

  const proof = PROOF.flatMap(({ id, label }) => {
    const n = bigNumbers.find((b) => b.id === id)
    return n ? [{ id, prefix: n.prefix, count: n.count, suffix: n.suffix, label: t(label) }] : []
  })

  // Capa: 80svh de altura mínima no desktop; em celular cresce com o conteúdo (CTAs empilhados) e fica acima da
  // dobra. `isolate` mantém a imagem e o overlay atrás do texto. A faixa de prova é uma banda própria logo abaixo
  // da capa (fora da foto), na mesma cor do overlay, para os números não competirem com a imagem.
  return (
    <>
      <section className="relative isolate flex min-h-[88svh] flex-col overflow-hidden bg-preto text-white lg:min-h-[80svh]">
        <Image
          src="/images/hero-port-truck.webp"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          // Caminhão, carga (big bags) e portal ficam no centro-direita da foto (≈42–85% da largura). Em telas
          // estreitas o recorte acompanha a carga e a traseira do caminhão; de lg para cima aparece quase toda.
          className="-z-20 object-cover object-[78%_center] md:object-[72%_center] lg:object-center"
        />
        {/* Véu da cor do fundo que some em fade (entre a foto e os overlays): a foto "surge" sem perder a
            elegibilidade a LCP, que um fade direto na opacidade da foto faria perder (ver globals.css). */}
        <div aria-hidden="true" className="enter-veil absolute inset-0 -z-[15] bg-preto" />
        {/* Overlay azul-marinho (#071A33) local do hero: véu uniforme + degradê horizontal (texto à esquerda,
            caminhão à direita). Calibrado para texto branco ≥ 4,5:1
            (AA) em qualquer ponto sob o texto. Não usa CoverOverlay: aquele é compartilhado e mais claro no topo. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#071A33]/60" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(7,26,51,0.72)_0%,rgba(7,26,51,0.5)_50%,rgba(7,26,51,0.12)_100%)] max-md:bg-none max-md:bg-[#071A33]/30"
        />

        <div className="mx-auto flex w-full max-w-site flex-1 flex-col px-6 pt-28 sm:pt-32">
          {/* Desktop (lg+): duas colunas, ~65% texto / ~35% logo, logo centralizada na vertical em relação ao bloco de
              texto. Abaixo de lg: coluna única, logo menor acima do texto (sem competir com o título nem empurrar os
              CTAs para fora da dobra). */}
          <div className="grid flex-1 grid-cols-1 items-center gap-x-12 gap-y-8 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[65fr_35fr]">
            <div className="flex min-w-0 flex-col justify-center">
              <h1 className="enter-up hero-title-home max-w-[16em] text-balance">{t('home.hero.title')}</h1>

              <p className="enter-up mt-[1.125rem] max-w-[66rem] text-pretty text-base leading-relaxed text-white/90 [--enter-delay:100ms] sm:mt-6 sm:text-lg">
                {t('home.hero.subtitle')}
              </p>

              {/* Mesma altura e borda (um cheio, outro vazado). Largura acompanha o texto: sem quebra de linha de sm para cima; no celular, largura total. */}
              <div className="enter-up mt-8 flex flex-col gap-3 [--enter-delay:200ms] sm:mt-10 sm:flex-row sm:gap-4">
                <Button
                  href="/suppliers"
                  data-cta="hero-supplier"
                  className={`w-full border border-cobalto sm:w-auto sm:min-w-[14rem] sm:whitespace-nowrap ${focusRing}`}
                >
                  {t('home.hero.cta.supplier')}
                </Button>
                <Button
                  href="/contact?type=quote#contact-form"
                  variant="outline"
                  data-cta="hero-import"
                  className={`w-full sm:w-auto sm:min-w-[14rem] sm:whitespace-nowrap ${focusRing}`}
                >
                  {t('home.hero.cta.supplies')}
                </Button>
              </div>
            </div>

            {/* Logo completa da Navigal, arquivo original sem alterações (sem filtro, sombra ou recolor). */}
            <div className="enter-up order-first flex justify-start [--enter-delay:100ms] lg:order-none lg:justify-center">
              <Image
                src="/brand/navigal-logo-white.png"
                alt="Navigal Trading Solutions Limited"
                width={809}
                height={520}
                priority
                sizes="(min-width: 1024px) 18rem, (min-width: 640px) 9rem, 7rem"
                className="h-auto w-28 sm:w-36 lg:w-full lg:max-w-[18rem]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#071A33] text-white">
        {/* Faixa de prova: banda própria logo abaixo da capa (fora da foto). Uma única linha: "A Trust Group Company" + logo à esquerda, seguidos dos 4 números
            separados por linhas verticais. Abaixo de lg: "A Trust Group Company" + logo em linha própria, números em 2×2. */}
        <div className="mx-auto w-full max-w-site px-6 py-8 sm:py-10">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-0">
            <Reveal className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-2.5 lg:pr-10">
              <p className="text-sm text-white/85 lg:whitespace-nowrap">{t('home.about.backedBy')}</p>
              <Image
                src="/brand/trust-group-horizontal-white.png"
                alt="Trust Group"
                width={1135}
                height={294}
                // Exibida com ~144px de largura: `sizes` evita servir/pré-carregar a versão de 1200–3840px.
                sizes="144px"
                loading="eager"
                className="h-8 w-auto sm:h-9"
              />
            </Reveal>

            {/* Coluna dos números: a identificação ("Numbers of the group") fica logo acima do Top 35 e a nota numa linha
                só logo abaixo; ambas começam no mesmo x do texto do Top 35 (borda de 1px + `pl-5` do primeiro item),
                em qualquer largura. */}
            <div className="min-w-0">
              <Reveal
                as="p"
                id="home-proof-label"
                className="mb-4 ml-[calc(1.25rem+1px)] text-xs font-normal leading-none text-white/60 sm:mb-5"
              >
                {t('home.hero.proof.label')}
              </Reveal>
              <ul aria-labelledby="home-proof-label" className="grid grid-cols-2 gap-x-6 gap-y-7 lg:flex lg:gap-x-0">
                {proof.map((item) => (
                  <Reveal as="li" key={item.id} className="border-l border-white/25 pl-5 lg:pr-10">
                    <CountUp
                      to={item.count}
                      prefix={item.prefix}
                      suffix={item.suffix}
                      className="block text-3xl font-semibold leading-none tracking-tight tabular-nums sm:text-4xl lg:text-[2.5rem]"
                    />
                    <span className="mt-3 block max-w-[13rem] text-sm leading-snug text-white/85">{item.label}</span>
                  </Reveal>
                ))}
              </ul>
              <Reveal as="p" className="mt-4 ml-[calc(1.25rem+1px)] text-xs leading-relaxed text-white/60">
                {rankingFootnote}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
