<script setup lang="ts">
withDefaults(defineProps<{
  /**
   * Identidad de la figura para el morfeo entre láminas. Dos láminas
   * consecutivas que usen el mismo nombre no dibujan dos aros: dibujan el
   * mismo, y el navegador lo lleva de una posición y un tamaño al otro.
   */
  nombre?: string
  /** Centro del aro, en porcentaje del lienzo. */
  x?: number
  y?: number
  /** Diámetro en px de canvas. */
  tam?: number
  /** Sobre fondo de marca hay que aclarar el trazo. */
  inverso?: boolean
  /** Cuántas ondas de radio salen del núcleo. */
  ondas?: number
  opacidad?: number
}>(), {
  nombre: 'aro',
  x: 50,
  y: 50,
  tam: 220,
  inverso: false,
  ondas: 3,
  opacidad: 0.45,
})
</script>

<template>
  <div
    class="aro"
    :class="{ 'aro--inverso': inverso }"
    :style="{
      viewTransitionName: nombre,
      left: `${x}%`,
      top: `${y}%`,
      width: `${tam}px`,
      height: `${tam}px`,
      '--aro-op': opacidad,
    }"
    aria-hidden="true"
  >
    <span class="aro__nucleo" />
    <span
      v-for="i in ondas"
      :key="i"
      class="aro__onda"
      :style="{ '--i': i - 1, '--n': ondas }"
    />
  </div>
</template>

<style scoped>
.aro {
  opacity: var(--aro-op);
  pointer-events: none;
  position: absolute;
  transform: translate(-50%, -50%);
  /* Detrás del texto pero dentro de la lámina: style.css aísla el contexto
     de apilamiento de .slidev-layout para que este -1 no se salga. */
  z-index: -1;
}

.aro__nucleo,
.aro__onda {
  border: 2px solid var(--brand-primary);
  border-radius: var(--radius-full);
  inset: 0;
  position: absolute;
}

.aro--inverso :is(.aro__nucleo, .aro__onda) { border-color: #fff; }

.aro__nucleo {
  border-style: dashed;
  animation: aro-gira 38s linear infinite;
}

@keyframes aro-gira {
  to { transform: rotate(360deg); }
}

/* Cada onda sale del núcleo y se disuelve hacia afuera. El desfase se reparte
   entre todas para que el pulso sea continuo y no salgan en bloque. */
.aro__onda {
  animation: aro-onda 4s cubic-bezier(0, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * (4s / var(--n)));
  border-color: var(--brand-secondary);
  opacity: 0;
}

.aro--inverso .aro__onda { border-color: var(--brand-secondary); }

@keyframes aro-onda {
  0% { opacity: 0.9; transform: scale(0.55); }
  100% { opacity: 0; transform: scale(1.55); }
}

@media (prefers-reduced-motion: reduce) {
  .aro__nucleo,
  .aro__onda { animation: none; }
  .aro__onda:not(:first-of-type) { display: none; }
}
</style>
