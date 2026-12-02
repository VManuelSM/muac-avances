<script setup lang="ts">
/**
 * Red animada en WebGL para el fondo de una lámina.
 *
 * Nodos que se mueven despacio y se enlazan con los que tienen cerca: cuando
 * dos se separan, el enlace se desvanece; cuando se acercan, vuelve. Por los
 * enlaces vivos viajan paquetes de luz, y de cada nodo sale una onda.
 *
 * Es la figura de la ciudadanía interactuando: la red no es fija ni
 * jerárquica, se arma y se rearma, y lo que la mantiene viva es el tránsito
 * entre nodos.
 *
 * Reparto del trabajo: las posiciones, los radios y los ciclos se calculan en
 * JavaScript —nueve nodos, una vez por cuadro— y entran al shader como
 * uniformes. El shader solo mide distancias. Hacerlo al revés significaría
 * recalcular setenta senos por píxel: en una máquina con GPU no se nota, pero
 * la exportación corre en Chromium headless sobre SwiftShader y ahí el cuadro
 * tarda tanto que Playwright se rinde esperando.
 *
 * Es decorativo: `aria-hidden`, sin puntero, y si el navegador no da contexto
 * WebGL el lienzo se oculta y la lámina queda igual de legible.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  /** Cuántos nodos. Tope de 9: más enlaces de los que el ojo puede seguir. */
  nodos?: number
  /** Centro de la nube, en fracción del lienzo (0–1). */
  centroX?: number
  centroY?: number
  /** Cuánto se abre la nube desde el centro, en fracción del lienzo. */
  extX?: number
  extY?: number
  /** Intensidad global. Sobre fondo claro, 0.5 ya compite con el texto. */
  opacidad?: number
  /** Sobre fondo guinda: aclara la paleta y suma luz en vez de restarla. */
  inverso?: boolean
  /** Semilla del reparto y del vaivén. Dos láminas con el mismo valor se ven
   *  idénticas. */
  semilla?: number
  /** Velocidad del vaivén y del tránsito por los enlaces. */
  velocidad?: number
}>(), {
  nodos: 7,
  centroX: 0.75,
  centroY: 0.5,
  extX: 0.19,
  extY: 0.33,
  opacidad: 0.5,
  inverso: false,
  semilla: 0,
  velocidad: 1,
})

/** Tope del arreglo de uniformes. Debe coincidir con MAX_NODOS del shader. */
const MAX_NODOS = 9

const lienzo = ref<HTMLCanvasElement>()
const soportado = ref(true)

let gl: WebGLRenderingContext | null = null
let programa: WebGLProgram | null = null
let cuadro = 0
let observador: IntersectionObserver | undefined
let observadorTamano: ResizeObserver | undefined
let visible = false
const uniformes: Record<string, WebGLUniformLocation | null> = {}

/** Constantes por nodo: se sortean una vez y no cambian. */
interface Semilla {
  a: number
  b: number
  vx: number
  vy: number
  rx: number
  ry: number
  radio: number
  faseOnda: number
  fasePaquete: number
}

let semillas: Semilla[] = []
const posiciones = new Float32Array(MAX_NODOS * 2)
const radios = new Float32Array(MAX_NODOS)
const ondas = new Float32Array(MAX_NODOS)
const fases = new Float32Array(MAX_NODOS)

const VERTEX = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

/**
 * Nodos y enlaces son campos de distancia: al punto y al segmento. El halo es
 * gaussiano sobre esa distancia, lo que da bordes suaves sin desenfoque.
 *
 * Sin backticks aquí dentro: el literal de plantilla se cerraría a media
 * cadena y el error aparecería como "Missing semicolon" sobre una línea de
 * GLSL perfectamente válida.
 */
