'use client'

import { useEffect, useRef, useState, type CSSProperties, type JSX, type PointerEvent } from 'react'
import { MapPin } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import type { Office, OfficeId } from '@/content/about'

/**
 * Presença global: ilustração em traço (EAU à esquerda, Brasil à direita) ligada por uma rota pontilhada, com os
 * cards dos escritórios logo abaixo. Inspirada no "Nearby Walk" do 21st.dev, redesenhada com a paleta da Navigal.
 *
 * - A cena é decorativa (`aria-hidden`): o conteúdo acessível são os cards (`<ul>`), que ficam sempre no DOM.
 * - Passar o mouse (ou focar/tocar) num card faz o desenho do país "pular"; passar no desenho acende o card.
 * - Entrada: o chão se desenha e os países sobem em sequência quando a cena entra na tela. Sem JavaScript ou com
 *   `prefers-reduced-motion` tudo aparece pronto (o estado escondido só existe com `data-armed`).
 * - Todo o CSS fica no bloco "Presença global" de app/globals.css (classes `.gp-*`).
 */

const GROUND = 262
// Rota entre os dois pins, em arco. Os "viajantes" seguem o mesmo caminho via CSS `offset-path`.
const ROUTE = 'M440 109 C520 14 665 14 745 109'

const d = (i: number) => ({ '--d': `${i * 160}ms` }) as CSSProperties
const tw = (s: number) => ({ '--tw': `${s}s` }) as CSSProperties

/** Grade de janelas; algumas "acesas" (cobalto-claro) em padrão determinístico, sem Math.random (SSR estável). */
function Windows({ x, y, w, h, cols, rows, seed = 0 }: { x: number; y: number; w: number; h: number; cols: number; rows: number; seed?: number }) {
  const cw = (w - 12) / cols
  const rh = 10
  const count = Math.min(rows, Math.floor((h - 12) / rh))
  return (
    <>
      {Array.from({ length: cols * count }, (_, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        const lit = (i * 7 + seed * 3) % 5 === 0
        return (
          <rect
            key={i}
            className={lit ? 'gp-lit gp-tw' : 'gp-win'}
            style={lit ? tw((i % 4) * 0.9) : undefined}
            x={x + 6 + c * cw + 1}
            y={y + 8 + r * rh}
            width={cw - 3}
            height={5}
          />
        )
      })}
    </>
  )
}

// ---- Peças reutilizáveis (todas em coordenadas da cena; o chão é GROUND).

/** Torre corporativa: fachada de vidro (faixas + janelas) e coroa. */
function Tower({ x, w, h, seed = 0 }: { x: number; w: number; h: number; seed?: number }) {
  const y = GROUND - h
  const bands = Array.from({ length: Math.floor(h / 30) }, (_, i) => y + 30 * (i + 1))
  return (
    <>
      <rect className="gp-wall" x={x} y={y} width={w} height={h} />
      <rect className="gp-stone" x={x - 3} y={y - 6} width={w + 6} height="6" />
      {bands.map((by) => (
        <path key={by} className="gp-thin" d={`M${x} ${by}H${x + w}`} />
      ))}
      <Windows x={x} y={y} w={w} h={h} cols={Math.max(2, Math.floor((w - 12) / 9))} rows={20} seed={seed} />
    </>
  )
}

/** Galpão logístico/industrial: corpo, telhado em dentes de serra e portões. */
function Warehouse({ x, w, h = 36, teeth = 3 }: { x: number; w: number; h?: number; teeth?: number }) {
  const y = GROUND - h
  const tw = w / teeth
  let roof = `M${x} ${y}`
  for (let k = 0; k < teeth; k++) roof += `V${y - 10}L${x + tw * (k + 1)} ${y}`
  return (
    <>
      <rect className="gp-wall" x={x} y={y} width={w} height={h} />
      <path className="gp-wall" d={`${roof}Z`} />
      <rect className="gp-stone" x={x + 8} y={GROUND - 20} width="18" height="20" />
      <rect className="gp-stone" x={x + w - 26} y={GROUND - 20} width="18" height="20" />
      <path className="gp-thin" d={`M${x + 17} ${GROUND - 20}V${GROUND}M${x + w - 17} ${GROUND - 20}V${GROUND}`} />
    </>
  )
}

