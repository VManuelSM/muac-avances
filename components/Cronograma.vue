<script setup lang="ts">
/**
 * Cronograma de barras sobre una línea de meses.
 *
 * La tabla del boceto dice las mismas fechas, pero no deja ver lo que importa
 * en la sala: que tres mecanismos corren casi encimados en diciembre y que el
 * levantamiento es el único que cae del otro lado del año. Eso es geometría,
 * no texto.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface Tramo {
  /** Fechas en ISO (AAAA-MM-DD). La de fin es inclusiva. */
  desde: string
  /** Si se omite, el tramo sigue abierto y la barra llega hasta hoy. */
  hasta?: string
  /** Ya ocurrió: se pinta apagado, sin barrido de luz. */
  hecho?: boolean
  /** La barra de la que trata la lámina: se pinta en guinda. */
  foco?: boolean
  /** Fecha movida o aún sin confirmar: trazo discontinuo. */
  pendiente?: boolean
}

interface Barra extends Partial<Tramo> {
  nombre: string
  /** Periodo o aclaración al pie de la barra. */
  nota?: string
  /**
   * Un mismo trabajo que corre en dos momentos separados —el estudio
   * comparativo se hizo en septiembre y se retoma en diciembre—. Si viene,
   * manda sobre `desde`/`hasta` del renglón.
   */
  tramos?: Tramo[]
}

const props = withDefaults(defineProps<{
  barras: Barra[]
  /** Ventana que se dibuja. Si se omite, se toma de las propias barras. */
  desde?: string
  hasta?: string
  /**
   * Marca vertical del día en curso. Por omisión es la fecha real del equipo
   * que abre el deck, así que la marca —y las barras aún abiertas— se
   * recorren solas cada día sin tocar el archivo. Pásala en ISO para fijarla
   * en un ensayo, o `"no"` para no dibujarla.
   */
  hoy?: string
}>(), {
  desde: '',
  hasta: '',
  hoy: '',
})

/** Mediodía UTC: evita que el desplazamiento de zona mueva un día la fecha. */
const dia = (iso: string) => Date.parse(`${iso}T12:00:00Z`)
const DIA_MS = 86_400_000

/** Hoy en ISO, según el reloj local de quien proyecta. */
function hoyLocal() {
  const n = new Date()
  const mes = `${n.getMonth() + 1}`.padStart(2, '0')
  const d = `${n.getDate()}`.padStart(2, '0')
  return `${n.getFullYear()}-${mes}-${d}`
}

/**
 * `ahora` se recalcula cada vez que la lámina entra en pantalla, no solo al
 * cargar: un deck abierto desde la víspera y proyectado al día siguiente
 * tiene que marcar el día correcto.
 */
const ahora = ref(hoyLocal())

const hoyISO = computed(() => {
  if (props.hoy === 'no')
    return ''
  return props.hoy || ahora.value
})

/** Fin efectivo de un tramo: el suyo, o hoy si sigue abierto. */
const finDe = (t: Tramo) => t.hasta || hoyISO.value || t.desde

/** Los periodos de un renglón, venga con `tramos` o con `desde`/`hasta`. */
function periodos(b: Barra): Tramo[] {
  if (b.tramos?.length)
    return b.tramos
  return b.desde
    ? [{ desde: b.desde, hasta: b.hasta, hecho: b.hecho, foco: b.foco, pendiente: b.pendiente }]
    : []
}

const ventana = computed(() => {
  const todos = props.barras.flatMap(periodos)
  const ini = props.desde ? dia(props.desde) : Math.min(...todos.map(t => dia(t.desde)))
  const fin = props.hasta ? dia(props.hasta) : Math.max(...todos.map(t => dia(finDe(t))))
  return { ini, fin, largo: Math.max(fin - ini, DIA_MS) }
})

const pct = (ms: number) =>
  ((ms - ventana.value.ini) / ventana.value.largo) * 100

