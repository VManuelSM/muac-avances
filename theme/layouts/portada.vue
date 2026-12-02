<script setup lang="ts">
import EscudoHidalgo from '../components/EscudoHidalgo.vue'

defineProps<{
  /** Nombre completo de la dependencia que presenta. */
  dependencia?: string
  /** Quién presenta y su cargo. */
  ponente?: string
  /** Fecha de la sesión. */
  fecha?: string
}>()
</script>

<template>
  <div class="slidev-layout hgo-portada">
    <header>
      <EscudoHidalgo alto="var(--space-16)" inverso />
      <p v-if="dependencia" class="hgo-portada__dependencia">
        {{ dependencia }}
      </p>
    </header>

    <div class="hgo-portada__cuerpo">
      <slot />
    </div>

    <footer class="hgo-portada__pie">
      <span>{{ ponente }}</span>
      <span>{{ fecha }}</span>
    </footer>
  </div>
</template>
