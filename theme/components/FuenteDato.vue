<script setup lang="ts">
import { computed, useSlots } from 'vue'

const props = defineProps<{
  /** Dependencia, sistema o publicación de donde sale la cifra. */
  origen?: string
  /** Periodo o fecha de corte del dato. */
  corte?: string
}>()

const slots = useSlots()

/**
 * Un dato sin fuente se marca en rojo en vez de renderizar vacío. En sesión de
 * cabildo o comparecencia la primera pregunta es de dónde salió la cifra;
 * es mejor verlo en el ensayo que en la sala.
 */
const vacia = computed(() => !props.origen && !slots.default)

const texto = computed(() =>
  [props.origen, props.corte].filter(Boolean).join(' · '),
)
</script>

<template>
  <small class="hgo-fuente" :class="{ 'hgo-fuente--faltante': vacia }">
    <template v-if="vacia">sin especificar</template>
    <slot v-else>{{ texto }}</slot>
  </small>
</template>
