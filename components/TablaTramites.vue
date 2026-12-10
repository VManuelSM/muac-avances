<script setup lang="ts">
/**
 * Avance de ratificación del Anexo A, dependencia por dependencia.
 *
 * La lámina existe para cerrar la discrepancia de cifras: la lista base es la
 * del Anexo A. Los renglones van de mayor a menor y los ceros quedan al pie:
 * esa es la lista de a quién hay que ir a buscar.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  /** Un renglón por dependencia. El orden lo decide `orden`, no el arreglo. */
  filas: {
    nombre: string
    propuestos: number
    ratificados: number
    /** Por qué está en ceros: «Sin contestar», «Justificó»… */
    nota?: string
  }[]
  /**
   * Criterio de ordenamiento, siempre de mayor a menor:
   * - `ratificados` (por omisión): lo ya cerrado arriba y los ceros al pie,
   *   que es el remate de la lámina —a quién hay que ir a buscar—.
   * - `propuestos`: por volumen comprometido.
   * - `avance`: por porcentaje.
   * - `manual`: respeta el orden del arreglo.
   *
   * Se ordena aquí y no en el arreglo para que al actualizar las cifras el
   * orden se recalcule solo: una tabla de diecisiete renglones reordenada a
   * mano es una errata esperando a la sesión.
   */
  orden?: 'ratificados' | 'propuestos' | 'avance' | 'manual'
}>(), {
  orden: 'ratificados',
})

const raiz = ref<HTMLElement>()
const activo = ref(false)
let observador: IntersectionObserver | undefined

/** Mismo patrón que <Cronograma> y <Canales>: se dispara al verse, no al
 *  montarse, porque Slidev mantiene montadas las láminas vecinas. */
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
  }, { threshold: 0.3 })
  if (raiz.value)
    observador.observe(raiz.value)
})

onBeforeUnmount(() => observador?.disconnect())

const renglones = computed(() => {
  const filas = props.filas.map(f => ({
    ...f,
    avance: f.propuestos === 0 ? 0 : f.ratificados / f.propuestos,
    cero: f.ratificados === 0,
  }))

  const clave = props.orden
  if (clave === 'manual')
    return filas

  // Desempate por volumen propuesto: entre dos dependencias con los mismos
  // ratificados, pesa más la que tiene más trámites en juego.
  return filas.sort((a, b) => b[clave] - a[clave] || b.propuestos - a.propuestos)
})

const total = computed(() => {
  const propuestos = renglones.value.reduce((s, f) => s + f.propuestos, 0)
  const ratificados = renglones.value.reduce((s, f) => s + f.ratificados, 0)
  return {
    propuestos,
    ratificados,
    avance: propuestos === 0 ? 0 : ratificados / propuestos,
  }
})

function pct(v: number) {
  return `${Math.round(v * 100)}%`
}
</script>

<template>
  <div ref="raiz" class="tram" :class="{ 'tram--activo': activo }">
    <table class="tram__tabla">
      <!-- Anchos fijos: con `table-layout: fixed` los calcula el navegador a
           partir del primer renglón, y los encabezados largos —TRÁMITES
           PROPUESTOS, RATIFICADOS— no cabían en la columna que les tocaba. -->
      <colgroup>
        <col style="width: 40%">
        <col style="width: 18%">
        <col style="width: 15%">
        <col style="width: 27%">
      </colgroup>

      <thead>
        <tr>
          <th scope="col">Dependencia</th>
          <th scope="col" class="tram__num">Trámites propuestos</th>
          <th scope="col" class="tram__num">Ratificados</th>
          <th scope="col" class="tram__barra-col">Avance</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(f, i) in renglones"
          :key="f.nombre"
          :class="{ 'tram__fila--cero': f.cero }"
          :style="{ '--i': i }"
        >
          <th scope="row">
            {{ f.nombre }}
            <span v-if="f.nota" class="tram__nota">{{ f.nota }}</span>
          </th>
          <td class="tram__num">{{ f.propuestos }}</td>
          <td class="tram__num tram__num--ok">{{ f.ratificados }}</td>
          <td class="tram__barra-col">
            <span class="tram__barra">
              <span class="tram__barra-llena" :style="{ '--v': f.avance }" />
            </span>
            <span class="tram__pct">{{ pct(f.avance) }}</span>
          </td>
        </tr>
      </tbody>

      <tfoot>
        <tr>
          <th scope="row">Total</th>
          <td class="tram__num">{{ total.propuestos }}</td>
          <td class="tram__num tram__num--ok">{{ total.ratificados }}</td>
          <td class="tram__barra-col">
            <span class="tram__barra">
              <span class="tram__barra-llena" :style="{ '--v': total.avance }" />
            </span>
            <span class="tram__pct">{{ pct(total.avance) }}</span>
          </td>
        </tr>
      </tfoot>
    </table>
  </div>
