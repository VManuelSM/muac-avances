<script setup lang="ts">
defineProps<{
  /** Título de la lámina. Si se omite, usa el primer encabezado del slot. */
  titulo?: string
}>()
</script>

<template>
  <div class="slidev-layout hgo-contenido">
    <h2 v-if="titulo" class="hgo-contenido__titulo">{{ titulo }}</h2>
    <slot />
  </div>
</template>
