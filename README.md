# MUAC — avances y ruta crítica de insumos

Presentación **Slidev** para el **Gobernador del Estado de Hidalgo**.

Explica qué es el Modelo Único de Atención Ciudadana (MUAC), en qué va, y pide la autorización necesaria para ejecutar la ruta crítica de insumos.

> **Dependencia:** COEMERE · Agencia de Transformación Digital
> **Duración objetivo:** 8–10 minutos. Es una sesión de decisión, no de avance de proyecto.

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

10 láminas: portada, 8 de contenido y cierre. Todo recorte viene de la revisión del 3 de diciembre de 2026: primero se quitaron los cuatro separadores de bloque —los bloques se abren de viva voz y el encuadre quedó en las notas del orador de la primera lámina de cada uno—, y después «Qué tenemos y qué falta» y «Resultados esperados».

| Bloque | Láminas | Qué hace |
| --- | --- | --- |
| 01 — ¿Qué es el MUAC? | 2–4 | La frase que debe repetirse, el problema en tres golpes y la distinción MUAC / CASP |
| 02 — Antecedentes y estado actual | 5–6 | Línea de tiempo de agosto a noviembre de 2026 y el avance de ratificación del Anexo A |
| 03 — Plan de trabajo | 7 | Cronograma de los cuatro mecanismos de escucha |
| 04 — Quién participa | 8 | Actores principales y especialistas |
| La petición | 9 | La autorización y los dos frentes que se abren tras la sesión |

**La lámina pivote es la 9.** Todo lo anterior existe para que el punto 1 —la instrucción transversal— se entienda como el único pendiente que depende del Gobernador. Los puntos 2 y 3 no piden nada: informan.

La propuesta de ventana enero–marzo de 2027 para el levantamiento ya no está en lámina; si sale el tema, va de viva voz (está en las notas de la lámina 9).

### Cifra única de trámites

La base es el **Anexo A: 385 trámites**, de los cuales **73 están ratificados** por las dependencias (corte del reporte RUTS al 2 de diciembre de 2026 y del cuestionario CASP). El 409 que circulaba en versiones anteriores era un corte viejo del CASP y ya no aparece en el deck.

Las notas del orador van en cada lámina (`<!-- ... -->`) y se leen en el modo presentador (`?presenter`).

---

## Tema

Usa `slidev-theme-hidalgo`, vendorizado en `theme/` como dependencia `file:`. Es copia del proyecto en `~/projects/slidev-theme-hidalgo`, que a su vez consume `hidalgo-design-token-system`. **El deck no define un solo color propio**: todo sale de variables de tokens.

Para actualizar el tema, se vuelve a copiar la carpeta desde el proyecto; no se edita aquí.

## Componentes propios

| Componente | Lámina | Qué resuelve |
| --- | --- | --- |
| `<RedWebGL>` | portada, declaraciones, cierre | Red animada en WebGL: nodos que se mueven y se enlazan con los que tienen cerca, con paquetes de luz viajando por los enlaces vivos. Es la ciudadanía interactuando, no un adorno genérico |
| `<Canales>` | 4 | El modelo al centro y sus canales colgando, para que el CASP deje de leerse como sinónimo del MUAC |
| `<Trayectoria>` | 5 | Línea de tiempo con riel que se dibuja y pulso que lo recorre. Tomado del deck *ponencia 1 UPP* |
| `<TablaTramites>` | 6 | Trámites propuestos y ratificados por dependencia, con las que están en ceros en rojo y el total como cierre |
| `<CodigoQR>` | 6 | QR a la base completa en Drive. Saca el detalle de la lámina. Tomado del deck *ponencia 1 UPP* |
| `<Cronograma>` | 7 | Barras sobre una regla de meses, con marca del día de la sesión |
| `<Actores>` | 8 | Dos niveles de actores con jerarquía visible |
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

- [ ] **Canales del MUAC** (lámina 4). «Canales digitales» y «Alcance regional» no vienen confirmados en el boceto. Validar o quitar: con dos canales el argumento se sostiene.
- [ ] **Fechas del levantamiento** (lámina 7). La barra va rayada por eso. Confirmadas, se quita `pendiente: true`.
- [ ] **CRAC y USES** (lámina 8). Falta confirmar el significado de las siglas.
- [ ] Validar el encuadre MUAC / CASP de la lámina 4 y si falta algún antecedente con fecha en la 5.
- [ ] **Permisos del Drive del QR** (lámina 6). La carpeta tiene que quedar en «cualquiera con el enlace» antes de la sesión, o el QR lleva a una pantalla de acceso denegado.