</template>

<style scoped>
.tram {
  width: 100%;
}

/* Diecisiete dependencias más encabezado y total. Con el cuerpo a 0.62rem no
   caben: la tabla se sale por abajo y se come el QR. El tamaño lo manda el
   número de renglones, no el gusto. */
.tram__tabla {
  border-collapse: collapse;
  font-size: 0.55rem;
  line-height: 1.15;
  table-layout: fixed;
  width: 100%;
}

/* El tema pinta todo <th> de guinda sólida —pensado para tablas de dos o tres
   renglones—. Aquí la primera columna son quince nombres: en guinda se come
   la lámina. Se devuelve a fondo transparente. */
.tram__tabla :is(thead, tbody, tfoot) th {
  background: none;
}

/* El tema ya pone borde inferior en cada <td>; el renglón lo lleva completo,
   incluida la columna de nombres. */
.tram__tabla td {
  border-bottom: none;
}

/* El encabezado no compite con los datos: es etiqueta, no dato. */
.tram__tabla thead th {
  border-bottom: 2px solid var(--brand-secondary);
  color: var(--text-muted);
  font-size: 0.5rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.06em;
  padding: 0 var(--space-2) var(--space-1);
  text-align: left;
  text-transform: uppercase;
  /* «Trámites propuestos» ocupa dos renglones; sin esto, el resto de las
     etiquetas queda flotando arriba y la regla dorada se lee torcida. */
  vertical-align: bottom;
}

.tram__tabla thead th.tram__num { text-align: right; }

.tram__tabla tbody th {
  color: var(--text-primary);
  font-weight: var(--font-weight-medium);
  text-align: left;
}

.tram__tabla :is(th, td) {
  padding: 0.12rem var(--space-2);
}

.tram__tabla tbody tr {
  border-bottom: 1px solid var(--border-disabled);
  opacity: 0;
}

.tram--activo tbody tr {
  animation: tram-entra 320ms var(--transition-easing-out) forwards;
  /* 40 ms entre renglones: la tabla se arma de un barrido, no renglón a
     renglón — son quince y leerlos en cascada lenta aburre. */
  animation-delay: calc(var(--i) * 40ms);
}

@keyframes tram-entra {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}

/* Dependencias en ceros: se marcan solo con peso tipográfico, sin fondo ni
   color de alerta. El cero de la columna «Ratificados» ya las delata. */
.tram__fila--cero th {
  color: var(--text-primary);
  font-weight: var(--font-weight-semibold);
}

.tram__nota {
  color: var(--text-muted);
  display: block;
  font-size: 0.82em;
  font-weight: var(--font-weight-regular);
  opacity: 0.85;
}

.tram__num {
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.tram__num--ok { color: var(--brand-primary); font-weight: var(--font-weight-semibold); }

.tram__fila--cero .tram__num--ok { color: var(--text-muted); }

.tram__barra-col {
  align-items: center;
  display: flex;
  gap: var(--space-2);
}

.tram__tabla thead .tram__barra-col { display: table-cell; }

.tram__barra {
  background: var(--gray-200);
  border-radius: var(--radius-full);
  display: block;
  flex: 1 1 auto;
  height: 5px;
  overflow: hidden;
}

.tram__barra-llena {
  background: linear-gradient(90deg, var(--brand-primary), var(--brand-secondary));
  border-radius: inherit;
  display: block;
  height: 100%;
  transform: scaleX(0);
  transform-origin: left center;
  width: 100%;
}

.tram--activo .tram__barra-llena {
  transform: scaleX(var(--v));
  transition: transform 700ms var(--transition-easing-out);
  transition-delay: calc(var(--i, 0) * 40ms + 160ms);
}

.tram__pct {
  color: var(--text-muted);
  font-size: 0.9em;
  font-variant-numeric: tabular-nums;
  text-align: right;
  width: 2.2rem;
}

/* El total se lee como cierre, no como un renglón más. */
.tram__tabla tfoot tr {
  border-top: 2px solid var(--brand-primary);
}

.tram__tabla tfoot :is(th, td) {
  color: var(--text-primary);
  font-size: 0.7rem;
  font-weight: var(--font-weight-bold);
  padding-top: var(--space-1);
}

.tram__tabla tfoot .tram__num--ok { color: var(--brand-primary); }
.tram__tabla tfoot .tram__pct { color: var(--text-secondary); font-size: 0.8em; }

@media (prefers-reduced-motion: reduce) {
  .tram__tabla tbody tr { opacity: 1; }
  .tram--activo tbody tr { animation: none; }
  .tram__barra-llena { transform: scaleX(var(--v)); }
  .tram--activo .tram__barra-llena { transition: none; }
}
</style>
