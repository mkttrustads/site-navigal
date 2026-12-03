'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n/I18nProvider'
import { OPEN_PREFERENCES_EVENT } from '@/lib/consent/config'

/**
 * Rodapé do site: marca à esquerda, três colunas de links à direita e barra de copyright, sobre o
 * azul-marinho da Navigal, com as logos negativas (Navigal e Trust Group) e a assinatura
 * "A company of Trust Group".
 *
 * O fundo é transparente de propósito: quem pinta é o contêiner de `CtaFooter` (`bg-marinho`), sólido
 * em azul-marinho, logo abaixo do CTA de fundo branco. Não tem borda superior (nenhuma linha na emenda). O anel de foco dos links é
 * branco: o cobalto padrão do site tem só ~2,4:1 sobre o marinho.
 *
 * Entrada: a marca e cada coluna de links surgem em sequência quando o rodapé chega à tela, e a barra de copyright
 * por último (scroll reveal, ver `Reveal`). Só o conteúdo anima; o fundo e a emenda com o CTA ficam fixos.
 */
export default function Footer() {
  const {
    t,
    locale,
    content: { company, primaryNav, industries },
  } = useI18n()
  // Cada idioma baixa a própria versão dos documentos legais (PDFs em /public/documents, abertos numa nova aba para leitura no navegador).
  const docSuffix = locale === 'pt' ? 'pt-br' : locale
  const privacyPolicyFile = `/documents/privacy-policy-${docSuffix}.pdf`
  const termsFile = `/documents/terms-of-use-${docSuffix}.pdf`
  const legalLink = 'inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:text-white'
  const year = new Date().getFullYear()

  const heading = 'eyebrow mb-5 border-b border-white/15 pb-3 text-white'
  const link = 'inline-flex min-h-11 items-center text-base text-white/75 transition-colors hover:text-cobalto-claro'

  return (
    <footer className="relative text-white [&_a:focus-visible]:outline-white">
      {/* Respiro vertical do conteúdo — topo: 80px (celular/tablet) e 96px (≥ lg); base, até a linha do
          copyright: 64px, 80px e 96px. Largura do contêiner e alinhamento das colunas não mudam. */}
      <div className="mx-auto max-w-site px-6 pb-10 pt-14 sm:pb-16 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:justify-between">
          <Reveal className="flex max-w-sm flex-col gap-5">
            <Link href="/" aria-label={t('footer.homeLabel')} className="w-fit">
              <Image
                src="/brand/navigal-logo-white.png"
                alt="Navigal Trading Solutions Limited"
                width={809}
                height={520}
                className="h-[4.5rem] w-auto"
              />
            </Link>
            <p className="text-pretty text-base leading-relaxed text-white/70">{t('footer.description')}</p>
            <a
              href="https://trust.group"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-3 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            >
              {t('footer.companyOf')}
              <Image
                src="/brand/trust-group-horizontal-white.png"
                alt="Trust Group"
                width={1135}
                height={294}
                className="h-7 w-auto"
              />
            </a>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-3 sm:gap-10 lg:grid-cols-[repeat(3,auto)] lg:gap-14">
            <Reveal>
              <h3 className={heading}>Navigal</h3>
              <ul>
                {primaryNav.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h3 className={heading}>{t('common.industries')}</h3>
              <ul>
                {industries.slice(0, 6).map((industry) => (
                  <li key={industry.slug}>
                    <Link href={`/products?industry=${industry.slug}`} className={link}>
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h3 className={heading}>{t('footer.contact')}</h3>
              <ul className="text-base text-white/75">
                <li>
                  <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center break-words transition-colors hover:text-cobalto-claro">
                    {company.email}
                  </a>
                </li>
                {company.phones.map((phone) => (
                  <li key={phone.href}>
                    {/* Identificação da equipe comercial, acima do telefone (texto simples, fora do link). */}
                    <p className="pt-2 text-sm font-normal leading-snug text-white/75">{t('common.salesTeamBrazil')}</p>
                    <a href={phone.href} className="-mt-1 inline-flex min-h-11 items-center transition-colors hover:text-cobalto-claro">
                      <Image src="/icons/flag-br.svg" alt="Brasil" width={20} height={14} className="mr-2 h-3.5 w-5 shrink-0" />
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li className="pt-2 text-sm leading-relaxed text-white/65">
                  {company.address.lines.map((line, index) => (
                    <span key={index} className="block">
                      {line}
                    </span>
                  ))}
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <Reveal
          variant="fade"
          className="mx-auto flex max-w-site flex-col gap-2 px-6 pb-24 sm:flex-wrap pt-6 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between sm:pt-7"
        >
          <p>
            © {year} {company.legalName}. {t('footer.rights')}
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a href={termsFile} target="_blank" rel="noopener noreferrer" className={legalLink}>
              {t('footer.termsOfUse')}
              <span className="sr-only"> ({t('footer.opensInNewTab')})</span>
            </a>
            <a href={privacyPolicyFile} target="_blank" rel="noopener noreferrer" className={legalLink}>
              {t('footer.privacyPolicy')}
              <span className="sr-only"> ({t('footer.opensInNewTab')})</span>
            </a>
            {/* Reabre a central de preferências (CookieConsent, montado no layout): o visitante muda ou revoga a escolha a qualquer momento. */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
              className={`${legalLink} w-fit text-left`}
            >
              {t('footer.cookiePreferences')}
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
