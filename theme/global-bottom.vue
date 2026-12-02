<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import EscudoHidalgo from './components/EscudoHidalgo.vue'

const { $slidev } = useSlideContext()

const frontmatter = computed<Record<string, any>>(
  () => ($slidev?.nav?.currentSlideRoute?.meta as any)?.slide?.frontmatter ?? {},
)

const configs = computed<Record<string, any>>(
  () => ($slidev?.configs as any) ?? {},
)

const layout = computed(() => frontmatter.value.layout ?? 'default')

/**
 * Fondo por layout. Vive aquí y no en el layout a propósito: esta capa es
 * global, Slidev no la remonta al navegar, así que es el mismo nodo del DOM
 * el que cambia de color y `transition` sí interpola. Si el color viviera en
 * el layout, cada slide traería un elemento nuevo y el cambio sería un corte.
 */
const FONDOS: Record<string, string> = {
  portada: 'var(--brand-primary)',
  cierre: 'var(--brand-primary)',
  seccion: 'var(--surface-app)',
}

/** Atajos por nombre para el frontmatter `fondo:`. */
const ALIAS: Record<string, string> = {
  guinda: 'var(--brand-primary)',
  dorado: 'var(--brand-secondary)',
  gris: 'var(--brand-accent)',
  papel: 'var(--surface-app)',
  blanco: 'var(--surface-card)',
  oscuro: 'var(--gray-900)',
}

const fondo = computed(() => {
  const pedido = frontmatter.value.fondo
  if (pedido)
    return ALIAS[pedido] ?? pedido
  return FONDOS[layout.value] ?? 'var(--surface-card)'
})

/** Portada y cierre ya llevan la marca a página completa. */
const oculta = computed(
  () => frontmatter.value.franja === false
    || layout.value === 'portada'
    || layout.value === 'cierre',
)

const dependencia = computed(
  () => configs.value.dependencia
    ?? 'Dirección de Gestión Tecnológica · COEMERE · UPLAPH',
)

const pagina = computed(() => $slidev?.nav?.currentPage)
const total = computed(() => $slidev?.nav?.total)
</script>

<template>
  <div class="hgo-fondo" :style="{ '--hgo-fondo-color': fondo }" />

  <!-- Sin `v-if`: si se desmontara, desaparecería de golpe mientras el fondo
       todavía está interpolando. Se desvanece con la misma duración. -->
  <footer class="hgo-franja" :class="{ 'hgo-franja--oculta': oculta }">
    <EscudoHidalgo alto="var(--icon-md)" inverso class="hgo-franja__escudo" />
    <span class="hgo-franja__dependencia">{{ dependencia }}</span>
    <span class="hgo-franja__folio">{{ pagina }} / {{ total }}</span>
  </footer>
</template>
