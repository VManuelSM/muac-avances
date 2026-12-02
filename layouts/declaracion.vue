<script setup lang="ts">
defineProps<{
  /** Línea pequeña bajo la declaración: matiz, dato o atribución. */
  pie?: string
  /** Para fondos de marca: pasa el texto a blanco. */
  inverso?: boolean
}>()
</script>

<template>
  <!--
    Lámina de un solo golpe. Existe porque `contenido` siempre dibuja el
    subrayado dorado del título, y aquí la frase *es* la lámina: no lleva
    encabezado del que colgar.
  -->
  <div class="slidev-layout decl" :class="{ 'decl--inverso': inverso }">
    <div class="decl__cuerpo">
      <slot />
    </div>
    <p v-if="pie" class="decl__pie">{{ pie }}</p>
  </div>
</template>

<style scoped>
.decl {
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: center;
}

.decl__cuerpo :deep(p),
.decl__cuerpo :deep(h1),
.decl__cuerpo :deep(h2) {
  color: var(--brand-primary);
  font-size: 2.4rem;
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0 0 var(--space-4);
  max-width: 22ch;
  text-wrap: balance;
}

.decl__cuerpo :deep(p:last-child),
.decl__cuerpo :deep(h1:last-child),
.decl__cuerpo :deep(h2:last-child) { margin-bottom: 0; }

/* Una frase secundaria dentro del mismo golpe: más chica y en gris, para que
   la primera siga siendo la que se lee desde el fondo del aula. */
.decl__cuerpo :deep(blockquote) {
  background: none;
  border: none;
  border-radius: 0;
  margin: var(--space-5) 0 0;
  max-width: 46ch;
  padding: 0;
}

/* El markdown mete un <p> dentro del blockquote, y ese <p> también casa con
   la regla del golpe principal. Sin esta línea la cita sale a 2.4rem. */
.decl__cuerpo :deep(blockquote p) {
  color: var(--text-secondary);
  font-size: 1.05rem;
  font-weight: var(--font-weight-regular);
  line-height: 1.5;
  margin: 0 0 var(--space-3);
  max-width: none;
}

.decl__cuerpo :deep(blockquote p:last-child) { margin-bottom: 0; }

.decl__pie {
  border-top: 1px solid var(--border-default);
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  margin-top: var(--space-8);
  max-width: 60ch;
  padding-top: var(--space-3);
}

/* ——— Sobre fondo de marca ——— */
.decl--inverso .decl__cuerpo :deep(p),
.decl--inverso .decl__cuerpo :deep(h1),
.decl--inverso .decl__cuerpo :deep(h2) { color: var(--text-inverse); }

.decl--inverso .decl__cuerpo :deep(strong) { color: var(--brand-secondary); }

.decl--inverso .decl__cuerpo :deep(blockquote p) {
  color: rgba(255, 255, 255, 0.85);
}

.decl--inverso .decl__cuerpo :deep(blockquote strong) {
  color: var(--brand-secondary);
}

.decl--inverso .decl__pie {
  border-top-color: rgba(255, 255, 255, 0.25);
  color: rgba(255, 255, 255, 0.7);
}
</style>
