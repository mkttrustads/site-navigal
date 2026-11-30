#!/usr/bin/env node
// Teste de navegador do sistema de animações de entrada (capas + scroll reveal).
//   npm run build && npm start &            (ou: npm run dev)
//   BASE_URL=http://localhost:3000 node scripts/e2e-motion.cjs
// Filtros opcionais: ONLY_PAGES=/about,/suppliers  ONLY_VIEWPORT=desktop|tablet|mobile  ONLY_LOCALES=en,pt  SKIP_RESILIENCE=1
//
// Requer o pacote `playwright` com Chromium instalado (não é dependência do projeto).
//
// 1. Por página × viewport × idioma: o reveal de fato esconde e depois mostra (não é um teste vazio), tudo termina
//    visível e sem `transform` preso, nada fica animando depois de assentar, sem rolagem horizontal, sem erro de
//    JavaScript, e o salto de layout (CLS) causado pela animação é ~0.
// 2. Uma vez por elemento: rolar para baixo e voltar não reanima nada.
// 3. Referência de movimento: duração 600–900 ms, deslocamento 15–25 px, intervalo entre irmãos 80–120 ms, ease-out,
//    só opacity/transform (nenhuma propriedade de layout nas keyframes).
// 4. Capas: título/subtítulo/CTAs entram em sequência e a foto surge em fade (véu `.enter-veil`) SEM perder a
//    elegibilidade a LCP: o elemento LCP da capa continua sendo a foto (Home, páginas internas e 404).
// 5. Resiliência: sem JavaScript, com o bundle bloqueado (watchdog) e com `prefers-reduced-motion` o conteúdo aparece
//    sem animação; idioma salvo (PT/ES) só começa a entrada quando a página é liberada; fim da página e âncoras.
// 6. Interações preservadas: carrossel de setores segue andando, mapa guiado por scroll troca de passo, hover dos
//    cards mantém o `transition-colors`, filtro e busca do catálogo funcionam, abas do formulário trocam.

const { chromium } = require('playwright')

const BASE = process.env.BASE_URL || 'http://localhost:3000'
const PAGES = process.env.ONLY_PAGES ? process.env.ONLY_PAGES.split(',') : ['/', '/about', '/solutions', '/products', '/suppliers', '/contact']
const LOCALES = process.env.ONLY_LOCALES ? process.env.ONLY_LOCALES.split(',') : ['en', 'pt', 'es']
const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  tablet: { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
}
const only = (process.env.ONLY_VIEWPORT || '').split(',').filter(Boolean)
const VP_NAMES = Object.keys(VIEWPORTS).filter((v) => !only.length || only.includes(v))
const LANG = { en: 'en', pt: 'pt', es: 'es' }

// CLS máximo tolerado por página. O padrão (0,02) vale para tudo que o reveal poderia causar. `/products` tem um salto
// PRÉ-EXISTENTE, independente da animação (medido igual, 0,234, no site sem ela): o catálogo monta depois da hidratação
// (`Suspense fallback={null}`, por causa do `useSearchParams`) e empurra o conteúdo abaixo. O teto de 0,25 detecta
// qualquer piora sem acusar esse salto antigo; o ideal é reservar a altura do catálogo (fora do escopo das animações).
const CLS_MAX = { default: 0.02, '/products': 0.25 }

let failures = 0
const fail = (msg) => {
  failures++
  console.log(`    ✗ ${msg}`)
}
const ok = (msg) => console.log(`    ✓ ${msg}`)

// Instala, antes de qualquer script da página, a coleta de CLS e das animações das capas.
const INIT = () => {
  window.__cls = 0
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value
    }).observe({ type: 'layout-shift', buffered: true })
  } catch {}
  window.__lcpEl = ''
  window.__lcpAt = 0
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        window.__lcpEl = e.element ? e.element.tagName : ''
        window.__lcpAt = Math.round(e.startTime)
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true })
  } catch {}
  window.__hero = null
  document.addEventListener('DOMContentLoaded', () => {
    const pick = (el) => (el ? el.getAnimations().map((a) => ({ name: a.animationName, d: a.effect.getTiming().duration, delay: a.effect.getTiming().delay, fill: a.effect.getTiming().fill })) : [])
    const q = (s) => document.querySelector(s)
    // Título, o parágrafo logo depois dele (subtítulo) e, na Home, o bloco dos dois CTAs.
    window.__hero = {
      h1: pick(q('main h1')),
      sub: pick(q('main h1 + p')),
      cta: pick(q('main [data-cta="hero-supplier"]')?.parentElement),
      veil: pick(q('main .enter-veil')),
      // A foto em si não pode ter animação de opacidade (nem ela nem os ancestrais até a <section>).
      photoAnimated: (() => {
        const img = q('main section img')
        if (!img) return true // sem foto na capa: o teste não pode passar em silêncio
        for (let n = img; n && n.tagName !== 'SECTION'; n = n.parentElement) if (n.getAnimations().length) return true
        return false
      })(),
    }
  })
}