const FRAGMENT = `
precision highp float;

uniform vec2 u_res;
uniform float u_t;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform float u_n;
uniform float u_op;
uniform float u_vel;
uniform float u_suave;

const int MAX_NODOS = 9;

/* Ya vienen corregidos por proporción desde JavaScript. */
uniform vec2 u_pos[MAX_NODOS];
/* Radio del núcleo, con el latido ya aplicado. */
uniform float u_r[MAX_NODOS];
/* Avance 0–1 del ciclo de la onda de cada nodo. */
uniform float u_onda[MAX_NODOS];
/* Desfase del paquete que recorre los enlaces de cada nodo. */
uniform float u_fase[MAX_NODOS];

/* Distancia al segmento ab. El parámetro h sale con la posición sobre el
   segmento: 0 en a, 1 en b. */
float segmento(vec2 p, vec2 a, vec2 b, out float h) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  // El origen es la esquina inferior izquierda en WebGL; la lámina se lee de
  // arriba hacia abajo, así que se invierte para que centroY signifique lo
  // mismo que en CSS.
  uv.y = 1.0 - uv.y;

  // Corrección de proporción: sin esto los nodos salen ovalados y los enlaces
  // cambian de grosor según su ángulo.
  vec2 p = vec2(uv.x * (u_res.x / u_res.y), uv.y);

  vec3 color = vec3(0.0);
  float luz = 0.0;

  // ——— Enlaces ———
  for (int i = 0; i < MAX_NODOS; i++) {
    if (float(i) >= u_n) break;

    for (int j = 0; j < MAX_NODOS; j++) {
      if (j <= i) continue;
      if (float(j) >= u_n) break;

      vec2 a = u_pos[i];
      vec2 b = u_pos[j];

      // Solo se enlazan los nodos cercanos, y el enlace se apaga conforme se
      // separan. Es lo que hace que la red se rearme sola. La condición
      // depende de uniformes, no del píxel: el salto no divide el warp.
      float largo = length(b - a);
      float vive = 1.0 - smoothstep(0.15, 0.36, largo);
      if (vive <= 0.001) continue;

      float h;
      float d = segmento(p, a, b, h);

      float hilo = exp(-(d * d) / 0.0000075) * 0.42;
      float halo = exp(-(d * d) / 0.00035) * 0.1 * u_suave;

      // Paquete que viaja por el enlace: la interacción, no el cableado.
      float avance = fract(h - u_t * 0.22 * u_vel + u_fase[i] + float(j) * 0.07);
      float paquete = pow(max(0.0, 1.0 - avance * 5.0), 7.0)
                    * exp(-(d * d) / 0.000045);

      float g = (hilo + halo + paquete * 1.8) * vive;
      color += u_c2 * g;
      luz += g;
    }
  }

  // ——— Nodos ———
  for (int i = 0; i < MAX_NODOS; i++) {
    if (float(i) >= u_n) break;

    float d = length(p - u_pos[i]);
    float r = u_r[i];

    float nucleo = exp(-(d * d) / (r * r));
    float aura = exp(-(d * d) / 0.0009) * 0.16 * u_suave;

    // Onda que sale del nodo: una interacción atendida. Cada nodo en su
    // propio ciclo, para que nunca pulsen en bloque.
    float c = u_onda[i];
    float radio = 0.012 + c * 0.07;
    float grosor = 0.00002 + c * 0.00006;
    float anillo = exp(-((d - radio) * (d - radio)) / grosor) * (1.0 - c) * 0.5;

    float g = nucleo + aura + anillo;
    color += u_c1 * g;
    luz += g;
  }

  // Viñeta: la red no debe tocar los bordes del lienzo ni la franja.
  float vineta = smoothstep(0.0, 0.08, uv.x) * (1.0 - smoothstep(0.92, 1.0, uv.x))
               * smoothstep(0.0, 0.06, uv.y) * (1.0 - smoothstep(0.88, 1.0, uv.y));

  float a = clamp(luz, 0.0, 1.0) * u_op * vineta;
  gl_FragColor = vec4(color / max(luz, 0.0001), a);
}
`

/** Lee un token del sistema de diseño y lo pasa a 0–1 lineal de pantalla. */
function tokenRGB(nombre: string, respaldo: [number, number, number]) {
  const crudo = getComputedStyle(document.documentElement)
    .getPropertyValue(nombre).trim()
  const m = /^#([\da-f]{6})$/i.exec(crudo)
  if (!m)
    return respaldo
  const n = Number.parseInt(m[1], 16)
  return [
    ((n >> 16) & 255) / 255,
    ((n >> 8) & 255) / 255,
    (n & 255) / 255,
  ] as [number, number, number]
}

