<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps<{
  /** Hitos en orden cronológico. Se dibujan de izquierda a derecha. */
  hitos: { anio?: string, titulo: string, pie?: string }[]
}>()

const raiz = ref<HTMLElement>()
const activo = ref(false)
let observador: IntersectionObserver | undefined

/**
 * Mismo patrón que <Contador> del tema: la animación se dispara cuando la
 * lámina entra en pantalla, no en el montaje. Slidev mantiene montadas las
 * láminas vecinas, así que montar y verse no son el mismo momento.
 */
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
    class="tray"
    :class="{ 'tray--activo': activo }"
    :style="{ '--n': hitos.length }"
  >
    <div class="tray__riel">
      <div class="tray__linea" />
      <div class="tray__pulso" />
    </div>

    <ol class="tray__hitos">
      <li
        v-for="(hito, i) in hitos"
        :key="hito.titulo"
        class="tray__hito"
        :style="{ '--i': i }"
      >
        <span class="tray__punto" />
        <p v-if="hito.anio" class="tray__anio">{{ hito.anio }}</p>
        <p class="tray__titulo">{{ hito.titulo }}</p>
        <p v-if="hito.pie" class="tray__pie">{{ hito.pie }}</p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.tray {
  --punto: 14px;
  margin: var(--space-8) 0 var(--space-4);
  position: relative;
}

/* Los puntos van pegados al borde izquierdo de su columna, no centrados en
   ella. El riel nace en el centro del primer punto y muere en el del último:
   de ahí el medio punto por la izquierda y una columna menos medio punto por
   la derecha. */
.tray__riel {
  height: 2px;
  left: calc(var(--punto) / 2);
  position: absolute;
  right: calc(100% / var(--n) - var(--punto) / 2);
  top: calc(var(--punto) / 2 - 1px);
}

.tray__linea {
  background: linear-gradient(
    90deg,
    var(--brand-primary),
    var(--brand-secondary)
  );
  height: 100%;
  transform: scaleX(0);
  transform-origin: left center;
  width: 100%;
}

.tray--activo .tray__linea {
  transition: transform 1100ms var(--transition-easing-out);
  transform: scaleX(1);
}

/* Destello que recorre el riel ya dibujado: da la lectura de avance continuo
   sin necesidad de que el orador haga clic. */
.tray__pulso {
  background: var(--brand-secondary);
  border-radius: var(--radius-full);
  box-shadow: 0 0 12px 3px var(--brand-secondary);
  height: 8px;
  left: 0;
  opacity: 0;
  position: absolute;
  top: -3px;
  width: 8px;
}

.tray--activo .tray__pulso {
  animation: tray-pulso 2600ms 900ms cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

@keyframes tray-pulso {
  0% { left: 0; opacity: 0; }
  12% { opacity: 1; }
  80% { opacity: 1; }
  100% { left: 100%; opacity: 0; }
}

.tray__hitos {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: repeat(var(--n), 1fr);
  list-style: none;
  margin: 0;
  padding: 0;
}

.tray__hito {
  opacity: 0;
  padding-right: var(--space-4);
  transform: translateY(10px);
}

.tray--activo .tray__hito {
  animation: tray-entra 520ms var(--transition-easing-out) forwards;
  /* 220 ms entre hitos ≈ la velocidad a la que se enumeran hablando. */
  animation-delay: calc(var(--i) * 220ms);
}

@keyframes tray-entra {
  to { opacity: 1; transform: translateY(0); }
}

.tray__punto {
  background: var(--surface-card);
  border: 3px solid var(--brand-primary);
  border-radius: var(--radius-full);
  display: block;
  height: var(--punto);
  position: relative;
  width: var(--punto);
  z-index: 1;
}

/* El último hito es el "hoy": relleno sólido para que cierre la lectura. */
.tray__hito:last-child .tray__punto {
  background: var(--brand-secondary);
  border-color: var(--brand-secondary);
}

/* Onda de radio saliendo de cada hito. `--i` lo hereda del <li>, así que el
   pulso entra en el mismo orden en que entran los hitos. */
.tray__punto::after {
  border: 2px solid var(--brand-primary);
  border-radius: var(--radius-full);
  content: '';
  inset: -3px;
  opacity: 0;
  position: absolute;
}

.tray--activo .tray__punto::after {
  animation: tray-onda 2800ms cubic-bezier(0, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 220ms + 400ms);
}

.tray__hito:last-child .tray__punto::after {
  border-color: var(--brand-secondary);
}

@keyframes tray-onda {
  0% { opacity: 0.85; transform: scale(0.7); }
  100% { opacity: 0; transform: scale(2.8); }
}

.slidev-layout .tray__anio {
  color: var(--brand-secondary);
  font-size: 0.7rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.08em;
  margin: var(--space-3) 0 0;
  text-transform: uppercase;
}

.slidev-layout .tray__titulo {
  color: var(--text-primary);
  font-size: 0.95rem;
  font-weight: var(--font-weight-semibold);
  line-height: 1.25;
  margin: var(--space-1) 0 0;
}

.slidev-layout .tray__pie {
  color: var(--text-muted);
  font-size: 0.7rem;
  line-height: 1.35;
  margin: var(--space-1) 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .tray__linea { transform: scaleX(1); }
  .tray__hito { opacity: 1; transform: none; }
  .tray--activo .tray__hito { animation: none; }
  .tray--activo .tray__pulso { animation: none; }
  .tray--activo .tray__punto::after { animation: none; }
}
</style>
