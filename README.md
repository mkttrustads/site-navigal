# Site Navigal

Novo site da Navigal Trading Solutions Limited. Mesmo stack e estrutura do site Trust Group
(Next.js 16, Tailwind, Framer Motion), com a identidade do Brand Persona da Navigal:
Azul Marítimo `#2B5EA7` como única cor de destaque sobre preto `#0D0D0D` e off-white `#F7F9F8`,
Figtree em todo o site com títulos em negrito. Site em EN (padrão), PT-BR e ES.

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Hero, história ("Born from the chemical industry"), soluções, setores, mapa de rotas, públicos, Trust Group, CTA (ver abaixo) |
| `/about` | Missão (logo após a capa), história e linha do tempo, Big Numbers (logo abaixo de "Por que a Navigal existe"), princípios, valores, presença global, Trust Group, compromisso, certificações |
| `/solutions` | 6 soluções, processo em 5 etapas, gestão de risco |
| `/products` | Portfólio de produtos com seletor dos 11 setores (incl. Ceramic Coating), busca e fichas técnicas. `/industries` redireciona para cá (308 permanente) |
| `/suppliers` | Proposta para fornecedores internacionais, logística Taglog, "The opportunity in Brazil" (`MarketOpportunity`: indicadores de mercado, segmentos e fontes; textos em `content/market.ts`) e formulário de cadastro |
| `/contact` | Formulários de cotação e de fornecedor, contatos |

Conteúdo editável fica em `content/` (textos, produtos, setores, números, credibilidade).

## CTA final + rodapé (transição em degradê)

`components/layout/CtaFooter.tsx` (montado em `app/layout.tsx`, no lugar do antigo `Footer`) é um contêiner único (`bg-marinho`, `#071A33`) que envolve o CTA final da página e o rodapé. A transição é **uma camada de degradê só** (`.cta-sky`, em `app/globals.css`): branco puro no topo do CTA → azul claro (tint do cobalto) → azul institucional `#2B5EA7` → azul-marinho do rodapé. As paradas são medidas a partir da emenda CTA/rodapé (`calc(100% - var(--sky-tail))`), então o desenho se mantém em qualquer largura de tela e idioma. O símbolo azul da logo negativa da Navigal some sobre `#2B5EA7`, por isso o marinho precisa estar firme antes da logo: ao mexer nas paradas, confira a logo.

- **Quais páginas têm CTA (fundo branco, rodapé marinho sólido):** `CTA_BY_ROUTE` em `CtaFooter.tsx` (hoje só `/about`). Cada rota aponta para chaves de `content/i18n/*` (`title` e, opcionalmente, `body`; sem `body` usa `cta.body`). Páginas fora do mapa (Home, Solutions, Products, Suppliers, Contact, 404) recebem só o rodapé, em marinho sólido.
- **Home:** o CTA é a seção `components/sections/HomeCta.tsx` (fundo branco: título, subtítulo, carrossel de setores e botões), sem degradê até o rodapé.
- **CTA centralizado inclusive no celular:** exceção deliberada à regra global "títulos voltam para a esquerda abaixo de 640px" (classe `.cta-center`).
- **Rodapé:** fundo transparente sobre o contêiner, logos negativas (`navigal-logo-white.png`, `trust-group-horizontal-white.png`), títulos em branco, textos secundários em branco com opacidade reduzida, divisórias `white/10–15`.

## Idiomas (EN / PT-BR / ES)

Seletor no cabeçalho (desktop e menu mobile). A troca é feita no cliente, sem recarregar nem mudar de URL; a escolha fica em `localStorage` (`navigal-locale`) e visitante sem preferência vê inglês.

| O quê | Onde |
| --- | --- |
| Textos-fonte em inglês | `content/*.ts` (conteúdo) e `content/i18n/en.ts` (textos de interface e metadados de página) |
| Traduções | `content/i18n/pt.ts` e `content/i18n/es.ts` (tipadas por `content/i18n/types.ts`: faltou chave, o `tsc` quebra) |
| Provider, hook `useI18n()`, seletor | `lib/i18n/`, `components/layout/LanguageSwitcher.tsx` |
| Conferência | `npm run check:i18n` (roda no `prebuild` e no CI) |
| Teste de navegador | `npm run test:e2e:i18n` (Playwright; ver abaixo) |

### Como as traduções se encaixam (leia antes de editar)

