'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Check, CheckCircle2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useI18n } from '@/lib/i18n/I18nProvider'
import { cn } from '@/lib/utils'
import type { FormType } from '@/content/forms'

// Formulários de contato (cotação e fornecedor) em 3 etapas. Os campos, rótulos, opções e a regra de
// obrigatoriedade continuam vindo de content/forms.ts (via `formFields[type]`), e o envio é o mesmo
// POST /api/contact, feito só na última etapa. Os valores moram aqui (estado controlado),
// então sobrevivem a avançar/voltar, a erro de envio e à troca de idioma (o componente não remonta).

const inputClass =
  'w-full rounded-card border border-linha bg-white px-4 py-3 text-base text-preto outline-none transition focus:border-cobalto focus:ring-2 focus:ring-cobalto/20 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:ring-red-600/20'

type StepDef = { labelKey: 'form.stepContact' | 'form.stepCompany' | 'form.stepProducts' | 'form.stepProduct'; titleKey: 'form.step1.title' | 'form.step2.title' | 'form.step3.title' | 'form.step3.quote.title'; fields: readonly string[] }

const STEPS_BY_TYPE: Record<FormType, readonly StepDef[]> = {
  supplier: [
    { labelKey: 'form.stepContact', titleKey: 'form.step1.title', fields: ['name', 'email', 'phone'] },
    { labelKey: 'form.stepCompany', titleKey: 'form.step2.title', fields: ['company', 'country', 'businessType', 'certifications'] },
    { labelKey: 'form.stepProducts', titleKey: 'form.step3.title', fields: ['product', 'specification', 'capacity', 'message'] },
  ],
  quote: [
    { labelKey: 'form.stepContact', titleKey: 'form.step1.title', fields: ['firstName', 'lastName', 'email', 'phone', 'preferredContact'] },
    { labelKey: 'form.stepCompany', titleKey: 'form.step2.title', fields: ['company', 'country', 'businessType'] },
    { labelKey: 'form.stepProduct', titleKey: 'form.step3.quote.title', fields: ['product', 'specification', 'endUse', 'annualVolume', 'message'] },
  ],
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ErrorKey = 'form.invalid.required' | 'form.invalid.email'

const AUTOCOMPLETE: Record<string, string> = {
  email: 'email',
  phone: 'tel',
  company: 'organization',
  name: 'name',
  firstName: 'given-name',
  lastName: 'family-name',
  country: 'country-name',
}

export default function MultiStepForm({ type }: { type: FormType }) {
  const {
    t,
    content: { company, formFields },
  } = useI18n()
  const fields = formFields[type]
  const STEPS = STEPS_BY_TYPE[type]
  const LAST = STEPS.length - 1
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, ErrorKey>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const submitting = useRef(false) // trava síncrona: dois cliques rápidos não geram dois envios
  const root = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  // Depois de trocar de etapa por ação do usuário, o foco vai ao primeiro campo da nova etapa (sem rolar a página).
  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    root.current?.querySelector<HTMLElement>(`[data-step="${step}"] input, [data-step="${step}"] select, [data-step="${step}"] textarea`)?.focus({ preventScroll: true })
  }, [step])

  function validate(names: readonly string[]) {
    const found: Record<string, ErrorKey> = {}
    for (const field of fields) {
      if (!names.includes(field.name)) continue
      const value = (values[field.name] ?? '').trim()
      if (field.required && !value) found[field.name] = 'form.invalid.required'
      else if (field.type === 'email' && value && !EMAIL_RE.test(value)) found[field.name] = 'form.invalid.email'
    }
    setErrors((current) => {
      const next = { ...current }
      for (const name of names) delete next[name]
      return { ...next, ...found }
    })
    return Object.keys(found)
  }

  function goTo(target: number) {
    moved.current = true
    setStep(target)
  }

  async function submit() {
    if (submitting.current) return
    submitting.current = true
    setStatus('sending')
    const data = Object.fromEntries(fields.map((field) => [field.name, values[field.name] ?? '']))
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, type }),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const invalid = validate(STEPS[step].fields)
    if (invalid.length > 0) {
      root.current?.querySelector<HTMLElement>(`#${type}-${invalid[0]}`)?.focus({ preventScroll: true })
      return
    }
    if (step < LAST) {
      goTo(step + 1)
      return
    }
    // Última etapa: confere o formulário inteiro antes de enviar (etapas anteriores já passaram, mas é barato).
    const all = STEPS.flatMap((s) => s.fields)
    const stale = validate(all)
    if (stale.length > 0) {
      goTo(STEPS.findIndex((s) => s.fields.includes(stale[0])))
      return
    }
    void submit()
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start gap-4 rounded-card border border-cobalto/30 bg-cobalto/5 p-8" role="status">
        <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-cobalto" />
        <h3 className="text-2xl">{t('form.thanks')}</h3>
        <p className="text-base leading-relaxed text-suave">{t('form.thanksBody')}</p>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <div ref={root}>
      <nav aria-label={t(type === 'quote' ? 'form.progress.quote' : 'form.progress')} className="mb-8">
        <ol className="flex items-start sm:items-center">
          {STEPS.map((s, index) => {
            const done = index < step
            const current = index === step
            const circle = (
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300',
                  done && 'border-cobalto bg-cobalto text-white',
                  current && 'border-cobalto bg-cobalto text-white ring-4 ring-cobalto/15',
                  !done && !current && 'border-linha bg-white text-suave'
                )}
              >
                {done ? <Check aria-hidden="true" className="h-4 w-4" /> : index + 1}
              </span>
            )
            const label = (
              <span className={cn('text-xs sm:text-sm', current ? 'font-semibold text-preto' : done ? 'font-medium text-cobalto' : 'text-suave')}>
                {t(s.labelKey)}
                {done && <span className="sr-only"> ({t('form.stepDone')})</span>}
              </span>
            )
            return (
              <li key={s.labelKey} className="contents">
                {index > 0 && (
                  <span aria-hidden="true" className="mx-2 mt-[15px] h-0.5 min-w-4 flex-1 overflow-hidden rounded-full bg-linha sm:mx-4 sm:mt-0">
                    <span
                      className={cn('block h-full origin-left bg-cobalto transition-transform duration-500 motion-reduce:transition-none', index <= step ? 'scale-x-100' : 'scale-x-0')}
                    />
                  </span>
                )}
                {done ? (
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    disabled={sending}
                    aria-label={t('form.stepBack', { step: index + 1 })}
                    className="flex flex-col items-center gap-1.5 rounded-card outline-none focus-visible:ring-2 focus-visible:ring-cobalto/40 sm:flex-row sm:gap-2.5"
                  >
                    {circle}
                    {label}
                  </button>
                ) : (
                  <span aria-current={current ? 'step' : undefined} className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5">
                    {circle}
                    {label}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </nav>

      <form onSubmit={onSubmit} noValidate>
        {/* Só a etapa ativa é montada: os botões ficam logo abaixo dos campos e acompanham a altura de cada etapa.
            Os valores vivem no estado do componente, então nada se perde ao trocar de etapa. */}
        {STEPS.map((s, index) => {
          if (index !== step) return null
          return (
            <div key={s.labelKey} data-step={index} className="supplier-step-in">
              <p className="text-sm font-semibold uppercase tracking-wide text-cobalto">{t('form.stepOf', { current: index + 1, total: STEPS.length })}</p>
              <h3 className="mb-6 mt-1 text-xl">{t(s.titleKey)}</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                {s.fields.map((name) => {
                  const field = fields.find((f) => f.name === name)
                  if (!field) return null
                  const id = `${type}-${field.name}`
                  const error = errors[field.name]
                  const common = {
                    id,
                    name: field.name,
                    value: values[field.name] ?? '',
                    'aria-invalid': error ? true : undefined,
                    'aria-describedby': error ? `${id}-error` : undefined,
                  }
                  const onChange = (value: string) => {
                    setValues((current) => ({ ...current, [field.name]: value }))
                    if (error) setErrors((current) => {
                      const { [field.name]: _removed, ...rest } = current
                      return rest
                    })
                  }
                  return (
                    <div key={name} className={cn(field.wide && 'sm:col-span-2')}>
                      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-preto">
                        {field.label}
                        {field.required && (
                          <span className="text-cobalto" aria-hidden="true">
                            {' '}
                            *
                          </span>
                        )}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea {...common} rows={5} maxLength={2000} onChange={(e) => onChange(e.target.value)} className={inputClass} />
                      ) : field.type === 'select' ? (
                        <select {...common} onChange={(e) => onChange(e.target.value)} className={inputClass}>
                          <option value="" disabled>
                            {t('form.select')}
                          </option>
                          {field.options?.map((option) => (
                            // O valor enviado fica em inglês; só o texto exibido é traduzido.
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          {...common}
                          type={field.type ?? 'text'}
                          required={field.required}
                          placeholder={field.placeholder}
                          autoComplete={AUTOCOMPLETE[field.name]}
                          onChange={(e) => onChange(e.target.value)}
                          className={inputClass}
                        />
                      )}
                      {error && (
                        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-700">
                          {t(error)}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}

        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-suave">
            <span className="text-cobalto">*</span> {t('form.required')}
          </p>
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            {step > 0 && (
              <Button type="button" variant="outline" onClick={() => goTo(step - 1)} disabled={sending} className="text-preto disabled:opacity-60 hover:!bg-off-white">
                {t('form.back')}
              </Button>
            )}
            <Button type="submit" arrow={step < LAST || !sending} disabled={sending} className="disabled:opacity-60">
              {sending ? t('form.sending') : step < LAST ? t('form.continue') : t(type === 'quote' ? 'form.submit.quote' : 'form.submit.supplier')}
            </Button>
          </div>
        </div>

        {status === 'error' && (
          <p role="alert" className="mt-5 rounded-card border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {t('form.error')}{' '}
            <a href={`mailto:${company.email}`} className="font-semibold underline">
              {company.email}
            </a>
            .
          </p>
        )}
      </form>
    </div>
  )
}
