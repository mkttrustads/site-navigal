// Conteúdo da página About. Fontes: Brand Persona, apresentação Navigal.pptx
// e tradução para o espanhol do site antigo (misión, valores).

export const mission =
  'To find the best possible combination of quality, price and capability for each client’s business, and to secure their complete satisfaction.'

// Linha do tempo (slides 2 e 3 da apresentação para fornecedores v4).
export type MilestoneId = 'founded' | 'launch' | 'today'
export type Milestone = { id: MilestoneId; label: string; title: string; description: string }
export const milestones: Milestone[] = [
  {
    id: 'founded',
    label: '2005',
    title: 'Trust is founded in Itajaí/SC',
    description:
      'Juliano Victorino founds Trust to import the chemical raw materials he had found so hard to source from abroad.',
  },
  {
    id: 'launch',
    label: '2024',
    title: 'Navigal is launched',
    description:
      'Trust Group creates its international trading company to take the group’s know-how to the source, working side by side with suppliers.',
  },
  {
    id: 'today',
    label: 'Today',
    title: 'Full ecosystem support',
    description: 'Navigal operates with the full support of a foreign trade and logistics ecosystem.',
  },
]

// História (slides 2 e 3). Usada na Home e na página About.
export const story = {
  eyebrow: 'Why Navigal exists',
  title: 'Born from the chemical industry',
  // Texto institucional enxuto: um parágrafo + o fecho em negrito (renderizado como segundo parágrafo).
  paragraphs: [
    'Our founder ran a detergent factory in Brazil before founding Trust Group in 2005 to import the chemicals he needed.',
  ],
  closing: 'We started on the buyer’s side, so we know what Brazilian industry needs.',
}

// Escritórios exibidos em Presença global: EAU (sede) e Brasil. Os cards do
// Panamá ("Incorporated in 2008") e dos Estados Unidos (Miami) foram removidos.
export type OfficeId = 'uae' | 'brazil'
// `image`: foto 16:9 em /public/images/offices (WebP). Enquanto ausente, o card exibe um placeholder neutro.
export type Office = { id: OfficeId; country: string; role: string; detail: string; imageAlt: string; image?: string }
export const offices: Office[] = [
  {
    id: 'uae',
    country: 'United Arab Emirates',
    role: 'Headquarters',
    detail: 'RAKEZ Amenity Center, Al Hamra Industrial Zone FZ, Ras Al Khaimah',
    imageAlt: 'Skyline of the United Arab Emirates at dusk, home of Navigal’s headquarters',
    image: '/images/offices/uae.webp',
  },
  {
    id: 'brazil',
    country: 'Brazil', role: 'Commercial & operations team',
    detail: 'Close to industrial buyers across Latin America',
    imageAlt: 'Container ship being loaded at a port terminal at dusk, representing Navigal’s operations in Brazil',
    image: '/images/offices/brazil.webp',
  },
]