- **A estrutura vem do inglês; a tradução só traz texto.** Quais cards existem, a ordem, ícones, imagens, selos e links ficam em `content/*.ts` e valem para os três idiomas. `pt.ts`/`es.ts` nunca criam nem removem itens.
- **Todo item de lista tem um `id` estável** (`certifications`, `commitment`, `solutions`, `milestones`, `offices`, `taglog.hubs`, `lookingFor`, itens de público...). As traduções são objetos indexados por esse `id`, não arrays por posição: inserir ou reordenar um item não desloca o texto dos outros. O `id` também é a `key` do React.
- **Nunca use texto traduzido (nem o índice) como `key`** em lista renderizada com `Reveal`. O check acusa isso.
- **Fallback seguro:** texto ausente ou vazio cai, campo a campo, no inglês (`lib/i18n/localize.ts`), então um card nunca some por tradução incompleta. Em desenvolvimento o fallback avisa no console (`[i18n] tradução ausente...`). Fallback é rede de segurança, não solução: o `check:i18n` falha se faltar qualquer id/campo.

Para **editar um texto**: altere o EN na fonte e as duas traduções. Para **adicionar um card/item**: crie no `content/*.ts` com um `id` novo (e inclua o id no tipo `...Id`); o `tsc` e o `check:i18n` apontam onde falta a tradução em `pt.ts` e `es.ts`. Para **adicionar produto/setor**: crie no `content/*.ts` e traduza em `pt.ts` e `es.ts` pelo `slug`. Marcas, siglas regulatórias, CAS, NCM e fórmulas não se traduzem. Os valores dos selects dos formulários seguem em inglês no envio, para o e-mail ao comercial manter o formato.

O `check:i18n` confere: ids do conteúdo-fonte únicos; mesmos ids e campos preenchidos em PT/ES; estrutura renderizada de PT/ES idêntica à do EN; chaves de UI e `{placeholders}`; textos iguais ao inglês; autoteste do fallback; e chaves de React instáveis nos componentes.

O **teste de navegador** (`scripts/e2e-i18n.cjs`) troca o idioma ao vivo em todas as páginas (6 pares: EN↔PT, PT↔ES, EN↔ES), em desktop e mobile, e falha se algum elemento ficar invisível, se a estrutura da página divergir de um carregamento limpo no idioma de destino ou se houver erro de JavaScript; também valida refresh e navegação entre páginas. Requer `playwright` com Chromium (não é dependência do projeto): `npm run build && npm start` e, em outro terminal, `BASE_URL=http://localhost:3000 npm run test:e2e:i18n`.

O **teste de motion** (`scripts/e2e-motion.cjs`, `npm run test:e2e:motion`, mesmos requisitos) cobre, em desktop/tablet/mobile × EN/PT/ES × todas as páginas: o reveal esconde e revela de verdade, termina visível e sem `transform` preso, uma vez só (rolar e voltar não reanima), sem rolagem horizontal, CLS ≈ 0 e sem erros de console; os tokens (duração, deslocamento, intervalo, curva, só opacity/transform); as capas (sequência e foto como elemento LCP); e a resiliência (sem JavaScript, bundle bloqueado, movimento reduzido, idioma salvo, fim da página, âncora `#contact-form`), além de carrossel, mapa guiado por scroll, hover, catálogo e abas continuarem funcionando.

Limitação conhecida: o HTML do servidor, o JSON-LD e o sitemap são em inglês (a URL é a mesma para os três idiomas); o `<title>` e a meta description são trocados no cliente. Se o SEO em PT/ES virar prioridade, o caminho é rotas por idioma (`/pt`, `/es`), o que muda URLs e não faz parte desta correção.

## Animações de entrada e scroll reveal

Todas as páginas, nos três idiomas e em desktop/tablet/mobile, seguem o mesmo ritmo. Só `opacity` e `transform` (nada de `width`/`height`/`top`), então a animação nunca desloca o layout nem a rolagem.

| Referência | Valor | Onde mudar |
| --- | --- | --- |
| Duração | 700 ms (faixa de design: 600–900) | `--motion-duration` em `app/globals.css` |
| Deslocamento vertical | 20 px (15–25) | `--motion-distance` |
| Curva | ease-out `cubic-bezier(0.22, 1, 0.36, 1)`, sem elástico | `--motion-ease` |
| Intervalo entre irmãos | 90 ms (80–120), teto de 6 passos | `STEP_MS` / `MAX_STEPS` em `lib/reveal.ts` |
| Frequência | uma vez por elemento por visita | — |

**Dois mecanismos, de propósito:**