const tramos = computed(() => props.barras.map((b) => {
  const piezas = periodos(b).map((t) => {
    const izq = pct(dia(t.desde))
    // La fecha de fin es inclusiva: un hito de un solo día mide un día, no cero.
    const ancho = pct(dia(finDe(t)) + DIA_MS) - izq
    return {
      ...t,
      izq,
      // Sin fecha de cierre: corre y llega hasta la marca de hoy.
      abierto: !t.hasta,
      // Mínimo legible: una barra de un día sobre una ventana de ocho meses
      // mediría menos de 1 % y no se vería desde el fondo de la sala.
      ancho: Math.max(ancho, 1.8),
    }
  })

  const fin = Math.max(...piezas.map(p => p.izq + p.ancho), 0)
  return {
    ...b,
    piezas,
    nota_izq: piezas[0]?.izq ?? 0,
    // Las barras de la segunda mitad llevan la nota pegada a su final: si
    // siempre arrancara en el inicio de la barra, el texto de las últimas se
    // saldría de la lámina.
    nota_der: fin > 55 ? 100 - fin : null,
  }
}))

/** Columnas de mes que cubren la ventana, con su ancho real en días. */
const meses = computed(() => {
  const salida: { etiqueta: string, anio: number, izq: number, ancho: number }[] = []
  const d = new Date(ventana.value.ini)
  let cursor = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1, 12)
  while (cursor <= ventana.value.fin) {
    const f = new Date(cursor)
    const sig = Date.UTC(f.getUTCFullYear(), f.getUTCMonth() + 1, 1, 12)
    const izq = pct(Math.max(cursor, ventana.value.ini))
    const ancho = pct(Math.min(sig, ventana.value.fin + DIA_MS)) - izq
    salida.push({
      etiqueta: new Intl.DateTimeFormat('es-MX', {
        month: 'short',
        timeZone: 'UTC',
      }).format(f).replace('.', ''),
      anio: f.getUTCFullYear(),
      izq,
      ancho,
    })
    cursor = sig
  }
  return salida
})

/** Franjas de año sobre la regla de meses: la ruta cruza de 2026 a 2027 y ese
 *  salto es media historia de la lámina. */
const anios = computed(() => {
  const salida: { anio: number, izq: number, ancho: number }[] = []
  for (const m of meses.value) {
    const ultimo = salida[salida.length - 1]
    if (ultimo && ultimo.anio === m.anio)
      ultimo.ancho = m.izq + m.ancho - ultimo.izq
    else
      salida.push({ anio: m.anio, izq: m.izq, ancho: m.ancho })
  }
  return salida
})

/** Posición de la marca. Fuera de la ventana no se dibuja: una marca pegada
 *  al borde mentiría sobre dónde estamos parados. */
const marcaHoy = computed(() => {
  if (!hoyISO.value)
    return null
  const ms = dia(hoyISO.value)
  if (ms < ventana.value.ini || ms > ventana.value.fin)
    return null
  return pct(ms)
})

/** «10 dic» — la fecha real junto a la marca, para que no haya que contar
 *  columnas de mes para ubicarse. */
const etiquetaHoy = computed(() => {
  if (!hoyISO.value)
    return ''
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(dia(hoyISO.value)).replace('.', '')
})

const raiz = ref<HTMLElement>()
const activo = ref(false)
let observador: IntersectionObserver | undefined

onMounted(() => {
  observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (entrada.isIntersecting) {
        // La fecha se vuelve a leer aquí: el deck puede llevar horas abierto.
        ahora.value = hoyLocal()
        activo.value = false
        requestAnimationFrame(() => {
          activo.value = true
        })
      }
    }
  }, { threshold: 0.4 })
  if (raiz.value)
    observador.observe(raiz.value)
})

onBeforeUnmount(() => observador?.disconnect())
</script>

