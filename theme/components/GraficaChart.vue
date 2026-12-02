<script setup lang="ts">
import { Chart, registerables } from 'chart.js'
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'

Chart.register(...registerables)

const props = withDefaults(defineProps<{
  /** Tipo de gráfica de Chart.js. */
  tipo?: 'bar' | 'line' | 'doughnut' | 'pie' | 'radar' | 'scatter'
  /** `data` de Chart.js. */
  datos: any
  /** `options` de Chart.js. Se fusiona sobre los valores institucionales. */
  opciones?: any
  /** Duración de la animación de entrada, en ms. */
  duracion?: number
}>(), {
  tipo: 'bar',
  duracion: 1100,
})

const lienzo = ref<HTMLCanvasElement>()
const grafica = shallowRef<Chart>()
let observador: IntersectionObserver | undefined

const reducirMovimiento = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Lee un token del sistema de diseño ya resuelto por el navegador. */
function token(nombre: string, respaldo = '#000') {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(nombre).trim()
  return v || respaldo
}

function fusionar(base: any, extra: any): any {
  if (!extra)
    return base
  const salida = { ...base }
  for (const [clave, valor] of Object.entries(extra)) {
    salida[clave] = valor && typeof valor === 'object' && !Array.isArray(valor)
      ? fusionar(base[clave] ?? {}, valor)
      : valor
  }
  return salida
}

function opcionesBase() {
  const texto = token('--text-secondary', '#4B5563')
  const tenue = token('--gray-200', '#E5E7EB')
  const fuente = token('--font-main', 'Montserrat').replace(/"/g, '')

  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: reducirMovimiento() ? 0 : props.duracion,
      easing: 'easeOutQuart',
    },
    /** Las barras entran escalonadas: da lectura de ranking, no de bloque. */
    animations: {
      x: { from: 0 },
      y: { from: 0 },
    },
    font: { family: fuente },
    plugins: {
      legend: {
        labels: {
          color: texto,
          font: { family: fuente, size: 11 },
          boxWidth: 12,
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        backgroundColor: token('--surface-toast', '#1F2937'),
        bodyFont: { family: fuente },
        titleFont: { family: fuente },
        cornerRadius: 6,
        padding: 10,
      },
    },
    scales: {
      x: {
        border: { color: tenue },
        grid: { color: tenue, drawTicks: false },
        ticks: { color: texto, font: { family: fuente, size: 10 } },
      },
      y: {
        border: { color: tenue },
        grid: { color: tenue, drawTicks: false },
        ticks: { color: texto, font: { family: fuente, size: 10 } },
      },
    },
  }
}

function crear() {
  if (!lienzo.value)
    return
  grafica.value?.destroy()
  grafica.value = new Chart(lienzo.value, {
    type: props.tipo,
    data: props.datos,
    options: fusionar(opcionesBase(), props.opciones),
  })
}

onMounted(() => {
  crear()

  // Slidev conserva las láminas vecinas en el DOM. Sin esto la gráfica se
  // animaría mientras está oculta y el público vería el estado final ya
  // dibujado. Se relanza la animación cuando la lámina entra en pantalla.
  observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (entrada.isIntersecting && grafica.value && !reducirMovimiento()) {
        grafica.value.reset()
        grafica.value.update()
      }
    }
  }, { threshold: 0.25 })

  if (lienzo.value)
    observador.observe(lienzo.value)
})

watch(() => [props.datos, props.opciones, props.tipo], crear, { deep: true })

onBeforeUnmount(() => {
  observador?.disconnect()
  grafica.value?.destroy()
})
</script>

<template>
  <div class="hgo-chart">
    <canvas ref="lienzo" />
  </div>
</template>