/** Silo/tanque de armazenagem com cúpula e cintas. */
function Silo({ x, h, w = 18 }: { x: number; h: number; w?: number }) {
  const top = GROUND - h
  return (
    <>
      <rect className="gp-stone" x={x} y={top} width={w} height={h} />
      <path className="gp-stone" d={`M${x} ${top}Q${x + w / 2} ${top - 10} ${x + w} ${top}Z`} />
      <path className="gp-thin" d={`M${x} ${top + 16}H${x + w}M${x} ${top + 34}H${x + w}`} />
    </>
  )
}

/** Contêineres empilhados: uma coluna por item de `heights` (número de níveis). */
function Stack({ x, heights, seed = 0 }: { x: number; heights: number[]; seed?: number }) {
  return (
    <>
      {heights.flatMap((rows, c) =>
        Array.from({ length: rows }, (_, r) => (
          <rect
            key={`${c}-${r}`}
            className={`gp-box gp-box-${'abcd'[(c * 3 + r * 2 + seed) % 4]}`}
            x={x + c * 20}
            y={GROUND - (r + 1) * 10}
            width="20"
            height="10"
          />
        ))
      )}
    </>
  )
}

/** Guindaste de cais (STS): pernas, lança sobre o navio, estais e carro com contêiner que vai e vem (`.gp-hoist`). */
function Crane({ x, reach, trolley, ty = 176, back = 40 }: { x: number; reach: number; trolley: number; ty?: number; back?: number }) {
  const left = x - back
  const right = x + 26 + reach
  return (
    <>
      <path className="gp-line" d={`M${x} ${GROUND}V${ty}M${x + 26} ${GROUND}V${ty}`} />
      <path className="gp-thin" d={`M${x} ${GROUND}L${x + 26} ${ty + 30}M${x + 26} ${GROUND}L${x} ${ty + 30}`} />
      <rect className="gp-wall" x={left} y={ty} width={right - left} height="6" />
      <rect className="gp-wall" x={x + 3} y={ty - 12} width="20" height="12" />
      <path className="gp-line" d={`M${x + 13} ${ty - 12}V${ty - 30}`} />
      <path className="gp-thin" d={`M${x + 13} ${ty - 30}L${left} ${ty}M${x + 13} ${ty - 30}L${right} ${ty}`} />
      <g className="gp-hoist">
        <rect className="gp-wall" x={trolley - 7} y={ty + 6} width="14" height="5" />
        <path className="gp-thin" d={`M${trolley} ${ty + 11}V${ty + 15}`} />
        <rect className="gp-box gp-box-b" x={trolley - 11} y={ty + 15} width="22" height="10" />
      </g>
    </>
  )
}

/** Navio porta-contêineres: casco, superestrutura à direita (popa) e pilhas no convés. `bob` faz o balanço leve. */
function Ship({ x, w, heights, seed = 0 }: { x: number; w: number; heights: number[]; seed?: number }) {
  const deck = GROUND - 28
  const bx = x + w - 44
  return (
    <g className="gp-ship">
      <path className="gp-dome" d={`M${x} ${deck}H${x + w}L${x + w - 18} ${GROUND - 6}H${x + 14}Z`} />
      <path className="gp-hull-line" d={`M${x + 6} ${deck + 7}H${x + w - 10}`} />
      <rect className="gp-wall" x={bx} y={deck - 34} width="30" height="34" />
      <rect className="gp-wall" x={bx + 6} y={deck - 46} width="18" height="12" />
      <rect className="gp-lit" x={bx + 4} y={deck - 26} width="22" height="5" />
      <rect className="gp-lit" x={bx + 9} y={deck - 42} width="12" height="4" />
      <path className="gp-line" d={`M${bx + 15} ${deck - 46}V${deck - 56}`} />
      <g transform={`translate(0 ${deck - GROUND})`}>
        <Stack x={x + 22} heights={heights} seed={seed} />
      </g>
    </g>
  )
}

