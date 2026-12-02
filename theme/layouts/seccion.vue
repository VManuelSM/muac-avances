<script setup lang="ts">
defineProps<{
  /** Número de bloque, p. ej. "02". Se muestra en dorado sobre el título. */
  ordinal?: string
}>()
</script>

<template>
  <div class="slidev-layout hgo-seccion">
    <span v-if="ordinal" class="hgo-seccion__ordinal">{{ ordinal }}</span>
    <slot />
  </div>
</template>