/** Ruido determinista: misma semilla, misma red, lámina tras lámina. */
function hash(x: number) {
  const s = Math.sin(x * 127.1 + props.semilla * 13.7) * 43758.5453
  return s - Math.floor(s)
}

function sortearNodos(): Semilla[] {
  return Array.from({ length: MAX_NODOS }, (_, i) => ({
    a: hash(i) * Math.PI * 2,
    b: hash(i + 7.3) * Math.PI * 2,
    // Vaivén de Lissajous: con frecuencias distintas por eje y por nodo, la
    // red nunca repite la misma figura ni necesita guardar estado.
    vx: 0.18 + hash(i + 3.1) * 0.34,
    vy: 0.15 + hash(i + 11.7) * 0.31,
    rx: 0.45 + hash(i + 5.9) * 0.55,
    ry: 0.45 + hash(i + 17.3) * 0.55,
    radio: 0.0095 + hash(i + 23.1) * 0.005,
    faseOnda: hash(i + 31.7),
    fasePaquete: hash(i + 43.9),
  }))
}

/** Estado de la red en el segundo `t`. Nueve nodos: dos senos cada uno. */
function moverNodos(t: number, aspecto: number) {
  const v = props.velocidad
  for (let i = 0; i < MAX_NODOS; i++) {
    const s = semillas[i]
    const x = props.centroX + props.extX * Math.sin(t * v * s.vx + s.a) * s.rx
    const y = props.centroY + props.extY * Math.cos(t * v * s.vy + s.b) * s.ry
    posiciones[i * 2] = x * aspecto
    posiciones[i * 2 + 1] = y
    // Late despacio y desfasado: la red se ve atendida, no encendida.
    radios[i] = s.radio * (0.72 + 0.28 * Math.sin(t * 1.1 * v + i * 1.37))
    const ciclo = t * 0.19 * v + s.faseOnda
    ondas[i] = ciclo - Math.floor(ciclo)
    fases[i] = s.fasePaquete
  }
}

function medir() {
  const c = lienzo.value
  if (!c || !gl)
    return
  // Tope de 2: en una pantalla a 3x el costo se triplica y a esta opacidad
  // nadie distingue la diferencia.
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const an = Math.max(1, Math.round(c.clientWidth * dpr))
  const al = Math.max(1, Math.round(c.clientHeight * dpr))
  if (c.width !== an || c.height !== al) {
    c.width = an
    c.height = al
    gl.viewport(0, 0, an, al)
  }
}

function pintar(ms: number) {
  if (!gl || !programa)
    return
  medir()
  const an = gl.drawingBufferWidth
  const al = gl.drawingBufferHeight
  moverNodos(ms / 1000, an / Math.max(al, 1))

  gl.uniform2f(uniformes.u_res, an, al)
  gl.uniform1f(uniformes.u_t, ms / 1000)
  gl.uniform2fv(uniformes.u_pos, posiciones)
  gl.uniform1fv(uniformes.u_r, radios)
  gl.uniform1fv(uniformes.u_onda, ondas)
  gl.uniform1fv(uniformes.u_fase, fases)

  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.drawArrays(gl.TRIANGLES, 0, 6)
}

function animar(ms: number) {
  pintar(ms)
  cuadro = requestAnimationFrame(animar)
}

const quieto = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function arrancar() {
  if (cuadro || quieto())
    return
  cuadro = requestAnimationFrame(animar)
}

function detener() {
  cancelAnimationFrame(cuadro)
  cuadro = 0
}

function alCambiarPestana() {
  if (document.hidden)
    detener()
  else if (visible)
    arrancar()
}

function compilar(ctx: WebGLRenderingContext, tipo: number, fuente: string) {
  const sh = ctx.createShader(tipo)!
  ctx.shaderSource(sh, fuente)
  ctx.compileShader(sh)
  if (!ctx.getShaderParameter(sh, ctx.COMPILE_STATUS)) {
    console.error('[RedWebGL]', ctx.getShaderInfoLog(sh))
    ctx.deleteShader(sh)
    return null
  }
  return sh
}

