// Português do Brasil (pt-BR). Mantém em inglês, de propósito: Navigal, Trust
// Group, Trust Tech, Taglog, Instituto Trust, siglas regulatórias (IBAMA, MAPA,
// ANVISA), normas (ISO 9001, SASSMAQ), CAS, NCM, fórmulas, Incoterm, SLA, KPI e
// termos de mercado sem equivalente corrente (sourcing, trading, trader, home care).
// Termos reaproveitados do docs/alinhamento-v4.md, já vistos pelo Marketing.

import type { Translation } from './types'

const SDS = 'Ficha de Dados de Segurança (FDS)'
const EMERGENCY = 'Ficha de Emergência'

const POLICE_LICENSE =
  'Controlado pela Polícia Federal e, em alguns estados, pela Polícia Civil. Todos os elos da cadeia precisam ter licença.'
const POLICE = 'Controlado pela Polícia Federal e, em alguns estados, pela Polícia Civil.'
const POLICE_EXPORT = 'Controlado pela Polícia Federal nas exportações para Bolívia, Colômbia e Peru.'
const IMO = 'Produto perigoso classificado pela IMO.'

export const pt: Translation = {
  ui: {
    'a11y.skipToContent': 'Ir para o conteúdo',
    'a11y.language': 'Idioma',
    'a11y.mainNav': 'Principal',
    'a11y.openMenu': 'Abrir menu',
    'a11y.closeMenu': 'Fechar menu',
    'a11y.breadcrumb': 'Trilha de navegação',
    'a11y.backToTop': 'Voltar ao topo',
    'contactFab.open': 'Fale conosco',
    'contactFab.close': 'Fechar',
    'contactFab.title': 'Como podemos ajudar?',
    'contactFab.subtitle': 'Selecione seu perfil para continuar.',
    'contactFab.supplier.title': 'Sou fornecedor',
    'contactFab.supplier.description': 'Quero fornecer meus produtos',
    'contactFab.industry.title': 'Sou indústria ou distribuidor',
    'contactFab.industry.description': 'Quero importar insumos',
    'header.homeLabel': 'Navigal Trading Solutions Limited, página inicial',
    'header.contact': 'Contato',

    'common.home': 'Início',
    'common.ourMission': 'Nossa missão',
    'common.whatWeDo': 'O que fazemos',
    'common.industries': 'Setores',
    'common.whoWeServe': 'Quem atendemos',
    'common.viewProducts': 'Ver produtos',
    'common.productCount': '{count} produtos',

    'footer.homeLabel': 'Navigal, página inicial',
    'footer.description':
      'Uma plataforma global de trading que estrutura cadeias de suprimento internacionais e entrega matérias-primas estratégicas à indústria latino-americana.',
    'footer.companyOf': 'Uma empresa do',
    'footer.contact': 'Contato',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.privacyPolicy': 'Política de Privacidade',
    'footer.termsOfUse': 'Termos de Uso',
    'footer.opensInNewTab': 'PDF, abre em nova aba',

    'footer.cookiePreferences': 'Preferências de cookies',
    'cookies.banner.title': 'Respeitamos sua privacidade',
    'cookies.banner.body': 'Usamos cookies essenciais para o funcionamento do site e, somente com a sua permissão, o Google Analytics para entender como ele é usado. Não usamos cookies de publicidade.',
    'cookies.banner.policy': 'Política de Privacidade',
    'cookies.accept': 'Aceitar todos',
    'cookies.reject': 'Rejeitar não essenciais',
    'cookies.customize': 'Preferências',
    'cookies.dialog.title': 'Preferências de cookies',
    'cookies.dialog.intro': 'Escolha quais cookies podemos usar. Sua escolha fica salva neste dispositivo por 12 meses e pode ser alterada a qualquer momento pelo link “Preferências de cookies” no rodapé.',
    'cookies.dialog.close': 'Fechar',
    'cookies.dialog.save': 'Salvar preferências',
    'cookies.dialog.acceptAll': 'Aceitar todos',
    'cookies.dialog.rejectAll': 'Rejeitar não essenciais',
    'cookies.necessary.title': 'Estritamente necessários',
    'cookies.necessary.description': 'Necessários para o funcionamento do site e para lembrar suas escolhas (consentimento e idioma). Não podem ser desativados.',
    'cookies.necessary.always': 'Sempre ativos',
    'cookies.analytics.title': 'Desempenho (análise)',
    'cookies.analytics.description': 'O Google Analytics, fornecido pelo Google, mede visitas e navegação de forma agregada para melhorarmos o site. Os recursos de publicidade e os anúncios personalizados ficam desativados.',
    'cookies.analytics.unavailable': 'Não está ativo neste site no momento.',
    'cookies.ads.note': 'Publicidade: não usamos cookies de publicidade nem anúncios personalizados.',
    'cookies.table.name': 'Nome',
    'cookies.table.purpose': 'Finalidade',
    'cookies.table.duration': 'Duração',
    'cookies.item.consent': 'Guarda a sua escolha sobre cookies.',
    'cookies.item.locale': 'Guarda o idioma que você selecionou.',
    'cookies.item.ga': 'Distingue visitantes para gerar estatísticas agregadas.',
    'cookies.item.gaId': 'Mantém o estado da sessão do Google Analytics.',
    'cookies.duration.12m': '12 meses',
    'cookies.duration.until': 'Até você apagar',
    'cookies.duration.2y': '2 anos',

    'home.hero.title': 'Conectamos fornecedores globais à indústria latino-americana',
    'home.hero.subtitle':
      'Conectamos fornecedores internacionais a indústrias e distribuidores da América Latina, gerenciando relações comerciais e facilitando o acesso a matérias-primas industriais de origem global.',
    'home.hero.cta.supplier': 'Sou fornecedor',
    'home.hero.cta.import': 'Quero importar',
    'home.hero.cta.supplies': 'Preciso de insumos para meu negócio',
    'home.hero.proof.label': 'Números do grupo',
    'home.hero.proof.ranking': 'importador químico do Brasil*',
    'home.hero.proof.years': 'anos de mercado (Trust Group)',
    'home.hero.proof.warehousing': 'de armazenagem em todo o Brasil',
    'home.hero.proof.people': 'pessoas no grupo',
    'home.about.backedBy': 'Com o respaldo do',
    'home.about.link': 'Conheça o Trust Group',
    'home.what.eyebrow': 'O que fazemos',
    'home.what.title': 'Cuidamos das etapas mais complexas',
    'home.what.subtitle': 'O que normalmente trava fornecedores no Brasil, e como resolvemos como seu parceiro comercial',
    'home.what.item1.title': 'Confiar em um novo parceiro',
    'home.what.item1.desc': 'Respaldo do Trust Group: 100% de pagamentos em dia, demonstrações financeiras auditadas (Dun & Bradstreet) e referências bancárias.',
    'home.what.item2.title': 'Conhecer o comprador',
    'home.what.item2.desc': 'Nossa equipe comercial local e bilíngue encontra compradores e verifica licença de importação, histórico e comportamento de pagamento.',
    'home.what.item3.title': 'Tributação complexa',
    'home.what.item3.desc': 'Conhecemos a carga tributária brasileira e avisamos de antemão se o seu produto será competitivo.',
    'home.what.item4.title': 'Inteligência de mercado',
    'home.what.item4.desc': 'Dados sobre o tamanho do mercado, de quem os compradores importam hoje e a que preço.',
    'home.what.item5.title': 'Liberação regulatória',
    'home.what.item5.desc': 'Mapeamos as exigências de ANVISA, INMETRO, MAPA e licença de importação antes do embarque.',
    'home.what.item6.title': 'Custo de entrada',
    'home.what.item6.desc': 'Chegue aos compradores brasileiros sem contratar representante local, advogado ou despachante aduaneiro.',
    'home.what.link': 'Conheça nossas soluções',
    'home.what.imageAlt': 'Navio porta-contêineres atracado em terminal portuário ao entardecer',
    'home.industries.carouselLabel': 'Setores atendidos',
    'home.industries.slideLabel': 'Setor {current} de {total}',
    'home.sectors.agribusiness': 'Agronegócio',
    'home.sectors.animalFeed': 'Nutrição animal',
    'home.sectors.foodPharma': 'Alimentos e farma',
    'home.sectors.waterTreatment': 'Tratamento de água',
    'home.sectors.cosmeticsHomeCare': 'Cosméticos e home care',
    'home.sectors.resinsPlasticizers': 'Resinas e plastificantes',
    'home.sectors.paints': 'Tintas',
    'home.sectors.automotive': 'Automotivo',
    'home.network.eyebrow': 'Rede global',
    'home.network.title': 'Um parceiro confiável para o comércio internacional com o Brasil',
    'home.network.subtitle':
      'A Navigal conecta fornecedores globais à indústria brasileira. O Trust Group apoia a importação.',
    'home.network.step1.title': 'Fornecedores globais',
    'home.network.step1.text': 'Fornecem matérias-primas e insumos industriais sob condições internacionais de comércio.',
    'home.network.step2.title': 'Navigal',
    'home.network.step2.text': 'Conecta fornecedores internacionais a indústrias e distribuidores no Brasil e na América Latina, gerenciando operações comerciais e relações de fornecimento.',
    'home.network.step3.title': 'Indústrias e distribuidores',
    'home.network.step3.text': 'Acessam matérias-primas internacionais por meio de um processo de importação estruturado, com suporte completo do Trust Group.',
    'home.cta.title': 'Importe seus insumos com um parceiro global',
    'home.cta.body':
      'Envie a especificação técnica, o uso final e o volume anual.\nRetornaremos com uma análise e opções de suprimento.',

    'about.hero.title': 'Fornecimento global, vendas em toda a América Latina',
    'about.hero.subtitle':
      'Estruturamos cadeias de suprimento internacionais e negociamos matérias-primas estratégicas, conectando os principais polos comerciais do mundo a uma execução prática e segura.',
    'about.mission.text': "Encontrar a melhor combinação possível de qualidade, preço e capacidade para o negócio de cada cliente.",
    'about.story.trustLink': 'Conheça o Trust Group',
    'about.story.imageAlt': 'Equipe do Trust Group na fábrica, em 2005',
    'about.presence.eyebrow': 'Presença global',
    'about.presence.title': 'Presentes onde o comércio acontece',
    'about.presence.intro':
      'Uma presença que une a sofisticação dos polos globais ao conhecimento direto dos mercados latino-americanos.',
    'about.cta.title': 'Juntos além das fronteiras',

    'solutions.hero.title': 'Soluções internacionais de trading, de ponta a ponta',
    'solutions.hero.subtitle':
      'Confiabilidade, qualidade e facilidade em cada elo da sua cadeia de suprimentos, do portão do fornecedor até a sua fábrica.',
    'solutions.what.title': 'Descubra oportunidades de negócios internacionais',
    'solutions.what.intro':
      'Compramos e vendemos produtos internacionais, com especialidade no nosso portfólio de produtos, e adaptamos cada solução às suas necessidades específicas. Como empresa de sourcing, ampliamos continuamente nossa rede de clientes e fornecedores para oferecer a melhor conexão para todos os envolvidos.',
    'solutions.how.eyebrow': 'Como funciona',
    'solutions.how.title': 'Da necessidade à entrega, um único parceiro responsável',
    'solutions.how.intro':
      'Envie os detalhes da sua necessidade e retornaremos rapidamente com uma oferta para a sua análise.',
    'solutions.risk.eyebrow': 'Gestão de riscos',
    'solutions.risk.title': 'A previsibilidade é construída, elo por elo',
    'solutions.risk.intro':
      'O suprimento internacional de produtos controlados e perigosos exige mais do que um bom preço. Governamos os riscos que importam para a indústria, para que cada embarque chegue em conformidade, dentro da especificação e no prazo.',
    'solutions.who.title': 'Pensada para os dois lados da negociação',

    'products.hero.title': 'Matérias-primas de excelência para diversos setores industriais',
    'products.hero.subtitle':
      'Para estes produtos temos experiência comprovada e podemos oferecer as melhores condições de importação. Trabalhamos com fabricantes renomados e oferecemos controle de qualidade confiável e apoio financeiro.',
    'products.onDemand.eyebrow': 'Sourcing sob demanda',
    'products.onDemand.title': 'Procura um produto que não está na lista?',
    'products.onDemand.body':
      'Envie o produto, a especificação técnica, o número CAS, o uso final e o volume anual. Encontraremos os fornecedores que melhor atendem à sua necessidade, inclusive em outros segmentos.',
    'products.onDemand.cta': 'Envie sua necessidade',
    'products.highlightsLabel': 'Destaques em fotos',
    'products.caption.sulfur': 'Enxofre para a indústria de fertilizantes',
    'products.caption.resins': 'Resinas termoplásticas',
    'products.caption.lab': 'Controle de qualidade na origem',

    'catalog.searchLabel': 'Buscar produtos por nome ou número CAS',
    'catalog.searchPlaceholder': 'Buscar por produto ou número CAS',
    'catalog.showing': 'Mostrando',
    'catalog.of': 'de',
    'catalog.products': 'produtos',
    'catalog.filterLabel': 'Filtrar por setor',
    'catalog.allIndustries': 'Todos os setores',
    'catalog.noResults':
      'Nenhum produto corresponde à sua busca. Nossa equipe de sourcing sob demanda pode encontrá-lo para você.',
    'catalog.technicalData': 'Dados técnicos',
    'sheet.chemicalName': 'Nome químico',
    'sheet.cas': 'Nº CAS',
    'sheet.formula': 'Fórmula',
    'sheet.ncm': 'NCM',
    'sheet.description': 'Descrição',
    'sheet.applications': 'Aplicações',
    'sheet.buyers': 'Compradores típicos',
    'sheet.regulatory': 'Notas regulatórias (Brasil)',
    'sheet.documents': 'Documentos fornecidos',

    'suppliers.hero.title': 'Cresça com os clientes da Navigal em toda a América Latina',
    'suppliers.hero.subtitle':
      'Cadastre sua empresa e os produtos que você fabrica ou comercializa. Atuamos em todas as etapas, da prospecção à entrega ao cliente.',
    'suppliers.intro':
      'O Brasil e a América Latina estão entre os mercados mais promissores para insumos industriais, e entre os mais complexos. A Navigal conhece as exigências regulatórias, aduaneiras, logísticas e de pagamento da região e as transforma em um caminho claro até o mercado.',
    'suppliers.extraItem':
      'Força de vendas local com clientes em agronegócio, alimentos, farma, tratamento de água e automotivo',
    'suppliers.look.eyebrow': 'O que buscamos',
    'suppliers.look.title': 'Os parceiros com quem construímos',
    'suppliers.gateway.eyebrow': 'Sua porta de entrada',
    'suppliers.gateway.title': 'Da sua fábrica à indústria latino-americana',
    'suppliers.gateway.intro':
      'Combinada à estrutura licenciada do Trust Group no Brasil, cuidamos do desembaraço aduaneiro, da armazenagem e da entrega de produtos controlados e perigosos, com visibilidade total de cada operação. A plataforma Trust Tech acompanha cada etapa da operação.',
    'suppliers.register.title': 'Cadastre sua empresa',
    'suppliers.register.intro':
      'Conte-nos sobre seus produtos e sua capacidade. Nossa equipe analisará o seu perfil e entrará em contato para conversar sobre os próximos passos.',

    'contact.hero.title': 'Da estratégia à entrega',
    'contact.hero.subtitle': 'O parceiro ideal para conduzir negócios internacionais com segurança.',
    'contact.getInTouch': 'Fale conosco',
    'contact.help': 'O que você precisar, estamos aqui para ajudar',
    'contact.email': 'E-mail',
    'contact.phone': 'Telefone',
    'contact.hq': 'Sede',
    'contact.tabsLabel': 'Formulário de contato',
    'contact.tab.supplier': 'Seja um fornecedor',
    'contact.tab.quote.intro':
      'Saia das mãos dos distribuidores locais e comece a importar a sua própria linha de produtos.',
    'contact.tab.supplier.intro': 'Cresça junto com os clientes da Navigal cadastrando sua empresa e seus produtos.',

    'form.submit.quote': 'Enviar solicitação',
    'form.submit.supplier': 'Cadastrar como fornecedor',
    'form.sending': 'Enviando…',
    'form.thanks': 'Obrigado. Recebemos a sua mensagem',
    'form.thanksBody': 'Nossa equipe analisará os detalhes e retornará em breve.',
    'form.select': 'Selecione',
    'form.required': 'Campos obrigatórios',
    'form.stepContact': 'Contato',
    'form.stepCompany': 'Empresa',
    'form.stepProducts': 'Produtos',
    'form.progress': 'Progresso do cadastro',
    'form.progress.quote': 'Progresso da solicitação',
    'form.stepProduct': 'Produto',
    'form.stepDone': 'concluída',
    'form.stepBack': 'Voltar para a etapa {step}',
    'form.continue': 'Continuar',
    'form.back': 'Voltar',
    'form.invalid.required': 'Preencha este campo.',
    'form.invalid.email': 'Informe um e-mail válido.',
    'form.error': 'Não foi possível enviar a sua mensagem agora. Tente novamente ou escreva para',

    'trust.eyebrow': 'Parte do Trust Group',
    'trust.imageAlt': 'Vista aérea de um centro logístico da Taglog no Brasil',
    'trust.memberOf': 'Membro da',
    'trust.verify.title': 'Como nos verificar',
    'trust.verify.navigal': 'Navigal (sua contraparte)',
    'trust.verify.rakez': 'Licença RAKEZ',
    'trust.verify.trustGroup': 'Trust Group',
    'trust.verify.footer': 'Demonstrações financeiras auditadas · referências sob demanda',
    'trust.map.warehouses': 'Armazéns da Taglog',
    'trust.map.offices': 'Escritórios do Trust Group',
    'trust.map.label': 'Mapa do Brasil com armazéns da Taglog e escritórios do Trust Group',
    'trust.yourPartner': 'Seu parceiro',
    'trust.imageCaption': 'Estrutura da Taglog no Brasil',
    'trust.imageAlt2': 'Empilhadeira de contêineres movimentando um contêiner em terminal portuário',
    'trust.imageAlt3': 'Operador de armazém com tablet ao lado de empilhadeira e porta-paletes',
    'cta.title': 'Saia das mãos dos distribuidores locais e importe a sua própria linha de produtos',
    'cta.body':
      'Envie a especificação técnica, o uso final e o volume anual.\nRetornaremos com uma análise e opções de suprimento.',
    'market.title': 'A oportunidade no Brasil',
    'market.subtitle': 'Um mercado grande, diverso e em crescimento para insumos industriais',
    'market.highlight': 'O Brasil não é só um destino. É uma oportunidade de crescimento de longo prazo',
    'market.sources': 'Fontes: (1) FMI, 2026; (2) IBGE, 2026; (3) VCI / Chemdata International, 2024; (4) Alfândega brasileira, 2025.',
    'market.carousel.label': 'Indicadores do mercado brasileiro',
    'market.carousel.prev': 'Indicadores anteriores',
    'market.carousel.next': 'Próximos indicadores',
    'certs.eyebrow': 'Certificações e compliance',
    'certs.title': 'Credenciais que sustentam cada operação',
    'taglog.eyebrow': 'Logística no Brasil',
    'taglog.title': 'Armazenagem licenciada em todo o Brasil, com a Taglog',
    'taglog.total': 'Total:',
    'commitment.eyebrow': 'Nosso compromisso',
    'commitment.title': 'Nosso compromisso vai além',
    'commitment.sealsTitle': 'Avaliado independentemente por',
    'commitment.imageAlt':
      'Crianças com coletes do Instituto Trust segurando bolas de basquete, posando em uma quadra esportiva com um professor do projeto',

    'map.aria':
      'Mapa da rede da Navigal: base da Navigal nos Emirados Árabes Unidos, um escritório no Brasil, e rotas de suprimento da Itália, Turquia, Omã, China, Taiwan, Vietnã e Malásia convergindo para a Navigal, com uma única rota da Navigal para o Brasil e a América Latina.',
    'map.place.Navigal': 'Navigal',
    'map.place.NavigalHub': 'Navigal · EAU',
    'map.place.BrazilLatam': 'Brasil / LATAM',
    'map.place.Brazil': 'Brasil',
    'map.place.Italy': 'Itália',
    'map.place.Turkey': 'Turquia',
    'map.place.Oman': 'Omã',
    'map.place.China': 'China',
    'map.place.Taiwan': 'Taiwan',
    'map.place.Vietnam': 'Vietnã',
    'map.place.Malaysia': 'Malásia',

    'notFound.eyebrow': 'Erro 404',
    'notFound.title': 'Esta rota não existe',
    'notFound.body': 'A página que você procura pode ter sido movida. Vamos colocar você de volta no rumo.',
    'notFound.back': 'Voltar ao início',
  },

  meta: {
    '/': {
      title: 'Navigal Trading Solutions | Trading Internacional para a Indústria Latino-Americana',
      description:
        'A Navigal estrutura cadeias de suprimento internacionais e negocia matérias-primas estratégicas para a indústria latino-americana: fornecedores globais qualificados, risco gerenciado e entrega porta a porta.',
    },
    '/about': {
      title: 'Sobre a Navigal',
      description:
        'Nascida da indústria química: a Navigal é a trading internacional lançada pelo Trust Group em 2024, opera a partir dos Emirados Árabes Unidos e conecta fornecedores globais à indústria latino-americana.',
    },
    '/solutions': {
      title: 'Soluções',
      description:
        'Prospecção e negociação com fornecedores, avaliação de qualidade, gestão de processos e controle porta a porta para compras internacionais de matérias-primas.',
    },
    '/products': {
      title: 'Portfólio de produtos por setor',
      description:
        'Matérias-primas da Navigal por setor: agronegócio, cosméticos, tratamento de água, alimentos e farma, automotivo, poliuretanos, revestimentos, têxtil e plásticos.',
    },
    '/suppliers': {
      title: 'Para Fornecedores',
      description:
        'Fabricantes internacionais: entrem no Brasil e na América Latina com a Navigal. Força de vendas local, logística licenciada para produtos controlados e parcerias de longo prazo.',
    },
    '/contact': {
      title: 'Contato',
      description:
        'Solicite uma cotação ou cadastre-se como fornecedor. Navigal Trading Solutions Limited, Ras Al Khaimah, Emirados Árabes Unidos.',
    },
  },

  site: {
    tagline: 'Construindo conexões confiáveis',
    nav: {'about': 'Quem somos','solutions': 'Soluções', 'products': 'Produtos', 'suppliers': 'Para Fornecedores', 'contact': 'Contato'},
    quoteCta: 'Quero importar',
    facts: {
      launched: 'Navigal lançada',
      tons: 'Toneladas importadas pela Navigal em 2025',
      portfolio: 'Matérias-primas estratégicas em nosso portfólio',
      continents: 'Regiões de origem: Ásia, Europa e Oriente Médio',
    },
    rankingFootnote:
      '*Entre mais de 8.200 importadores (FOB, US$), excluindo defensivos agrícolas e combustíveis. Dados públicos de importação, ago/25 a jul/26.',
    bigNumbers: {
      'years': 'Anos de mercado',
      'people': 'Colaboradores no grupo',
      'warehousing': 'De armazenagem',
      'routes': 'Rotas internacionais',
      'certifications': 'Certificações e selos',
      'ranking': 'Entre os maiores importadores químicos do Brasil*',
      'revenue': 'Faturamento do Trust Group em 2026',
    },
    trustGroupLines: {
      title: 'A Navigal faz parte da estrutura do Trust Group. Os clientes podem contratar soluções separadamente ou combiná-las de ponta a ponta.',
      items: {
        'foreign-trade': { name: 'Comércio Exterior', description: 'Serviços de importação e exportação e financiamento do comércio.' },
        'international-trading': { name: 'Trading Internacional', description: 'Sua porta de entrada para a indústria e os distribuidores no Brasil e na LATAM.' },
        'international-logistics': { name: 'Logística Internacional', description: 'Frete marítimo, aéreo e rodoviário, incluindo cargas de projeto.' },
        'national-logistics': { name: 'Logística Nacional', description: 'Mais de 80 mil m² de armazenagem e transporte rodoviário no Brasil.' },
      },
    },
    addressLines: ['Escritório nº TI-4F-11, RAKEZ Amenity Center', 'Al Hamra Industrial Zone FZ', 'Ras Al Khaimah, Emirados Árabes Unidos'],
  },

  about: {
    mission:
      'Encontrar a melhor combinação possível de qualidade, preço e capacidade para o negócio de cada cliente e garantir a sua completa satisfação.',
    milestones: {
      'founded': {
        label: '2005',
        title: 'A Trust é fundada em Itajaí/SC',
        description:
          'Juliano Victorino funda a Trust para importar as matérias-primas químicas que tinha tanta dificuldade de obter no exterior.',
      },
      'launch': {
        label: '2024',
        title: 'A Navigal é lançada',
        description:
          'O Trust Group cria sua trading internacional para levar o conhecimento do grupo até a origem, trabalhando lado a lado com os fornecedores.',
      },
      'today': {
        label: 'Hoje',
        title: 'Apoio do ecossistema completo',
        description: 'A Navigal opera com o apoio total de um ecossistema de comércio exterior e logística.',
      },
    },
    story: {
      eyebrow: 'Por que a Navigal existe',
      title: 'Nascida da indústria química',
      paragraphs: [
        'Nosso fundador dirigia uma fábrica de detergente no Brasil antes de fundar o Trust Group, em 2005, para importar os insumos químicos de que precisava.',
      ],
      closing: 'Começamos pelo lado do comprador, por isso sabemos o que a indústria brasileira precisa.',
    },
    offices: {
      'uae': {
        country: 'Emirados Árabes Unidos',
        role: 'Sede',
        detail: 'RAKEZ Amenity Center, Al Hamra Industrial Zone FZ, Ras Al Khaimah',
        imageAlt: 'Skyline dos Emirados Árabes Unidos ao entardecer, país da sede da Navigal',
      },
      'brazil': { country: 'Brasil', role: 'Equipe comercial e de operações', detail: 'Próxima dos compradores industriais de toda a América Latina', imageAlt: 'Porto de contêineres ao entardecer, representando a operação da Navigal no Brasil' },
    },
  },

  credibility: {
    certifications: {
      'top35': {
        title: 'Top 35 importadores químicos do Brasil*',
        holder: 'Trust Group',
        description: 'Entre os maiores importadores químicos do país.',
        badgeAlt: 'Logo do Trust Group',
      },
      'aeo': {
        title: 'OEA-Conformidade Essencial',
        holder: 'Trust Comércio Exterior',
        description:
          'Certificados pela Receita Federal, integramos o Programa Brasileiro de Operador Econômico Autorizado, reconhecido por seus padrões de conformidade e gestão de riscos.',
        badgeAlt: 'Selo do Operador Econômico Autorizado (OEA) – Conformidade Essencial',
      },
      'sassmaq': {
        title: 'SASSMAQ e ISO 9001',
        holder: 'Taglog Logística Integrada, empresa do Trust Group',
        description: 'Padrões de segurança, saúde, meio ambiente e qualidade nas operações logísticas.',
        badgeAlts: [
          'Selo SASSMAQ – Empresa aprovada (Sistema de Avaliação de Segurança, Saúde, Meio Ambiente e Qualidade)',
          'Selo de certificação ISO 9001 – Bureau Veritas',
        ],
      },
    },
    taglog: {
      licensed: 'Licenciada para produtos regulados por IBAMA, MAPA, ANVISA, Exército Brasileiro e Polícia Federal.',
      hubs: {
        'itajai': { site: 'Itajaí, SC (matriz)', area: '47.000+ m²', pallets: '18.000+ posições-pallet', access: 'a 15 min do Porto de Navegantes' },
        'garuva': { site: 'Garuva, SC', area: '16.000+ m²', pallets: '5.000+ posições-pallet', access: 'a 45 min do Porto de Itapoá' },
        'sumare': { site: 'Sumaré, SP', area: '7.000+ m²', pallets: '6.000+ posições-pallet', access: 'a 25 min do Aeroporto de Viracopos' },
        'cabo': {
          site: 'Cabo de Santo Agostinho, PE',
          area: '10.000+ m²',
          pallets: '9.000+ posições-pallet',
          access: 'a 30 min do Porto de Suape',
        },
      },
      total: { area: '80.000+ m²', pallets: '38.000+ posições-pallet' },
    },
    commitment: {
      'ethics': {
        title: 'Ética, compliance e sustentabilidade',
        paragraphs: [
          'No Trust Group, seguimos padrões compartilhados de ética, compliance e sustentabilidade. Essas práticas são avaliadas de forma independente por organizações brasileiras e internacionais. Nossos parceiros podem contar com processos transparentes em todas as etapas.',
        ],
      },
      'instituto-trust': {
        title: 'Instituto Trust',
        paragraphs: [
          'Por meio do Instituto Trust, o Trust Group investe nas comunidades onde atua.',
          'O esporte é uma ferramenta de inclusão e desenvolvimento social, e milhares de famílias da região já foram impactadas.',
        ],
      },
    },
    seals: {
      'ods': { alt: 'Selo Juntos pelos ODS – Movimento Nacional ODS Santa Catarina, signatário desde 2024' },
      'ecovadis': { alt: 'EcoVadis Sustainability Rating – medalha de bronze, top 35%, dezembro de 2024' },
      'gptw': { alt: 'Selo Great Place to Work – empresa certificada no Brasil, de outubro de 2025 a outubro de 2026' },
      'lgpd': { alt: 'Selo LGPD – Lei Geral de Proteção de Dados Pessoais' },
      'empresa-limpa': { alt: 'Selo Empresa Limpa' },
    },
    taglogSeals: {
      'iso-9001': { alt: 'Selo de certificação ISO 9001 – Bureau Veritas' },
      'sassmaq': { alt: 'Selo SASSMAQ – Empresa aprovada (Sistema de Avaliação de Segurança, Saúde, Meio Ambiente e Qualidade)' },
      'ibama': { alt: 'Logotipo do IBAMA – Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (MMA)' },
      'mapa': { alt: 'Logotipo do MAPA – Ministério da Agricultura e Pecuária' },
      'anvisa': { alt: 'Logotipo da ANVISA – Agência Nacional de Vigilância Sanitária' },
      'exercito': { alt: 'Brasão do Exército Brasileiro' },
      'pf': { alt: 'Brasão da Polícia Federal' },
      'pc-sc': { alt: 'Brasão da Polícia Civil de Santa Catarina' },
    },
  },

  market: {
    cards: {
      'economy': {
        figure: '10ª',
        label: 'maior economia do mundo',
        imageAlt: 'Torre comercial de vidro na Avenida Paulista, em São Paulo, com trânsito e ciclistas em primeiro plano',
      },
      'population': {
        figure: '214\u00a0mi+',
        label: 'habitantes e um polo do Mercosul',
        imageAlt: 'Bandeira do Mercosul com as estrelas do Cruzeiro do Sul e um arco verde',
      },
      'chemical-industry': {
        figure: '8ª',
        label: 'maior indústria química do mundo',
        imageAlt: 'Planta química com uma esteira despejando um monte de grânulos amarelos',
      },
      'chemical-imports': {
        figure: 'US$ 70\u00a0bi+',
        label: 'em importações de produtos químicos em 2025',
        imageAlt: 'Empilhadeira movimentando tambores azuis de produtos químicos em um pátio de armazém',
      },
      'import-growth': {
        figure: '+15%',
        label: 'de crescimento nas importações de produtos químicos em 3 anos (FOB, US$)',
        imageAlt: 'Empilhadeira de contêineres (reach stacker) erguendo um contêiner em um terminal portuário',
      },
    },
    segments: {
      'agribusiness': 'Agronegócio',
      'food-pharma': 'Alimentos e farma',
      'water-treatment': 'Tratamento de água',
      'cosmetics': 'Cosméticos',
      'resins-plasticizers': 'Resinas e plastificantes',
      'case-construction': 'CASE e Construção',
      'automotive': 'Automotivo',
    },
  },

  solutions: {
    solutions: {
      'sourcing': {
        title: 'Prospecção e negociação com fornecedores',
        description:
          'Identificamos e desenvolvemos fabricantes qualificados na Ásia, na Europa e no Oriente Médio, e negociamos preço, prazos e condições de pagamento, com possibilidade de linha de crédito.',
      },
      'quality': {
        title: 'Avaliação da qualidade dos fornecedores',
        description:
          'Qualificação técnica de cada fornecedor antes do primeiro embarque: análise de especificações, documentação e controle de qualidade confiável na origem.',
      },
      'process': {
        title: 'Gestão de processos',
        description:
          'Gerenciamos todo o trânsito internacional até a chegada ao porto de destino, com acompanhamento de KPIs em relação ao SLA acordado.',
      },
      'door-to-door': {
        title: 'Controle porta a porta',
        description:
          'Retirada no porto, armazenagem e entrega no destino final por meio do Trust Group, com um único ponto de contato para toda a operação.',
      },
      'on-demand': {
        title: 'Sourcing sob demanda',
        description:
          'Procura um produto fora do nosso portfólio, mesmo em outro segmento? Localizamos os fornecedores que melhor atendem à sua especificação.',
      },
      'accessory': {
        title: 'Serviços acessórios',
        description:
          'Auditoria de fornecedores, consolidação de fornecedores, testes laboratoriais e inspeção de produtos, disponíveis como serviços independentes.',
      },
    },
    accessoryServices: {'audit': 'Auditoria de fornecedores', 'consolidation': 'Consolidação de fornecedores', 'lab': 'Testes laboratoriais', 'inspection': 'Inspeção de produtos'},
    processSteps: {
      'requirement': { title: 'Sua necessidade', description: 'Produto, especificação técnica, número CAS, uso final e volume anual.' },
      'offer': {
        title: 'Oferta e negociação',
        description: 'Você recebe uma oferta estruturada com preço, Incoterm, prazo de entrega e condições de pagamento.',
      },
      'shipment': {
        title: 'Embarque e trânsito',
        description:
          'Controle de qualidade na origem, reserva de carga, documentação e trânsito internacional, com acompanhamento de acordo com o SLA estabelecido.',
      },
      'delivery': {
        title: 'Desembaraço e entrega',
        description: 'Desembaraço aduaneiro, armazenagem e entrega na sua fábrica por meio das empresas do Trust Group.',
      },
    },
    riskPillars: {
      'compliance': {
        title: 'Conformidade regulatória',
        description:
          'Produtos controlados pela Polícia Federal, Polícia Civil, Exército, IBAMA, MAPA ou ANVISA são tratados com as licenças que cada elo da cadeia exige.',
      },
      'dangerous-goods': {
        title: 'Produtos perigosos',
        description:
          'Cargas classificadas pela IMO embarcadas com a embalagem correta, Fichas de Dados de Segurança e documentação de resposta a emergências.',
      },
      'quality': {
        title: 'Qualidade na origem',
        description: 'Qualificação de fornecedores, inspeção pré-embarque e testes laboratoriais antes de a carga deixar o porto.',
      },
      'payments': {
        title: 'Pagamentos e condições',
        description: 'Condições de pagamento estruturadas e opções de financiamento que protegem o seu fluxo de caixa e a operação.',
      },
    },
    lookingFor: {
      'partner': { title: 'Um parceiro confiável', description: 'Transparente, em conformidade e consistente em cada negociação.' },
      'long-term': { title: 'Relacionamentos de longo prazo', description: 'Parcerias pensadas para crescer ao longo de muitos anos, não negócios isolados.' },
      'hands-on': { title: 'Uma abordagem prática', description: 'Colaboração estreita em especificações, documentação e logística.' },
      'quality': { title: 'Produtos de qualidade', description: 'Qualidade estável e certificada, que atende às especificações industriais.' },
      'on-time': { title: 'Entrega no prazo', description: 'Planejamento de produção confiável e embarques dentro do prazo.' },
    },
    audiences: {
      buyers: {
        eyebrow: 'Para indústrias e distribuidores',
        title: 'Importe seus insumos com um parceiro global',
        items: {
          'new-origins': 'Acesso a novas origens e produtos de fornecedores qualificados',
          'demanding-sectors': 'Insumos para setores com exigências técnicas e regulatórias rigorosas',
          'tax-logistics': 'Planejamento tributário e logístico para otimizar custos e fluxo de caixa',
          'end-to-end': 'Acompanhamento de ponta a ponta, da compra na origem à entrega na sua fábrica',
        },
        cta: 'Quero importar',
      },
      suppliers: {
        eyebrow: 'Para fornecedores internacionais',
        title: 'Um parceiro que conhece o mercado',
        items: {
          'market-entry': 'Entrada no mercado respaldada por expertise técnica, regulatória e logística',
          'licensed-logistics': 'Estrutura logística licenciada no Brasil para produtos controlados',
          'visibility': 'Visibilidade em tempo real de cada operação de comércio exterior',
          'long-term': 'Parcerias de longo prazo desenhadas para cada produto e mercado',
        },
        cta: 'Seja um fornecedor',
      },
    },
  },

  industries: {
    agribusiness: {
      name: 'Agronegócio e Nutrição Animal',
      description: 'Fertilizantes e insumos para uma agricultura de alta performance, e ingredientes para a indústria de rações.',
    },
    'cosmetics-home-care': {
      name: 'Cosméticos e Home Care',
      description: 'Tensoativos, ácidos e especialidades químicas para formulações de cuidados pessoais, limpeza e home care.',
    },
    'water-treatment': {
      name: 'Tratamento de Água e Saneamento',
      description: 'Desinfetantes, floculantes e fosfatos para tratamento de água e produtos saneantes.',
    },
    'food-pharma': {
      name: 'Alimentos, Suplementos e Farma',
      description:
        'Acidulantes, conservantes e ativos com a pureza e a consistência que a fabricação de alimentos e medicamentos exige.',
    },
    automotive: {
      name: 'Automotivo',
      description: 'Ureia automotiva para a produção de AdBlue / ARLA 32 e insumos para a cadeia de suprimentos automotiva.',
    },
    polyurethanes: {
      name: 'Poliuretanos e Estofados',
      description: 'Isocianatos e solventes para espumas flexíveis, colchões, bancos automotivos e revestimentos.',
    },
    'paints-coatings': {
      name: 'Tintas, Vernizes e Revestimentos',
      description: 'Solventes para tintas, vernizes e lacas que exigem durabilidade, resistência e acabamento consistente.',
    },
    'ceramic-coating': {
      name: 'Revestimento Cerâmico',
      description: 'Insumos para revestimentos cerâmicos e esmaltes.',
    },
    textile: {
      name: 'Têxtil e Fibras',
      description: 'Solventes e produtos químicos de processo para síntese de fibras, tingimento e acabamento têxtil.',
    },
    plastics: {
      name: 'Resinas e Plastificantes',
      description: 'Resinas termoplásticas e plastificantes para a cadeia de transformação de plásticos.',
    },
    'industrial-chemicals': {
      name: 'Vidro e Químicos Industriais',
      description: 'Barrilha, enxofre e químicos de base para a fabricação de vidro, síntese química e indústria em geral.',
    },
    'animal-feed': {
      name: 'Nutrição Animal',
      description: 'Acidificantes, conservantes, minerais e fontes de nutrientes para a indústria de rações.',
    },
  },

  products: {
    'acetic-acid': {
      name: 'Ácido Acético',
      datasheet: {
        chemicalName: 'Ácido etanoico',
        applications:
          'Coagulante de látex na fabricação de borracha, agente neutralizante e acidificante no processamento têxtil, síntese de ativos farmacêuticos, matéria-prima para ésteres orgânicos e para a produção de garrafas PET. Não adequado para uso em grau alimentício.',
        buyers: 'Fabricantes de defensivos agrícolas, cosméticos, químicos farmacêuticos e têxteis.',
        regulatory: [POLICE_LICENSE, IMO],
        documents: [SDS, EMERGENCY],
      },
    },
    'citric-acid': {
      name: 'Ácido Cítrico',
      datasheet: {
        chemicalName: 'Ácido 2-hidroxi-1,2,3-propanotricarboxílico',
        applications: 'Acidulante, conservante e antioxidante.',
        buyers: 'Fabricantes de alimentos de uma ampla variedade de produtos, e indústrias de cosméticos e farmacêutica.',
        documents: [SDS],
      },
    },
    'soda-ash': {
      name: 'Barrilha (Carbonato de Sódio) Densa',
      datasheet: {
        chemicalName: 'Carbonato de sódio denso',
        description: 'Pó cristalino branco. Forma uma solução aquosa alcalina.',
        applications: 'Muito usada em produtos de limpeza de piscinas e na produção de bicarbonato de sódio e de vidro.',
        buyers: 'Fabricantes de vidro, produtos saneantes e indústria química em geral.',
        regulatory: [POLICE_EXPORT, 'O uso como preservante de madeira exige licença do IBAMA.'],
        documents: [SDS],
      },
    },
    'methylene-chloride': {
      name: 'Cloreto de Metileno',
      datasheet: {
        chemicalName: 'Diclorometano',
        applications:
          'Usado principalmente na produção de vernizes e lacas. Solvente para as indústrias de plásticos, farmacêutica e de cosméticos, e extrator de cafeína no processamento de alimentos.',
        buyers: 'Fabricantes de tintas e vernizes, plásticos, poliuretanos, produtos farmacêuticos e cosméticos.',
        regulatory: [POLICE, IMO],
        documents: [SDS, EMERGENCY],
      },
    },
    creatine: {
      name: 'Creatina Monoidratada',
      datasheet: {
        chemicalName: 'Creatina monoidratada, 200 mesh',
        applications: 'Auxilia na força, no ganho de massa muscular, no foco e na redução da fadiga muscular.',
        buyers: 'Fabricantes de suplementos alimentares.',
        documents: [SDS],
      },
    },
    dmf: {
      name: 'DMF (Dimetilformamida)',
      datasheet: {
        chemicalName: 'N,N-dimetilformamida',
        applications: 'Solvente orgânico e agente de polimerização.',
        buyers: 'Fabricantes de síntese de fibras, tintas, produtos farmacêuticos e defensivos agrícolas.',
        regulatory: ['Produto perigoso classificado pela IMO (inflamável).'],
        documents: [SDS, EMERGENCY],
      },
    },
    sulfur: {
      name: 'Enxofre',
      datasheet: {
        chemicalName: 'Enxofre',
        applications:
          'Usado principalmente na produção de ácido sulfúrico, o insumo essencial dos fertilizantes que impulsionam a produtividade no campo.',
        buyers: 'Fabricantes de fertilizantes, químicos, cosméticos e borracha.',
        regulatory: [
          'Controlado pela Polícia Civil em alguns estados brasileiros; os compradores devem ter a licença quando aplicável.',
        ],
        documents: [SDS],
      },
    },
    polyacrylamide: {
      name: 'Poliacrilamida',
      grade: 'Catiônica ou aniônica',
      datasheet: {
        chemicalName: 'Poliacrilamida, catiônica ou aniônica',
        cas: '69418-26-4 (catiônica)',
        applications:
          'Floculante para tratamento de água. Usada para flocular sólidos minerais e clarificar a água de lavagem de minerais como carvão, areia e argila.',
        buyers: 'Indústrias química, farmacêutica, de processamento de alimentos e de mineração.',
        documents: [SDS],
      },
    },
    tcca: {
      name: 'TCCA (Ácido Tricloroisocianúrico)',
      grade: '90%, em pó ou granulado (8–30 mesh)',
      datasheet: {
        chemicalName: 'Ácido tricloroisocianúrico',
        applications:
          'Produção de desinfetantes, algicidas e bactericidas para tratamento de água. Na indústria, usado como agente branqueador e reagente de síntese orgânica.',
        buyers: 'Tratamento de água e indústria química em geral.',
        regulatory: [IMO],
        documents: [SDS, EMERGENCY],
      },
    },
    tdi: {
      name: 'TDI 80/20 (Diisocianato de Tolueno)',
      datasheet: {
        chemicalName: 'Diisocianato de tolueno, mistura de isômeros 80/20',
        applications: 'Produção de espumas flexíveis para colchões e estofados automotivos, fibras e revestimentos.',
        buyers: 'Fabricantes de espumas, resinas, adesivos e componentes para construção.',
        regulatory: [IMO],
        documents: [SDS, EMERGENCY],
      },
    },
    'automotive-urea': {
      name: 'Ureia Automotiva',
      datasheet: {
        chemicalName: 'Ureia, grau automotivo (premium)',
        applications:
          'Ureia premium usada na fabricação de AdBlue / ARLA 32, a solução que reduz as emissões de poluentes de veículos a diesel.',
        buyers:
          'O grau automotivo é exclusivo da indústria automotiva. Outros graus de ureia atendem a fertilizantes, ração animal e aplicações químicas, farmacêuticas e saneantes.',
        regulatory: [
          'O uso agrícola (fertilizante) exige licença do Ministério da Agricultura (MAPA).',
          POLICE_EXPORT,
          'Altamente higroscópica: exige armazenagem adequada e protegida da umidade.',
        ],
        documents: [SDS],
      },
    },
    'fertilizer-urea': { name: 'Ureia Fertilizante' },
    'formic-acid': { name: 'Ácido Fórmico' },
    'rock-phosphate': { name: 'Rocha Fosfática' },
    'potassium-chloride': { name: 'Cloreto de Potássio (KCl)' },
    'ammonium-sulfate': { name: 'Sulfato de Amônio (SAM)' },
    tsp: { name: 'Superfosfato Triplo (SFT)' },
    'potassium-hydroxide': { name: 'Hidróxido de Potássio (KOH)' },
    'caustic-soda': { name: 'Soda Cáustica em Escamas' },
    edta: { name: 'EDTA' },
    'sodium-percarbonate': { name: 'Percarbonato de Sódio' },
    labsa: { name: 'Ácido Sulfônico (LABSA)' },
    sles: { name: 'Lauril Éter Sulfato de Sódio (SLES)' },
    mea: { name: 'Monoetanolamina (MEA)' },
    'lactic-acid': { name: 'Ácido Lático' },
    sdic: { name: 'SDIC (Dicloroisocianurato de Sódio)' },
    'phosphoric-acid': { name: 'Ácido Fosfórico' },
    stpp: { name: 'STPP (Tripolifosfato de Sódio)' },
    msg: { name: 'Glutamato Monossódico (MSG)' },
    'potassium-sorbate': { name: 'Sorbato de Potássio' },
    tio2: { name: 'Dióxido de Titânio (TiO₂)' },
    'hydrofluoric-acid': { name: 'Ácido Fluorídrico (HF)' },
    'thermoplastic-resins': { name: 'Resinas Termoplásticas', grade: 'PP, PE, PVC e PET' },
    plasticizers: { name: 'Plastificantes' },
  },

  forms: {
    fields: {
      quote: {
        name: { label: 'Nome' },
        company: { label: 'Empresa' },
        country: { label: 'País' },
        email: { label: 'E-mail corporativo' },
        phone: { label: 'Telefone / WhatsApp' },
        businessType: { label: 'Tipo de negócio' },
        product: { label: 'Produto de interesse' },
        specification: { label: 'Especificação técnica / nº CAS' },
        endUse: { label: 'Uso final' },
        annualVolume: { label: 'Volume anual estimado', placeholder: 'ex.: 1.200 toneladas métricas' },
        preferredContact: { label: 'Contato preferido' },
        message: { label: 'Informações adicionais' },
      },
      supplier: {
        name: { label: 'Nome' },
        company: { label: 'Empresa' },
        country: { label: 'País' },
        email: { label: 'E-mail corporativo' },
        phone: { label: 'Telefone / WhatsApp' },
        businessType: { label: 'Tipo de negócio' },
        product: { label: 'Produtos que você fornece' },
        specification: { label: 'Nº CAS / especificação técnica' },
        capacity: { label: 'Capacidade mensal ou anual' },
        certifications: { label: 'Certificações', placeholder: 'ex.: ISO 9001, REACH' },
        message: { label: 'Observações' },
      },
    },
    options: {
      Industry: 'Indústria',
      Distributor: 'Distribuidor',
      Other: 'Outro',
      Manufacturer: 'Fabricante',
      Trader: 'Trader',
      Email: 'E-mail',
      'Phone call': 'Ligação telefônica',
      WhatsApp: 'WhatsApp',
      Any: 'Qualquer um',
    },
  },
}
