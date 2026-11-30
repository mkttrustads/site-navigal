'use client'

import { MapPin } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import Section, { SectionHeading } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { BigNumbersBlock, CertificationsSection, CommitmentSection, CtaBand, TrustGroupBlock } from '@/components/sections/Shared'
import { useI18n } from '@/lib/i18n/I18nProvider'

export default function AboutPage() {
  const {
    t,
    content: { milestones, mission, navLabel, offices, principles, story },
  } = useI18n()

  return (
    <>
      <PageHero
        image="/images/earth-from-space.webp"
        imageClassName="object-cover object-[60%_45%]"
        title={t('about.hero.title')}
        subtitle={t('about.hero.subtitle')}
        breadcrumb={[
          { name: t('common.home'), path: '/' },
          { name: navLabel('/about'), path: '/about' },
        ]}
      />

      {/* Seção institucional única (fundo branco): origem da Navigal (texto + linha do tempo horizontal)
          → Trust Group → big numbers. O texto fica à esquerda; a timeline fecha a primeira parte, com
          espaço menor (40–48px) até o Trust Group do que entre os demais blocos (48–64px). */}
      <Section className="py-16 sm:py-20">
        <div className="flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:gap-12">
            <SectionHeading
              eyebrow={story.eyebrow}
              title={story.title}
              intro={
                <>
                  {story.paragraphs.map((paragraph, index) => (
                    <p key={index} className={index > 0 ? 'mt-4' : undefined}>
                      {paragraph}
                    </p>
                  ))}
                  <p className="mt-4 font-semibold text-preto">{story.closing}</p>
                  <p className="mt-6">
                    <Button href="https://trust.group/" variant="link" arrow>
                      {t('about.story.trustLink')}
                    </Button>
                  </p>
                </>
              }
            />

            {/* Timeline: vertical no mobile (ponto + traço até o próximo ponto) e horizontal em 3 colunas
                de `md` para cima. O traço é desenhado por marco, indo do ponto até o ponto seguinte, então
                não se prolonga além do primeiro/último marco. `md:right-[-2.5rem]` cobre o gap da grade
                (`md:gap-x-10`). */}
            <Reveal className="grid gap-0 md:grid-cols-3 md:gap-x-10">
              {milestones.map((milestone, index) => {
                const hasNext = index < milestones.length - 1
                return (
                  <RevealItem key={milestone.id} className="relative pb-8 pl-8 last:pb-0 md:pb-0 md:pl-0 md:pt-8">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1 flex flex-col items-center md:bottom-auto md:top-1 md:flex-row ${
                        hasNext ? '-bottom-1 md:right-[-2.5rem]' : ''
                      }`}
                    >
                      <span className="h-3 w-3 shrink-0 rounded-full border-2 border-white bg-cobalto ring-1 ring-cobalto" />
                      {hasNext && <span className="w-px flex-1 bg-linha md:h-px md:w-auto" />}
                    </span>
                    <p className="eyebrow text-cobalto">{milestone.label}</p>
                    <h3 className="mt-2 text-xl">{milestone.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-suave">{milestone.description}</p>
                  </RevealItem>
                )
              })}
            </Reveal>

            <TrustGroupBlock />
          </div>

          <BigNumbersBlock />
        </div>
      </Section>

      <section className="relative isolate overflow-hidden bg-cobalto text-white">
        <div className="relative mx-auto grid max-w-site gap-12 px-6 py-24 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:py-28">
          <div>
            <p className="eyebrow text-white/85">{t('common.ourMission')}</p>
            <p className="mt-6 text-balance text-[clamp(1.5rem,2.4vw,2.1rem)] leading-snug">{mission}</p>
          </div>
          <Reveal className="grid gap-px overflow-hidden rounded-card bg-white/25 sm:grid-cols-3">
            {principles.map((principle) => (
              <RevealItem key={principle.id} className="bg-cobalto p-7">
                <Icon name={principle.icon} className="h-7 w-7 text-white" />
                <h3 className="mt-5 text-lg">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{principle.description}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <Section className="py-14 sm:py-16">
        <SectionHeading
          align="center"
          eyebrow={t('about.presence.eyebrow')}
          title={t('about.presence.title')}
          intro={t('about.presence.intro')}
        />
        <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {offices.map((office) => (
            <li key={office.id} className="border-t-2 border-preto pt-5">
              <p className="flex items-center gap-2 text-lg font-bold">
                <MapPin aria-hidden="true" className="h-5 w-5 text-cobalto" />
                {office.country}
              </p>
              <p className="mt-1 text-sm font-semibold text-cobalto">{office.role}</p>
              <p className="mt-2 text-base leading-relaxed text-suave">{office.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CommitmentSection />

      <CertificationsSection />

      <CtaBand title={t('about.cta.title')} tone="blue" />
    </>
  )
}
