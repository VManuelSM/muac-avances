<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  /** Valor final. */
  a: number
  /** Valor inicial. */
  desde?: number
  /** Decimales a mostrar. */
  decimales?: number
  /** Duración en ms. */
  duracion?: number
  /** Sufijo pegado a la cifra, p. ej. " %". */
  sufijo?: string
  /** Prefijo pegado a la cifra. */
  prefijo?: string
}>(), {
  desde: 0,
  decimales: 0,
  duracion: 1200,
  sufijo: '',
  prefijo: '',
})

const valor = ref(props.desde)
const raiz = ref<HTMLElement>()
let observador: IntersectionObserver | undefined
let cuadro = 0

/** Mismo easing que las gráficas, para que cifra y barra avancen a la par. */
const easeOutQuart = (t: number) => 1 - (1 - t) ** 4

function animar() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    valor.value = props.a
    return
  }
  cancelAnimationFrame(cuadro)
  const inicio = performance.now()
  const paso = (ahora: number) => {
    const t = Math.min((ahora - inicio) / props.duracion, 1)
    valor.value = props.desde + (props.a - props.desde) * easeOutQuart(t)
    if (t < 1)
      cuadro = requestAnimationFrame(paso)
  }
  cuadro = requestAnimationFrame(paso)
}

onMounted(() => {
  observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (entrada.isIntersecting) {
        valor.value = props.desde
        animar()
      }
    }
  }, { threshold: 0.5 })
  if (raiz.value)
    observador.observe(raiz.value)
})

onBeforeUnmount(() => {
  observador?.disconnect()
  cancelAnimationFrame(cuadro)
})
</script>

<template>
  <span ref="raiz" class="hgo-contador">
    {{ prefijo }}{{ valor.toLocaleString('es-MX', {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    }) }}{{ sufijo }}
  </span>
</template>

<style scoped>
.hgo-contador { font-variant-numeric: tabular-nums; }
</style>
