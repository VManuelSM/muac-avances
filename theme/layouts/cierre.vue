<script setup lang="ts">
import EscudoHidalgo from '../components/EscudoHidalgo.vue'

defineProps<{
  /** Correo, teléfono o domicilio de la dependencia. */
  contacto?: string
  /** Leyenda legal o de transparencia al pie. */
  leyenda?: string
}>()
</script>

<template>
  <div class="slidev-layout hgo-cierre">
    <EscudoHidalgo alto="var(--space-12)" inverso />

    <slot />

    <p v-if="contacto" class="hgo-cierre__contacto">{{ contacto }}</p>
    <p v-if="leyenda" class="hgo-cierre__leyenda">{{ leyenda }}</p>
  </div>
</template>
