'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'
import Section, { SectionHeading } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CountUp from '@/components/ui/CountUp'
import Icon from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n/I18nProvider'
import { cn } from '@/lib/utils'
import { brazilMap } from '@/content/brazil-map'
import { verifyUs } from '@/content/site'

// Seções reaproveitadas em mais de uma página.

export function SolutionsGrid({ limit }: { limit?: number }) {
  const {
    content: { solutions },
  } = useI18n()
  const items = limit ? solutions.slice(0, limit) : solutions
  return (
    <div className="grid gap-px overflow-hidden rounded-card border border-linha bg-linha sm:grid-cols-2 lg:grid-cols-3">
      {items.map((solution, index) => (
        <Reveal key={solution.id} className="group relative flex flex-col bg-white p-8 transition-colors hover:bg-off-white">
          <span className="stat-numeral absolute right-8 top-8 text-sm font-semibold text-preto/25">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-card bg-cobalto/10 text-cobalto transition-colors group-hover:bg-cobalto group-hover:text-white">
            <Icon name={solution.icon} className="h-6 w-6" />
          </span>
          <h3 className="mt-6 text-xl">{solution.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-suave">{solution.description}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function AudienceSplit() {
  const {
    content: { audiences },
  } = useI18n()
  const blocks = [
    { key: 'buyers', ...audiences.buyers },
    { key: 'suppliers', ...audiences.suppliers },
  ]
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {blocks.map((block, index) => (
        <Reveal
          key={block.key}
          className={cn(
            'relative flex flex-col overflow-hidden rounded-card p-8 sm:p-12',
            index === 0 ? 'bg-preto text-white' : 'bg-cobalto text-white'
          )}
        >
          <p className={cn('eyebrow', index === 0 ? 'text-cobalto-claro' : 'text-white/80')}>{block.eyebrow}</p>
          <h3 className="mt-4 max-w-md text-balance text-[clamp(1.6rem,2.4vw,2.1rem)]">{block.title}</h3>
          <ul className="mt-8 flex-1 space-y-4">
            {block.items.map((item) => (
              <li key={item.id} className="flex gap-3 text-base leading-relaxed text-white/85">
                <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-white" />
                {item.text}
              </li>
            ))}
          </ul>
          <Button
            href={block.cta.href}
            variant={index === 0 ? 'primary' : 'dark'}
            arrow
            className="relative mt-10 self-start"
          >
            {block.cta.label}
          </Button>
        </Reveal>
      ))}
    </div>
  )
}

/**
 * Big Numbers (About): parte final do bloco institucional único (história + Trust Group). Não tem `Section`
 * própria: herda o fundo branco e o container da seção que a contém (ver `AboutPage`). Sem logo, título, ícone,
 * card, borda ou sombra: só número (azul, pequeno) e descrição (neutra, miúda), alinhados à esquerda como o
 * resto da página.
 * Os indicadores vêm de `bigNumbers`, a única fonte desses números no site.
 * Desktop (≥1024px): os 7 em uma única linha. Tablet (≥640px): 4 + 3. Mobile: 2 colunas.
 * A nota do ranking fica logo abaixo dos números, em tamanho e contraste menores; é a mesma da seção de
 * certificações.
 */
export function BigNumbersBlock({ className }: { className?: string }) {
  const {
    content: { bigNumbers, rankingFootnote },
  } = useI18n()
  return (
    <div className={className}>
      <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:gap-x-5">
        {bigNumbers.filter((item) => item.inGroupBlock).map((item) => (
          <Reveal key={item.id} className="flex flex-col">
            <CountUp
              to={item.count}
              prefix={item.prefix}
              suffix={item.suffix}
              className="stat-numeral block whitespace-nowrap text-3xl font-semibold leading-none tracking-tight text-cobalto sm:text-4xl"
            />
            <p className="mt-2 max-w-[13rem] text-pretty text-sm leading-snug text-suave">{item.label}</p>
          </Reveal>
        ))}
      </div>
      <Reveal as="p" className="mt-4 max-w-3xl text-xs leading-relaxed text-suave">
        {rankingFootnote}
      </Reveal>
    </div>
  )
}

/**
 * "Parte do Trust Group" (About, logo abaixo de "Por que a Navigal existe"): conteúdo único, sem carrossel.
 * Esquerda: label, título e as 5 empresas do grupo (`trustGroupLines`), centralizados verticalmente em relação
 * às fotos. Direita: montagem de 3 fotos (1 larga com a logo do Trust Group + 2 menores).
 * Sem `Section` própria (fundo branco e container vêm da seção que a contém). A grade usa o mesmo
 * `lg:gap-16` do bloco da história, para as colunas ficarem alinhadas entre os dois blocos.
 * Desktop: a altura vem do conteúdo (a montagem preenche a linha, com altura mínima para não achatar
 * as fotos). Mobile/tablet: texto primeiro, montagem depois.
 */
export function TrustGroupBlock({ className }: { className?: string }) {
  const {
    t,
    content: { trustGroupLines },
  } = useI18n()

  return (
    <div className={className}>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <div className="mx-auto flex w-full max-w-2xl flex-col justify-center lg:max-w-none">
          <Reveal as="p" className="eyebrow text-cobalto">
            {t('trust.eyebrow')}
          </Reveal>
          <Reveal as="h2" className="mt-4 text-lg leading-snug">
            {trustGroupLines.title}
          </Reveal>
          {/* Cards 2x2 (1 coluna no mobile). O slot de logo é sempre reservado, para os nomes alinharem na linha. */}
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {trustGroupLines.items.map((line) => {
              const highlight = line.id === 'international-trading'
              return (
                <Reveal
                  as="li"
                  key={line.id}
                  className={cn('flex flex-col rounded-card border p-5', highlight ? 'border-cobalto bg-white' : 'border-linha bg-off-white')}
                >
                  <span className="flex h-8 w-36 items-center">
                    {line.logo && (
                      <Image
                        src={line.logo.src}
                        alt={line.logo.alt}
                        width={line.logo.width}
                        height={line.logo.height}
                        sizes="144px"
                        className="h-full w-full object-contain object-left"
                      />
                    )}
                  </span>
                  <span className="mt-3 text-base font-semibold">{line.name}</span>
                  <span className="mt-1 text-[0.9375rem] leading-snug text-suave">{line.description}</span>
                  {/* Selos/certificações e selo "Your partner" ficam no rodapé do card (mt-auto), alinhados na linha. */}
                  {(line.badges || highlight) && (
                    <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4">
                      {line.memberOf && <span className="text-xs text-suave">{t('trust.memberOf')}</span>}
                      {line.badges?.map((badge) => (
                        <Image
                          key={badge.src}
                          src={badge.src}
                          alt={badge.alt}
                          width={badge.width}
                          height={badge.height}
                          sizes="96px"
                          className="h-9 w-auto max-w-full object-contain"
                        />
                      ))}
                      {highlight && (
                        <span className="inline-flex w-fit rounded-full bg-preto px-3 py-1 text-xs font-semibold text-white">
                          {t('trust.yourPartner')}
                        </span>
                      )}
                    </span>
                  )}
                </Reveal>
              )
            })}
          </ul>
        </div>

        {/* Montagem: foto larga em cima, duas menores lado a lado. Mesmos cantos e espaçamento.
            A legenda abaixo deixa explícito que as fotos são da Taglog (contexto, não título). */}
        <figure className="mx-auto flex w-full max-w-2xl flex-col gap-2.5 lg:max-w-none">
        <div className="grid flex-1 grid-cols-2 gap-3 sm:gap-4 lg:min-h-[24rem] lg:grid-rows-[3fr_2fr]">
          <Reveal className="relative col-span-2 aspect-[2.2/1] overflow-hidden lg:aspect-auto rounded-card">
            <Image
              src="/images/trust-group-warehouse-aerial.jpg"
              alt={t('trust.imageAlt')}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 672px) 672px, 100vw"
              className="object-cover object-[50%_60%]"
            />
          </Reveal>
          <Reveal className="relative aspect-[16/10] overflow-hidden rounded-card lg:aspect-auto">
            <Image
              src="/images/trust-group-container-handling.webp"
              alt={t('trust.imageAlt2')}
              fill
              sizes="(min-width: 1024px) 264px, (min-width: 672px) 330px, 50vw"
              className="object-cover object-[38%_50%]"
            />
          </Reveal>
          <Reveal className="relative aspect-[16/10] overflow-hidden rounded-card lg:aspect-auto">
            <Image
              src="/images/trust-group-warehouse-operation.webp"
              alt={t('trust.imageAlt3')}
              fill
              sizes="(min-width: 1024px) 264px, (min-width: 672px) 330px, 50vw"
              className="object-cover object-[45%_40%]"
            />
          </Reveal>
        </div>
        <Reveal as="figcaption" className="text-xs leading-snug text-suave">
          {t('trust.imageCaption')}
        </Reveal>
        </figure>
      </div>

      {/* Presença no Brasil (mapa) + como verificar a Navigal e o Trust Group. Mesmas colunas da grade acima. */}
      {/* Desktop: box à esquerda e o mapa ao fundo, à direita. Mobile/tablet: box primeiro, mapa embaixo. */}
      <div className="relative mt-16 flex flex-col gap-8 lg:mt-24 lg:min-h-[33rem] lg:justify-center">
        <div className="relative z-10 w-full max-w-md lg:max-w-lg">
          <VerifyBox />
        </div>
        <div className="mx-auto w-full max-w-md lg:absolute lg:right-0 lg:top-1/2 lg:mx-0 lg:w-[32rem] lg:max-w-none lg:-translate-y-1/2">
          <GroupMap />
        </div>
      </div>
    </div>
  )
}

// Marcadores do mapa (unidades do SVG, ver content/brazil-map.ts). Itajaí é matriz da Taglog e escritório do grupo.
// Escritórios = escritórios comerciais e filiais do Trust Group no Brasil (Wilmington/DE fica fora do mapa).
const WAREHOUSES = ['sumare', 'garuva', 'itajai', 'cabo'] as const
const OFFICES = ['saoPaulo', 'itajai', 'portoVelho', 'cambui', 'serra'] as const
// Cidades do Sudeste/Sul ficam coladas na costa: rótulos empilhados no mar (de cima para baixo, na ordem da latitude),
// com linha-guia até o ponto. Os demais rótulos ficam ao lado do próprio ponto.
const STACKED: { id: keyof typeof brazilMap.pins; name: string }[] = [
  { id: 'cambui', name: 'Cambuí' },
  { id: 'sumare', name: 'Sumaré' },
  { id: 'saoPaulo', name: 'São Paulo' },
  { id: 'garuva', name: 'Garuva' },
  { id: 'itajai', name: 'Itajaí' },
]
const BOTH_GAP = 1.1
/** Deslocamento horizontal do marcador quando a cidade tem escritório e armazém ao mesmo tempo. */
function dx(id: string, kind: 'office' | 'warehouse') {
  const both = (OFFICES as readonly string[]).includes(id) && (WAREHOUSES as readonly string[]).includes(id)
  return both ? (kind === 'office' ? -BOTH_GAP : BOTH_GAP) : 0
}
const STACK_X = 52
const STACK_Y0 = 49.6
const STACK_STEP = 3.3

/** Mapa pontilhado do Brasil: armazéns da Taglog (amarelo) e escritórios do Trust Group (preto). */
function GroupMap() {
  const { t } = useI18n()
  const { width, height, pins } = brazilMap
  return (
    <figure className="w-full">
      <Reveal className="relative" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image src="/brand/brazil-dot-map.svg" alt="" fill unoptimized sizes="448px" />
        <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t('trust.map.label')}>
          <g className="text-[2.1px] font-medium" fill="#0D0D0D" stroke="#fff" strokeWidth="0.9" paintOrder="stroke" strokeLinejoin="round">
            {STACKED.map((c, i) => {
              const y = STACK_Y0 + i * STACK_STEP
              return (
                <g key={c.id}>
                  <line x1={pins[c.id].x + Math.max(dx(c.id, 'office'), dx(c.id, 'warehouse'))} y1={pins[c.id].y} x2={STACK_X - 0.4} y2={y - 0.7} stroke="#7A828C" strokeWidth="0.15" />
                  <text x={STACK_X} y={y}>
                    {c.name}
                  </text>
                </g>
              )
            })}
            <text x={pins.cabo.x - 1.8} y={pins.cabo.y + 0.7} textAnchor="end">
              Cabo de Sto. Agostinho
            </text>
            <text x={pins.portoVelho.x + 1.8} y={pins.portoVelho.y + 0.7}>
              Porto Velho
            </text>
            <text x={pins.serra.x + 1.8} y={pins.serra.y + 0.7}>
              Serra
            </text>
          </g>
          {/* Cidade com os dois marcadores (Itajaí): preto à esquerda, amarelo à direita, lado a lado. */}
          {OFFICES.map((id) => (
            <circle key={id} cx={pins[id].x + dx(id, 'office')} cy={pins[id].y} r="0.9" fill="#0D0D0D" stroke="#fff" strokeWidth="0.3" />
          ))}
          {WAREHOUSES.map((id) => (
            <circle key={id} cx={pins[id].x + dx(id, 'warehouse')} cy={pins[id].y} r="1" fill="#F5B800" stroke="#0D0D0D" strokeWidth="0.3" />
          ))}
        </svg>
      </Reveal>
      <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-suave">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded-full border border-preto bg-[#F5B800]" />
          {t('trust.map.warehouses')}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-preto" />
          {t('trust.map.offices')}
        </span>
      </figcaption>
    </figure>
  )
}

/** Box "How to verify us": identificadores oficiais da Navigal (contraparte) e do Trust Group. */
function VerifyBox() {
  const { t } = useI18n()
  return (
    <Reveal className="rounded-card bg-cobalto p-6 text-white sm:p-8">
      <h3 className="text-xl font-semibold text-white">{t('trust.verify.title')}</h3>
      <dl className="mt-5 space-y-5 text-[0.9375rem] leading-snug">
        <div>
          <dt className="font-semibold">{t('trust.verify.navigal')}</dt>
          <dd className="mt-1 text-white/85">
            {t('trust.verify.rakez')} {verifyUs.navigal.rakez}
            <br />
            D-U-N-S {verifyUs.navigal.duns}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">{t('trust.verify.trustGroup')}</dt>
          <dd className="mt-1 text-white/85">
            CNPJ {verifyUs.trustGroup.cnpj}
            <br />
            D-U-N-S {verifyUs.trustGroup.duns}
          </dd>
        </div>
      </dl>
      <p className="mt-5 border-t border-white/25 pt-4 text-sm text-white/85">{t('trust.verify.footer')}</p>
    </Reveal>
  )
}

/** Bloco "Certifications & compliance" (About). */
export function CertificationsSection() {
  const {
    t,
    content: { certifications, certificationsFootnote },
  } = useI18n()
  return (
    <Section tone="muted">
      <SectionHeading eyebrow={t('certs.eyebrow')} title={t('certs.title')} align="center" />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((item) => (
          <Reveal key={item.id} className="rounded-card border border-linha bg-white p-7">
            {/* Área de selos com altura mínima única (h-16) nos três cards: os títulos ficam alinhados
                e cada selo/logo fica centralizado verticalmente, alinhado à esquerda. */}
            <div className="flex min-h-16 flex-wrap items-center gap-x-4 gap-y-3">
              {item.badges ? (
                item.badges.map((badge, i) => (
                  <Image
                    key={badge.src}
                    src={badge.src}
                    alt={item.badgeAlts?.[i] ?? item.title}
                    width={badge.width}
                    height={badge.height}
                    sizes="140px"
                    className={`${badge.size === 'md' ? 'h-16' : 'h-12'} w-auto max-w-full`}
                  />
                ))
              ) : item.badge ? (
                // A logo do Trust Group é discreta (h-9 ≈ 55% da altura anterior de h-16), sem
                // competir com os selos de certificação; proporção e cores originais preservadas.
                <Image
                  src={item.badge}
                  alt={item.badgeAlt ?? item.title}
                  width={item.badgeWidth ?? 256}
                  height={item.badgeHeight ?? 120}
                  sizes="140px"
                  className={`${item.id === 'top35' ? 'h-9' : 'h-16'} w-auto max-w-full object-contain object-left`}
                />
              ) : (
                <Icon name={item.icon} className="h-7 w-7 text-cobalto" />
              )}
            </div>
            <h3 className="mt-5 text-lg">{item.title}</h3>
            {item.holder && <p className="mt-1 text-sm font-semibold text-cobalto">{item.holder}</p>}
            <p className="mt-2 text-base leading-relaxed text-suave">{item.description}</p>
          </Reveal>
        ))}
      </div>
      <Reveal as="p" className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-suave">
        {certificationsFootnote}
      </Reveal>
    </Section>
  )
}

/** Logística no Brasil via Taglog (/suppliers). */
export function TaglogSection() {
  const {
    t,
    content: { taglog, taglogSeals },
  } = useI18n()
  // Dois grupos distintos (nunca na mesma linha): certificações e órgãos reguladores/licenças.
  const sealGroups = [
    { key: 'certifications', seals: taglogSeals.filter((s) => s.group === 'certifications'), size: '[--seal-size:4.5rem] sm:[--seal-size:5.75rem]' },
    { key: 'licenses', seals: taglogSeals.filter((s) => s.group === 'licenses'), size: '[--seal-size:3.5rem] sm:[--seal-size:4.25rem] lg:[--seal-size:4.75rem]' },
  ]
  return (
    <Section>
      <SectionHeading
        eyebrow={t('taglog.eyebrow')}
        title={t('taglog.title')}
        intro={taglog.licensed}
      />
      {/* Selos alinhados à esquerda (como título e descrição), sem títulos, cards, bordas ou sombras.
          A altura de cada selo = --seal-size da linha × `scale` do selo (peso visual padronizado). */}
      <div className="mt-8 space-y-6 sm:space-y-8">
        {sealGroups.map((group) => (
          <ul key={group.key} className={cn('flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-9 sm:gap-y-5', group.size)}>
            {group.seals.map((seal) => (
              <Reveal as="li" key={seal.id} className="flex items-center">
                <Image
                  src={seal.src}
                  alt={seal.alt}
                  width={seal.width}
                  height={seal.height}
                  sizes="(min-width: 1024px) 200px, 140px"
                  className="max-w-full"
                  style={{ height: `calc(var(--seal-size) * ${seal.scale})`, width: 'auto' }}
                />
              </Reveal>
            ))}
          </ul>
        ))}
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {taglog.hubs.map((hub) => (
          <Reveal key={hub.id} className="rounded-card border border-linha bg-white p-7">
            <h3 className="text-lg">{hub.site}</h3>
            <p className="stat-numeral mt-4 text-2xl font-bold">{hub.area}</p>
            <p className="mt-1 text-base text-suave">{hub.pallets}</p>
            <p className="mt-4 border-t border-linha pt-4 text-sm text-suave">{hub.access}</p>
          </Reveal>
        ))}
      </div>
      <Reveal as="p" className="mt-8 text-lg font-bold">
        {t('taglog.total')} <span className="stat-numeral">{taglog.total.area}</span> · <span className="stat-numeral">{taglog.total.pallets}</span>
      </Reveal>
    </Section>
  )
}

/**
 * "Our commitment" (About): conteúdo institucional à esquerda (título, blocos Ética/Compliance e
 * Instituto Trust e faixa de selos) e foto do Instituto Trust à direita, em formato quase quadrado,
 * contida no container (`max-w-site` + `px-6`) e centralizada verticalmente em relação ao texto.
 * A ordem do DOM é a do mobile (texto, selos e, por último, a foto, em largura total); no desktop
 * a foto fica na coluna da direita (lg:col-start-2). O recorte (object-position) preserva as pessoas.
 */
export function CommitmentSection() {
  const {
    t,
    content: { commitment, commitmentSeals },
  } = useI18n()
  return (
    <Section className="py-14 sm:py-16 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:gap-20">
        <div className="lg:col-start-1 lg:row-start-1">
          <SectionHeading eyebrow={t('commitment.eyebrow')} title={t('commitment.title')} />

          <div className="mt-10 divide-y divide-linha border-y border-linha">
            {commitment.map((item) => (
              <Reveal key={item.id} className="grid gap-4 py-6 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-card bg-cobalto/10 text-cobalto">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-base font-bold uppercase tracking-[0.08em] text-cobalto">{item.title}</h3>
                  <div className="mt-3 space-y-3 text-pretty text-lg leading-relaxed text-suave">
                    {item.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 lg:flex lg:flex-wrap lg:items-center lg:gap-x-8 lg:gap-y-4">
            <Reveal as="p" className="eyebrow shrink-0 text-suave">
              {t('commitment.sealsTitle')}
            </Reveal>
            {/* Selos 30% menores que o original (4.5/5.25/5.75rem x 0,7) e agrupados à esquerda,
                logo ao lado do rótulo, em vez de distribuídos pela largura da seção. */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-5 [--seal-size:3.15rem] sm:gap-x-5 sm:[--seal-size:3.675rem] lg:mt-0 lg:[--seal-size:4.025rem]">
              {commitmentSeals.map((seal) => (
                <Reveal as="li" key={seal.id} className="flex items-center">
                  <Image
                    src={seal.src}
                    alt={seal.alt}
                    width={seal.width}
                    height={seal.height}
                    sizes="(min-width: 1024px) 180px, 140px"
                    style={{ height: `calc(var(--seal-size) * ${seal.scale})`, width: 'auto' }}
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-card sm:aspect-[5/4] sm:max-w-lg lg:col-start-2 lg:row-start-1 lg:mx-0 lg:aspect-square lg:max-w-none">
          <Image
            src="/images/instituto-trust-criancas.webp"
            alt={t('commitment.imageAlt')}
            fill
            sizes="(min-width: 1280px) 416px, (min-width: 1024px) 352px, (min-width: 640px) 512px, 100vw"
            className="object-cover object-[50%_32%]"
          />
        </Reveal>
      </div>
    </Section>
  )
}
