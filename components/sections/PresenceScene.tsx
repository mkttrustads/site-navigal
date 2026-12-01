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

/** Emirados: torre-agulha (estilo Burj), dois edifícios, mesquita com cúpula e minaretes, tamareira, duna. */
function Uae() {
  return (
    <>
      <path className="gp-hill" d="M30 262C70 228 130 208 200 234C232 246 252 256 272 262Z" />
      {/* edifício baixo à esquerda */}
      <rect className="gp-wall" x="86" y="176" width="40" height="86" />
      <Windows x={86} y={176} w={40} h={86} cols={3} rows={8} seed={1} />
      {/* torre-agulha */}
      <rect className="gp-wall" x="138" y="196" width="48" height="66" />
      <rect className="gp-wall" x="146" y="144" width="32" height="52" />
      <rect className="gp-wall" x="154" y="98" width="16" height="46" />
      <path className="gp-line" d="M162 98V44" />
      <circle className="gp-wall" cx="162" cy="42" r="2.4" />
      <Windows x={138} y={196} w={48} h={66} cols={4} rows={5} seed={2} />
      <Windows x={146} y={144} w={32} h={52} cols={3} rows={4} seed={3} />
      {/* edifício à direita da torre */}
      <rect className="gp-wall" x="194" y="150" width="40" height="112" />
      <Windows x={194} y={150} w={40} h={112} cols={3} rows={10} seed={4} />
      {/* mesquita */}
      <rect className="gp-wall" x="252" y="222" width="180" height="40" />
      <rect className="gp-wall" x="308" y="198" width="68" height="24" />
      <path className="gp-dome" d="M306 198A36 36 0 0 1 378 198Z" />
      <path className="gp-line" d="M342 162V148" />
      <circle className="gp-wall" cx="342" cy="146" r="2.4" />
      <path className="gp-dome" d="M262 222A14 14 0 0 1 290 222Z" />
      <path className="gp-dome" d="M394 222A14 14 0 0 1 422 222Z" />
      <rect className="gp-wall" x="236" y="152" width="9" height="110" />
      <rect className="gp-wall" x="440" y="152" width="9" height="110" />
      <path className="gp-dome" d="M235 152L240.5 138L246 152Z" />
      <path className="gp-dome" d="M439 152L444.5 138L450 152Z" />
      <path className="gp-lit" d="M331 262V244Q342 230 353 244V262Z" />
      {[270, 292, 394, 416].map((x) => (
        <path key={x} className="gp-thin" d={`M${x} 258V246Q${x + 6} 238 ${x + 12} 246V258Z`} />
      ))}
      {/* tamareira */}
      <path className="gp-line" d="M474 262Q470 232 480 204" />
      <path className="gp-line" d="M480 204Q462 196 450 206M480 204Q470 188 454 186M480 204Q492 188 508 190M480 204Q498 198 510 210M480 204Q480 190 482 180" />
    </>
  )
}

/** Brasil: Pão de Açúcar, Corcovado com o Cristo Redentor no topo, prédios e palmeira. */
function Brazil() {
  return (
    <>
      {/* Pão de Açúcar com o bondinho */}
      <path className="gp-hill" d="M690 262C692 206 722 168 764 166C806 168 836 212 846 262Z" />
      <path className="gp-thin" d="M764 166L930 142" strokeDasharray="2 4" />
      <rect className="gp-wall" x="842" y="166" width="14" height="9" rx="2" />
      <path className="gp-thin" d="M849 166V160" />
      {/* Corcovado */}
      <path className="gp-hill" d="M810 262C838 204 888 154 942 144C1000 154 1056 204 1090 262Z" />
      {/* Cristo Redentor */}
      <g transform="translate(942 144) scale(1.5) translate(-942 -144)">
        <rect className="gp-stone" x="933" y="128" width="18" height="16" />
        <path className="gp-wall" d="M938 128V100H946V128Z" />
        <path className="gp-line" d="M916 106H968" />
        <circle className="gp-wall" cx="942" cy="95" r="4.5" />
      </g>
      {/* prédios */}
      <rect className="gp-wall" x="704" y="204" width="34" height="58" />
      <Windows x={704} y={204} w={34} h={58} cols={3} rows={5} seed={5} />
      <rect className="gp-wall" x="744" y="182" width="38" height="80" />
      <Windows x={744} y={182} w={38} h={80} cols={3} rows={7} seed={6} />
      <rect className="gp-wall" x="1036" y="200" width="36" height="62" />
      <Windows x={1036} y={200} w={36} h={62} cols={3} rows={5} seed={7} />
      <rect className="gp-wall" x="1078" y="170" width="40" height="92" />
      <Windows x={1078} y={170} w={40} h={92} cols={3} rows={8} seed={8} />
      {/* palmeira */}
      <path className="gp-line" d="M1148 262Q1144 232 1154 206" />
      <path className="gp-line" d="M1154 206Q1136 198 1124 208M1154 206Q1144 190 1128 188M1154 206Q1166 190 1182 192M1154 206Q1172 200 1184 212M1154 206Q1154 192 1156 182" />
    </>
  )
}

const PIN_Y = 96
const SCENES: Record<OfficeId, { Draw: () => JSX.Element; pinX: number; i: number }> = {
  uae: { Draw: Uae, pinX: 340, i: 0 },
  brazil: { Draw: Brazil, pinX: 790, i: 1 },
}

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

  return (
    <div data-presence="" data-armed={armed || undefined} data-shown={shown || undefined} className="mt-10">
      <div ref={ref} className="mx-auto w-full max-w-5xl">
        <svg viewBox="0 0 1200 290" aria-hidden="true" focusable="false" className="block h-auto w-full overflow-visible">
          {/* nuvens à deriva */}
          <path className="gp-cloud gp-cloudA" d="M560 60a14 14 0 0 1 26-6a11 11 0 0 1 19 8h-45z" />
          <path className="gp-cloud gp-cloudB" d="M1010 52a16 16 0 0 1 30-7a12 12 0 0 1 21 9h-51z" />

          {list.map((o) => {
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
          })}

          <path className="gp-ground" d={`M0 ${GROUND}H1200`} />
          <path className="gp-route" d={ROUTE} />
          <circle className="gp-walker" r="4.5" style={{ offsetPath: `path("${ROUTE}")` }} />
          <circle className="gp-walker gp-walker2" r="4.5" style={{ offsetPath: `path("${ROUTE}")` }} />
        </svg>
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
