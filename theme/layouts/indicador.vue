<script setup lang="ts">
import FuenteDato from '../components/FuenteDato.vue'

defineProps<{
  /** La cifra. Se renderiza con dígitos de ancho fijo. */
  cifra?: string | number
  /** Unidad o sufijo: "%", "mdp", "trámites". */
  unidad?: string
  /** Qué mide la cifra. */
  etiqueta?: string
  /** Origen del dato. Obligatorio en la práctica: sin él sale marcado en rojo. */
  fuente?: string
  /** Periodo o fecha de corte. */
  corte?: string
}>()
</script>

<template>
  <div class="slidev-layout hgo-indicador">
    <p class="hgo-indicador__cifra">
      {{ cifra }}<span v-if="unidad" class="hgo-indicador__unidad">{{ unidad }}</span>
    </p>

    <p v-if="etiqueta" class="hgo-indicador__etiqueta">{{ etiqueta }}</p>

    <div class="hgo-indicador__cuerpo">
      <slot />
    </div>

    <FuenteDato :origen="fuente" :corte="corte" />
  </div>
</template>