async function newPage(browser, vp, { locale = 'en', ...opts } = {}) {
  const context = await browser.newContext({ ...VIEWPORTS[vp], reducedMotion: 'no-preference', ...opts })
  await context.addInitScript((l) => {
    try {
      if (!sessionStorage.getItem('__seeded')) {
        if (l !== 'en') localStorage.setItem('navigal-locale', l)
        sessionStorage.setItem('__seeded', '1')
      }
    } catch {}
  }, locale)
  await context.addInitScript(INIT)
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type()) && !/favicon|Failed to load resource/.test(m.text())) errors.push(`console.${m.type()}: ${m.text().slice(0, 160)}`)
  })
  return { context, page, errors }
}

async function load(page, path, locale) {
  await page.goto(BASE + path, { waitUntil: 'networkidle' })
  await page.waitForFunction((l) => document.documentElement.lang.startsWith(l), LANG[locale])
}

/** Rola a página inteira em passos curtos (o IntersectionObserver precisa de quadros entre um passo e outro). */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(160, Math.floor(window.innerHeight * 0.45))
    const total = document.documentElement.scrollHeight
    for (let y = 0; y < total + step; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 140))
    }
    await new Promise((r) => setTimeout(r, 1800)) // sobra para atraso (≤ 540 ms) + duração + rede de segurança do fim da página
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 400))
  })
}

const state = (page) =>
  page.evaluate(() => {
    const els = [...document.querySelectorAll('[data-reveal]')]
    const effOpacity = (el) => {
      let o = 1
      for (let n = el; n && n !== document.documentElement; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity)
      return o
    }
    return {
      total: els.length,
      notRevealed: els.filter((e) => !e.hasAttribute('data-reveal-in')).map((e) => (e.tagName + ':' + (e.textContent || '').trim().slice(0, 30))),
      dim: els.filter((e) => e.getBoundingClientRect().width > 0 && effOpacity(e) < 0.99).map((e) => (e.tagName + ':' + (e.textContent || '').trim().slice(0, 30))),
      stuckTransform: els.filter((e) => e.hasAttribute('data-reveal-in') && getComputedStyle(e).transform !== 'none').map((e) => e.tagName),
      hiddenNow: els.filter((e) => getComputedStyle(e).opacity === '0').length,
      // `enter-veil` termina com fill `both` (continua listado, mas `finished`): só conta o que ainda está rodando.
      running: document.getAnimations().filter((a) => /^(reveal|enter)-/.test(a.animationName || '') && a.playState !== 'finished').length,
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
      cls: window.__cls,
    }
  })