1. **Capas (ao abrir a página)** — CSS puro, sem JavaScript: `.enter-up` (sobe e aparece; o escalonamento é `[--enter-delay:100ms]` por elemento) e `.enter-veil` (a foto). Em `HomeHero`, `PageHero` e `not-found`: título → subtítulo → CTAs, 100 ms entre eles. Roda na primeira pintura, sem esperar a hidratação, e continua funcionando se o JavaScript falhar.
   - **Por que a foto usa um véu e não `opacity` na própria foto:** o Chrome ignora imagens com `opacity: 0` na disputa de LCP. Animar a foto tirava a foto do LCP (medido: o elemento LCP virava texto, ~0,9 s em rede rápida, e em rede lenta o valor deixava de refletir a espera pela foto). O `.enter-veil` é um `div bg-preto` por cima da foto que some em fade: o visual é o mesmo e a foto fica a 100% desde o primeiro quadro. Com ele o LCP ficou igual ao do site sem animação (≈0,1 s em rede rápida, ≈2,6 s em Slow 4G). Se trocar a cor de fundo de uma capa, troque a cor do véu.
2. **Scroll reveal (durante a rolagem)** — `components/ui/Reveal.tsx` (componente) + `lib/reveal.ts` (um `IntersectionObserver` para a página toda). O CSS decide o visual; o motor só decide quando e com que atraso.

**Como usar `<Reveal>`** (única primitiva; substituiu o antigo par `Reveal`/`RevealItem` baseado em framer-motion):

```tsx
<Reveal as="h2" className="...">Título</Reveal>                 // mesmo elemento, mesmas classes
<div className="grid ...">                                      // grade: div comum + Reveal em cada card
  {items.map((item) => <Reveal key={item.id} className="...">…</Reveal>)}
</div>
<Reveal variant="fade" className="relative aspect-square ...">  // só opacidade: imagens "sangradas"
```

- **Escalonamento por lote:** elementos que entram na tela juntos (a linha de cards, rótulo → título → texto) aparecem em sequência, na ordem do DOM; quem entra sozinho (card embaixo de uma lista empilhada no mobile) não espera ninguém. O `SectionHeading` já faz isso nos três blocos dele.
- **`variant="fade"`** em imagens coladas na borda da seção, onde o deslocamento abriria uma fresta (foto de `WhatWeDo`, fotos de `/products`, rodapé).
- **Não ponha `transform`, `opacity` nem `transition` no mesmo elemento do `Reveal`** (um hover com `translate`, por exemplo): ponha num filho (como o card de `WhatWeDo`). `transition-colors`, fundo e borda continuam funcionando (a entrada é `@keyframes`, não `transition`).
- **Não envolva** o que já tem movimento próprio: mapa guiado por scroll (`NetworkStory`/`RouteMapStory`), cartões do carrossel de setores, passos do mapa. O carrossel inteiro entra como um bloco só.
- **Números:** `CountUp` dentro de um `Reveal` começa a contar junto com a entrada do card (já com o atraso do escalonamento).
- Cards de produto (`ProductCard`) usam `Reveal`: um card que reaparece depois de filtro/busca é elemento novo e entra de novo; os que permanecem não reanimam.

**Garantias (e o que acontece quando falha):**

- **O conteúdo nunca depende do JavaScript para existir.** O estado "escondido" só vale sob `html.reveal-js`, ligada por um script inline no `<head>` (`lib/reveal-config.ts`). Sem JavaScript o script não roda e nada é escondido. Se o JavaScript roda mas o site não sobe (bundle bloqueado, erro de hidratação), um watchdog remove a classe depois de 4 s e tudo aparece, sem animação. Sem `IntersectionObserver`, revela na hora.
- **`prefers-reduced-motion: reduce`:** nada é escondido nem animado (nem o véu da foto); `CountUp` mostra o valor final. Impressão idem.
- **Idioma salvo (PT/ES):** a página fica escondida até o idioma ser aplicado; as entradas só começam depois disso (a animação da capa fica pausada, o motor espera), para não serem consumidas às cegas.
- **Fim da página e elementos pequenos:** o gatilho fica 10% acima da base da tela; um elemento que só "espia" pela borda inferior (o fim da página não permite rolar mais) é revelado em 0,7 s do mesmo jeito, e em 0,15 s se já está inteiro na tela (a barra de copyright).
- **Saltos de rolagem (tecla End, âncora, recarga rolada):** o que ficou para cima da tela é revelado na hora, sem escalonar, para não sobrar buraco em branco ao voltar. (Um `IntersectionObserver` só avisa quando o estado muda e um salto vai de "abaixo" a "acima" sem nunca cruzar a tela, por isso o motor tem um observer extra para isso.)
- **Teclado:** foco num link dentro de um bloco ainda escondido revela o bloco na hora.
- **Imagens:** um `Reveal` com `<img>` ainda carregando espera por ela (até 1,2 s) para a foto não surgir "estourada" no meio do fade.