onMounted(() => {
  const c = lienzo.value
  if (!c)
    return

  semillas = sortearNodos()

  gl = c.getContext('webgl', {
    alpha: true,
    antialias: false,
    // Sin premultiplicar: el shader emite color y alfa por separado y el
    // mezclado lo hace el propio WebGL con SRC_ALPHA.
    premultipliedAlpha: false,
    // El PDF se exporta con Playwright, que lee el lienzo después de pintar.
    preserveDrawingBuffer: true,
  }) as WebGLRenderingContext | null

  if (!gl) {
    soportado.value = false
    return
  }

  const vs = compilar(gl, gl.VERTEX_SHADER, VERTEX)
  const fs = compilar(gl, gl.FRAGMENT_SHADER, FRAGMENT)
  if (!vs || !fs) {
    soportado.value = false
    return
  }

  programa = gl.createProgram()!
  gl.attachShader(programa, vs)
  gl.attachShader(programa, fs)
  gl.linkProgram(programa)
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) {
    console.error('[RedWebGL]', gl.getProgramInfoLog(programa))
    soportado.value = false
    return
  }
  gl.useProgram(programa)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  )
  const aPos = gl.getAttribLocation(programa, 'a_pos')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

  for (const n of ['u_res', 'u_t', 'u_c1', 'u_c2', 'u_n', 'u_op', 'u_vel', 'u_suave'])
    uniformes[n] = gl.getUniformLocation(programa, n)

  // Los arreglos se piden con el índice cero: así los localiza WebGL.
  for (const n of ['u_pos', 'u_r', 'u_onda', 'u_fase'])
    uniformes[n] = gl.getUniformLocation(programa, `${n}[0]`)

  // Sobre guinda la red suma luz; sobre papel se mezcla por alfa, que si no
  // la lava hasta el blanco.
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, props.inverso ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 0)

  const guinda = tokenRGB('--brand-primary', [0.627, 0.129, 0.259])
  const oro = tokenRGB('--brand-secondary', [0.737, 0.584, 0.357])
  // Sobre fondo de marca el guinda desaparece contra el fondo: los nodos
  // pasan a blanco y el oro se queda como acento de los enlaces.
  gl.uniform3fv(uniformes.u_c1, props.inverso ? [1, 1, 1] : guinda)
  gl.uniform3fv(uniformes.u_c2, oro)
  gl.uniform1f(uniformes.u_n, Math.min(props.nodos, MAX_NODOS))
  gl.uniform1f(uniformes.u_op, props.opacidad)
  gl.uniform1f(uniformes.u_vel, props.velocidad)
  // Sobre papel, auras y halos se leen como una mancha sucia: ahí la figura
  // se queda en el trazo. Sobre guinda, el halo es lo que la despega del fondo.
  gl.uniform1f(uniformes.u_suave, props.inverso ? 1 : 0.4)

  // Un cuadro siempre, incluso con movimiento reducido: la red se ve, no se
  // mueve.
  pintar(0)

  observadorTamano = new ResizeObserver(() => pintar(performance.now()))
  observadorTamano.observe(c)

  // Slidev conserva montadas las láminas vecinas. Sin esto habría tres redes
  // calculando a 60 cuadros por segundo para una sola que se ve.
  observador = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      visible = e.isIntersecting
      if (visible)
        arrancar()
      else
        detener()
    }
  }, { threshold: 0.2 })
  observador.observe(c)

  document.addEventListener('visibilitychange', alCambiarPestana)
})

onBeforeUnmount(() => {
  detener()
  observador?.disconnect()
  observadorTamano?.disconnect()
  document.removeEventListener('visibilitychange', alCambiarPestana)
  // El navegador limita los contextos WebGL vivos (~16). Un deck que los deja
  // abiertos pierde los primeros al avanzar.
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  gl = null
  programa = null
})
</script>

<template>
  <canvas
    v-show="soportado"
    ref="lienzo"
    class="red"
    aria-hidden="true"
  />
</template>

<style scoped>
/* Igual que <FiguraFondo>: detrás del texto pero dentro de la lámina, gracias
   al `isolation: isolate` de .slidev-layout en style.css. */
.red {
  display: block;
  height: 100%;
  inset: 0;
  pointer-events: none;
  position: absolute;
  width: 100%;
  z-index: -1;
}
</style>