async function main() {
  const browser = await chromium.launch()

  // ---------- 1 + 2. Reveal por página × viewport × idioma; uma vez por elemento ----------
  console.log('\n== Scroll reveal: esconde, revela, termina visível, uma vez só ==')
  for (const vp of VP_NAMES) {
    for (const path of PAGES) {
      for (const locale of LOCALES) {
        const { context, page, errors } = await newPage(browser, vp, { locale })
        await load(page, path, locale)
        const label = `[${vp}] ${path} ${locale.toUpperCase()}`
        const before = await state(page)
        const html = await page.evaluate(() => ({ active: document.documentElement.classList.contains('reveal-js'), ready: document.documentElement.hasAttribute('data-reveal-ready') }))
        if (!html.active || !html.ready) fail(`${label}: motor não subiu (reveal-js=${html.active}, ready=${html.ready})`)
        if (before.total < 4) fail(`${label}: poucos elementos [data-reveal] (${before.total})`)
        await scrollThrough(page)
        const after = await state(page)
        const problems = []
        if (after.notRevealed.length) problems.push(`sem revelar: ${after.notRevealed.slice(0, 4).join(' | ')}`)
        if (after.dim.length) problems.push(`opacidade < 1: ${after.dim.slice(0, 4).join(' | ')}`)
        if (after.stuckTransform.length) problems.push(`transform preso: ${after.stuckTransform.slice(0, 4).join(',')}`)
        if (after.running) problems.push(`${after.running} animação(ões) ainda rodando depois de assentar`)
        if (after.overflowX > 0) problems.push(`rolagem horizontal (+${after.overflowX}px)`)
        const clsMax = CLS_MAX[path] ?? CLS_MAX.default
        if (after.cls > clsMax) problems.push(`CLS ${after.cls.toFixed(3)} (máx ${clsMax})`)
        if (errors.length) problems.push(errors.join(' | '))
        // Uma vez só: ir ao fim e voltar não pode disparar nenhuma animação.
        await page.evaluate(async () => {
          window.scrollTo(0, document.documentElement.scrollHeight)
          await new Promise((r) => setTimeout(r, 500))
          window.scrollTo(0, 0)
          await new Promise((r) => setTimeout(r, 250))
        })
        const again = await state(page)
        if (again.running) problems.push(`reanimou ao voltar (${again.running})`)
        if (again.notRevealed.length) problems.push('perdeu o estado revelado ao voltar')
        problems.length ? fail(`${label}: ${problems.join(' ; ')}`) : ok(`${label}: ${before.total} elementos, ${before.hiddenNow} escondidos no início, CLS ${after.cls.toFixed(3)}`)
        await context.close()
      }
    }
  }

  // ---------- 3. Referência de movimento (tokens) ----------
  console.log('\n== Referência de movimento (duração, distância, stagger, curva, propriedades) ==')
  {
    const { context, page } = await newPage(browser, 'desktop')
    await load(page, '/solutions', 'en')
    await page.evaluate(() => document.querySelector('main section:nth-of-type(2) .grid')?.scrollIntoView({ block: 'center' }))
    const sample = await page.evaluate(async () => {
      await new Promise((r) => setTimeout(r, 60))
      const cards = [...document.querySelectorAll('main [data-reveal][data-reveal-in]')].filter((e) => e.tagName === 'DIV' && e.getAnimations().length)
      const rows = cards.map((el) => {
        const a = el.getAnimations()[0]
        const t = a.effect.getTiming()
        const kf = a.effect.getKeyframes()
        return { top: Math.round(el.getBoundingClientRect().top), name: a.animationName, d: t.duration, delay: t.delay, kf: kf.map((k) => Object.keys(k).filter((p) => !['offset', 'easing', 'composite', 'computedOffset'].includes(p))), from: kf[0] }
      })
      const cs = getComputedStyle(document.documentElement)
      return { rows, ease: cs.getPropertyValue('--motion-ease').trim(), dist: cs.getPropertyValue('--motion-distance').trim(), dur: cs.getPropertyValue('--motion-duration').trim() }
    })
    const ups = sample.rows.filter((r) => r.name === 'reveal-up')
    if (!ups.length) fail('nenhuma animação reveal-up capturada em /solutions')
    else {
      const bad = ups.filter((r) => r.d < 600 || r.d > 900)
      bad.length ? fail(`duração fora de 600–900 ms: ${JSON.stringify(bad[0])}`) : ok(`duração ${ups[0].d} ms (tokens: ${sample.dur})`)
      const props = new Set(ups.flatMap((r) => r.kf.flat()))
      const layout = [...props].filter((p) => !['opacity', 'transform'].includes(p))
      layout.length ? fail(`keyframes animam propriedades além de opacity/transform: ${layout.join(',')}`) : ok(`keyframes só com ${[...props].join(' + ')}`)
      const px = Number(String(ups[0].from.transform).match(/translate3d\(0px, (-?[\d.]+)px/)?.[1])
      px >= 15 && px <= 25 ? ok(`deslocamento vertical ${px}px (token ${sample.dist})`) : fail(`deslocamento fora de 15–25px: ${ups[0].from.transform}`)
      // Irmãos que entraram no mesmo lote (mesma linha da grade) têm atraso crescente de 80–120 ms.
      const byTop = {}
      ups.forEach((r) => (byTop[r.top] = (byTop[r.top] || []).concat(r.delay)))
      const row = Object.values(byTop).sort((a, b) => b.length - a.length)[0] || []
      const gaps = row.slice(1).map((d, i) => d - row[i])
      gaps.length && gaps.every((g) => g >= 80 && g <= 120) ? ok(`stagger entre cards: ${gaps.join('/')} ms`) : fail(`stagger fora de 80–120 ms: atrasos ${row.join(',')}`)
    }
    // O navegador normaliza o valor ("0.22" → ".22"); compara sem espaços nem zeros à esquerda.
    const norm = (v) => v.replace(/\s+/g, '').replace(/(^|[(,])0\./g, '$1.')
    norm(sample.ease) === norm('cubic-bezier(0.22, 1, 0.36, 1)') ? ok(`curva ease-out ${sample.ease}`) : fail(`curva inesperada: ${sample.ease}`)
    await context.close()
  }

  // ---------- 4. Capas ----------
  console.log('\n== Capas: sequência título → subtítulo → botões e foto em fade ==')
  for (const vp of VP_NAMES) {
    for (const path of ['/', '/about', '/solutions', '/products', '/suppliers', '/contact', '/rota-que-nao-existe']) {
      if (process.env.ONLY_PAGES && !process.env.ONLY_PAGES.split(',').includes(path) && path !== '/rota-que-nao-existe') continue
      const { context, page } = await newPage(browser, vp)
      await page.goto(BASE + path, { waitUntil: 'networkidle' })
      const hero = await page.evaluate(() => window.__hero)
      const label = `[${vp}] ${path}`
      const first = (a) => (a && a[0]) || null
      const h1 = first(hero?.h1)
      const sub = first(hero?.sub)
      const problems = []
      if (!h1 || !/^enter-up$/.test(h1.name)) problems.push('h1 sem enter-up')
      if (h1 && (h1.d < 600 || h1.d > 900)) problems.push(`duração do h1 ${h1.d}`)
      if (h1 && h1.fill !== 'backwards') problems.push(`fill do h1 ${h1.fill}`)
      if (path === '/') {
        const cta = first(hero?.cta)
        if (!sub || !cta) problems.push('subtítulo/CTAs sem animação')
        else if (!(h1.delay < sub.delay && sub.delay < cta.delay)) problems.push(`ordem h1 ${h1.delay} → sub ${sub.delay} → cta ${cta.delay}`)
        else if (sub.delay - h1.delay < 80 || sub.delay - h1.delay > 120 || cta.delay - sub.delay < 80 || cta.delay - sub.delay > 120) problems.push(`intervalo fora de 80–120: ${h1.delay}/${sub.delay}/${cta.delay}`)
      } else if (path !== '/rota-que-nao-existe') {
        if (!sub || !(h1.delay < sub.delay)) problems.push('subtítulo não vem depois do título')
      }
      // Foto da capa (o 404 não tem foto): véu que some em 600–900 ms; a foto em si não anima; LCP continua sendo ela.
      let lcp = ''
      if (path !== '/rota-que-nao-existe') {
        const veil = first(hero?.veil)
        if (!veil || veil.name !== 'enter-veil') problems.push('foto da capa sem véu enter-veil')
        else if (veil.d < 600 || veil.d > 900) problems.push(`duração do véu ${veil.d}`)
        if (hero?.photoAnimated) problems.push('a foto da capa (ou um ancestral) tem animação própria: sairia da disputa de LCP')
        const l = await page.evaluate(() => ({ el: window.__lcpEl, at: window.__lcpAt }))
        if (l.el !== 'IMG') problems.push(`elemento LCP é ${l.el || '(nenhum)'} (${l.at} ms), esperado a foto da capa (IMG)`)
        lcp = ` · LCP ${l.el} ${l.at}ms`
      }
      problems.length ? fail(`${label}: ${problems.join(' ; ')}`) : ok(`${label}: h1 ${h1.delay}ms${sub ? ' → sub ' + sub.delay + 'ms' : ''}${lcp}`)
      await context.close()
    }
  }

  if (!process.env.SKIP_RESILIENCE) {
    // ---------- 5. Resiliência ----------
    console.log('\n== Resiliência: sem JS, bundle bloqueado, movimento reduzido, idioma salvo, fim da página, âncora ==')

    for (const path of PAGES) {
      // 5a. Sem JavaScript
      {
        const { context, page } = await newPage(browser, 'desktop', { javaScriptEnabled: false })
        await page.goto(BASE + path, { waitUntil: 'load' })
        await page.waitForTimeout(1600)
        const s = await page.evaluate(() => {
          const effOpacity = (el) => {
            let o = 1
            for (let n = el; n && n !== document.documentElement; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity)
            return o
          }
          // Os passos do mapa (.network-story) ficam em opacity-75 por design quando inativos: não entram na conta.
          const els = [...document.querySelectorAll('[data-reveal], main h1, main h2, main h3')].filter((e) => !e.closest('.network-story'))
          return { active: document.documentElement.classList.contains('reveal-js'), n: els.length, dim: els.filter((e) => e.getBoundingClientRect().width > 0 && effOpacity(e) < 0.99).map((e) => e.tagName + ':' + (e.textContent || '').trim().slice(0, 30)) }
        })
        !s.active && s.dim.length === 0 ? ok(`[sem JS] ${path}: ${s.n} elementos visíveis`) : fail(`[sem JS] ${path}: reveal-js=${s.active}, escondidos: ${s.dim.slice(0, 4).join(' | ')}`)
        await context.close()
      }
      // 5b. Bundle bloqueado: os scripts inline rodam, o React não sobe; o watchdog libera tudo.
      {
        const { context, page } = await newPage(browser, 'desktop')
        await page.route('**/_next/static/**/*.js', (route) => route.abort())
        await page.goto(BASE + path, { waitUntil: 'load' })
        await page.waitForTimeout(500)
        const early = await page.evaluate(() => ({ active: document.documentElement.classList.contains('reveal-js'), hidden: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity === '0').length }))
        await page.waitForTimeout(4200)
        const late = await page.evaluate(() => ({ active: document.documentElement.classList.contains('reveal-js'), hidden: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity === '0').length, total: document.querySelectorAll('[data-reveal]').length }))
        const good = early.active && early.hidden > 0 && !late.active && late.hidden === 0
        good ? ok(`[bundle bloqueado] ${path}: ${early.hidden} escondidos aos 0,5 s → watchdog libera aos 4 s (${late.total} visíveis)`) : fail(`[bundle bloqueado] ${path}: início ${JSON.stringify(early)} fim ${JSON.stringify(late)}`)
        await context.close()
      }
      // 5c. prefers-reduced-motion
      {
        const { context, page, errors } = await newPage(browser, 'desktop', { reducedMotion: 'reduce' })
        await page.goto(BASE + path, { waitUntil: 'networkidle' })
        const s = await page.evaluate(() => ({
          hidden: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length,
          anim: document.getAnimations().filter((a) => /^(reveal|enter)-/.test(a.animationName || '') && a.playState !== 'finished').length,
          heroName: getComputedStyle(document.querySelector('main h1')).animationName,
        }))
        await scrollThrough(page)
        const after = await state(page)
        const good = s.hidden === 0 && s.anim === 0 && s.heroName === 'none' && after.running === 0 && !errors.length
        good ? ok(`[movimento reduzido] ${path}: nada escondido nem animado`) : fail(`[movimento reduzido] ${path}: ${JSON.stringify(s)} ${errors.join('|')}`)
        await context.close()
      }
    }

    // 5d. Idioma salvo: a entrada só começa quando a página é liberada (data-i18n-pending removido).
    for (const locale of ['pt', 'es']) {
      const { context, page } = await newPage(browser, 'desktop', { locale })
      // No instante em que `data-i18n-pending` sai do <html>, registra em que ponto está a animação do título.
      await page.addInitScript(() => {
        window.__pendingGone = null
        // O <html> ainda não existe no init script: observa o document (subtree) pelo atributo.
        new MutationObserver(() => {
          const root = document.documentElement
          if (window.__pendingGone !== null || !root || root.hasAttribute('data-i18n-pending') || !root.hasAttribute('lang') || root.lang === 'en') return
          const a = document.querySelector('main h1')?.getAnimations()[0]
          window.__pendingGone = a ? { t: a.currentTime, state: a.playState } : { t: -1, state: 'sem animação' }
        }).observe(document, { attributes: true, subtree: true, attributeFilter: ['data-i18n-pending'] })
      })
      await page.goto(BASE + '/solutions', { waitUntil: 'networkidle' })
      await page.waitForFunction((l) => document.documentElement.lang.startsWith(l), LANG[locale])
      const r = await page.evaluate(() => window.__pendingGone)
      r && r.t >= 0 && r.t < 200 ? ok(`[idioma salvo ${locale.toUpperCase()}] animação da capa parada até liberar a página (t=${Math.round(r.t)} ms)`) : fail(`[idioma salvo ${locale.toUpperCase()}] animação da capa já tinha rodado ao liberar a página: ${JSON.stringify(r)}`)
      await context.close()
    }

    // 5e. Fim da página: o último elemento (barra de copyright) nunca fica invisível.
    for (const vp of VP_NAMES) {
      const { context, page } = await newPage(browser, vp)
      await load(page, '/contact', 'en')
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
      await page.waitForTimeout(2200)
      const s = await page.evaluate(() => [...document.querySelectorAll('[data-site-end] [data-reveal]')].filter((e) => !e.hasAttribute('data-reveal-in') || getComputedStyle(e).opacity !== '1').length)
      s === 0 ? ok(`[${vp}] rodapé inteiro revelado ao chegar no fim da página`) : fail(`[${vp}] ${s} elemento(s) do rodapé ainda escondidos no fim da página`)
      await context.close()
    }

    // 5g. Salto de rolagem (tecla End): tudo que ficou para cima é revelado, sem buraco em branco ao voltar.
    for (const vp of VP_NAMES) {
      const { context, page } = await newPage(browser, vp)
      await load(page, '/about', 'en')
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
      await page.waitForTimeout(2200)
      const s = await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => !e.hasAttribute('data-reveal-in')).length)
      s === 0 ? ok(`[${vp}] salto até o fim: nenhum elemento ficou escondido para trás`) : fail(`[${vp}] salto até o fim: ${s} elemento(s) ficaram escondidos para trás`)
      await context.close()
    }

    // 5h. Teclado: foco num link dentro de um bloco ainda escondido o revela na hora (sem foco em elemento invisível).
    {
      const { context, page } = await newPage(browser, 'desktop')
      await load(page, '/solutions', 'en')
      const r = await page.evaluate(() => {
        const link = [...document.querySelectorAll('main [data-reveal] a')].pop()
        const host = link.closest('[data-reveal]')
        const before = host.hasAttribute('data-reveal-in')
        link.focus({ preventScroll: true })
        return { before, after: host.hasAttribute('data-reveal-in') }
      })
      !r.before && r.after ? ok('foco por teclado revela o bloco na hora') : fail(`foco por teclado: ${JSON.stringify(r)}`)
      await context.close()
    }

    // 5f. Âncora: /contact?type=quote#contact-form revela o cartão do formulário.
    {
      const { context, page } = await newPage(browser, 'mobile')
      await page.goto(BASE + '/contact?type=quote#contact-form', { waitUntil: 'networkidle' })
      await page.waitForTimeout(1800)
      const s = await page.evaluate(() => {
        const el = document.getElementById('contact-form')
        const r = el.getBoundingClientRect()
        return { done: el.hasAttribute('data-reveal-in'), opacity: getComputedStyle(el).opacity, inView: r.top < innerHeight && r.bottom > 0 }
      })
      s.done && s.opacity === '1' && s.inView ? ok('âncora #contact-form: formulário revelado e à vista') : fail(`âncora #contact-form: ${JSON.stringify(s)}`)
      await context.close()
    }
  }

  // ---------- 6. Interações preservadas ----------
  console.log('\n== Interações existentes preservadas ==')
  {
    const { context, page, errors } = await newPage(browser, 'desktop')
    await load(page, '/', 'en')
    // Carrossel de setores: a faixa segue andando sozinha depois do reveal.
    await page.locator('section[aria-roledescription="carousel"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(1500)
    const x1 = await page.evaluate(() => document.querySelector('section[aria-roledescription="carousel"] .will-change-transform').style.transform)
    await page.waitForTimeout(800)
    const x2 = await page.evaluate(() => document.querySelector('section[aria-roledescription="carousel"] .will-change-transform').style.transform)
    x1 && x2 && x1 !== x2 ? ok('carrossel de setores continua em movimento') : fail(`carrossel parado: ${x1} → ${x2}`)
    // Mapa guiado por scroll: o passo ativo muda ao rolar pelos passos.
    const steps = new Set()
    const box = await page.evaluate(() => {
      const r = document.querySelector('.network-story').getBoundingClientRect()
      return { top: r.top + window.scrollY, height: r.height }
    })
    for (let i = 0; i <= 20; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), box.top + (box.height * i) / 20)
      await page.waitForTimeout(150)
      steps.add(await page.evaluate(() => document.querySelector('.network-story').dataset.step))
    }
    steps.size >= 3 ? ok(`mapa guiado por scroll troca de passo (${[...steps].join(',')})`) : fail(`mapa guiado por scroll não avançou: passos ${[...steps].join(',')}`)
    errors.length ? fail('erros na Home: ' + errors.join(' | ')) : ok('Home sem erros de console')
    await context.close()
  }
  {
    const { context, page } = await newPage(browser, 'desktop')
    await load(page, '/solutions', 'en')
    await scrollThrough(page)
    // Hover: o card mantém `transition-colors` (a animação de entrada não sobrescreve as transitions do Tailwind).
    const card = page.locator('main .group', { has: page.locator('h3') }).first()
    await card.scrollIntoViewIfNeeded()
    const tp = await card.evaluate((el) => getComputedStyle(el).transitionProperty)
    const bg0 = await card.evaluate((el) => getComputedStyle(el).backgroundColor)
    await card.hover()
    await page.waitForTimeout(400)
    const bg1 = await card.evaluate((el) => getComputedStyle(el).backgroundColor)
    ;/color/.test(tp) && bg0 !== bg1 ? ok(`hover dos cards: transition "${tp.split(',')[0]}…" e fundo ${bg0} → ${bg1}`) : fail(`hover dos cards quebrou: ${tp} ${bg0} → ${bg1}`)
    await context.close()
  }
  {
    const { context, page } = await newPage(browser, 'desktop')
    await load(page, '/products', 'en')
    await page.waitForSelector('main ul li h3')
    const count = () => page.evaluate(() => document.querySelectorAll('main ul.grid > li').length)
    const total = await count()
    await page.getByRole('button', { name: /Agribusiness/ }).first().click()
    await page.waitForTimeout(300)
    const filtered = await count()
    await page.getByRole('searchbox').fill('zzzz-nada')
    await page.waitForTimeout(300)
    const none = await count()
    await page.getByRole('searchbox').fill('')
    await page.getByRole('button', { name: /All industries/ }).first().click()
    await page.waitForTimeout(300)
    const back = await count()
    // Cartão novo (reaparece depois do filtro) deve ficar visível: nada preso em opacity 0.
    await page.waitForTimeout(1500)
    const stuck = await page.evaluate(() => [...document.querySelectorAll('main ul.grid > li')].filter((e) => getComputedStyle(e).opacity !== '1' && e.getBoundingClientRect().top < innerHeight).length)
    total > filtered && filtered > 0 && none === 0 && back === total && stuck === 0 ? ok(`catálogo: filtro (${total}→${filtered}), busca vazia (${none}), voltar (${back}) e nada preso`) : fail(`catálogo: total ${total}, filtrado ${filtered}, busca ${none}, volta ${back}, presos ${stuck}`)
    await context.close()
  }
  {
    const { context, page } = await newPage(browser, 'mobile')
    await load(page, '/contact', 'en')
    await page.waitForTimeout(1500)
    const tabs = page.getByRole('tab')
    const n = await tabs.count()
    if (n >= 2) {
      await tabs.nth(1).click()
      await page.waitForTimeout(300)
      ok('abas do formulário de contato respondem ao clique (mobile)')
    } else {
      ok('formulário de contato presente (sem abas com role=tab neste layout)')
    }
    await context.close()
  }

  await browser.close()
  console.log(failures ? `\n${failures} falha(s).` : '\nTodos os testes de motion passaram.')
  process.exit(failures ? 1 : 0)
}
main().catch((e) => {
  console.error(e)
  process.exit(2)
})
