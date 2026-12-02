<script setup lang="ts">
import escudo from '../assets/escudo-hidalgo.svg'

withDefaults(defineProps<{
  /** Altura del escudo. El manual de identidad fija un mínimo legible. */
  alto?: string
  /** Invierte a blanco para fondos guinda. */
  inverso?: boolean
}>(), {
  alto: 'var(--icon-xl)',
  inverso: false,
})
</script>

<template>
  <img
    :src="escudo"
    :style="{ height: alto, filter: inverso ? 'brightness(0) invert(1)' : undefined }"
    alt="Escudo del Estado de Hidalgo"
    class="hgo-escudo"
    width="72"
    height="72"
  >
</template>

<style scoped>
.hgo-escudo {
  width: auto;
  /* En contenedores flex column el stretch por defecto deforma el escudo. */
  align-self: flex-start;
  flex: none;
  /* Zona de protección: nada invade este margen alrededor del escudo. */
  margin: var(--space-2);
}
</style>
