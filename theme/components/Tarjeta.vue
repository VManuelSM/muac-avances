<script setup lang="ts">
withDefaults(defineProps<{
  /** La cifra que encabeza la tarjeta. */
  n?: string | number
  /** Tono semántico. Usa los tokens de alerta del sistema de diseño. */
  tono?: 'neutro' | 'aviso' | 'alerta' | 'exito'
}>(), {
  tono: 'neutro',
})
</script>

<template>
  <div class="hgo-tarjeta" :class="`hgo-tarjeta--${tono}`">
    <p class="hgo-tarjeta__n">{{ n }}</p>
    <div class="hgo-tarjeta__t">
      <slot />
    </div>
  </div>
</template>
