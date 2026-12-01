'use client'

import Image from 'next/image'
import { MapPin } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import Section, { SectionHeading } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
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

      {/* Missão + princípios: uma única faixa azul. Texto e os três blocos à esquerda; a composição de tambores/IBCs
          (PNG recortado, sem moldura) à direita, sobre o azul da seção. No tablet/mobile a imagem vem abaixo do conteúdo. */}
      <Section
        tone="brand"
        className="pb-12 pt-20 sm:pb-14 sm:pt-24 lg:pb-16 lg:pt-28"
        aria-labelledby="mission-title"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:gap-20">
          <div>
            <Reveal as="h2" id="mission-title" className="eyebrow text-white">
              {t('common.ourMission')}
            </Reveal>
            <Reveal as="p" className="mt-8 text-balance text-[clamp(1.25rem,2.4vw,2.125rem)] leading-tight">
              {t('about.mission.text')}
            </Reveal>

            {/* Princípios: 3 colunas iguais de `md` para cima, com divisórias verticais sutis;
                empilhados no mobile, com divisórias horizontais. */}
            <div aria-hidden="true" className="my-8 border-t border-white/25 lg:my-10" />
            <div className="grid grid-cols-1 divide-y divide-white/25 md:grid-cols-3 md:divide-x md:divide-y-0">
              {principles.map((principle) => (
                <Reveal key={principle.id} className="py-6 first:pt-0 last:pb-0 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0">
                  <Icon name={principle.icon} className="h-6 w-6 text-white" />
                  <h3 className="mt-3 text-lg">{principle.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">{principle.description}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mx-auto w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-none">
            <Image
              src="/images/mission-industrial-containers.png"
              alt=""
              width={1034}
              height={1278}
              sizes="(min-width: 1280px) 416px, (min-width: 1024px) 352px, (min-width: 640px) 352px, 288px"
              className="h-auto w-full"
            />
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
