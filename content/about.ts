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
  imageAlt: 'Trust Group team at the factory, 2005',
  closing: 'We started on the buyer’s side, so we know what Brazilian industry needs.',
}

// Personalidade do Brand Persona traduzida em princípios de atuação.
export type PrincipleId = 'global' | 'risk' | 'link'
export type Principle = { id: PrincipleId; icon: string; title: string; description: string }
export const principles: Principle[] = [
  {
    id: 'global',
    icon: 'globe',
    title: 'Global by nature',
    description:
      'Cosmopolitan and multicultural, we speak the language of global business and respect the regulations of every border we cross.',
  },
  {
    id: 'risk',
    icon: 'shield',
    title: 'Risk, governed',
    description:
      'We discover qualified suppliers anywhere in the world and govern the risks of each operation, bringing predictability and stability.',
  },
  {
    id: 'link',
    icon: 'handshake',
    title: 'The trusted link',
    description:
      'We are the connection between reliable global suppliers and the industries that depend on a secure, competitive supply.',
  },
]

// "Miami" vem da página Trading Internacional do site Trust Group; o Brand
// Persona cita Dubai e Panamá. O card do Panamá ("Incorporated in 2008") saiu
// com a nova história (Navigal lançada em 2024); decisão sobre o Panamá pendente.
// Confirmar a lista final com o Marketing.
export type OfficeId = 'uae' | 'usa' | 'brazil'
export type Office = { id: OfficeId; country: string; role: string; detail: string }
export const offices: Office[] = [
  {
    id: 'uae',
    country: 'United Arab Emirates',
    role: 'Headquarters',
    detail: 'RAKEZ Amenity Center, Al Hamra Industrial Zone FZ, Ras Al Khaimah',
  },
  { id: 'usa', country: 'United States', role: 'Miami office', detail: 'Supplier and market relations in the Americas' },
  { id: 'brazil', country: 'Brazil', role: 'Commercial & operations team', detail: 'Close to industrial buyers across Latin America' },
]
