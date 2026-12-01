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

/** Palmeira: tronco curvo e folhas, a partir do pé (x, chão). */
function Palm({ x, h = 58, lean = 1 }: { x: number; h?: number; lean?: number }) {
  const tx = x + 8 * lean
  const ty = GROUND - h
  return (
    <>
      <path className="gp-line" d={`M${x} ${GROUND}Q${x - 4 * lean} ${GROUND - h / 2} ${tx} ${ty}`} />
      <path
        className="gp-line"
        d={`M${tx} ${ty}Q${tx - 18} ${ty - 8} ${tx - 30} ${ty + 2}M${tx} ${ty}Q${tx - 10} ${ty - 16} ${tx - 26} ${ty - 18}M${tx} ${ty}Q${tx + 12} ${ty - 16} ${tx + 28} ${ty - 14}M${tx} ${ty}Q${tx + 18} ${ty - 8} ${tx + 30} ${ty + 4}M${tx} ${ty}Q${tx} ${ty - 14} ${tx + 2} ${ty - 24}`}
      />
      <circle className="gp-dome" cx={tx - 2} cy={ty + 3} r="2" />
      <circle className="gp-dome" cx={tx + 3} cy={ty + 3} r="2" />
    </>
  )
}

/** São Paulo: Copan (fachada ondulada), Altino Arantes, Edifício Itália e a Ponte Estaiada Octavio Frias de Oliveira. */
function SaoPaulo() {
  const cables = [1244, 1256, 1268, 1280, 1292]
  return (
    <>
      {/* Copan */}
      <rect className="gp-wall" x="1096" y="190" width="38" height="72" />
      {[204, 218, 232, 246].map((y) => (
        <path key={y} className="gp-thin" d={`M1096 ${y}q9.5 -7 19 0t19 0`} />
      ))}
      {/* Altino Arantes (Banespa): corpo, coroa escalonada e antena */}
      <rect className="gp-wall" x="1142" y="152" width="32" height="110" />
      <rect className="gp-wall" x="1148" y="130" width="20" height="22" />
      <rect className="gp-wall" x="1153" y="114" width="10" height="16" />
      <path className="gp-line" d="M1158 114V96" />
      <Windows x={1142} y={152} w={32} h={110} cols={3} rows={10} seed={10} />
      {/* Edifício Itália: torre alta com o disco do restaurante no topo */}
      <rect className="gp-wall" x="1182" y="124" width="36" height="138" />
      <rect className="gp-stone" x="1177" y="116" width="46" height="9" rx="2" />
      <Windows x={1182} y={124} w={36} h={138} cols={3} rows={12} seed={11} />
      {/* Ponte Estaiada: pilares, tabuleiro, mastro em X e estais */}
      <rect className="gp-wall" x="1230" y="226" width="6" height="36" />
      <rect className="gp-wall" x="1366" y="226" width="6" height="36" />
      <path className="gp-wall" d="M1236 218Q1301 206 1366 218V226H1236Z" />
      {cables.map((x, i) => (
        <g key={x}>
          <path className="gp-thin" d={`M1301 ${94 + i * 4}L${x} ${216 - i * 1}`} />
          <path className="gp-thin" d={`M1301 ${94 + i * 4}L${2602 - x} ${216 - i * 1}`} />
        </g>
      ))}
      <path className="gp-wall" d="M1280 70L1296 70L1322 222L1306 222Z" />
      <path className="gp-wall" d="M1322 70L1306 70L1280 222L1296 222Z" />
    </>
  )
}

