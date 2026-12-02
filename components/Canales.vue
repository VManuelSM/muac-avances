<script setup lang="ts">
/**
 * El modelo al centro y sus canales colgando de él.
 *
 * Existe para resolver en una imagen la confusión MUAC/CASP: si el CASP
 * aparece como uno de varios canales que salen del mismo nodo, deja de leerse
 * como sinónimo del modelo. Dicho en una tabla no se fija; dibujado sí.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps<{
  /** Nombre del modelo, al centro. */
  modelo: string
  /** Qué es el modelo, en dos o tres palabras. */
  modeloPie?: string
  /** Canales que lo aplican. El insignia se marca. */
  canales: {
    nombre: string
    pie?: string
    /** El canal donde el modelo ya se probó en campo. */
    insignia?: boolean
    /** Canal aún no confirmado: sale con el trazo discontinuo de pendiente. */
    pendiente?: boolean
  }[]
}>()

const raiz = ref<HTMLElement>()
const activo = ref(false)
let observador: IntersectionObserver | undefined

/** Mismo patrón que <Trayectoria> y <Contador>: se dispara al verse, no al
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
  }, { threshold: 0.4 })
  if (raiz.value)
    observador.observe(raiz.value)
})

onBeforeUnmount(() => observador?.disconnect())
</script>

<template>
  <div
    ref="raiz"
    class="can"
    :class="{ 'can--activo': activo }"
    :style="{ '--n': canales.length }"
  >
    <div class="can__nucleo">
      <span class="can__eco" aria-hidden="true" />
      <p class="can__modelo">{{ modelo }}</p>
      <p v-if="modeloPie" class="can__modelo-pie">{{ modeloPie }}</p>
    </div>

    <ul class="can__lista">
      <li
        v-for="(c, i) in canales"
        :key="c.nombre"
        class="can__canal"
        :class="{
          'can__canal--insignia': c.insignia,
          'can__canal--pendiente': c.pendiente,
        }"
        :style="{ '--i': i }"
      >
        <span class="can__hilo" aria-hidden="true">
          <span class="can__pulso" />
        </span>
        <div class="can__caja">
          <p class="can__nombre">{{ c.nombre }}</p>
          <p v-if="c.pie" class="can__pie">{{ c.pie }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.can {
  align-items: center;
  display: grid;
  gap: var(--space-6);
  grid-template-columns: 34% 1fr;
  width: 100%;
}

/* ——— Núcleo: el modelo ——— */
.can__nucleo {
  background: var(--brand-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  opacity: 0;
  padding: var(--space-5) var(--space-4);
  position: relative;
  text-align: center;
  transform: scale(0.94);
}

.can--activo .can__nucleo {
  animation: can-nucleo 520ms var(--transition-easing-out) forwards;
}

@keyframes can-nucleo {
  to { opacity: 1; transform: scale(1); }
}

/* Onda que sale del núcleo: es de donde emana el modelo. */
.can__eco {
  border: 2px solid var(--brand-secondary);
  border-radius: var(--radius-lg);
  inset: 0;
  opacity: 0;
  position: absolute;
}

.can--activo .can__eco {
  animation: can-eco 3200ms 600ms cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes can-eco {
  0% { opacity: 0.8; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.16); }
}

.slidev-layout .can__modelo {
  color: var(--text-inverse);
  font-size: 1.3rem;
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.01em;
  line-height: 1.15;
  margin: 0;
}

.slidev-layout .can__modelo-pie {
  color: var(--brand-secondary);
  font-size: 0.7rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.1em;
  margin: var(--space-2) 0 0;
  text-transform: uppercase;
}

/* ——— Canales ——— */
.can__lista {
  display: grid;
  gap: var(--space-2);
  list-style: none;
  margin: 0;
  padding: 0;
}

.can__canal {
  align-items: center;
  display: grid;
  gap: 0;
  grid-template-columns: var(--space-10) 1fr;
  opacity: 0;
  transform: translateX(-10px);
}

.can--activo .can__canal {
  animation: can-entra 460ms var(--transition-easing-out) forwards;
  /* 180 ms entre canales ≈ la velocidad a la que se enumeran hablando. */
  animation-delay: calc(360ms + var(--i) * 180ms);
}

@keyframes can-entra {
  to { opacity: 1; transform: translateX(0); }
}

/* El hilo que une el núcleo con el canal. Dos trazos: el riel punteado y el
   pulso que lo recorre, igual que el conector de <FlujoTaller>. */
.can__hilo {
  background-image: linear-gradient(
    90deg,
    var(--brand-accent) 0 45%,
    transparent 45% 100%
  );
  background-size: 9px 2px;
  height: 2px;
  opacity: 0.5;
  position: relative;
}

.can__pulso {
  background: var(--brand-secondary);
  border-radius: var(--radius-full);
  box-shadow: 0 0 9px 2px var(--brand-secondary);
  height: 6px;
  left: 0;
  opacity: 0;
  position: absolute;
  top: -2px;
  width: 6px;
}

.can--activo .can__pulso {
  animation: can-pulso 2400ms linear infinite;
  animation-delay: calc(var(--i) * 180ms);
}

@keyframes can-pulso {
  0% { left: 0; opacity: 0; }
  25% { opacity: 1; }
  75% { opacity: 1; }
  100% { left: 100%; opacity: 0; }
}

.can__caja {
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-left: 3px solid var(--brand-accent);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  padding: var(--space-3) var(--space-4);
}

.can__canal--insignia .can__caja {
  border-left-color: var(--brand-primary);
}

/* Canal no confirmado: el trazo discontinuo lo delata en el ensayo. */
.can__canal--pendiente .can__caja {
  background: var(--surface-app);
  border-style: dashed;
  border-left-color: var(--alert-warning);
}

.slidev-layout .can__nombre {
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: var(--font-weight-semibold);
  line-height: 1.25;
  margin: 0;
}

.can__canal--insignia .can__nombre { color: var(--brand-primary); }

.slidev-layout .can__pie {
  color: var(--text-muted);
  font-size: 0.68rem;
  line-height: 1.35;
  margin: var(--space-1) 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .can__nucleo,
  .can__canal { opacity: 1; transform: none; }
  .can--activo :is(.can__nucleo, .can__canal, .can__eco, .can__pulso) {
    animation: none;
  }
}
</style>