/** Emirados (Ras Al Khaimah): cordilheira Hajar, torres corporativas, zona industrial de Al Hamra (galpão, silos,
 *  chaminé) e o porto, com guindaste de cais, pátio de contêineres e navio. */
function Uae() {
  return (
    <>
      <path className="gp-mount" d="M30 262L70 204L100 220L150 142L196 198L232 162L272 224L318 170L360 214L404 152L446 202L486 170L530 226L572 262Z" />
      <path className="gp-thin" d="M70 204L100 220L150 142L196 198L232 162L272 224L318 170L360 214L404 152L446 202L486 170L530 226M150 142L160 176M232 162L240 190M404 152L394 184M486 170L494 196" />
      {/* torres corporativas */}
      <Tower x={52} w={46} h={116} seed={1} />
      <Tower x={106} w={36} h={80} seed={2} />
      {/* Al Hamra: galpão, silos e chaminé */}
      <Warehouse x={150} w={74} teeth={3} />
      <Silo x={232} h={56} />
      <Silo x={254} h={56} />
      <Silo x={276} h={56} />
      <rect className="gp-wall" x="304" y="176" width="8" height="86" />
      <rect className="gp-stone" x="302" y="172" width="12" height="5" />
      {/* porto: pátio, guindaste e navio */}
      <Stack x={326} heights={[3, 2]} seed={1} />
      <Crane x={372} reach={120} trolley={472} />
      <Ship x={412} w={176} heights={[2, 3, 2, 3, 2]} seed={2} />
    </>
  )
}

/** Brasil (Itajaí, SC): galpões logísticos, edifícios corporativos e o porto, com pátio de contêineres, guindaste de
 *  cais e navio de carga. */
function Brazil() {
  return (
    <>
      <path className="gp-mount" d="M690 262L716 226C736 202 762 190 792 196C822 202 842 188 872 176C900 166 930 190 964 262Z" />
      <path className="gp-thin" d="M716 226C736 202 762 190 792 196C822 202 842 188 872 176C900 166 930 190 952 236" />
      {/* galpões logísticos */}
      <Warehouse x={700} w={84} teeth={3} />
      <Warehouse x={790} w={52} h={30} teeth={2} />
      {/* edifícios corporativos */}
      <Tower x={850} w={38} h={112} seed={5} />
      <Tower x={894} w={34} h={78} seed={6} />
      <Tower x={934} w={30} h={96} seed={7} />
      {/* porto */}
      <Stack x={972} heights={[3, 4, 2, 3]} seed={3} />
      <Crane x={1060} reach={200} trolley={1200} />
      <Ship x={1100} w={240} heights={[2, 3, 3, 2, 3, 2, 3, 2]} seed={1} />
    </>
  )
}

const PIN_Y = 96
const SCENES: Record<OfficeId, { Draw: () => JSX.Element; pinX: number; i: number }> = {
  uae: { Draw: Uae, pinX: 340, i: 0 },
  brazil: { Draw: Brazil, pinX: 790, i: 1 },
}

/** Recorte de cada país na versão empilhada do celular (x y largura altura). */
const MOBILE_VIEWBOX: Record<OfficeId, string> = { uae: '20 24 580 250', brazil: '680 24 670 250' }

/** Largura do pin pelo tamanho do rótulo (fonte 14px bold ≈ 7,8px/char). */
const pinWidth = (label: string) => Math.max(90, Math.round(label.length * 7.8 + 32))

