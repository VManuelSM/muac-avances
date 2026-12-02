<script setup lang="ts">
defineProps<{
  /** Título de la lámina. */
  titulo?: string
  /** Ruta de una imagen estática, normalmente servida desde `public/`. */
  imagen?: string
  /** Texto alternativo. Si se omite usa el título. */
  alt?: string
  /** Pie de figura: qué mide la gráfica y cómo se lee. */
  nota?: string
}>()
</script>

<template>
  <div class="slidev-layout hgo-grafica">
    <h2 v-if="titulo" class="hgo-contenido__titulo">{{ titulo }}</h2>

    <figure v-if="imagen" class="hgo-grafica__figura">
      <img :src="imagen" :alt="alt ?? titulo ?? ''">
    </figure>

    <!-- El cuerpo va fuera de <figure> a propósito: aquí caben tanto una
         gráfica de Chart.js —que necesita una caja con altura definida— como
         el remate de texto que la acompaña. Dentro de <figure> ambos
         competían por la misma caja y el lienzo colapsaba. -->
    <div class="hgo-grafica__cuerpo">
      <slot />
    </div>

    <figcaption v-if="nota" class="hgo-grafica__nota">{{ nota }}</figcaption>
  </div>
</template>