<template>
  <div ref="raiz" class="cro" :class="{ 'cro--activo': activo }">
    <!-- Franja de años: encabeza la regla porque la ruta cruza de un año al
         otro y hay que poder ver de un golpe dónde cae el corte. -->
    <div class="cro__anios">
      <span
        v-for="a in anios"
        :key="a.anio"
        class="cro__anio"
        :style="{ left: `${a.izq}%`, width: `${a.ancho}%` }"
      >{{ a.anio }}</span>
    </div>

    <!-- Regla de meses. Las divisiones se repiten detrás de las barras para
         que cada una se pueda ubicar sin subir la mirada a la cabecera. -->
    <div class="cro__regla">
      <span
        v-for="m in meses"
        :key="m.etiqueta + m.izq"
        class="cro__mes"
        :style="{ left: `${m.izq}%`, width: `${m.ancho}%` }"
      >{{ m.etiqueta }}</span>
    </div>

    <ol class="cro__filas">
      <li
        v-for="(t, i) in tramos"
        :key="t.nombre"
        class="cro__fila"
        :style="{ '--i': i }"
      >
        <p class="cro__nombre">{{ t.nombre }}</p>

        <div class="cro__pista">
          <span
            v-for="m in meses"
            :key="`g-${m.etiqueta}-${m.izq}`"
            class="cro__guia"
            :style="{ left: `${m.izq}%` }"
          />

          <span
            v-for="(p, j) in t.piezas"
            :key="p.desde"
            class="cro__barra"
            :class="{
              'cro__barra--foco': p.foco,
              'cro__barra--pendiente': p.pendiente,
              'cro__barra--hecho': p.hecho,
              'cro__barra--abierto': p.abierto,
            }"
            :style="{ left: `${p.izq}%`, width: `${p.ancho}%`, '--j': j }"
          >
            <span v-if="!p.hecho" class="cro__brillo" />
          </span>

          <span
            v-if="t.nota"
            class="cro__nota"
            :class="{ 'cro__nota--der': t.nota_der !== null }"
            :style="t.nota_der !== null
              ? { right: `${t.nota_der}%` }
              : { left: `${t.nota_izq}%` }"
          >
            {{ t.nota }}
          </span>
        </div>
      </li>
    </ol>

    <div
      v-if="marcaHoy !== null"
      class="cro__hoy"
      :style="{ left: `calc(var(--cro-etiqueta) + (100% - var(--cro-etiqueta)) * ${marcaHoy / 100})` }"
    >
      <span class="cro__hoy-tag">hoy · {{ etiquetaHoy }}</span>
    </div>
  </div>
</template>

<style scoped>
.cro {
  --cro-etiqueta: 10.5rem;
  /* Alto de cada pista. Con ocho renglones —los cinco antecedentes y los tres
     mecanismos por venir— la lámina se llena: queda justo lo necesario para
     la barra y su nota debajo. */
  --cro-alto: 2rem;
  /* Hueco al pie para la etiqueta de «hoy»: va abajo porque arriba choca con
     el rótulo del primer mes. */
  padding-bottom: 1.4rem;
  position: relative;
  width: 100%;
}

/* ——— Franja de años ——— */
.cro__anios {
  height: 0.95rem;
  margin-left: var(--cro-etiqueta);
  position: relative;
}

.cro__anio {
  border-bottom: 1px solid var(--border-default);
  color: var(--brand-primary);
  font-size: 0.6rem;
  font-weight: var(--font-weight-bold);
  letter-spacing: 0.14em;
  padding-left: var(--space-2);
  position: absolute;
  top: 0;
}

/* ——— Regla de meses ——— */
.cro__regla {
  height: 1.1rem;
  margin-left: var(--cro-etiqueta);
  position: relative;
}

.cro__mes {
  border-left: 1px solid var(--border-default);
  color: var(--text-muted);
  font-size: 0.6rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.12em;
  padding-left: var(--space-2);
  position: absolute;
  text-transform: uppercase;
  top: 0;
}

/* ——— Filas ——— */
.cro__filas {
  display: grid;
  gap: var(--space-2);
  list-style: none;
  margin: var(--space-2) 0 0;
  padding: 0;
}

.cro__fila {
  align-items: center;
  display: grid;
  gap: var(--space-3);
  grid-template-columns: calc(var(--cro-etiqueta) - var(--space-3)) 1fr;
  opacity: 0;
  transform: translateY(8px);
}

.cro--activo .cro__fila {
  animation: cro-entra 420ms var(--transition-easing-out) forwards;
  animation-delay: calc(var(--i) * 160ms);
}

