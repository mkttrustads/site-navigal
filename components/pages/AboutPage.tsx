'use client'

import Image from 'next/image'
import { MapPin } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import Section, { SectionHeading } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import GlobeMark from '@/components/ui/GlobeMark'
import { Reveal } from '@/components/ui/Reveal'
import { BigNumbersBlock, CertificationsSection, CommitmentSection, TrustGroupBlock } from '@/components/sections/Shared'
import { useI18n } from '@/lib/i18n/I18nProvider'

export default function AboutPage() {
  const {
    t,
    content: { navLabel, offices, principles, story },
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

      {/* Seção institucional única (fundo branco): origem da Navigal (texto + link "Discover Trust Group")
          → Trust Group → big numbers. O bloco Trust Group vem 48px abaixo do link. */}
      <Section className="py-16 sm:py-20">
        <div className="flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-12">
            {/* Foto histórica à esquerda (proporção original 1080×611, sem corte); texto centralizado na vertical.
                No mobile a imagem vem acima do texto. */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
              <Reveal className="overflow-hidden rounded-card">
                <Image
                  src="/images/2005-equipe-fabrica.webp"
                  alt={t('about.story.imageAlt')}
                  width={1080}
                  height={611}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </Reveal>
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
            </div>

            <TrustGroupBlock />
          </div>

          <BigNumbersBlock />
        </div>
      </Section>

      {/* Missão: seção própria, só a mensagem. O globo da marca entra como marca d'água quase invisível. */}
      <Section
        tone="brand"
        className="py-20 sm:py-28 lg:py-32"
        aria-labelledby="mission-title"
        background={
          <GlobeMark
            tone="dark"
            className="absolute -right-24 top-1/2 h-[140%] w-auto -translate-y-1/2 opacity-[0.07] sm:-right-16 lg:right-[4%] lg:h-[170%]"
          />
        }
      >
        <div className="mx-auto max-w-4xl">
          <Reveal as="h2" id="mission-title" className="eyebrow text-white">
            {t('common.ourMission')}
          </Reveal>
          <Reveal as="p" className="mt-8 text-balance text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]">
            {t('about.mission.text')}
          </Reveal>
        </div>
      </Section>

      {/* Princípios: seção independente, três cards brancos (3 colunas no desktop, 2 no tablet, 1 no mobile). */}
      <Section tone="muted" className="py-14 sm:py-20">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {principles.map((principle) => (
            <Reveal
              as="li"
              key={principle.id}
              className="flex flex-col rounded-2xl border border-linha bg-white p-8 shadow-[0_1px_2px_rgba(13,13,13,0.04),0_8px_24px_-12px_rgba(13,13,13,0.08)] md:last:odd:col-span-2 lg:last:odd:col-span-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalto/10 text-cobalto">
                <Icon name={principle.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl">{principle.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-suave">{principle.description}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section className="py-14 sm:py-16">
        <SectionHeading
          align="center"
          eyebrow={t('about.presence.eyebrow')}
          title={t('about.presence.title')}
          intro={t('about.presence.intro')}
        />
        <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          {offices.map((office) => (
            <Reveal as="li" key={office.id} className="border-t-2 border-preto pt-5">
              <p className="flex items-center gap-2 text-lg font-bold">
                <MapPin aria-hidden="true" className="h-5 w-5 text-cobalto" />
                {office.country}
              </p>
              <p className="mt-1 text-sm font-semibold text-cobalto">{office.role}</p>
              <p className="mt-2 text-base leading-relaxed text-suave">{office.detail}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CommitmentSection />

      <CertificationsSection />
    </>
  )
}