**Para adicionar conteúdo novo:** use `<Reveal>` no lugar do elemento (ou `SectionHeading`, que já anima). Para uma capa nova, use `PageHero`. Teste de navegador: `npm run test:e2e:motion` (ver abaixo).

## Botão flutuante "Fale conosco"

`components/layout/ContactFab.tsx` (montado em `app/layout.tsx`, ao lado do `BackToTop`): botão fixo no canto inferior direito, em todas as páginas exceto `/contact`. Abre um painel com os dois perfis; cada opção é um `<Link>` para `/contact?type=supplier#contact-form` (fornecedor) ou `/contact?type=quote#contact-form` (indústria/distribuidor). O `?type=` é o mesmo parâmetro que `ContactTabs` já lia; a âncora `#contact-form` está no cartão dos formulários em `ContactPage`. Os formulários não foram alterados. Textos em `contactFab.*` (`en.ts`/`pt.ts`/`es.ts`). Teste de navegador: `BASE_URL=http://localhost:3000 node scripts/e2e-contact-fab.cjs` (mesmos requisitos do e2e de idioma).

## Rodar

```
npm install
npm run dev
```

Requer Node 20.9+. Lint: `npm run lint` (ESLint direto; o `next lint` foi removido no Next 16).

Formulários enviam por Resend: configurar `RESEND_API_KEY` no ambiente. Sem a chave,
o envio falha com mensagem e o link de e-mail como alternativa. Remetente e destino são configuráveis
(`RESEND_FROM`, `CONTACT_TO`). Variáveis, e-mail e checklist de subida: [`docs/deploy-infra.md`](docs/deploy-infra.md) e `.env.example`.

## Pendências para validar com o Marketing

- **Idioma:** PT-BR e ES foram adicionados (o Brand Persona pedia só inglês). As traduções não passaram por revisão nativa: validar com o Marketing, em especial slogan, notas regulatórias e termos técnicos.
- **Telefone:** número único +55 (47) 98844-9269, igual em EN/PT/ES.
- **Escritórios:** EAU (sede) e Brasil. Panamá e Miami foram removidos da seção Presença global.
- **Números:** alinhados à apresentação para fornecedores v4 (ver `docs/alinhamento-v4.md`); "14M+ investido em tecnologia" não publicado (moeda indefinida).
- **Fichas técnicas corrigidas** em relação ao Book de serviços (ver comentário no topo de `content/products.ts`):
  ácido acético (vinha com dados do ácido cítrico), creatina (fórmula), TDI 80/20 (CAS) e poliacrilamida (fórmula).
- **Lista de produtos:** baseada na lista atual do site Trust Group + fichas do Book. MSG, Potassium Sorbate, TiO₂ e HF entraram com a v4. Itens antigos das
  apresentações (MAP, DAP, acetato de vinila, lactonas, têxtil etc.) ficaram de fora.
- **Fotos:** vindas das apresentações e do site Trust Group. Faltam imagens próprias para alguns setores
  (automotivo, tratamento de água, cosméticos).
- **Política de privacidade e LinkedIn:** não encontrados nos materiais; rodapé ainda sem esses links.

## Cookies e Google Analytics

Banner de consentimento + central de preferências (`components/consent/CookieConsent.tsx`, montado em `app/layout.tsx`) e link **Preferências de cookies** no rodapé (reabre a central; permite revogar). Lógica em `lib/consent/` (`config.ts`, `store.ts`, `analytics.ts`); textos em `content/i18n/*` (chaves `cookies.*`, EN/PT/ES).

- **Ativar o GA4:** defina `NEXT_PUBLIC_GA_MEASUREMENT_ID` (formato `G-XXXXXXXXXX`) na Vercel e faça novo deploy. Sem a variável, o banner funciona e nada do Google é carregado (a opção de análise aparece como inativa).
- **Regras implementadas (alinhadas à Política de Privacidade, seção 3):** nenhum script/cookie do Google antes do "aceitar"; Consent Mode v2 com `ad_storage`, `ad_user_data` e `ad_personalization` sempre negados; Google Signals e personalização de anúncios desligados; "Aceitar" e "Rejeitar" com o mesmo peso visual; revogar desliga o GA e apaga os cookies `_ga*`; a decisão vale 12 meses e é salva em `localStorage` (`navigal-cookie-consent`). Page views são enviados a cada troca de rota (o site é SPA).
- **Se mudar categorias/finalidades** (ex.: adicionar outra ferramenta), atualize a tabela em `CookieConsent.tsx`, a Política de Privacidade (PDFs) e suba `CONSENT_VERSION` em `lib/consent/config.ts` para pedir o consentimento de novo.