@keyframes cro-entra {
  to { opacity: 1; transform: translateY(0); }
}

.slidev-layout .cro__nombre {
  color: var(--text-primary);
  font-size: 0.78rem;
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
  margin: 0;
  text-align: right;
}

.cro__pista {
  height: var(--cro-alto);
  position: relative;
}

.cro__guia {
  background: var(--border-default);
  bottom: 0;
  position: absolute;
  top: 0;
  width: 1px;
}

/* ——— Barra ———
   Toda la escala va en gris: el calendario informa cuándo pasa cada cosa, y
   si cada renglón trae su propio color la lámina se lee como un semáforo.
   Lo que distingue a una barra de otra es su posición, no su tono. */
.cro__barra {
  background: var(--gray-400);
  border-radius: var(--radius-full);
  height: 14px;
  overflow: hidden;
  position: absolute;
  top: 0;
  transform: scaleX(0);
  transform-origin: left center;
}

.cro--activo .cro__barra {
  animation: cro-crece 620ms var(--transition-easing-out) forwards;
  animation-delay: calc(var(--i) * 160ms + 120ms);
}

@keyframes cro-crece {
  to { transform: scaleX(1); }
}

/* Lo ya hecho no compite con lo que viene: mismo gris, trazo más delgado. */
.cro__barra--hecho {
  height: 10px;
  top: 2px;
}

/* Sin fecha de cierre: la barra muere a filo recto sobre la marca de hoy, no
   redondeada, porque no es un final sino el punto al que va llegando. */
.cro__barra--abierto {
  border-bottom-right-radius: 0;
  border-top-right-radius: 0;
}

/* Fecha sin confirmar: trazo discontinuo, también en gris. */
.cro__barra--pendiente {
  background: repeating-linear-gradient(
    115deg,
    var(--gray-400) 0 7px,
    color-mix(in srgb, var(--gray-400) 45%, var(--surface-card)) 7px 14px
  );
}

/* Barrido de luz sobre la barra ya dibujada: dice "esto está corriendo", que
   es la diferencia entre un cronograma y una lista de fechas. */
.cro__brillo {
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.75),
    transparent
  );
  inset: 0;
  position: absolute;
  transform: translateX(-100%);
  width: 45%;
}

.cro--activo .cro__brillo {
  animation: cro-brillo 2800ms linear infinite;
  animation-delay: calc(var(--i) * 160ms + 740ms);
}

@keyframes cro-brillo {
  0% { transform: translateX(-120%); }
  60%, 100% { transform: translateX(320%); }
}

.cro__nota {
  color: var(--text-muted);
  font-size: 0.62rem;
  line-height: 1.3;
  position: absolute;
  top: 1.15rem;
  white-space: nowrap;
}

.cro__nota--der { text-align: right; }

/* ——— Marca del día de la sesión ——— */
.cro__hoy {
  background: var(--brand-accent);
  bottom: 1.4rem;
  opacity: 0;
  position: absolute;
  top: 1.1rem;
  width: 1px;
}

.cro--activo .cro__hoy {
  animation: cro-hoy 500ms 900ms var(--transition-easing-out) forwards;
}

@keyframes cro-hoy {
  to { opacity: 0.65; }
}

.cro__hoy-tag {
  background: var(--brand-accent);
  border-radius: var(--radius-sm);
  color: var(--text-inverse);
  font-size: 0.55rem;
  font-weight: var(--font-weight-bold);
  left: 0;
  letter-spacing: 0.1em;
  padding: 0.1em 0.45em;
  bottom: -1.25rem;
  position: absolute;
  text-transform: uppercase;
  transform: translateX(-50%);
  /* Con la fecha dentro, la etiqueta ya no cabe en el ancho de la línea: sin
     esto se parte en tres renglones y se encima con la última nota. */
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .cro__fila { opacity: 1; transform: none; }
  .cro__barra { transform: scaleX(1); }
  .cro__hoy { opacity: 0.65; }
  .cro--activo :is(.cro__fila, .cro__barra, .cro__brillo, .cro__hoy) {
    animation: none;
  }
}
</style>
