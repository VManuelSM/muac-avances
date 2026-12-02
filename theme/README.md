# slidev-theme-hidalgo

Tema Slidev institucional para la **Dirección de Gestión Tecnológica de la COEMERE — UPLAPH**.

No define colores propios. Consume [`hidalgo-design-token-system`](https://github.com/VManuelSM/hidalgo-design-token-system), el mismo origen que las apps web y móviles de la dependencia, así que un deck y una app nunca divergen de tono.

## Instalación

```bash
npm i slidev-theme-hidalgo
```

Mientras no esté en un registry, desde GitHub:

```bash
npm i github:VManuelSM/slidev-theme-hidalgo#v1.0.0
```

En el deck:

```yaml
---
theme: hidalgo
dependencia: Dirección de Gestión Tecnológica · COEMERE · UPLAPH
---
```

`dependencia` alimenta la franja institucional de todas las láminas.

## Layouts

| Layout | Props | Para qué |
|---|---|---|
| `portada` | `dependencia`, `ponente`, `fecha` | Primera lámina, fondo guinda completo |
| `seccion` | `ordinal` | Separador de bloque |
| `contenido` | `titulo` | Lámina estándar con subrayado dorado |
| `indicador` | `cifra`, `unidad`, `etiqueta`, `fuente`, `corte` | Una cifra grande con su cita |
| `cierre` | `contacto`, `leyenda` | Última lámina, contacto y leyenda legal |

### Franja institucional

Se dibuja sola en cada lámina vía `global-bottom.vue`: escudo, dependencia y folio. Se oculta en `portada` y `cierre`. Para quitarla puntualmente:

```yaml
---
layout: contenido
franja: false
---
```

### Fondo continuo

El color de fondo **no** vive en los layouts sino en una capa global (`global-bottom.vue`). Slidev no remonta las capas globales al navegar, así que es el mismo nodo del DOM el que cambia de color y `transition: background-color` lo interpola de verdad: guinda → papel pasa por los tonos intermedios en 500 ms en vez de cortar.

Los layouts son transparentes y solo declaran qué fondo piden. Para forzar uno:

```yaml
---
layout: contenido
fondo: guinda      # guinda · dorado · gris · papel · blanco · oscuro
---
```

También acepta cualquier color CSS (`fondo: "#123456"`) o una variable del sistema de tokens (`fondo: var(--status-completed)`).

Es CSS puro, no depende de la View Transitions API, así que funciona igual en cualquier navegador y no choca con `transition: view-transition` si además quieres morfear elementos entre láminas. Respeta `prefers-reduced-motion`.

La franja se desvanece con la misma duración en vez de desmontarse, para que no desaparezca de golpe mientras el fondo todavía interpola.

### Fuente del dato

`layout: indicador` sin `fuente` **no** falla en silencio: pinta un recuadro rojo con "Falta fuente del dato". Es intencional — la cita se detecta en el ensayo, no en la comparecencia. El componente `<FuenteDato>` está disponible suelto para usarlo en cualquier lámina.

## Componentes

| Componente | Props |
|---|---|
| `<EscudoHidalgo>` | `alto`, `inverso` |
| `<FuenteDato>` | `origen`, `corte` |

## Sincronizar tokens

`styles/tokens.css` es **generado**. No editarlo.

```bash
npm run tokens:build
```

Lee `tokens.json` del sistema de tokens y reescribe el CSS. Contra una copia local sin publicar:

```bash
TOKENS_JSON=../hidalgo-design-token-system/tokens.json npm run tokens:build
```

Los nombres de variable son idénticos a los que emite `generateCssVariables()` en `tokens.web.ts`, más un bloque de extensión con los grupos que esa función todavía no exporta (`radius`, `spacing`, `shadow`, escala y pesos tipográficos, `elevation`, `depth`).

Para cambiar un color institucional: editar `tokens.json` **en el sistema de tokens**, publicar, y regenerar aquí.

## Notas de operación

- **Tipografía.** Montserrat se descarga de Google Fonts en el primer arranque. Para una sala sin internet, precarga la fuente y declara `fonts: { local: 'Montserrat' }` en el headmatter del deck.
- **Escala.** El canvas mide 980 px y Slidev lo escala al viewport. Proyectando a 1920 px, `1rem` del canvas se ve como ~31 px reales. Por eso el cuerpo va en `1rem` y no en píxeles absolutos.
- **Escudo.** `assets/escudo-hidalgo.svg` viene del portal oficial `cmsportal.hidalgo.gob.mx`. Vite lo inlinea como data URI, así que el deck exporta a PDF sin red. Si Comunicación Social publica una versión nueva, sustituye el archivo — no lo redibujes.
- **Cifras.** Columnas markdown con alineación derecha (`---:`) reciben `tabular-nums` automáticamente.

## Ejemplo

```bash
npx slidev example.md
```
