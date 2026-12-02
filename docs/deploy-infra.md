# Subida em produção: checklist para a infra

Site Navigal (Next.js 16, App Router). Domínio final: `https://www.navigal-ts.com/`.

## Build e execução
- Node **20.9+**.
- `npm ci` → `npm run build` → `npm start` (porta 3000 por padrão).
- O formulário de contato usa uma rota de servidor (`/api/contact`), então precisa de runtime Node (não serve como site estático).

## Variáveis de ambiente
Modelo em [`.env.example`](../.env.example).

| Variável | Quando | Obrigatória | Observação |
|---|---|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | **build** | para o GA | `G-YTW9QTEDTX`. É gravada no código durante o `next build`: definir só no runtime **não** funciona e o site sobe sem GA, sem erro. Só em produção (não em homologação). |
| `RESEND_API_KEY` | runtime | sim | Sem ela os formulários respondem erro e o lead não sai (o erro vai para o log). |
| `RESEND_FROM` | runtime | não | Remetente, ex.: `Navigal Website <website@navigal-ts.com>`. Só após verificar o domínio na Resend. Padrão: remetente de teste da Resend. |
| `CONTACT_TO` | runtime | não | Destino dos leads. Padrão: e-mail exibido no site (`content/site.ts`). |

## E-mail (Resend)
1. Criar/usar a conta Resend e gerar a `RESEND_API_KEY`.
2. **Verificar o domínio `navigal-ts.com`** na Resend (painel Domains): publicar os registros DNS que ela indicar (SPF e DKIM). Exige acesso ao DNS do domínio.
3. Depois de verificado, definir `RESEND_FROM`.
4. Antes disso o remetente padrão (`onboarding@resend.dev`) só entrega para o e-mail dono da conta Resend: serve para teste, não para produção.

## Rede, proxy, WAF e CSP (se houver)
Liberar saída/origem para:
- `www.googletagmanager.com` (script do GA) e `*.google-analytics.com`, `*.analytics.google.com` (envio dos dados). Com CSP, entram em `script-src` e `connect-src`.
- `api.resend.com` (saída do servidor, para os formulários).

## Cookies e GA (resumo do comportamento esperado)
- O banner de cookies funciona só no navegador (`localStorage`), sem backend.
- Nenhum script/cookie do Google carrega antes do "Aceitar". Revogar (rodapé → "Preferências de cookies") desliga o GA e apaga os cookies `_ga*`.
- Se mudar categorias ou finalidades de cookies, ver o README (seção Cookies e Google Analytics).

## Validação após a subida
1. Aba anônima em `www.navigal-ts.com`: o banner aparece; DevTools → Network, filtro `googletagmanager`: **nada** antes de aceitar.
2. Clicar em **Aceitar todos**: aparece `gtag/js?id=G-YTW9QTEDTX`; em analytics.google.com → Tempo real a visita aparece em até 1 minuto.
3. Rodapé → **Preferências de cookies** → desligar a análise → Salvar: os cookies `_ga*` somem.
4. Enviar um teste pelos **dois** formulários (`/contact?type=supplier` e `/contact?type=quote`): o e-mail chega na caixa de destino.
5. Se o site antigo (Vercel) continuar no ar com o mesmo ID, as visitas dele se misturam às do novo: remover a variável lá ou desativar o projeto após a virada.
