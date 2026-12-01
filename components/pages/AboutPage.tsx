'use client'

import Image from 'next/image'
import { MapPin } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import Section, { SectionHeading } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Flag from '@/components/ui/Flag'
import GlobeMark from '@/components/ui/GlobeMark'
import { Reveal } from '@/components/ui/Reveal'
import { BigNumbersBlock, CertificationsSection, CommitmentSection, TrustGroupBlock } from '@/components/sections/Shared'
import { useI18n } from '@/lib/i18n/I18nProvider'

export default function AboutPage() {
  const {
    t,
    content: { navLabel, offices, story },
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
          <Reveal as="p" className="mt-8 text-balance text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.2]">
            {t('about.mission.text')}
          </Reveal>
        </div>
      </Section>

      <Section className="py-14 sm:py-16">
        <SectionHeading
          align="center"
          eyebrow={t('about.presence.eyebrow')}
          title={t('about.presence.title')}
          intro={t('about.presence.intro')}
        />
        {/* Cards lado a lado no desktop, empilhados no mobile. Imagem 16:9 no topo (mesma proporção nos dois). */}
        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {offices.map((office) => (
            <Reveal as="li" key={office.id} className="flex flex-col">
              <div className="relative aspect-video w-full overflow-hidden rounded-card bg-gradient-to-br from-slate-100 to-slate-200">
                {office.image ? (
                  <Image
                    src={office.image}
                    alt={office.imageAlt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <MapPin aria-hidden="true" className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 text-cobalto/30" />
                )}
              </div>
              <p className="mt-5 flex items-center gap-2 text-lg font-bold">
                <MapPin aria-hidden="true" className="h-5 w-5 text-cobalto" />
                {office.country}
                <Flag
                  country={office.id === 'uae' ? 'UAE' : 'Brazil'}
                  className="h-5 w-5 shrink-0 rounded-full ring-1 ring-black/10"
                />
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
