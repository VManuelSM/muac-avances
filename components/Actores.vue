<script setup lang="ts">
/**
 * Mapa de actores en dos niveles.
 *
 * El criterio del boceto —principales deciden y ejecutan, secundarios aportan
 * conocimiento— solo se sostiene si se ve la jerarquía. Dos tablas seguidas
 * las igualan; aquí el primer nivel pesa (tarjeta, guinda, onda) y el segundo
 * es una tira de especialistas.
 *
 * Los dos niveles son opcionales: así la misma pieza sirve para una lámina con
 * ambos o para dos láminas, una por nivel.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'

withDefaults(defineProps<{
  principales?: {
    nombre: string
    /** Línea de rol, bajo el nombre. */
    rol?: string
    /** Cómo ayuda. Es la única columna que al Gobernador le dice algo. */
    aporta: string
  }[]
  secundarios?: {
    nombre: string
    aporta: string
    /** Siglas o significado sin confirmar: se marca en la lámina. */
    pendiente?: boolean
  }[]
  /** Encabezados de cada nivel. Vacíos, no se dibujan: la jerarquía ya la
   *  dice la forma —tarjeta contra tira— y el rótulo puede sobrar. */
  tituloPrincipales?: string
  tituloSecundarios?: string
}>(), {
  principales: () => [],
  secundarios: () => [],
  tituloPrincipales: '',
  tituloSecundarios: '',
})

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
  }, { threshold: 0.3 })
  if (raiz.value)
    observador.observe(raiz.value)
})

onBeforeUnmount(() => observador?.disconnect())
</script>

<template>
  <div ref="raiz" class="act" :class="{ 'act--activo': activo }">
    <template v-if="principales.length">
      <p v-if="tituloPrincipales" class="act__nivel">{{ tituloPrincipales }}</p>

      <ul class="act__principales">
        <li
          v-for="(a, i) in principales"
          :key="a.nombre"
          class="act__jefe"
          :style="{ '--i': i }"
        >
          <span class="act__eco" aria-hidden="true" />
          <p class="act__nombre">{{ a.nombre }}</p>
          <p v-if="a.rol" class="act__rol">{{ a.rol }}</p>
          <p class="act__aporta">{{ a.aporta }}</p>
        </li>
      </ul>
    </template>

    <template v-if="secundarios.length">
      <p v-if="tituloSecundarios" class="act__nivel act__nivel--dos">
        {{ tituloSecundarios }}
      </p>

      <ul
        class="act__secundarios"
        :class="{ 'act__secundarios--suelto': !tituloSecundarios }"
      >
        <li
          v-for="(a, i) in secundarios"
          :key="a.nombre"
          class="act__esp"
          :class="{ 'act__esp--pendiente': a.pendiente }"
          :style="{ '--i': i }"
        >
          <b>{{ a.nombre }}</b>
          <span>{{ a.aporta }}</span>
        </li>
      </ul>
    </template>
  </div>
</template>

<style scoped>
.act { width: 100%; }

.act__nivel {
  border-bottom: 1px solid var(--border-default);
  color: var(--brand-secondary);
  font-size: 0.62rem;
  font-weight: var(--font-weight-bold);
  letter-spacing: 0.14em;
  margin: 0 0 var(--space-3);
  padding-bottom: var(--space-1);
  text-transform: uppercase;
}

.slidev-layout .act__nivel--dos { margin-top: var(--space-5); }

/* ——— Nivel 1: gobernanza ——— */
.act__principales {
  display: grid;
  gap: var(--space-3);
  grid-template-columns: repeat(3, 1fr);
  list-style: none;
  margin: 0;
  padding: 0;
}

.act__jefe {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  border-top: var(--space-1) solid var(--brand-primary);
  box-shadow: var(--shadow-sm);
  opacity: 0;
  padding: var(--space-4);
  position: relative;
  transform: translateY(12px) scale(0.98);
}

.act--activo .act__jefe {
  animation: act-entra 500ms var(--transition-easing-out) forwards;
  animation-delay: calc(var(--i) * 200ms);
}

@keyframes act-entra {
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Emisor en la esquina: los tres están activos a la vez, y el desfase encadena
   la mirada de uno al siguiente. */
.act__eco {
  background: var(--brand-secondary);
  border-radius: var(--radius-full);
  height: 7px;
  position: absolute;
  right: var(--space-3);
  top: var(--space-3);
  width: 7px;
}

.act__eco::after {
  border: 2px solid var(--brand-secondary);
  border-radius: var(--radius-full);
  content: '';
  inset: 0;
  opacity: 0;
  position: absolute;
}

.act--activo .act__eco::after {
  animation: act-eco 2600ms cubic-bezier(0, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 420ms);
}

@keyframes act-eco {
  0% { opacity: 0.9; transform: scale(1); }
  100% { opacity: 0; transform: scale(3.4); }
}

.slidev-layout .act__nombre {
  color: var(--brand-primary);
  font-size: 0.92rem;
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  margin: 0;
  padding-right: var(--space-5);
}

.slidev-layout .act__rol {
  color: var(--text-muted);
  font-size: 0.65rem;
  line-height: 1.3;
  margin: var(--space-1) 0 0;
}

.slidev-layout .act__aporta {
  border-top: 1px solid var(--border-default);
  color: var(--text-secondary);
  font-size: 0.72rem;
  line-height: 1.4;
  margin: var(--space-2) 0 0;
  padding-top: var(--space-2);
}

/* ——— Nivel 2: especialistas ——— */
.act__secundarios {
  display: grid;
  gap: var(--space-2);
  grid-template-columns: repeat(4, 1fr);
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Sin rótulo de nivel no hay nada que separe las tarjetas de la tira: el aire
   lo pone la propia lista. Va después de la regla anterior para ganarle al
   `margin: 0`. */
.act__secundarios--suelto { margin-top: var(--space-5); }

.act__esp {
  background: var(--surface-app);
  border-left: 2px solid var(--brand-accent);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  opacity: 0;
  padding: var(--space-2) var(--space-3);
  transform: translateY(6px);
}

.act--activo .act__esp {
  animation: act-esp 360ms var(--transition-easing-out) forwards;
  animation-delay: calc(600ms + var(--i) * 90ms);
}

@keyframes act-esp {
  to { opacity: 1; transform: translateY(0); }
}

.act__esp--pendiente {
  border-left-color: var(--alert-warning);
  border-style: dashed;
  border-width: 1px 1px 1px 2px;
}

.act__esp b {
  color: var(--text-primary);
  display: block;
  font-size: 0.72rem;
  font-weight: var(--font-weight-bold);
}

.act__esp span {
  color: var(--text-muted);
  display: block;
  font-size: 0.62rem;
  line-height: 1.35;
  margin-top: 0.15em;
}

@media (prefers-reduced-motion: reduce) {
  .act__jefe,
  .act__esp { opacity: 1; transform: none; }
  .act--activo :is(.act__jefe, .act__esp, .act__eco::after) { animation: none; }
}
</style>
