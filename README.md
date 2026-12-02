# MUAC — avances y ruta crítica de insumos

Presentación **Slidev** para el **Gobernador del Estado de Hidalgo**.

Explica qué es el Modelo Único de Atención Ciudadana (MUAC), en qué va, y pide la autorización necesaria para ejecutar la ruta crítica de insumos.

> **Ponente:** por confirmar · COEMERE
> **Dependencia:** COEMERE · Agencia de Transformación Digital
> **Duración objetivo:** 10–12 minutos. Es una sesión de decisión, no de avance de proyecto.

Fuente del contenido: `07 - Colaboradores/Alex Escobedo/Ruta crítica — Insumos MUAC/Presentacion - MUAC Avances (boceto).md` en la bóveda de la Dirección de Gestión Tecnológica.

---

## Requisitos

- Node.js ≥ 22 (ver `.nvmrc`)
- npm

## Instalación

```bash
nvm use
npm install
```

## Levantar en desarrollo

```bash
npm run dev
```

Abre en `http://localhost:3030`.

## Compilar para producción (respaldo)

```bash
npm run build
```

## Exportar a PNG (plan C)

```bash
npm run export
```

El exportador usa Playwright con Chromium. La red WebGL se renderiza en la exportación: el lienzo se crea con `preserveDrawingBuffer`, así que la captura no sale en blanco.

---

## Estructura del deck

15 láminas: portada, 4 separadores de bloque, 9 de contenido y cierre. Respeta el tope de 10 láminas de contenido del estándar de la Dirección.

| Bloque | Láminas | Qué hace |
| --- | --- | --- |
| 01 — ¿Qué es el MUAC? | 3–5 | La frase que debe repetirse, el problema en tres golpes y la distinción MUAC / CASP |
| 02 — Antecedentes y estado actual | 7–8 | Línea de tiempo de agosto a noviembre de 2026 y el balance activos / faltantes |
| 03 — Plan de trabajo | 10–11 | Cronograma de los cuatro mecanismos y qué entrega cada uno |
| 04 — Quién participa | 13 | Actores principales y especialistas |
| La petición | 14 | Las dos autorizaciones que se piden en la sesión |

**La lámina pivote es la 14.** Todo lo anterior existe para que esas dos peticiones se entiendan como el único pendiente que depende del Gobernador.

Las notas del orador van en cada lámina (`<!-- ... -->`) y se leen en el modo presentador (`?presenter`).

---

## Tema

Usa `slidev-theme-hidalgo`, vendorizado en `theme/` como dependencia `file:`. Es copia del proyecto en `~/projects/slidev-theme-hidalgo`, que a su vez consume `hidalgo-design-token-system`. **El deck no define un solo color propio**: todo sale de variables de tokens.

Para actualizar el tema, se vuelve a copiar la carpeta desde el proyecto; no se edita aquí.

## Componentes propios

| Componente | Lámina | Qué resuelve |
| --- | --- | --- |
| `<RedWebGL>` | portada, separadores, declaraciones, cierre | Red animada en WebGL: nodos que se mueven y se enlazan con los que tienen cerca, con paquetes de luz viajando por los enlaces vivos. Es la ciudadanía interactuando, no un adorno genérico |
| `<Canales>` | 5 | El modelo al centro y sus canales colgando, para que el CASP deje de leerse como sinónimo del MUAC |
| `<Trayectoria>` | 7 | Línea de tiempo con riel que se dibuja y pulso que lo recorre. Tomado del deck *ponencia 1 UPP* |
| `<Cronograma>` | 10 | Barras sobre una regla de meses, con marca del día de la sesión |
| `<Actores>` | 13 | Dos niveles de actores con jerarquía visible |
| `<Aro>`, `<FiguraFondo>` | varias | Figuras de fondo del deck *Ética y regulación de IA*. El `<Aro>` viaja entre láminas vía `view-transition-name` |

Todos disparan su animación con `IntersectionObserver` al entrar en pantalla, no al montarse: Slidev mantiene montadas las láminas vecinas y, sin eso, la animación ocurre cuando nadie la ve. Todos respetan `prefers-reduced-motion`.

### Sobre la red WebGL

Un solo `drawArrays` de dos triángulos; nodos y enlaces son campos de distancia resueltos en el shader de fragmentos. Props útiles:

| Prop | Para qué |
| --- | --- |
| `inverso` | Sobre fondo guinda: nodos blancos, mezcla aditiva y halo completo |
| `nodos` | 1 a 9 |
| `centro-x`, `centro-y` | Dónde vive la nube, en fracción del lienzo |
| `ext-x`, `ext-y` | Cuánto se abre desde ese centro |
| `opacidad` | ~0.5 sobre guinda, ~0.3 sobre papel |
| `semilla` | Reparto y vaivén. Dos láminas con el mismo valor se ven idénticas |
| `velocidad` | Ritmo del vaivén y del tránsito por los enlaces |

**Dónde vive cada cálculo.** Posiciones, radios y ciclos se calculan en JavaScript —nueve nodos, una vez por cuadro— y entran como uniformes; el shader solo mide distancias. Hacerlo dentro del shader significaba recalcular ~70 senos por píxel: imperceptible con GPU, pero la exportación corre en Chromium headless sobre SwiftShader y ahí el cuadro tardaba tanto que Playwright abortaba con `TimeoutError`.

**Ningún backtick dentro del literal del shader**, ni en sus comentarios: cierra la plantilla a media cadena y el error aparece como `Missing semicolon` sobre una línea de GLSL válida.

Si el navegador no entrega contexto WebGL, el lienzo se oculta y la lámina queda igual de legible. El contexto se libera con `WEBGL_lose_context` al desmontar, porque el navegador solo mantiene ~16 vivos a la vez.

---

## Pendientes antes de la sesión

Lo marcado con trazo discontinuo o color de aviso **está sin confirmar en el boceto** y se ve feo a propósito: si llega así a la sala, es que no se validó.

- [ ] **Ponente.** El frontmatter dice «Por confirmar».
- [ ] **Canales del MUAC** (lámina 5). «Canales digitales» y «Atención en territorio» no vienen confirmados en el boceto. Validar o quitar: con dos canales el argumento se sostiene.
- [ ] **Fechas del levantamiento** (lámina 10). La barra va rayada por eso. Confirmadas, se quita `pendiente: true`.
- [ ] **CRAC y USES** (lámina 13). Falta confirmar el significado de las siglas.
- [ ] Validar el encuadre MUAC / CASP de la lámina 5 y si falta algún antecedente con fecha en la 7.
