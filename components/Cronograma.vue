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

interface Barra {
  nombre: string
  /** Fechas en ISO (AAAA-MM-DD). La de fin es inclusiva. */
  desde: string
  hasta: string
  /** Periodo o aclaración al pie de la barra. */
  nota?: string
  /** La barra de la que trata la lámina: se pinta en guinda. */
  foco?: boolean
  /** Fecha movida o aún sin confirmar: trazo discontinuo. */
  pendiente?: boolean
}

const props = withDefaults(defineProps<{
  barras: Barra[]
  /** Ventana que se dibuja. Si se omite, se toma de las propias barras. */
  desde?: string
  hasta?: string
  /** Marca vertical del día de la sesión. En ISO; se omite y no se dibuja. */
  hoy?: string
}>(), {
  desde: '',
  hasta: '',
  hoy: '',
})

/** Mediodía UTC: evita que el desplazamiento de zona mueva un día la fecha. */
const dia = (iso: string) => Date.parse(`${iso}T12:00:00Z`)
const DIA_MS = 86_400_000

const ventana = computed(() => {
  const inicios = props.barras.map(b => dia(b.desde))
  const fines = props.barras.map(b => dia(b.hasta))
  const ini = props.desde ? dia(props.desde) : Math.min(...inicios)
  const fin = props.hasta ? dia(props.hasta) : Math.max(...fines)
  return { ini, fin, largo: Math.max(fin - ini, DIA_MS) }
})

const pct = (ms: number) =>
  ((ms - ventana.value.ini) / ventana.value.largo) * 100

const tramos = computed(() => props.barras.map((b) => {
  const izq = pct(dia(b.desde))
  // La fecha de fin es inclusiva: un hito de un solo día mide un día, no cero.
  const ancho = pct(dia(b.hasta) + DIA_MS) - izq
  return {
    ...b,
    izq,
    // Mínimo legible: una barra de un día sobre una ventana de tres meses
    // mediría ~1 % y no se vería desde el fondo de la sala.
    ancho: Math.max(ancho, 1.6),
  }
}))

/** Columnas de mes que cubren la ventana, con su ancho real en días. */
const meses = computed(() => {
  const salida: { etiqueta: string, izq: number, ancho: number }[] = []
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
      izq,
      ancho,
    })
    cursor = sig
  }
  return salida
})

const marcaHoy = computed(() => (props.hoy ? pct(dia(props.hoy)) : null))

const raiz = ref<HTMLElement>()
const activo = ref(false)
let observador: IntersectionObserver | undefined

onMounted(() => {
  observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (entrada.isIntersecting) {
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
            class="cro__barra"
            :class="{
              'cro__barra--foco': t.foco,
              'cro__barra--pendiente': t.pendiente,
            }"
            :style="{ left: `${t.izq}%`, width: `${t.ancho}%` }"
          >
            <span class="cro__brillo" />
          </span>

          <span v-if="t.nota" class="cro__nota" :style="{ left: `${t.izq}%` }">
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
      <span class="cro__hoy-tag">hoy</span>
    </div>
  </div>
</template>

<style scoped>
.cro {
  --cro-etiqueta: 10.5rem;
  /* Hueco al pie para la etiqueta de «hoy»: va abajo porque arriba choca con
     el rótulo del primer mes. */
  padding-bottom: 1.4rem;
  position: relative;
  width: 100%;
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
  gap: var(--space-3);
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
  height: 2.5rem;
  position: relative;
}

.cro__guia {
  background: var(--border-default);
  bottom: 0;
  position: absolute;
  top: 0;
  width: 1px;
}

/* ——— Barra ——— */
.cro__barra {
  background: var(--brand-secondary);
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

.cro__barra--foco { background: var(--brand-primary); }

.cro__barra--pendiente {
  background: repeating-linear-gradient(
    115deg,
    var(--brand-primary) 0 7px,
    color-mix(in srgb, var(--brand-primary) 45%, var(--surface-card)) 7px 14px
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
  top: 1.25rem;
  white-space: nowrap;
}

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
