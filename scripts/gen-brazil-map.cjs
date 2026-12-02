// Gera o mapa pontilhado do Brasil usado no bloco "Part of Trust Group" (About):
//   public/brand/brazil-dot-map.svg  (América do Sul em cinza, Brasil em azul)
//   content/brazil-map.ts            (dimensões e posição dos pontos, em unidades do SVG)
// Rodar manualmente (`node scripts/gen-brazil-map.cjs`) só se as cidades ou a região mudarem.
const fs = require('fs')
const path = require('path')
const DottedMap = require('dotted-map').default

const region = { lat: { min: -35, max: 6 }, lng: { min: -75, max: -32 } }
const opts = { height: 70, grid: 'diagonal', region }
const all = new DottedMap(opts)
const bra = new DottedMap({ ...opts, countries: ['BRA'] })
const inner = (m, color) =>
  m.getSVG({ radius: 0.3, color, shape: 'circle', backgroundColor: 'transparent' }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

const { width, height } = all.image
// Enxuga: cada ponto vira um traço de comprimento zero com ponta redonda (um único <path> por cor).
const slim = (m, color) =>
  `<path stroke="${color}" stroke-width="0.6" stroke-linecap="round" d="${[...inner(m, color).matchAll(/cx="([\d.]+)" cy="([\d.]+)"/g)].map((c) => `M${c[1]} ${c[2]}h0`).join('')}"/>`
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${slim(all, '#C9D0D8')}${slim(bra, '#2F5DA8')}</svg>`
fs.writeFileSync(path.join(__dirname, '../public/brand/brazil-dot-map.svg'), svg)

const cities = {
  itajai: [-26.91, -48.66],
  garuva: [-26.03, -48.85],
  sumare: [-22.82, -47.27],
  saoPaulo: [-23.55, -46.63],
  cabo: [-8.29, -35.03],
  portoVelho: [-8.76, -63.9],
}
const pins = Object.fromEntries(
  Object.entries(cities).map(([k, [lat, lng]]) => {
    const p = all.getPin({ lat, lng })
    return [k, { x: +p.x.toFixed(2), y: +p.y.toFixed(2) }]
  }),
)
fs.writeFileSync(
  path.join(__dirname, '../content/brazil-map.ts'),
  `// GERADO por scripts/gen-brazil-map.cjs. Não editar à mão.\nexport const brazilMap = ${JSON.stringify({ width, height, pins }, null, 2)} as const\n`,
)
console.log(width, height, pins)