export default function PresenceScene({ offices }: { offices: Office[] }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [armed, setArmed] = useState(false)
  const [shown, setShown] = useState(false)
  const [active, setActive] = useState<OfficeId | null>(null)

  // Entra ao rolar até a cena; reseta ao sair totalmente, então repete. Sem IO ou com movimento reduzido: tudo visível.
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    setArmed(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.3) setShown(true)
        else if (!e.isIntersecting) setShown(false)
      },
      { threshold: [0, 0.3] }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const off = (id: OfficeId) => setActive((a) => (a === id ? null : a))
  const list = offices.filter((o) => SCENES[o.id])

  const countryGroup = (o: Office) => {
    const { Draw, pinX, i } = SCENES[o.id]
    const w = pinWidth(o.country)
    return (
      <g
        key={o.id}
        className="gp-spot"
        data-active={active === o.id || undefined}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(o.id)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && off(o.id)}
      >
        <g className="gp-bob">
          <g className="gp-rise" style={d(i)}>
            <Draw />
          </g>
        </g>
        <g className="gp-rise gp-pin" style={d(i + 1)}>
          <rect x={pinX - w / 2} y={PIN_Y} width={w} height="26" rx="13" />
          <path d={`M${pinX - 6} ${PIN_Y + 26}L${pinX} ${PIN_Y + 34}L${pinX + 6} ${PIN_Y + 26}Z`} />
          <text x={pinX} y={PIN_Y + 18} textAnchor="middle">
            {o.country}
          </text>
        </g>
      </g>
    )
  }

  return (
    <div data-presence="" data-armed={armed || undefined} data-shown={shown || undefined} className="mt-10">
      <div ref={ref} className="mx-auto w-full max-w-5xl">
        <svg viewBox="0 0 1380 290" aria-hidden="true" focusable="false" className="hidden h-auto w-full overflow-visible lg:block">
          {/* nuvens à deriva */}
          <path className="gp-cloud gp-cloudA" d="M560 60a14 14 0 0 1 26-6a11 11 0 0 1 19 8h-45z" />
          <path className="gp-cloud gp-cloudB" d="M1236 30a16 16 0 0 1 30-7a12 12 0 0 1 21 9h-51z" />

          {list.map((o) => countryGroup(o))}

          <path className="gp-ground" d={`M0 ${GROUND}H1380`} />
          <path className="gp-route" d={ROUTE} />
          <circle className="gp-walker" r="4.5" style={{ offsetPath: `path("${ROUTE}")` }} />
          <circle className="gp-walker gp-walker2" r="4.5" style={{ offsetPath: `path("${ROUTE}")` }} />
        </svg>
      </div>

      {/* Celular e tablet (<1024px): um país por linha, cada um com seu recorte da cena (escala maior, pins legíveis; no tablet o UAE encolhe a 87% para ter a mesma escala do Brasil). A rota entre os
          países só existe na versão larga. */}
      <div className="mx-auto flex w-full max-w-md flex-col gap-4 md:max-w-lg lg:hidden">
        {list.map((o) => (
          <svg
            key={o.id}
            viewBox={MOBILE_VIEWBOX[o.id]}
            aria-hidden="true"
            focusable="false"
            className={`block h-auto ${o.id === 'uae' ? 'w-full md:w-[87%] md:self-center' : 'w-full'}`}
          >
            {countryGroup(o)}
            <path className="gp-ground" d={`M0 ${GROUND}H1380`} />
          </svg>
        ))}
      </div>

      <ul className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        {offices.map((office) => (
          <Reveal
            as="li"
            key={office.id}
            className="border-t-2 border-preto pt-5"
            onPointerEnter={(e: PointerEvent) => e.pointerType === 'mouse' && setActive(office.id)}
            onPointerLeave={(e: PointerEvent) => e.pointerType === 'mouse' && off(office.id)}
          >
            <p className="flex items-center gap-2 text-lg font-bold">
              <MapPin aria-hidden="true" className="h-5 w-5 text-cobalto" />
              {office.country}
            </p>
            <p className="mt-1 text-sm font-semibold text-cobalto">{office.role}</p>
            <p className="mt-2 text-base leading-relaxed text-suave">{office.detail}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
