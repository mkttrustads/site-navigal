'use client'

import { Suspense } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import Section from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import ContactTabs from '@/components/forms/ContactTabs'
import { CONTACT_FORM_ANCHOR } from '@/components/layout/ContactFab'
import { useI18n } from '@/lib/i18n/I18nProvider'

export default function ContactPage() {
  const {
    t,
    content: { company, navLabel },
  } = useI18n()

  return (
    <>
      <PageHero
        image="/images/latam-rio.jpg"
        title={t('contact.hero.title')}
        subtitle={t('contact.hero.subtitle')}
        breadcrumb={[
          { name: t('common.home'), path: '/' },
          { name: navLabel('/contact'), path: '/contact' },
        ]}
      />

      <Section tone="marinho">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.4fr] lg:gap-20">
          <aside className="space-y-10">
            <div>
              <Reveal as="p" className="eyebrow text-cobalto-claro">
                {t('contact.getInTouch')}
              </Reveal>
              <Reveal as="h2" className="mt-4 text-[clamp(1.8rem,2.6vw,2.4rem)] text-white">
                {t('contact.help')}
              </Reveal>
            </div>
            <ul className="space-y-6 text-base sm:space-y-8">
              <Reveal as="li" className="flex gap-4">
                <Mail aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-cobalto-claro" />
                <div>
                  <p className="font-semibold text-white">{t('contact.email')}</p>
                  <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center break-all text-white/75 transition hover:text-white">
                    {company.email}
                  </a>
                </div>
              </Reveal>
              <Reveal as="li" className="flex gap-4">
                <Phone aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-cobalto-claro" />
                <div>
                  <p className="font-semibold text-white">{t('contact.phone')}</p>
                  <ul className="space-y-1">
                    {company.phones.map((phone) => (
                      <li key={phone.href}>
                        <a href={phone.href} className="inline-flex min-h-11 items-center text-white/75 transition hover:text-white">
                          {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal as="li" className="flex gap-4">
                <MapPin aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-cobalto-claro" />
                <div>
                  <p className="font-semibold text-white">{t('contact.hq')}</p>
                  <address className="not-italic leading-relaxed text-white/75">
                    {company.address.lines.map((line, index) => (
                      <span key={index} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </Reveal>
            </ul>
          </aside>
          <Reveal id={CONTACT_FORM_ANCHOR} className="scroll-mt-24 rounded-card border border-white/10 bg-white p-6 text-preto shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:p-10">
            <Suspense fallback={null}>
              <ContactTabs />
            </Suspense>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