/** Brasil (Rio): Pão de Açúcar + Morro da Urca com bondinho, Arcos da Lapa, Corcovado com o Cristo Redentor, prédios, palmeiras e sol. */
function Brazil() {
  const arches = Array.from({ length: 7 }, (_, i) => 884 + i * 20)
  return (
    <>
      {/* sol */}
      <circle className="gp-lit" cx="1068" cy="58" r="13" />
      {/* Corcovado, com manchas de mata */}
      <path className="gp-hill" d="M846 262C876 208 926 160 982 146C1040 160 1092 208 1124 262Z" />
      <path className="gp-thin" d="M900 196Q912 188 924 196M1010 178Q1022 170 1034 178M1052 206Q1064 198 1076 206M940 222Q952 214 964 222" />
      {/* Cristo Redentor (escala 1,35 a partir do pedestal) */}
      <g transform="translate(982 146) scale(1.35) translate(-982 -146)">
        <rect className="gp-stone" x="972" y="138" width="20" height="8" />
        <rect className="gp-stone" x="976" y="130" width="12" height="8" />
        <path className="gp-wall" d="M974 130L977 104H987L990 130Z" />
        <rect className="gp-wall" x="954" y="102" width="56" height="5" rx="2.5" />
        <path className="gp-thin" d="M982 108V128" />
        <circle className="gp-wall" cx="982" cy="97" r="4.5" />
      </g>
      {/* Pão de Açúcar e Morro da Urca */}
      <path className="gp-hill" d="M690 262C692 212 714 174 744 168C778 164 800 206 806 262Z" />
      <path className="gp-hill" d="M786 262C788 236 806 216 828 216C850 218 864 240 868 262Z" />
      <path className="gp-thin" d="M700 214Q712 198 726 196M752 182Q766 176 778 188" />
      {/* bondinho: cabo, torre e cabine */}
      <path className="gp-thin" d="M748 168L830 216" />
      <path className="gp-line" d="M830 216V204M826 204H834" />
      <g className="gp-cable">
        <path className="gp-thin" d="M786 192V198" />
        <rect className="gp-wall" x="779" y="198" width="14" height="9" rx="2" />
        <rect className="gp-lit" x="782" y="200" width="8" height="4" rx="1" />
      </g>
      {/* Arcos da Lapa */}
      <rect className="gp-wall" x="880" y="226" width="144" height="36" />
      <rect className="gp-stone" x="876" y="220" width="152" height="8" />
      {arches.map((x) => (
        <path key={x} className="gp-line" d={`M${x} 262V248A10 10 0 0 1 ${x + 20} 248V262`} />
      ))}
      {arches.slice(0, 6).map((x) => (
        <path key={`u${x}`} className="gp-thin" d={`M${x + 12} 240V234A4 4 0 0 1 ${x + 20} 234V240`} />
      ))}
      {/* prédios */}
      <rect className="gp-wall" x="702" y="214" width="34" height="48" />
      <Windows x={702} y={214} w={34} h={48} cols={3} rows={4} seed={5} />
      <Palm x={868} h={56} lean={-1} />
      <SaoPaulo />
    </>
  )
}

const PIN_Y = 96
const SCENES: Record<OfficeId, { Draw: () => JSX.Element; pinX: number; i: number }> = {
  uae: { Draw: Uae, pinX: 340, i: 0 },
  brazil: { Draw: Brazil, pinX: 790, i: 1 },
}

/** Recorte de cada país na versão empilhada do celular (x y largura altura). */
const MOBILE_VIEWBOX: Record<OfficeId, string> = { uae: '20 24 500 250', brazil: '680 24 700 250' }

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

      {/* Celular e tablet (<1024px): um país por linha, cada um com seu recorte da cena (escala maior, pins legíveis; no tablet o UAE encolhe a 71% para ter a mesma escala do Brasil). A rota entre os
          países só existe na versão larga. */}
      <div className="mx-auto flex w-full max-w-md flex-col gap-4 md:max-w-lg lg:hidden">
        {list.map((o) => (
          <svg
            key={o.id}
            viewBox={MOBILE_VIEWBOX[o.id]}
            aria-hidden="true"
            focusable="false"
            className={`block h-auto ${o.id === 'uae' ? 'w-full md:w-[71%] md:self-center' : 'w-full'}`}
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
