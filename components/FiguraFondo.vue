<script setup lang="ts">
withDefaults(defineProps<{
  /** Sobre fondo guinda hay que aclarar las figuras en vez de oscurecerlas. */
  inverso?: boolean
  /** Intensidad global. Por debajo de 0.1 deja de leerse en proyector. */
  opacidad?: number
}>(), {
  inverso: false,
  opacidad: 0.16,
})
</script>

<template>
  <!-- Decorativa: sin rol accesible y sin capturar el puntero. -->
  <div
    class="fig"
    :class="{ 'fig--inverso': inverso }"
    :style="{ '--fig-op': opacidad }"
    aria-hidden="true"
  >
    <svg viewBox="0 0 980 552" preserveAspectRatio="xMidYMid slice">
      <circle class="fig__orbita fig__orbita--a" cx="820" cy="120" r="150" />
      <circle class="fig__orbita fig__orbita--b" cx="820" cy="120" r="96" />
      <circle class="fig__eco" cx="820" cy="120" r="46" />
      <circle class="fig__eco fig__eco--b" cx="820" cy="120" r="46" />
      <circle class="fig__eco fig__eco--c" cx="820" cy="120" r="46" />
      <circle class="fig__astro" cx="820" cy="120" r="7" />

      <path class="fig__arco" d="M -60 470 Q 240 340 520 452 T 1040 400" />
      <path class="fig__arco fig__arco--b" d="M -60 520 Q 260 400 540 500 T 1040 452" />

      <rect class="fig__pieza fig__pieza--a" x="96" y="86" width="54" height="54" rx="10" />
      <rect class="fig__pieza fig__pieza--b" x="176" y="150" width="34" height="34" rx="8" />
    </svg>
  </div>
</template>

<style scoped>
/* `z-index: -1` la manda al fondo de la lámina sin sacarla de ella: style.css
   pone `isolation: isolate` en .slidev-layout, así que el -1 se queda dentro
   de ese contexto y no cae por detrás de la capa de fondo del tema. */
.fig {
  inset: 0;
  opacity: var(--fig-op);
  pointer-events: none;
  position: absolute;
  z-index: -1;
}

.fig svg {
  display: block;
  height: 100%;
  width: 100%;
}

.fig :is(circle, path, rect) {
  fill: none;
  stroke: var(--brand-primary);
  stroke-width: 2;
}

.fig--inverso :is(circle, path, rect) { stroke: #fff; }

.fig__astro { fill: var(--brand-secondary); stroke: none; }
.fig--inverso .fig__astro { fill: var(--brand-secondary); }

/* Las órbitas giran sobre su propio centro, no sobre el del lienzo. */
.fig__orbita,
.fig__astro {
  transform-box: fill-box;
  transform-origin: center;
}

.fig__orbita {
  stroke-dasharray: 10 14;
  animation: fig-gira 46s linear infinite;
}

.fig__orbita--b {
  stroke-dasharray: 4 20;
  animation-duration: 28s;
  animation-direction: reverse;
  stroke: var(--brand-secondary);
}

.fig--inverso .fig__orbita--b { stroke: var(--brand-secondary); }

@keyframes fig-gira {
  to { transform: rotate(360deg); }
}

/* Ondas que salen del astro. Tres desfasadas un tercio del ciclo cada una
   para que el pulso no se corte entre repeticiones. */
.fig__eco {
  stroke: var(--brand-secondary);
  transform-box: fill-box;
  transform-origin: center;
  animation: fig-eco 6s cubic-bezier(0, 0, 0.2, 1) infinite;
  opacity: 0;
}

.fig--inverso .fig__eco { stroke: #fff; }

.fig__eco--b { animation-delay: -2s; }
.fig__eco--c { animation-delay: -4s; }

@keyframes fig-eco {
  0% { opacity: 0.8; transform: scale(0.4); }
  100% { opacity: 0; transform: scale(3.2); }
}

.fig__arco {
  stroke: var(--brand-secondary);
  stroke-dasharray: 6 16;
  animation: fig-corre 12s linear infinite;
}

.fig--inverso .fig__arco { stroke: #fff; }

.fig__arco--b {
  animation-duration: 18s;
  animation-direction: reverse;
  opacity: 0.6;
}

@keyframes fig-corre {
  to { stroke-dashoffset: -220; }
}

.fig__pieza {
  transform-box: fill-box;
  transform-origin: center;
  animation: fig-flota 9s ease-in-out infinite;
}

.fig__pieza--b {
  animation-duration: 7s;
  animation-delay: -2.5s;
  stroke: var(--brand-secondary);
}

.fig--inverso .fig__pieza--b { stroke: var(--brand-secondary); }

@keyframes fig-flota {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-16px) rotate(14deg); }
}

@media (prefers-reduced-motion: reduce) {
  .fig :is(circle, path, rect) { animation: none; }
}
</style>
