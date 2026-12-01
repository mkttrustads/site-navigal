// Oportunidade no Brasil (/suppliers). Textos-fonte em inglês; PT-BR e ES em content/i18n/*.ts, por `id`.
// Estrutura (ids, imagens, nº da nota de fonte) vale para os três idiomas. Os indicadores (`figure`) são
// texto traduzível porque a convenção numérica muda por idioma (214M+ / 214 mi+ / 214 M+; 10th / 10ª / 10.ª).
// Dados transcritos da apresentação comercial, sem validação externa.
// Textos de interface da seção (título, frase de destaque, fontes...): chaves `market.*` em content/i18n/en.ts.

export type MarketCardId = 'economy' | 'population' | 'chemical-industry' | 'chemical-imports' | 'import-growth'

export type MarketCard = {
  id: MarketCardId
  /** WebP 720×900 (4:5), já recortado e otimizado. */
  image: string
  /** Número da fonte em "Sources" (sobrescrito ao lado do indicador). */
  note: 1 | 2 | 3 | 4
  /** Indicador em destaque, sem a nota. Espaços não separáveis ( ) evitam quebra de linha no meio. */
  figure: string
  label: string
  imageAlt: string
}

export const marketCards: MarketCard[] = [
  {
    id: 'economy',
    image: '/images/market/economy.webp',
    note: 1,
    figure: '10th',
    label: 'largest economy in the world',
    imageAlt: 'Glass office tower on Avenida Paulista, São Paulo, with traffic and cyclists in the foreground',
  },
  {
    id: 'population',
    image: '/images/market/mercosur.webp',
    note: 2,
    figure: '214M+',
    label: 'people and a Mercosur hub',
    imageAlt: 'Mercosur flag with the Southern Cross stars and a green arc',
  },
  {
    id: 'chemical-industry',
    image: '/images/market/chemical-industry.webp',
    note: 3,
    figure: '8th',
    label: 'largest chemical industry in the world',
    imageAlt: 'Chemical plant with a conveyor discharging a pile of yellow granules',
  },
  {
    id: 'chemical-imports',
    image: '/images/market/chemical-imports.webp',
    note: 4,
    figure: 'US$70bn+',
    label: 'in chemical imports in 2025',
    imageAlt: 'Forklift moving blue chemical drums in a warehouse yard',
  },
  {
    id: 'import-growth',
    image: '/images/market/import-growth.webp',
    note: 4,
    figure: '+15%',
    label: 'growth in chemical imports in 3 years (FOB, US$)',
    imageAlt: 'Reach stacker lifting a shipping container at a port terminal',
  },
]

export type MarketSegmentId =
  | 'agribusiness'
  | 'food-pharma'
  | 'water-treatment'
  | 'cosmetics'
  | 'resins-plasticizers'
  | 'case-construction'
  | 'automotive'

export type MarketSegment = { id: MarketSegmentId; name: string }

export const marketSegments: MarketSegment[] = [
  { id: 'agribusiness', name: 'Agribusiness' },
  { id: 'food-pharma', name: 'Food and pharma' },
  { id: 'water-treatment', name: 'Water treatment' },
  { id: 'cosmetics', name: 'Cosmetics' },
  { id: 'resins-plasticizers', name: 'Resins and plasticizers' },
  { id: 'case-construction', name: 'CASE and Construction' },
  { id: 'automotive', name: 'Automotive' },
]
