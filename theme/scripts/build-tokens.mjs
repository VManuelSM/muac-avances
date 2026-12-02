// Genera styles/tokens.css a partir de tokens.json.
//
// Este archivo NO define valores de diseño. La fuente de verdad es
// hidalgo-design-token-system; aquí solo se traduce a custom properties CSS
// para que el deck use exactamente los mismos nombres de variable que las
// apps web y móviles de la dependencia.
//
// Uso:
//   npm run tokens:build
//   TOKENS_JSON=../hidalgo-design-token-system/tokens.json npm run tokens:build

import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)

function resolveTokensPath() {
  if (process.env.TOKENS_JSON)
    return resolve(process.env.TOKENS_JSON)
  try {
    return require.resolve('hidalgo-design-token-system/tokens.json')
  }
  catch {
    throw new Error(
      'No se encontró tokens.json. Instala hidalgo-design-token-system '
      + 'o define TOKENS_JSON=/ruta/a/tokens.json',
    )
  }
}

const tokensPath = resolveTokensPath()
const t = JSON.parse(readFileSync(tokensPath, 'utf8'))

const block = (title, pairs) => [
  `  /* ${title} */`,
  ...pairs.map(([name, value]) => `  --${name}: ${value};`),
  '',
].join('\n')

const fromObject = (prefix, obj) =>
  Object.entries(obj).map(([key, value]) => [`${prefix}-${key}`, value])

// --- Bloque de paridad -------------------------------------------------
// Mismos nombres que generateCssVariables() en tokens.web.ts. Un componente
// copiado de una app de la DGT a un slide sigue resolviendo sus variables.
const parity = [
  block('Marca', [
    ['brand-primary', t.brand.primary],
    ['brand-secondary', t.brand.secondary],
    ['brand-accent', t.brand.accent],
  ]),
  block('Status generales', fromObject('status', t.semantic.status)),
  block('Alertas', fromObject('alert', t.semantic.alert)),
  block('Superficies', [
    ['surface-app', t.surface.app],
    ['surface-card', t.surface.card],
    ['surface-modal', t.surface.modal],
    ['surface-overlay', t.surface.overlay],
    ['surface-popover', t.surface.popover],
    ['surface-toast', t.surface.toast],
    ...fromObject('surface-alert-bg', t.surface.alertBg),
  ]),
  block('Textos', fromObject('text', t.text)),
  block('Bordes', fromObject('border', t.border)),
  block('Acciones', [
    ['action-primary', t.action.primary],
    ['action-primary-hover', t.action.primaryHover],
    ['action-secondary', t.action.secondary],
    ['action-secondary-hover', t.action.secondaryHover],
    ['action-disabled', t.action.disabled],
    ['action-disabled-text', t.action.disabledText],
  ]),
  block('Grises neutros', fromObject('gray', t.neutral.gray)),
  block('Tipografía', [['font-main', `"${t.typography.family.main}"`]]),
  block('Opacidad', fromObject('opacity', t.opacity)),
  block('Tamaños de iconos', fromObject('icon', t.icon)),
  block('Transiciones', [
    ...fromObject('transition-duration', t.transition.duration),
    ['transition-easing-linear', t.transition.easing.linear],
    ['transition-easing-ease', t.transition.easing.ease],
    ['transition-easing-in', t.transition.easing.in],
    ['transition-easing-out', t.transition.easing.out],
    ['transition-easing-in-out', t.transition.easing.inOut],
  ]),
]

// --- Bloque de extensión -----------------------------------------------
// Grupos presentes en tokens.json que generateCssVariables() todavía no
// exporta. Se emiten aquí para que el tema no invente valores propios.
const extension = [
  block('Escala tipográfica', fromObject('font-size', t.typography.size)),
  block('Pesos tipográficos', fromObject('font-weight', t.typography.weight)),
  block('Radios', fromObject('radius', t.radius)),
  block('Espaciado', fromObject('space', t.spacing)),
  block('Sombras', fromObject('shadow', t.shadow)),
  block('Elevación', fromObject('elevation', t.elevation)),
  block('Profundidad (z-index)', fromObject('z', t.depth)),
]

const css = `/**
 * ARCHIVO GENERADO — no editar a mano.
 *
 * Fuente:  hidalgo-design-token-system/tokens.json
 * Genera:  npm run tokens:build
 *
 * Para cambiar un color, edita tokens.json en el sistema de tokens
 * y vuelve a generar. Editar aquí desincroniza el deck de las apps.
 */

:root {
${parity.join('\n')}
  /* ——— Extensión: grupos aún no exportados por generateCssVariables() ——— */

${extension.join('\n')}}
`

const out = join(here, '..', 'styles', 'tokens.css')
writeFileSync(out, css, 'utf8')
console.log(`tokens.css generado desde ${tokensPath}`)
